<script lang="ts">
import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const isSubmitting = ref(false)
    const isSubmitted = ref(false)

    // ค่าเริ่มต้นสำหรับใช้ Reset
    const initialFormState = {
      fullName: '',
      email: '',
      phone: '',
      selectedDate: null as Date | null,
      timeSlot: '',
      requests: '',
    }

    const form = ref({ ...initialFormState })

    const errors = ref({
      fullName: false,
      email: false,
      phone: false,
      selectedDate: false,
      timeSlot: false,
    })

    // --- 📅 Calendar Logic ---
    const currentMonth = ref(new Date())
    const daysInWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
    const isDateFull = (date: Date) => [14, 15, 20, 25].includes(date.getDate())
    const isPastDate = (date: Date) => {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return date < today
    }

    const calendarDays = computed(() => {
      const year = currentMonth.value.getFullYear()
      const month = currentMonth.value.getMonth()
      const firstDay = new Date(year, month, 1).getDay()
      const daysInMonth = new Date(year, month + 1, 0).getDate()
      const days = []
      for (let i = 0; i < firstDay; i++) days.push(null)
      for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d))
      return days
    })

    const formattedDate = computed(() => {
      if (!form.value.selectedDate) return ''
      return form.value.selectedDate.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    })

    // --- 🌟 New: Reset Function (ล้างค่าทุกอย่าง) ---
    const resetForm = () => {
      form.value = {
        fullName: '',
        email: '',
        phone: '',
        selectedDate: null,
        timeSlot: '',
        requests: '',
      }
      errors.value = {
        fullName: false,
        email: false,
        phone: false,
        selectedDate: false,
        timeSlot: false,
      }
      isSubmitted.value = false
    }

    // --- Handlers ---
    const handleDateSelection = (date: Date) => {
      if (isDateFull(date) || isPastDate(date)) return
      form.value.selectedDate = date
      errors.value.selectedDate = false
    }

    const handleTimeSelection = (time: string) => {
      form.value.timeSlot = time
      errors.value.timeSlot = false
    }

    const handleSubmit = () => {
      errors.value.fullName = !form.value.fullName
      errors.value.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)
      errors.value.phone = form.value.phone.length < 9
      errors.value.selectedDate = !form.value.selectedDate
      errors.value.timeSlot = !form.value.timeSlot

      if (Object.values(errors.value).some((v) => v)) return

      isSubmitting.value = true
      setTimeout(() => {
        isSubmitting.value = false
        isSubmitted.value = true
      }, 2000)
    }

    return {
      form,
      errors,
      isSubmitting,
      isSubmitted,
      currentMonth,
      daysInWeek,
      calendarDays,
      formattedDate,
      handleDateSelection,
      handleTimeSelection,
      isDateFull,
      isPastDate,
      handleSubmit,
      resetForm,
      timeSlots: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      nextMonth: () =>
        (currentMonth.value = new Date(
          currentMonth.value.getFullYear(),
          currentMonth.value.getMonth() + 1,
          1,
        )),
      prevMonth: () => {
        const now = new Date()
        if (currentMonth.value.getMonth() === now.getMonth()) return
        currentMonth.value = new Date(
          currentMonth.value.getFullYear(),
          currentMonth.value.getMonth() - 1,
          1,
        )
      },
    }
  },
})
</script>

<template>
  <section
    id="booking"
    class="relative py-32 px-6 bg-sumi-black border-t border-white/5 overflow-hidden"
  >
    <div
      class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.015]"
    >
      <span class="text-[40vw] font-serif select-none text-washi-cream leading-none">結び</span>
    </div>

    <div class="max-w-5xl mx-auto relative z-10">
      <div class="mb-16 text-center animate-fade-in-up">
        <span
          class="label-ui text-hinoki-gold opacity-60 mb-4 block tracking-widest text-[10px] uppercase"
          >Reservation</span
        >
        <h2 class="text-4xl md:text-6xl font-shippori text-washi-cream leading-tight">
          Enter the Stillness
        </h2>
      </div>

      <div
        class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start transition-all duration-1000"
        :class="{ 'opacity-0 scale-95 pointer-events-none translate-y-10': isSubmitted }"
      >
        <div class="lg:col-span-7 space-y-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="relative">
              <label
                class="label-ui text-[9px] text-ash mb-2 block"
                :class="{ 'text-red-400': errors.fullName }"
                >NAME - SURNAME</label
              >
              <input
                v-model="form.fullName"
                type="text"
                placeholder="First Last"
                class="ritual-input"
              />
            </div>
            <div class="relative">
              <label
                class="label-ui text-[9px] text-ash mb-2 block"
                :class="{ 'text-red-400': errors.phone }"
                >PHONE NUMBER</label
              >
              <input
                v-model="form.phone"
                type="tel"
                placeholder="08X XXX XXXX"
                class="ritual-input"
              />
            </div>
          </div>
          <div class="relative">
            <label
              class="label-ui text-[9px] text-ash mb-2 block"
              :class="{ 'text-red-400': errors.email }"
              >EMAIL ADDRESS</label
            >
            <input
              v-model="form.email"
              type="email"
              placeholder="ritual@musubi.com"
              class="ritual-input"
            />
          </div>

          <div class="space-y-4">
            <label
              class="label-ui text-[9px] text-ash block"
              :class="{ 'text-red-400': errors.timeSlot }"
              >TIME SLOT</label
            >
            <div class="grid grid-cols-3 gap-3">
              <button
                v-for="time in timeSlots"
                :key="time"
                type="button"
                @click="handleTimeSelection(time)"
                class="time-btn"
                :class="{ active: form.timeSlot === time }"
              >
                {{ time }}
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <label
            class="label-ui text-[9px] text-ash mb-4 block"
            :class="{ 'text-red-400': errors.selectedDate }"
            >SELECT DATE</label
          >
          <div class="calendar-box">
            <div class="flex items-center justify-between mb-6">
              <button @click="prevMonth" class="text-hinoki-gold text-xs nav-link">←</button>
              <span class="font-shippori text-washi-cream uppercase text-[11px] tracking-widest">{{
                currentMonth.toLocaleString('default', { month: 'short', year: 'numeric' })
              }}</span>
              <button @click="nextMonth" class="text-hinoki-gold text-xs nav-link">→</button>
            </div>
            <div class="grid grid-cols-7 gap-1">
              <div
                v-for="day in daysInWeek"
                :key="day"
                class="text-center text-[7px] text-ash mb-2 uppercase"
              >
                {{ day[0] }}
              </div>
              <div v-for="(date, i) in calendarDays" :key="i" class="aspect-square">
                <button
                  v-if="date"
                  @click="handleDateSelection(date)"
                  class="day-dot"
                  :disabled="isDateFull(date) || isPastDate(date)"
                  :class="{
                    selected: form.selectedDate?.toDateString() === date.toDateString(),
                    full: isDateFull(date),
                    past: isPastDate(date),
                  }"
                >
                  {{ date.getDate() }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-center" v-if="!isSubmitted">
        <div v-if="form.selectedDate && form.timeSlot" class="mb-10 text-center animate-fade-in-up">
          <p class="text-ash text-[9px] tracking-[0.3em] uppercase mb-2">Summary</p>
          <p class="text-hinoki-gold font-shippori text-xl">
            {{ formattedDate }} <span class="mx-3 opacity-20">|</span> {{ form.timeSlot }}
          </p>
        </div>

        <button @click="handleSubmit" class="submit-btn group" :disabled="isSubmitting">
          <div
            v-if="isSubmitting"
            class="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
          >
            <div class="ripple-wave"></div>
            <div class="ripple-wave delay-700"></div>
          </div>
          <span class="relative z-10" :class="{ 'opacity-50': isSubmitting }">
            {{ isSubmitting ? 'PREPARING RITUAL' : 'CONFIRM RITUAL' }}
          </span>
        </button>
      </div>

      <transition name="fade">
        <div
          v-if="isSubmitted"
          class="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <h3 class="text-5xl font-shippori text-hinoki-gold mb-6 italic">Your path is set.</h3>
          <p class="text-washi-cream font-cormorant text-xl opacity-70 mb-10 italic">
            Please hold the stillness until we meet.
          </p>
          <button
            @click="resetForm"
            class="label-ui text-hinoki-gold border-b border-hinoki-gold/20 pb-1 text-[10px] tracking-widest nav-link"
          >
            BACK TO SITE
          </button>
        </div>
      </transition>
    </div>
  </section>
</template>

<style scoped>
/* (สไตล์คงเดิมจากเวอร์ชัน Compact + Ripple ของคุณ) */
.ritual-input {
  @apply w-full bg-transparent border-b border-white/5 py-3 focus:outline-none focus:border-hinoki-gold font-cormorant italic text-xl text-washi-cream transition-all placeholder:text-white/5;
}
.time-btn {
  @apply py-4 border border-white/5 text-ash font-shippori text-[11px] tracking-widest transition-all duration-500 hover:border-hinoki-gold/40;
}
.time-btn.active {
  @apply bg-hinoki-gold text-sumi-black border-hinoki-gold;
}
.calendar-box {
  @apply border border-white/5 p-6 bg-basalt/5;
}
.day-dot {
  @apply w-full h-full flex items-center justify-center text-[10px] font-shippori text-washi-cream transition-all rounded-full;
}
.day-dot:hover:not(:disabled) {
  @apply bg-white/5;
}
.day-dot.selected {
  @apply bg-hinoki-gold text-sumi-black font-bold;
}
.day-dot.full {
  @apply text-red-400/20 cursor-not-allowed;
  text-decoration: line-through;
}
.day-dot.past {
  @apply text-white/5 cursor-not-allowed;
}
.submit-btn {
  @apply relative w-full md:w-[300px] py-6 bg-hinoki-gold text-sumi-black font-shippori text-sm tracking-[0.3em] overflow-hidden transition-all active:scale-95;
}
.ripple-wave {
  @apply absolute rounded-full border border-sumi-black/30;
  width: 5px;
  height: 5px;
  animation: ripple-effect 2s infinite cubic-bezier(0.2, 0.8, 0.2, 1);
}
.delay-700 {
  animation-delay: 0.7s;
}
@keyframes ripple-effect {
  0% {
    transform: scale(0);
    opacity: 0.8;
  }
  100% {
    transform: scale(60);
    opacity: 0;
  }
}
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 1.2s ease-out forwards;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
