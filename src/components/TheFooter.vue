<script lang="ts">
import { defineComponent } from 'vue'
import BaseButton from './BaseButton.vue'

export default defineComponent({
  setup() {
    const links = [
      { label: 'RITUALS', href: '#services' },
      { label: 'COURSES', href: '#courses' },
      { label: 'BOOKING', href: '#booking' },
      { label: 'PRACTITIONERS', href: '#practitioners' },
    ]

    return {
      links,
    }
  },
})
</script>

<template>
  <footer class="relative py-32 px-6 bg-sumi-black border-t border-white/5 overflow-hidden">
    <!-- Subtle Background Kanji -->
    <div
      class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.03]"
    >
      <span class="text-[30vw] font-serif select-none text-washi-cream leading-none">結び</span>
    </div>

    <div
      class="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-16 md:gap-32"
    >
      <div class="flex flex-col items-center md:items-start">
        <h2 class="text-3xl font-shippori text-washi-cream mb-8 tracking-widest uppercase">
          MUSUBI
        </h2>
        <p class="font-cormorant italic text-xl text-ash text-center md:text-left max-w-sm mb-12">
          "The harmonious union between body and mind, where the ritual becomes the path to
          stillness."
        </p>
        <BaseButton label="Connect With Us" />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-2 gap-x-20 gap-y-12">
        <div class="flex flex-col gap-6">
          <span class="label-ui text-[10px] text-hinoki-gold/40 mb-2 block tracking-widest"
            >PAGES</span
          >
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            class="label-ui text-xs text-ash hover:text-hinoki-gold transition-colors duration-500 hover:translate-x-1"
          >
            {{ link.label }}
          </a>
        </div>

        <div class="flex flex-col gap-6">
          <span class="label-ui text-[10px] text-hinoki-gold/40 mb-2 block tracking-widest"
            >LOCATION</span
          >
          <p class="label-ui text-xs text-ash tracking-widest leading-loose max-w-[150px]">
            88/12<br />
            Soi Somdet Chao Phraya 17,<br />
            Khlong San, Bangkok 10600
          </p>
        </div>
      </div>
    </div>

    <div
      class="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
    >
      <div class="label-ui text-[10px] text-ash tracking-widest">
        © MUSUBI WELLNESS · ESTABLISHED IN STILLNESS
      </div>
      <div class="flex gap-10">
        <a href="#" class="label-ui text-[10px] text-ash hover:text-hinoki-gold transition-colors"
          >INSTAGRAM</a
        >
        <a href="#" class="label-ui text-[10px] text-ash hover:text-hinoki-gold transition-colors"
          >YOUTUBE</a
        >
      </div>
    </div>
  </footer>
</template>
