<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import IceBathFeature from './components/IceBathFeature.vue'
import RitualIcons from './components/icons/RitualIcons.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import ServiceCard from './components/ServiceCard.vue'
import TheBookingForm from './components/TheBookingForm.vue'
import TheCourses from './components/TheCourses.vue'
import TheFooter from './components/TheFooter.vue'
import TheHero from './components/TheHero.vue'
import ThePractitioners from './components/ThePractitioners.vue'

// --- State Logic ---
const isLoading = ref(true)
const showBackToTop = ref(false)
const isNavScrolled = ref(false)
const cursorX = ref(0)
const cursorY = ref(0)
const isHovering = ref(false)

const navLinks = [
  { name: 'RITUALS', id: 'services' },
  { name: 'ICE BATH', id: 'ice-bath' },
  { name: 'PATHWAY', id: 'courses' },
  { name: 'MASTERS', id: 'practitioners' },
]

// --- Methods ---
const finishLoading = () => {
  isLoading.value = false
  // รอให้ DOM อัปเดตก่อนเริ่มคำนวณ Scroll Reveal
  nextTick(() => {
    initScrollReveal()
    attachCursorListeners()
  })
}

const updateCursor = (e: MouseEvent) => {
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}

const handleMouseEnter = () => (isHovering.value = true)
const handleMouseLeave = () => (isHovering.value = false)

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 600
  isNavScrolled.value = window.scrollY > 50
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const attachCursorListeners = () => {
  document.querySelectorAll('a, button, .nav-link, .hoverable, input, select').forEach((el) => {
    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)
  })
}

const initScrollReveal = () => {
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

  document
    .querySelectorAll('section, .animate-on-scroll, .featured-ritual-container')
    .forEach((el) => {
      observer.observe(el)
    })
}

onMounted(() => {
  window.addEventListener('mousemove', updateCursor)
  window.addEventListener('scroll', handleScroll)

  // ถ้าไม่ได้ใช้ Loading Screen ให้รันทันที
  if (!isLoading.value) {
    initScrollReveal()
    attachCursorListeners()
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', updateCursor)
  window.removeEventListener('scroll', handleScroll)
})

const services = [
  {
    title: 'Onsen Thermal Soak',
    label: 'Thermal Soak',
    duration: '60 min',
    price: '฿1,200',
    description: 'Surrender to the warmth of mineral-rich volcanic waters.',
    icon: 'onsen',
    image: '/photo/OnsenThermalSoak.png',
  },
  {
    title: 'Shiatsu Deep Pressure',
    label: 'Body Ritual',
    duration: '90 min',
    price: '฿1,800',
    description: 'Rhythmic pressure along energy channels to restore balance.',
    icon: 'shiatsu',
    image: '/photo/BodyRitual.png',
  },
  {
    title: 'Hot Stone Ceremony',
    label: 'Stone Therapy',
    duration: '75 min',
    price: '฿1,600',
    description: 'Volcanic basalt stones transmit ancient heat.',
    icon: 'hot-stone',
    image: '/photo/HotStoneCeremony.png',
  },
  {
    title: 'Ice Bath Immersion',
    label: 'Cryotherapy',
    duration: '30 min',
    price: '฿900',
    description: 'A cold awakening that resets the nervous system.',
    icon: 'ice-bath',
    isIce: true,
    image: '/photo/IceBathImmersion.png',
  },
  {
    title: 'Forest Steam Room',
    label: 'Steam Sanctuary',
    duration: '45 min',
    price: '฿800',
    description: 'Inhale the essence of Hinoki wood and forest mist.',
    icon: 'forest-steam',
    image: '/photo/ForestSteamRoom.png',
  },
  {
    title: 'Scalp & Cranial Release',
    label: 'Focused Ritual',
    duration: '60 min',
    price: '฿1,400',
    description: 'Release tension where it lives.',
    icon: 'scalp',
    image: '/photo/FocusedRitual.png',
  },
]
</script>

<template>
  <div
    class="relative min-h-screen bg-sumi-black selection:bg-hinoki-gold/30 selection:text-hinoki-gold"
  >
    <LoadingScreen v-if="isLoading" @loaded="finishLoading" />

    <div
      class="custom-cursor hidden md:block"
      :style="{ left: `${cursorX}px`, top: `${cursorY}px` }"
    ></div>
    <div
      class="custom-cursor-ring hidden md:block"
      :class="{ 'cursor-hover': isHovering }"
      :style="{ left: `${cursorX}px`, top: `${cursorY}px` }"
    ></div>

    <div :class="['main-wrapper', { revealed: !isLoading }]">
      <nav
        class="fixed top-0 left-0 w-full z-[100] transition-all duration-700 px-6 md:px-12"
        :class="
          isNavScrolled
            ? 'py-4 bg-sumi-black/80 backdrop-blur-lg border-b border-white/5'
            : 'py-10 bg-transparent'
        "
      >
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div @click="scrollToTop" class="flex items-center gap-3 cursor-pointer nav-link group">
            <img
              src="/photo/logo_musubi.png"
              alt="MUSUBI Logo"
              class="h-6 md:h-8 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity transform -translate-y-0.5 translate-x-3"
            />
            <div class="text-hinoki-gold font-shippori text-2xl tracking-tighter">
              MUSUBI <span class="text-[10px] ml-1 opacity-50 tracking-widest">結び</span>
            </div>
          </div>

          <div class="hidden md:flex items-center gap-10">
            <button
              v-for="link in navLinks"
              :key="link.id"
              @click="scrollToSection(link.id)"
              class="label-ui text-[10px] text-washi-cream/60 hover:text-hinoki-gold transition-colors tracking-widest nav-link"
            >
              {{ link.name }}
            </button>
          </div>

          <button
            @click="scrollToSection('booking')"
            class="label-ui text-[9px] border border-hinoki-gold/30 px-6 py-2.5 text-hinoki-gold hover:bg-hinoki-gold hover:text-sumi-black transition-all duration-500 nav-link"
          >
            BOOK RITUAL
          </button>
        </div>
      </nav>

      <main class="relative z-10">
        <TheHero />

        <section
          id="services"
          class="py-48 px-6 md:px-12 bg-sumi-black border-t border-white/5 relative overflow-hidden"
        >
          <div class="max-w-7xl mx-auto">
            <div class="mb-32 text-center animate-on-scroll">
              <span class="label-ui text-hinoki-gold opacity-80 mb-6 block tracking-widest text-xs"
                >THE RITUALS</span
              >
              <h2
                class="text-4xl md:text-7xl font-shippori text-washi-cream uppercase tracking-wide"
              >
                Ancient Wisdom,<br />Modern Practice
              </h2>
              <div class="h-px w-24 bg-hinoki-gold/30 mx-auto mt-12"></div>
            </div>

            <div
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 animate-on-scroll"
            >
              <ServiceCard
                v-for="service in services"
                :key="service.title"
                v-bind="service"
                class="reveal-item"
              >
                <template #icon><RitualIcons :name="service.icon" /></template>
              </ServiceCard>

              <div
                class="md:col-span-2 lg:col-span-3 bg-basalt p-12 md:p-20 border-t border-white/5 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative group featured-ritual-container"
              >
                <div class="relative z-10 flex-1 w-full text-content">
                  <span
                    class="label-ui text-hinoki-gold mb-4 block tracking-widest text-xs opacity-80"
                    >SIGNATURE EXPERIENCE</span
                  >
                  <h3
                    class="text-4xl md:text-6xl font-shippori text-washi-cream mb-8 leading-tight"
                  >
                    MUSUBI Full Ritual
                  </h3>
                  <p
                    class="text-ash font-cormorant italic text-2xl leading-relaxed mb-12 max-w-2xl"
                  >
                    The ultimate immersion. Three hours of curated rituals including thermal soak,
                    deep tissue bodywork, and sensory restoration.
                  </p>
                  <button
                    class="label-ui text-hinoki-gold border-b border-hinoki-gold/30 pb-2 hover:border-hinoki-gold transition-all nav-link"
                  >
                    RESERVE SIGNATURE — ฿3,800
                  </button>
                </div>

                <div
                  class="relative z-10 w-full lg:w-2/5 aspect-square grid grid-cols-2 grid-rows-2 gap-4"
                >
                  <div class="bento-item delay-100">
                    <img src="/photo/OnsenThermalSoak.png" class="bento-img" alt="1" />
                    <div class="bento-overlay"><span>1. ONSEN</span></div>
                  </div>
                  <div class="bento-item delay-200">
                    <img src="/photo/BodyRitual.png" class="bento-img" alt="2" />
                    <div class="bento-overlay"><span>2. SHIATSU</span></div>
                  </div>
                  <div class="bento-item delay-300">
                    <img src="/photo/HotStoneCeremony.png" class="bento-img" alt="3" />
                    <div class="bento-overlay"><span>3. STONES</span></div>
                  </div>
                  <div class="bento-item delay-400">
                    <img src="/photo/ForestSteamRoom.png" class="bento-img" alt="4" />
                    <div class="bento-overlay"><span>4. STEAM</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <IceBathFeature id="ice-bath" />
        <TheCourses id="courses" />
        <ThePractitioners id="practitioners" />
        <TheBookingForm id="booking" />
      </main>

      <TheFooter />

      <button
        @click="scrollToTop"
        class="fixed bottom-10 right-10 z-[100] w-12 h-12 flex items-center justify-center border border-hinoki-gold/20 bg-sumi-black/50 backdrop-blur-sm text-hinoki-gold transition-all duration-700 nav-link group"
        :class="
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10 pointer-events-none'
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
        <span
          class="absolute -top-10 text-[8px] tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
          >BACK TO TOP</span
        >
      </button>
    </div>
  </div>
</template>

<style>
/* --- Main Wrapper Transition --- */
.main-wrapper {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 1.5s ease,
    visibility 1.5s ease;
}
.main-wrapper.revealed {
  opacity: 1;
  visibility: visible;
}

/* --- Cursor Styles --- */
.custom-cursor {
  position: fixed;
  width: 6px;
  height: 6px;
  background: #d4a373;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}
.custom-cursor-ring {
  position: fixed;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(212, 163, 115, 0.3);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  transition: all 0.3s ease-out;
}
.cursor-hover {
  width: 70px;
  height: 70px;
  border-color: rgba(212, 163, 115, 0.8);
  background: rgba(212, 163, 115, 0.05);
}

/* --- Reveal Animations --- */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(40px);
  transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

.reveal-item {
  opacity: 0;
  transform: translateY(20px);
  transition: all 1s ease-out;
}
.visible .reveal-item {
  opacity: 1;
  transform: translateY(0);
}

/* --- Bento Grid Styles --- */
.bento-item {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-out;
}
.featured-ritual-container.visible .bento-item {
  opacity: 1;
  transform: translateY(0);
}
.bento-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.5s ease-out;
}
.featured-ritual-container:hover .bento-img {
  transform: scale(1.1);
}
.bento-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 1rem;
  background: linear-gradient(to top, #0a0a0a 0%, transparent 50%);
}
.bento-overlay span {
  font-size: 10px;
  letter-spacing: 0.2em;
  color: #f8f5f0;
}

/* --- Stagger Delays --- */
.delay-100 {
  transition-delay: 100ms;
}
.delay-200 {
  transition-delay: 200ms;
}
.delay-300 {
  transition-delay: 300ms;
}
.delay-400 {
  transition-delay: 400ms;
}

.visible .reveal-item:nth-child(1) {
  transition-delay: 100ms;
}
.visible .reveal-item:nth-child(2) {
  transition-delay: 200ms;
}
.visible .reveal-item:nth-child(3) {
  transition-delay: 300ms;
}
.visible .reveal-item:nth-child(4) {
  transition-delay: 400ms;
}
.visible .reveal-item:nth-child(5) {
  transition-delay: 500ms;
}
.visible .reveal-item:nth-child(6) {
  transition-delay: 600ms;
}
</style>
