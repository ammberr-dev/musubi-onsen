<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import BaseButton from './BaseButton.vue'

export default defineComponent({
  setup() {
    const title = 'Stillness Begins'
    const titleChars = title.split('')

    const mounted = ref(false)

    onMounted(() => {
      setTimeout(() => {
        mounted.value = true
      }, 500)
    })

    return {
      title,
      titleChars,
      mounted,
    }
  },
})
</script>
<template>
  <section
    id="hero"
    class="relative h-screen w-full flex flex-col items-center justify-center p-4 text-center overflow-hidden"
  >
    <div class="absolute inset-0 z-0 overflow-hidden">
      <video
        autoplay
        muted
        loop
        playsinline
        class="w-full h-full object-cover grayscale contrast-125 brightness-50"
      >
        <source src="/videos/Onsen_Video_Generation.mp4" type="video/mp4" />
      </video>
    </div>
    <div
      class="absolute inset-0 z-1 bg-gradient-to-b from-sumi-black/60 via-transparent to-sumi-black"
    ></div>

    <div
      class="relative z-10 w-full max-w-[95vw] lg:max-w-7xl mx-auto flex flex-col items-center px-4"
    >
      <div class="flex flex-col items-center mb-6 animate-fade-in-up">
        <img
          src="/photo/logo_musubi.png"
          alt="MUSUBI Logo"
          class="h-10 md:h-14 w-auto opacity-90 mb-3 object-contain"
        />
        <span
          class="label-ui text-hinoki-gold opacity-80 block tracking-extreme-ui text-xs md:text-sm"
        >
          MUSUBI 結び
        </span>
      </div>

      <h1
        class="text-4xl sm:text-5xl md:text-6xl 2xl:text-8xl mb-8 tracking-wide text-washi-cream leading-[1.1] font-shippori font-light flex flex-wrap justify-center text-center"
      >
        <span
          v-for="(char, index) in titleChars"
          :key="index"
          class="inline-block transition-all duration-[1500ms] delay-[var(--delay)]"
          :class="mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
          :style="`--delay: ${index * 60}ms`"
        >
          {{ char === ' ' ? '\u00A0' : char }}
        </span>
      </h1>

      <p
        class="label-ui text-hinoki-gold/80 text-[10px] md:text-sm tracking-[0.25em] mb-16 animate-fade-in-up delay-1000"
      >
        Thermal · Shiatsu · Ice Immersion · Restoration
      </p>

      <div class="animate-fade-in-up delay-[1.5s] scale-90 md:scale-100">
        <BaseButton label="Reserve Your Ritual" />
      </div>
    </div>

    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-30 label-ui text-[8px] tracking-[0.4em] animate-pulse hidden sm:block"
    >
      SCROLL TO DESCEND
    </div>
  </section>
</template>

<style scoped>
@keyframes slow-float {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-20px) scale(1.05);
  }
}

.animate-slow-float {
  animation: slow-float 15s ease-in-out infinite;
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  opacity: 0;
  animation: fade-in-up 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.delay-1000 {
  animation-delay: 1000ms;
}
.delay-\[1\.5s\] {
  animation-delay: 1500ms;
}
</style>
