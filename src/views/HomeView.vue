<template>
  <div>
    <Toast :message="toastMsg" :show="showToast" />

    <!-- Hero -->
    <section class="relative overflow-hidden bg-slate-900 text-white">
      <div class="absolute inset-0 opacity-20"
        style="background: radial-gradient(ellipse at 70% 50%, #10b981 0%, transparent 60%);">
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
        <div class="max-w-xl">
          <span class="inline-block text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Toshkentning #1 telefon do'koni
          </span>
          <h1 class="text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Telefoningizni<br />
            <span class="text-emerald-400">yangilang</span> yoki<br />
            tuzating
          </h1>
          <p class="mt-5 text-slate-300 text-lg leading-relaxed">
            100+ model — yangi va ishlatilgan. 30 daqiqada ta'mirlash. 1 yillik rasmiy kafolat.
          </p>
          <div class="flex flex-wrap gap-3 mt-8">
            <RouterLink to="/shop" class="btn-accent text-base px-8 py-3.5">
              📱 Telefonlar ko'rish
            </RouterLink>
            <RouterLink to="/repair" class="btn-secondary border-white text-white hover:bg-white hover:text-slate-900 text-base px-8 py-3.5">
              🔧 Ta'mirlatish
            </RouterLink>
          </div>
          <div class="flex gap-6 mt-10">
            <div>
              <div class="text-2xl font-bold text-emerald-400">500+</div>
              <div class="text-sm text-slate-400">Mamnun mijoz</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-emerald-400">100+</div>
              <div class="text-sm text-slate-400">Telefon modeli</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-emerald-400">1 yil</div>
              <div class="text-sm text-slate-400">Kafolat</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="section-title">Bizning xizmatlar</h2>
          <p class="section-subtitle">Barcha telefon ehtiyojlaringiz — bir joyda</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RouterLink to="/shop" class="card p-8 text-center hover:border-emerald-200 group block">
            <div class="text-5xl mb-4">📱</div>
            <h3 class="font-bold text-xl text-slate-900 mb-2">Telefon sotib olish</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Apple, Samsung, Xiaomi va boshqa brendlarning yangi va ishlatilgan modellari. Kafolat bilan.
            </p>
            <span class="inline-block mt-4 text-emerald-500 font-medium text-sm group-hover:underline">
              Katalogga o'tish →
            </span>
          </RouterLink>
          <RouterLink to="/repair" class="card p-8 text-center hover:border-emerald-200 group block">
            <div class="text-5xl mb-4">🔧</div>
            <h3 class="font-bold text-xl text-slate-900 mb-2">Ta'mirlash xizmati</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Ekran, batareya, kamera, suv zarari va boshqa muammolar. 30 daqiqadan 4 soatgacha.
            </p>
            <span class="inline-block mt-4 text-emerald-500 font-medium text-sm group-hover:underline">
              Narxlarni ko'rish →
            </span>
          </RouterLink>
          <RouterLink to="/sell" class="card p-8 text-center hover:border-emerald-200 group block">
            <div class="text-5xl mb-4">💰</div>
            <h3 class="font-bold text-xl text-slate-900 mb-2">Telefonni sotish</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Eski telefoningizni tez va qulay tarzda sotig. Bepul e'lon — 24 soat ichida javob.
            </p>
            <span class="inline-block mt-4 text-emerald-500 font-medium text-sm group-hover:underline">
              E'lon berish →
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured phones -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-10">
          <div>
            <h2 class="section-title">Mashhur modellar</h2>
            <p class="section-subtitle">Eng ko'p sotilayotgan telefonlar</p>
          </div>
          <RouterLink to="/shop" class="text-emerald-500 font-medium text-sm hover:underline hidden sm:block">
            Barchasini ko'rish →
          </RouterLink>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <PhoneCard
            v-for="phone in featuredPhones"
            :key="phone.id"
            :phone="phone"
            @add-to-cart="handleAddToCart"
          />
        </div>
        <div class="text-center mt-8 sm:hidden">
          <RouterLink to="/shop" class="btn-secondary px-8">
            Barchasini ko'rish
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Why us -->
    <section class="py-16 bg-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold tracking-tight">Nima uchun PhoneZone?</h2>
          <p class="text-slate-400 mt-2">Har bir mijozimiz uchun eng yaxshi xizmat</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div v-for="feat in features" :key="feat.title" class="p-5">
            <div class="text-4xl mb-3">{{ feat.icon }}</div>
            <h4 class="font-semibold text-white text-sm">{{ feat.title }}</h4>
            <p class="text-slate-400 text-xs mt-1 leading-relaxed">{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { phones } from '@/data/phones'
import { useCartStore } from '@/stores/cart'
import PhoneCard from '@/components/PhoneCard.vue'
import Toast from '@/components/Toast.vue'

const cartStore = useCartStore()
const featuredPhones = phones.slice(0, 4)
const showToast = ref(false)
const toastMsg = ref('')

function handleAddToCart(phone) {
  cartStore.addItem(phone)
  toastMsg.value = `${phone.name} savatga qo'shildi`
  showToast.value = false
  setTimeout(() => showToast.value = true, 10)
}

const features = [
  { icon: '✅', title: '1 yillik kafolat', desc: 'Barcha yangi telefonlarga rasmiy kafolat' },
  { icon: '⚡', title: 'Tezyorar ta\'mirlash', desc: '30 daqiqadan 4 soatgacha ta\'mir' },
  { icon: '🔒', title: 'Ishonchli manbalar', desc: 'Faqat asl va tekshirilgan telefonlar' },
  { icon: '💬', title: 'Bepul maslahat', desc: '7/24 Telegram orqali javob beramiz' },
]
</script>
