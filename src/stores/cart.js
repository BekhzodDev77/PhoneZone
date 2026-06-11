import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalItems = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const totalPrice = computed(() =>
    items.value.reduce((sum, i) => {
      const price = parseFloat(i.price.replace(/[^0-9.]/g, ''))
      return sum + price * i.qty
    }, 0)
  )

  function addItem(phone) {
    const existing = items.value.find(i => i.id === phone.id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...phone, qty: 1 })
    }
  }

  function removeItem(id) {
    items.value = items.value.filter(i => i.id !== id)
  }

  function incrementQty(id) {
    const item = items.value.find(i => i.id === id)
    if (item) item.qty++
  }

  function decrementQty(id) {
    const item = items.value.find(i => i.id === id)
    if (item && item.qty > 1) {
      item.qty--
    } else {
      removeItem(id)
    }
  }

  function clearCart() {
    items.value = []
  }

  return { items, totalItems, totalPrice, addItem, removeItem, incrementQty, decrementQty, clearCart }
})
