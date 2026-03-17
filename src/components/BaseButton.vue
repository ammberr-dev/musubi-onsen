<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    label: {
      type: String,
      required: true,
    },
    color: {
      type: String as () => 'gold' | 'blue' | undefined,
      default: 'gold',
    },
  },
})
</script>

<template>
  <button
    class="label-ui group relative inline-flex items-center transition-all duration-300"
    :class="color === 'blue' ? 'text-glacial-blue' : 'text-hinoki-gold'"
  >
    <span class="mr-3">{{ label }}</span>
    <span
      class="w-12 h-[1px] transition-all duration-500 group-hover:w-20"
      :class="color === 'blue' ? 'bg-glacial-blue' : 'bg-hinoki-gold'"
    ></span>
    <div
      class="absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full"
      :class="color === 'blue' ? 'bg-glacial-blue/30' : 'bg-hinoki-gold/30'"
    ></div>
  </button>
</template>

<style scoped>
.label-ui {
  font-family: 'Inter', sans-serif;
  font-weight: 300;
  font-size: 14px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
</style>
