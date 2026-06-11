<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <Toast :message="toastMsg" :show="showToast" />

    <!-- Header -->
    <div class="mb-8">
      <h1 class="section-title">Telefon katalogi</h1>
      <p class="section-subtitle">{{ filteredPhones.length }} ta model mavjud</p>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-3 mb-8 p-4 bg-slate-50 rounded-2xl">
      <div class="flex flex-wrap gap-2 items-center">
        <span class="text-sm font-semibold text-slate-600 mr-1">Brend:</span>
        <button
          v-for="brand in brands"
          :key="brand"
          @click="activeBrand = brand"
          class="filter-btn"
          :class="activeBrand === brand ? 'filter-btn-active' : ''"
        >{{ brand }}</button>
      </div>
      <div class="w-full sm:w-px sm:h-auto h-px bg-slate-200 my-1 sm:my-0"></div>
      <div class="flex flex-wrap gap-2 items-center">
        <span class="text-sm font-semibold text-slate-600 mr-1">Holat:</span>
        <button
          v-for="status in statuses"
          :key="status"
          @click="activeStatus = status"
          class="filter-btn"
          :class="activeStatus === status ? 'filter-btn-active' : ''"
        >{{ status }}</button>
      </div>
    </div>

    <!-- Grid -->
    <div v-if="filteredPhones.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <PhoneCard
        v-for="phone in filteredPhones"
        :key="phone.id"
        :phone="phone"
        @add-to-cart="handleAddToCart"
      />
    </div>

    <!-- Empty state -->
    <div v-else class="text-center py-20">
      <div class="text-6xl mb-4">🔍</div>
      <h3 class="text-xl font-bold text-slate-900 mb-2">Hech narsa topilmadi</h3>
      <p class="text-slate-500 mb-6">Ushbu filtr bo'yicha mahsulot mavjud emas</p>
      <button @click="resetFilters" class="btn-primary">Filtrni tozalash</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { phones } from '@/data/phones'
import { useCartStore } from '@/stores/cart'
import PhoneCard from '@/components/PhoneCard.vue'
import Toast from '@/components/Toast.vue'

const cartStore = useCartStore()
const brands = ['Barchasi', 'Apple', 'Samsung', 'Xiaomi']
const statuses = ['Barchasi', 'Yangi', 'B/U']
const activeBrand = ref('Barchasi')
const activeStatus = ref('Barchasi')
const showToast = ref(false)
const toastMsg = ref('')

const filteredPhones = computed(() => {
  return phones.filter(p => {
    const brandOk = activeBrand.value === 'Barchasi' || p.brand === activeBrand.value
    const statusOk = activeStatus.value === 'Barchasi' || p.status === activeStatus.value
    return brandOk && statusOk
  })
})

function resetFilters() {
  activeBrand.value = 'Barchasi'
  activeStatus.value = 'Barchasi'
}

function handleAddToCart(phone) {
  cartStore.addItem(phone)
  toastMsg.value = `${phone.name} savatga qo'shildi ✓`
  showToast.value = false
  setTimeout(() => showToast.value = true, 10)
}
</script>

<style scoped>
.filter-btn {
  @apply px-4 py-1.5 text-sm font-medium rounded-full border border-slate-200 text-slate-600 bg-white hover:border-slate-400 transition-all duration-150 cursor-pointer;
}
.filter-btn-active {
  @apply bg-slate-900 text-white border-slate-900;
}
</style>
