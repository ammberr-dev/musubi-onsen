<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    name: String,
  },
})
</script>

<template>
  <svg
    v-if="name === 'onsen'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 28C12 28 14 26 18 26C22 26 26 28 30 28C34 28 36 26 36 26"
      stroke="currentColor"
      stroke-width="1"
    />
    <path
      d="M12 34C12 34 14 32 18 32C22 32 26 34 30 34C34 34 36 32 36 32"
      stroke="currentColor"
      stroke-width="1"
    />
    <path
      d="M24 6V18M14 10V18M34 10V18"
      stroke="currentColor"
      stroke-width="1"
      stroke-linecap="round"
    />
  </svg>

  <svg
    v-else-if="name === 'shiatsu'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 12C28.4183 12 32 8.41828 32 4C32 -0.418278 28.4183 -4 24 -4C19.5817 -4 16 -0.418278 16 4C16 8.41828 19.5817 12 24 12Z"
      stroke="currentColor"
      stroke-width="1"
    />
    <path
      d="M8 24C8 24 12 20 24 20C36 20 40 24 40 24M24 20V40M14 30L24 40L34 30"
      stroke="currentColor"
      stroke-width="1"
    />
  </svg>

  <svg
    v-else-if="name === 'hot-stone'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="24" cy="38" rx="14" ry="6" stroke="currentColor" stroke-width="1" />
    <ellipse cx="24" cy="28" rx="10" ry="4" stroke="currentColor" stroke-width="1" />
    <ellipse cx="24" cy="20" rx="7" ry="3" stroke="currentColor" stroke-width="1" />
    <path d="M24 8L24 12" stroke="currentColor" stroke-width="1" />
  </svg>

  <svg
    v-else-if="name === 'ice-bath'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="10" y="10" width="28" height="28" stroke="currentColor" stroke-width="1" />
    <path
      d="M14 14L18 18M30 14L34 18M14 30L18 34M30 30L34 34"
      stroke="currentColor"
      stroke-width="1"
    />
    <path d="M24 18L24 30M18 24L30 24" stroke="currentColor" stroke-width="1" />
  </svg>

  <svg
    v-else-if="name === 'forest-steam'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 10V38M24 10L34 20M24 10L14 20M24 20L34 30M24 20L14 30"
      stroke="currentColor"
      stroke-width="1"
    />
    <path d="M10 40C10 40 14 36 24 36C34 36 38 40 38 40" stroke="currentColor" stroke-width="1" />
  </svg>

  <svg
    v-else-if="name === 'scalp'"
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 40C32.8366 40 40 32.8366 40 24C40 15.1634 32.8366 8 24 8C15.1634 8 8 15.1634 8 24C8 32.8366 15.1634 40 24 40Z"
      stroke="currentColor"
      stroke-width="1"
    />
    <path d="M16 16C16 16 20 18 24 18C28 18 32 16 32 16" stroke="currentColor" stroke-width="1" />
    <path d="M16 32C16 32 20 30 24 30C28 30 32 32 32 32" stroke="currentColor" stroke-width="1" />
  </svg>

  <svg
    v-else
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="1" />
    <path d="M24 12V36M12 24H36" stroke="currentColor" stroke-width="1" />
  </svg>
</template>
