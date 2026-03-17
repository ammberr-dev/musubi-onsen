<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const emit = defineEmits(['loaded'])

const canvasRef = ref<HTMLCanvasElement | null>(null)
const kanjiVisible = ref(false)
const brandVisible = ref(false)
const taglineVisible = ref(false)
const isExiting = ref(false)

class InkDrop {
  x: number
  y: number
  r: number
  maxR: number
  speed: number
  accel: number
  delay: number
  started: boolean
  done: boolean
  tentacles: any[]

  constructor(W: number, H: number, x: number, y: number, delay: number) {
    this.x = x
    this.y = y
    this.r = 0
    this.maxR = Math.sqrt(W * W + H * H) * 0.6
    this.speed = 0
    this.accel = 0.12 // เร่งความเร็วขึ้นเล็กน้อย
    this.delay = delay
    this.started = false
    this.done = false
    this.tentacles = this.createTentacles()
  }

  createTentacles() {
    const arr = []
    const count = 20
    for (let i = 0; i < count; i++) {
      arr.push({
        angle: ((Math.PI * 2) / count) * i,
        stretch: 0.8 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.03,
      })
    }
    return arr
  }

  update(t: number) {
    if (t < this.delay) return
    this.started = true
    this.speed += this.accel
    this.r += Math.min(this.speed, 20)
    if (this.r >= this.maxR) this.done = true
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (!this.started || this.r <= 0) return
    ctx.save()
    ctx.beginPath()
    const steps = 100
    for (let i = 0; i <= steps; i++) {
      const angle = ((Math.PI * 2) / steps) * i
      let radius = this.r
      this.tentacles.forEach((ten) => {
        const diff = Math.abs(angle - ten.angle)
        const gauss = Math.exp(-diff * diff * 15)
        radius += gauss * (this.r * ten.stretch - this.r)
      })
      const x = this.x + Math.cos(angle) * radius
      const y = this.y + Math.sin(angle) * radius
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.closePath()

    // 🎨 ปรับสีหมึกให้ดำสนิท (Sumi Ink)
    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 1.2)
    grad.addColorStop(0, 'rgba(13, 13, 11, 1)') // ดำเข้ม
    grad.addColorStop(0.7, 'rgba(13, 13, 11, 0.95)')
    grad.addColorStop(1, 'rgba(13, 13, 11, 0)') // ขอบฟุ้ง

    ctx.fillStyle = grad
    ctx.fill()
    ctx.restore()
  }
}

let animationId: number
let startTime: number | null = null

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')!

  const resize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  window.addEventListener('resize', resize)
  resize()

  const drops: InkDrop[] = []

  const animate = (ts: number) => {
    if (!startTime) startTime = ts
    const t = ts - startTime

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // 🎨 เปลี่ยนพื้นหลังเป็นสีขาวกระดาษ (Washi) เพื่อให้เห็นหมึกชัด
    ctx.fillStyle = '#F0EBE0'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    if (drops.length === 0 && t > 100) {
      drops.push(new InkDrop(canvas.width, canvas.height, canvas.width / 2, canvas.height / 2, 0))
      drops.push(
        new InkDrop(
          canvas.width,
          canvas.height,
          canvas.width / 2 + 50,
          canvas.height / 2 - 50,
          400,
        ),
      )
    }

    drops.forEach((d) => {
      d.update(t)
      d.draw(ctx)
    })

    if (t > 600) kanjiVisible.value = true
    if (t > 1200) {
      brandVisible.value = true
      taglineVisible.value = true
    }

    if (t > 3000 || (drops.length > 0 && drops[0].done)) {
      isExiting.value = true
      setTimeout(() => emit('loaded'), 1000)
      return
    }
    animationId = requestAnimationFrame(animate)
  }
  animationId = requestAnimationFrame(animate)
})

onUnmounted(() => cancelAnimationFrame(animationId))
</script>

<template>
  <div id="loader" :class="{ exit: isExiting }">
    <canvas ref="canvasRef" id="inkCanvas"></canvas>
    <div class="loader-content">
      <h1 class="kanji" :class="{ visible: kanjiVisible }">結び</h1>
      <div class="brand-info" :class="{ visible: brandVisible }">
        <span class="name">MUSUBI</span>
        <span class="tagline">Where stillness begins</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
#loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #f0ebe0; /* สี Washi Cream */
  display: flex;
  align-items: center;
  justify-content: center;
}

#inkCanvas {
  position: absolute;
  inset: 0;
  filter: blur(4px) contrast(1.5);
}

.loader-content {
  position: relative;
  z-index: 10;
  text-align: center;
  mix-blend-mode: difference; /* 🌟 ทำให้ตัวหนังสือเปลี่ยนสีตามหมึกที่วิ่งผ่าน */
}

.kanji {
  font-family: 'Shippori Mincho', serif;
  font-size: clamp(80px, 15vw, 150px);
  color: #0d0d0b; /* สี Sumi Black */
  opacity: 0;
  transform: translateY(20px);
  transition: all 1.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.kanji.visible {
  opacity: 1;
  transform: translateY(0);
}

.brand-info {
  opacity: 0;
  transition: opacity 1s 0.5s;
  margin-top: 20px;
}
.brand-info.visible {
  opacity: 1;
}

.name {
  display: block;
  font-size: 14px;
  letter-spacing: 0.6em;
  color: #0d0d0b;
  margin-bottom: 8px;
}
.tagline {
  font-size: 10px;
  letter-spacing: 0.3em;
  color: #6b6b60;
}

#loader.exit {
  opacity: 0;
  transition: opacity 1s ease-in-out;
  pointer-events: none;
}
</style>
