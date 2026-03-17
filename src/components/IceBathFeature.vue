<script lang="ts">
import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import BaseButton from './BaseButton.vue'

export default defineComponent({
  setup() {
    const temp = ref(38)
    const sectionRef = ref<HTMLElement | null>(null)
    const observer = ref<IntersectionObserver | null>(null)

    const startCountdown = () => {
      const interval = setInterval(() => {
        if (temp.value > 10) {
          temp.value -= 1
        } else {
          clearInterval(interval)
        }
      }, 100)
    }

    onMounted(() => {
      observer.value = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startCountdown()
              observer.value?.disconnect()
            }
          })
        },
        { threshold: 0.5 },
      )

      if (sectionRef.value) {
        observer.value.observe(sectionRef.value)
      }
    })

    onUnmounted(() => {
      observer.value?.disconnect()
    })

    const benefits = [
      'Activates the nervous system',
      'Reduces inflammation',
      'Increases mental clarity',
      'Builds cold resilience',
      'Resets the mind',
    ]

    return {
      temp,
      sectionRef,
      benefits,
    }
  },
})
</script>
<template>
  <section
    id="ice-bath"
    ref="sectionRef"
    class="relative py-48 bg-sumi-black overflow-hidden border-t border-b border-glacial-blue/10"
  >
    <div class="absolute inset-0 z-0">
      <img
        src="/photo/IceBathImmersion02.png"
        alt="Ice Texture"
        class="w-full h-full object-cover opacity-30 mix-blend-screen animate-very-slow-zoom grayscale"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-sumi-black via-sumi-black/40 to-sumi-black"
      ></div>
      <div class="absolute inset-0 bg-glacial-blue/5"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
      <div class="mb-20 text-center animate-on-scroll">
        <span
          class="label-ui text-glacial-blue opacity-80 mb-6 block tracking-widest text-xs md:text-sm"
          >THE COLD AWAKENING</span
        >
        <h2
          class="text-4xl md:text-7xl font-shippori text-glacial-blue mb-12 uppercase tracking-wide"
        >
          Ice Immersion
        </h2>
      </div>

      <div class="relative mb-32 flex items-center justify-center h-48 md:h-64">
        <span
          class="text-8xl md:text-[15vw] font-shippori text-glacial-blue leading-none transition-all duration-300 drop-shadow-[0_0_30px_rgba(165,243,252,0.3)]"
        >
          {{ temp }}°C
        </span>
        <div class="absolute inset-0 bg-glacial-blue/10 blur-[120px] -z-1 animate-pulse"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full">
        <div
          v-for="(benefit, index) in benefits"
          :key="index"
          class="border-l border-glacial-blue/20 pl-6 py-4 benefit-reveal-item"
          :style="`transition-delay: ${index * 200}ms`"
        >
          <span class="label-ui text-glacial-blue/40 text-[10px] block mb-2"
            >BENEFIT {{ index + 1 }}</span
          >
          <p class="text-washi-cream text-2xl font-shippori leading-snug">{{ benefit }}</p>
        </div>

        <div
          class="flex items-center justify-center benefit-reveal-item p-0 md:p-6 bg-transparent md:bg-glacial-blue/5 border-transparent md:border-glacial-blue/10 md:border"
          :style="`transition-delay: 1000ms`"
        >
          <BaseButton label="Begin Your Cold Practice" color="blue" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.benefit-reveal-item {
  opacity: 0;
  clip-path: inset(0 100% 0 0);
  transition: all 1s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.visible .benefit-reveal-item {
  opacity: 1;
  clip-path: inset(0 0 0 0);
}

/* อนิเมชั่นซูมภาพพื้นหลังช้ามากๆ */
@keyframes very-slow-zoom {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.animate-very-slow-zoom {
  animation: very-slow-zoom 30s ease-in-out infinite;
}

/* เพิ่ม Glow ให้กับตัวหนังสือ */
.font-shippori {
  text-shadow: 0 0 20px rgba(165, 243, 252, 0.1);
}
</style>
