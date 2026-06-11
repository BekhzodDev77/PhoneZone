<template>
  <div class="card overflow-hidden group">
    <div class="relative overflow-hidden bg-slate-50 aspect-square">
      <img
        :src="phone.image"
        :alt="phone.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
        @error="handleImgError"
      />
      <span
        class="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full"
        :class="phone.status === 'Yangi' ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'"
      >
        {{ phone.status }}
      </span>
    </div>
    <div class="p-4">
      <p class="text-xs text-slate-400 font-medium uppercase tracking-wider">{{ phone.brand }}</p>
      <h3 class="font-bold text-slate-900 text-base mt-0.5 truncate">{{ phone.name }}</h3>
      <p class="text-xs text-slate-500 mt-1">{{ phone.memory }} · {{ phone.color }}</p>
      <div class="flex items-center justify-between mt-3">
        <span class="text-xl font-bold text-emerald-600">{{ phone.price }}</span>
        <button @click="$emit('add-to-cart', phone)" class="btn-primary text-sm px-4 py-2 rounded-lg">
          + Savat
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ phone: Object })
defineEmits(['add-to-cart'])

function handleImgError(e) {
  e.target.src = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80'
}
</script>
