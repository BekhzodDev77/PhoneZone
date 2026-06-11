<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

    <!-- Empty cart -->
    <div v-if="cartStore.items.length === 0" class="text-center py-24">
      <div class="text-7xl mb-4">🛒</div>
      <h2 class="text-2xl font-bold text-slate-900 mb-3">Savat bo'sh</h2>
      <p class="text-slate-500 mb-8">Telefonlar katalogidan xohlagan modelni tanlang</p>
      <RouterLink to="/shop" class="btn-primary text-base px-8 py-3.5">
        📱 Katalogga o'tish
      </RouterLink>
    </div>

    <!-- Cart with items -->
    <div v-else>
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="section-title">Savat</h1>
          <p class="section-subtitle">{{ cartStore.totalItems }} ta mahsulot</p>
        </div>
        <button @click="cartStore.clearCart()" class="text-sm text-red-500 hover:text-red-700 font-medium">
          🗑️ Barchasini o'chirish
        </button>
      </div>

      <!-- Order success -->
      <div v-if="orderPlaced" class="card p-10 text-center">
        <div class="text-7xl mb-4">🎉</div>
        <h2 class="text-2xl font-bold text-slate-900 mb-3">Buyurtma qabul qilindi!</h2>
        <p class="text-slate-500 mb-2">Siz bilan <strong>1 soat</strong> ichida bog'lanamiz.</p>
        <p class="text-slate-500 mb-8">Telegram: <strong>@phonezone_uz</strong></p>
        <RouterLink to="/shop" class="btn-primary px-8">Xaridni davom ettirish</RouterLink>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Items list -->
        <div class="lg:col-span-2 space-y-4">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="card p-4 flex gap-4 items-center"
          >
            <img
              :src="item.image"
              :alt="item.name"
              class="w-20 h-20 object-cover rounded-xl bg-slate-50 flex-shrink-0"
            />
            <div class="flex-1 min-w-0">
              <p class="text-xs text-slate-400 font-medium uppercase tracking-wide">{{ item.brand }}</p>
              <h3 class="font-bold text-slate-900 truncate">{{ item.name }}</h3>
              <p class="text-xs text-slate-500">{{ item.memory }} · {{ item.status }}</p>
              <p class="text-emerald-600 font-bold mt-1">{{ item.price }}</p>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              <button
                @click="cartStore.decrementQty(item.id)"
                class="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors font-bold"
              >−</button>
              <span class="w-6 text-center font-bold text-slate-900">{{ item.qty }}</span>
              <button
                @click="cartStore.incrementQty(item.id)"
                class="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors font-bold"
              >+</button>
            </div>
            <button
              @click="cartStore.removeItem(item.id)"
              class="ml-2 text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Order summary + form -->
        <div class="space-y-4">
          <!-- Summary -->
          <div class="card p-5">
            <h3 class="font-bold text-slate-900 mb-4">Buyurtma xulosasi</h3>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between text-slate-600">
                <span>Mahsulotlar ({{ cartStore.totalItems }} ta)</span>
                <span>${{ cartStore.totalPrice.toFixed(0) }}</span>
              </div>
              <div class="flex justify-between text-slate-600">
                <span>Yetkazib berish</span>
                <span class="text-emerald-600 font-medium">Bepul</span>
              </div>
            </div>
            <div class="border-t border-slate-100 mt-4 pt-4 flex justify-between">
              <span class="font-bold text-slate-900 text-base">Jami:</span>
              <span class="text-2xl font-extrabold text-emerald-600">${{ cartStore.totalPrice.toFixed(0) }}</span>
            </div>
          </div>

          <!-- Contact form -->
          <div class="card p-5">
            <h3 class="font-bold text-slate-900 mb-4">📞 Bog'lanish</h3>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-medium text-slate-600 mb-1">Ismingiz *</label>
                <input v-model="orderForm.name" type="text" class="input-field text-sm py-2.5" placeholder="Isminigiz" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-600 mb-1">Telefon raqam *</label>
                <input v-model="orderForm.phone" type="tel" class="input-field text-sm py-2.5" placeholder="+998 90 000 00 00" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-600 mb-1">Manzil yoki izoh</label>
                <textarea v-model="orderForm.address" rows="2" class="input-field text-sm py-2.5 resize-none"
                  placeholder="Yetkazish manzili..."></textarea>
              </div>
            </div>
            <div v-if="orderError" class="text-red-500 text-xs bg-red-50 rounded-lg px-3 py-2 mt-3">
              {{ orderError }}
            </div>
            <button @click="placeOrder" class="btn-accent w-full mt-4 py-3.5 text-sm">
              ✅ Buyurtma berish
            </button>
            <p class="text-xs text-slate-400 text-center mt-3">
              Buyurtma berganingizdan so'ng 1 soat ichida qo'ng'iroq qilamiz
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const orderPlaced = ref(false)
const orderError = ref('')
const orderForm = ref({ name: '', phone: '', address: '' })

function placeOrder() {
  orderError.value = ''
  if (!orderForm.value.name.trim()) { orderError.value = 'Ismingizni kiriting'; return }
  if (!orderForm.value.phone.trim()) { orderError.value = 'Telefon raqamingizni kiriting'; return }
  orderPlaced.value = true
  cartStore.clearCart()
  orderForm.value = { name: '', phone: '', address: '' }
}
</script>
