import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ShopView from '../views/ShopView.vue'
import RepairView from '../views/RepairView.vue'
import SellView from '../views/SellView.vue'
import CartView from '../views/CartView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/shop', name: 'shop', component: ShopView },
    { path: '/repair', name: 'repair', component: RepairView },
    { path: '/sell', name: 'sell', component: SellView },
    { path: '/cart', name: 'cart', component: CartView },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
