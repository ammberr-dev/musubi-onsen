<script lang="ts">
import { computed, defineComponent } from 'vue'

export default defineComponent({
  props: {
    title: String,
    duration: String,
    price: String,
    description: String,
    label: String,
    isIce: Boolean,
    image: String,
  },
  setup(props) {
    const borderClass = computed(() =>
      props.isIce
        ? 'border-glacial-blue/30 hover:border-glacial-blue'
        : 'border-white/5 hover:border-hinoki-gold/30',
    )

    const accentColorClass = computed(() =>
      props.isIce ? 'text-glacial-blue' : 'text-hinoki-gold',
    )

    const bgHoverClass = computed(() =>
      props.isIce ? 'group-hover:bg-glacial-blue/5' : 'group-hover:bg-hinoki-gold/5',
    )

    return {
      borderClass,
      accentColorClass,
      bgHoverClass,
    }
  },
})
</script>

<template>
  <div
    class="relative h-full bg-basalt p-10 border transition-all duration-700 group overflow-hidden cursor-pointer focus:outline-none"
    :class="[borderClass, bgHoverClass]"
    tabindex="0"
  >
    <div
      v-if="image"
      class="absolute inset-0 transition-transform duration-700 ease-in-out z-0 translate-y-0 md:translate-y-full md:group-hover:translate-y-0"
    >
      <img :src="image" class="absolute inset-0 w-full h-full object-cover" :alt="title" />

      <div
        class="absolute inset-0 bg-basalt transition-transform duration-700 ease-in-out group-focus:translate-y-full md:translate-y-0"
      >
        <img :src="image" class="w-full h-full object-cover grayscale opacity-20" :alt="title" />
        <div
          class="absolute inset-0"
          :class="isIce ? 'bg-glacial-blue/10' : 'bg-hinoki-gold/10'"
        ></div>
      </div>
    </div>

    <div class="relative z-10 flex flex-col h-full pointer-events-none">
      <div
        class="mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        :class="accentColorClass"
      >
        <slot name="icon">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
          >
            <circle cx="16" cy="16" r="14" />
            <path d="M16 8v16M8 16h16" />
          </svg>
        </slot>
      </div>

      <span class="label-ui text-[10px] opacity-60 mb-2 block" :class="accentColorClass">{{
        label
      }}</span>
      <h3 class="text-3xl mb-4 text-washi-cream group-hover:text-white transition-colors">
        {{ title }}
      </h3>

      <p class="label-ui text-xs mb-8 font-medium tracking-extreme-ui" :class="accentColorClass">
        {{ duration }} — {{ price }}
      </p>

      <div class="mt-auto">
        <p
          class="text-ash font-cormorant italic text-lg leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-500"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </div>
</template>
