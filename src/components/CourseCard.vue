<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    number: String,
    title: String,
    subtitle: String,
    duration: String,
    price: String,
    benefits: Array,
  },
})
</script>

<template>
  <div
    class="relative bg-basalt p-10 md:p-14 border border-white/5 group hover:border-hinoki-gold/30 transition-all duration-700 overflow-hidden"
  >
    <!-- Oversized Gold Number Background -->
    <div
      class="absolute -top-10 -right-10 text-[200px] font-shippori text-hinoki-gold opacity-5 pointer-events-none select-none group-hover:opacity-10 transition-opacity"
    >
      {{ number }}
    </div>

    <div class="relative z-10">
      <div class="mb-10">
        <span
          class="label-ui text-[10px] text-hinoki-gold/60 mb-2 block font-dm-sans tracking-widest"
          >{{ subtitle }}</span
        >
        <h3
          class="text-3xl md:text-5xl mb-6 font-shippori text-washi-cream group-hover:text-white transition-colors"
        >
          {{ title }}
        </h3>
        <p class="label-ui text-xs text-hinoki-gold font-medium tracking-extreme-ui">
          {{ duration }} · {{ price }}
        </p>
      </div>

      <div
        class="h-px w-full bg-white/5 mb-10 group-hover:bg-hinoki-gold/10 transition-colors"
      ></div>

      <div v-if="benefits" class="space-y-4">
        <div
          v-for="(benefit, index) in benefits"
          :key="index"
          class="flex items-center text-ash text-sm label-ui tracking-widest opacity-80 group-hover:opacity-100 transition-opacity"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-hinoki-gold/40 mr-4"></span>
          {{ benefit }}
        </div>
      </div>
    </div>
  </div>
</template>
