<script setup lang="ts">
import { onMounted } from 'vue'
import CourseCard from './CourseCard.vue'

const courses = [
  {
    number: '01',
    title: 'Cold Mastery Fundamentals',
    subtitle: 'Introduction to cold exposure therapy',
    duration: '4 weeks · 8 sessions',
    price: '฿6,800',
    benefits: ['Nervous system activation', 'Inflammation reduction', 'Cold adaptation training'],
  },
  {
    number: '02',
    title: 'Thermal Contrast Therapy',
    subtitle: 'Alternating hot and cold for deep recovery',
    duration: '6 weeks · 12 sessions',
    price: '฿9,800',
    benefits: ['Contrast work theory', 'Deep recovery protocols', 'Immunity boosting'],
  },
  {
    number: '03',
    title: 'Zen Mind & Body Reset',
    subtitle: 'Integrating meditation, breathwork, and bodywork',
    duration: '8 weeks · 16 sessions',
    price: '฿14,400',
    benefits: ['Meditation mastery', 'Breathwork techniques', 'Holistic reset'],
  },
  {
    number: '04',
    title: 'Practitioner Training',
    subtitle: 'For aspiring wellness practitioners',
    duration: '12 weeks · 36 hrs',
    price: '฿28,000',
    benefits: ['Shiatsu Level 1', 'Anatomy study', 'Clinical practice'],
  },
]

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1 },
  )

  document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
})
</script>

<template>
  <section
    id="courses"
    class="relative py-48 px-6 bg-sumi-black border-t border-white/5 overflow-hidden"
  >
    <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1512411513511-2092d6e38600?q=80&w=2670&auto=format&fit=crop"
        class="w-full h-full object-cover grayscale opacity-[0.07] mix-blend-screen scale-110 animate-subtle-zoom"
        alt="Zen Path Background"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-sumi-black via-transparent to-sumi-black"
      ></div>
    </div>

    <div
      class="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-hinoki-gold/15 to-transparent hidden lg:block -translate-x-1/2 z-1"
    ></div>

    <div class="max-w-7xl mx-auto flex flex-col items-center relative z-10">
      <div class="mb-48 text-center animate-on-scroll">
        <span
          class="label-ui text-hinoki-gold opacity-80 mb-6 block tracking-widest text-[10px] md:text-xs"
          >THE PATH</span
        >
        <h2 class="text-4xl md:text-7xl font-shippori text-washi-cream uppercase tracking-wide">
          Ritual Mastery
        </h2>
      </div>

      <div class="relative w-full">
        <div class="absolute left-4 top-0 bottom-0 w-px bg-hinoki-gold/5 lg:hidden"></div>

        <div class="grid grid-cols-1 lg:grid-cols-2 w-full relative">
          <div
            v-for="(course, index) in courses"
            :key="course.number"
            class="relative flex w-full group transition-all duration-1000"
            :class="[
              // สลับฝั่ง
              index % 2 === 0 ? 'lg:justify-end lg:pr-24' : 'lg:justify-start lg:pl-24',

              // Spacing
              index === 0 ? 'lg:-translate-y-32' : '',
              index === 1 ? 'lg:translate-y-32' : '',
              index === 2 ? 'lg:mt-40 lg:-translate-y-32' : '',
              index === 3 ? 'lg:mt-40 lg:translate-y-32' : '',
            ]"
          >
            <div
              class="absolute z-20 hidden lg:flex items-center justify-center w-8 h-8 rounded-full border border-hinoki-gold/10 bg-sumi-black transition-all duration-700 group-hover:border-hinoki-gold/40"
              :class="[
                index % 2 === 0
                  ? '-right-4 top-1/2 -translate-y-1/2'
                  : '-left-4 top-1/2 -translate-y-1/2',
              ]"
            >
              <div
                class="w-1 h-1 rounded-full bg-hinoki-gold/20 group-hover:bg-hinoki-gold transition-colors"
              ></div>
            </div>

            <div class="w-full lg:max-w-[460px] animate-on-scroll">
              <CourseCard v-bind="course" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* อนิเมชั่นซูมรูปแบบนุ่มนวลที่สุด */
@keyframes subtle-zoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.1);
  }
}

.animate-subtle-zoom {
  animation: subtle-zoom 60s linear infinite alternate;
}

.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

/* เพิ่มอนิเมชั่นให้รูปภาพพื้นหลังขยับเบาๆ */
@keyframes slow-float {
  0%,
  100% {
    transform: scale(1) translateY(0);
  }
  50% {
    transform: scale(1.05) translateY(-20px);
  }
}

.animate-slow-float {
  animation: slow-float 20s ease-in-out infinite;
}

/* 🌟 ซ่อนแสงตรงกลางในมือถือ และให้แสดงเฉพาะ Desktop 🌟 */
@media (min-width: 1024px) {
  #courses::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 2px;
    height: 100%;
    background: linear-gradient(to bottom, transparent, rgba(212, 163, 115, 0.05), transparent);
    transform: translateX(-50%);
    filter: blur(4px);
    pointer-events: none;
  }

  #courses::after {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 100px;
    height: 100%;
    background: radial-gradient(circle at center, rgba(212, 163, 115, 0.05) 0%, transparent 70%);
    transform: translateX(-50%);
    pointer-events: none;
  }
}
</style>
