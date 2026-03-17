<script setup lang="ts">
// ใช้ script setup เพื่อความทันสมัยและกระชับ
const team = [
  {
    name: 'Kenji Mori',
    role: 'HEAD PRACTITIONER',
    image: '/photo/KenjiMori.png',
  },
  {
    name: 'Yuki Tanaka',
    role: 'COLD THERAPIST',
    image: '/photo/YukiTanaka.png',
  },
  {
    name: 'Hiroshi Sato',
    role: 'SHIATSU MASTER',
    image: '/photo/HiroshiSato.png',
  },
  {
    name: 'Mio Akasaka',
    role: 'RITUAL SPECIALIST',
    image: '/photo/MioAkasaka.png',
  },
]
</script>

<template>
  <section
    id="practitioners"
    class="py-48 px-6 bg-sumi-black border-t border-white/5 overflow-hidden"
  >
    <div class="max-w-screen-2xl mx-auto flex flex-col items-center">
      <div class="mb-32 text-center animate-on-scroll">
        <span
          class="label-ui text-hinoki-gold opacity-80 mb-6 block tracking-widest text-[10px] md:text-xs"
        >
          THE PRACTITIONERS
        </span>
        <h2 class="text-4xl md:text-6xl font-shippori text-washi-cream uppercase tracking-wide">
          Masters of Movement
        </h2>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 w-full animate-on-scroll"
      >
        <div
          v-for="(member, index) in team"
          :key="index"
          class="relative flex flex-col group overflow-hidden"
        >
          <div
            class="relative aspect-[4/5] mb-8 overflow-hidden bg-basalt border border-white/5 transition-all duration-700 group-hover:border-hinoki-gold/20"
          >
            <img
              :src="member.image"
              class="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              :alt="member.name"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-sumi-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
            ></div>

            <div
              class="absolute top-6 right-6 writing-vertical text-hinoki-gold opacity-20 group-hover:opacity-100 transition-all duration-700 font-shippori text-xs md:text-sm"
            >
              <span class="inline-block py-2">結び</span>
            </div>
          </div>

          <div
            class="text-center md:text-left transition-transform duration-500 group-hover:translate-x-1"
          >
            <h3 class="text-xl md:text-2xl font-shippori text-washi-cream mb-2">
              {{ member.name }}
            </h3>
            <p
              class="label-ui text-[9px] md:text-[10px] text-hinoki-gold tracking-[0.2em] opacity-50 group-hover:opacity-100 transition-all"
            >
              {{ member.role }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.writing-vertical {
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

/* ใส่ Animation ให้เหมือนกับส่วนอื่นๆ ของคุณ */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
