<template>
  <nav class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
            <span class="text-emerald-400 font-bold text-sm">P</span>
          </div>
          <span class="font-bold text-slate-900 text-2xl tracking-tight">Phone<span class="text-emerald-500">Zone</span></span>
        </RouterLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink to="/" class="nav-link" :class="{ 'nav-link-active': $route.path === '/' }">Bosh sahifa</RouterLink>
          <RouterLink to="/shop" class="nav-link" :class="{ 'nav-link-active': $route.path === '/shop' }">Do'kon</RouterLink>
          <RouterLink to="/repair" class="nav-link" :class="{ 'nav-link-active': $route.path === '/repair' }">Ta'mirlash</RouterLink>
          <RouterLink to="/sell" class="nav-link" :class="{ 'nav-link-active': $route.path === '/sell' }">Sotish</RouterLink>
        </div>

        <!-- Cart + Mobile menu -->
        <div class="flex items-center gap-3">
          <RouterLink to="/cart" class="relative p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <svg class="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span v-if="cartStore.totalItems > 0"
              class="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {{ cartStore.totalItems }}
            </span>
          </RouterLink>

          <!-- Mobile hamburger -->
          <button @click="menuOpen = !menuOpen" class="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="menuOpen" class="md:hidden border-t border-slate-100 bg-white px-4 pb-4">
      <div class="flex flex-col gap-1 pt-3">
        <RouterLink to="/" class="mobile-nav-link" @click="menuOpen = false">🏠 Bosh sahifa</RouterLink>
        <RouterLink to="/shop" class="mobile-nav-link" @click="menuOpen = false">📱 Do'kon</RouterLink>
        <RouterLink to="/repair" class="mobile-nav-link" @click="menuOpen = false">🔧 Ta'mirlash</RouterLink>
        <RouterLink to="/sell" class="mobile-nav-link" @click="menuOpen = false">💰 Sotish</RouterLink>
        <RouterLink to="/cart" class="mobile-nav-link" @click="menuOpen = false">🛒 Savat</RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const menuOpen = ref(false)
</script>

<style scoped>
.nav-link {
  @apply px-4 py-2 text-slate-600 font-medium rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-all duration-150 text-sm;
}
.nav-link-active {
  @apply text-slate-900 bg-slate-100;
}
.mobile-nav-link {
  @apply px-4 py-3 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors;
}
</style>
