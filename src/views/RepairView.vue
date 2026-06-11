<template>
  <div>
    <!-- Hero -->
    <section class="bg-slate-900 text-white py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Professional ta'mirlash</span>
        <h1 class="text-4xl font-extrabold tracking-tight mt-2">30 daqiqada<br />telefon ta'miri</h1>
        <p class="text-slate-300 mt-3 text-lg max-w-xl">
          Malakali ustalar, asl ehtiyot qismlar va 3 oylik kafolat. Toshkentda eng tez xizmat.
        </p>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">

        <!-- Left: Service picker + Calculator -->
        <div>
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Xizmat turini tanlang</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            <button
              v-for="service in repairServices"
              :key="service.id"
              @click="selectedService = service"
              class="p-4 rounded-2xl border-2 text-center transition-all duration-150 cursor-pointer"
              :class="selectedService?.id === service.id
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 hover:border-slate-400 bg-white'"
            >
              <div class="text-3xl mb-1">{{ service.icon }}</div>
              <div class="text-xs font-semibold leading-tight">{{ service.name }}</div>
              <div class="text-xs mt-1 opacity-70">{{ service.time }}</div>
            </button>
          </div>

          <!-- Price calculator -->
          <div v-if="selectedService" class="card p-6">
            <h3 class="font-bold text-slate-900 mb-4">💰 Narx kalkulyatori</h3>
            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Telefon modelini tanlang</label>
              <select v-model="selectedModel" class="input-field">
                <option value="">— Tanlang —</option>
                <option v-for="model in phoneModels" :key="model" :value="model">{{ model }}</option>
              </select>
            </div>
            <div v-if="selectedModel" class="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-slate-600">Xizmat:</span>
                <span class="font-semibold text-slate-900">{{ selectedService.name }}</span>
              </div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-slate-600">Model:</span>
                <span class="font-semibold text-slate-900">{{ selectedModel }}</span>
              </div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-slate-600">Taxminiy vaqt:</span>
                <span class="font-semibold text-slate-900">{{ selectedService.time }}</span>
              </div>
              <div class="border-t border-emerald-200 pt-3 mt-3 flex justify-between items-center">
                <span class="font-bold text-slate-900">Taxminiy narx:</span>
                <span class="text-2xl font-extrabold text-emerald-600">${{ calculatedPrice }}</span>
              </div>
              <p class="text-xs text-slate-400 mt-2">* Aniq narx diagnostika asosida belgilanadi</p>
            </div>
          </div>
        </div>

        <!-- Right: Order form -->
        <div>
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Ariza qoldiring</h2>
          <div class="card p-6">
            <div v-if="submitted" class="text-center py-8">
              <div class="text-6xl mb-4">✅</div>
              <h3 class="text-xl font-bold text-slate-900 mb-2">Ariza qabul qilindi!</h3>
              <p class="text-slate-500 mb-6">Ustamiz 30 daqiqa ichida siz bilan bog'lanadi.</p>
              <button @click="submitted = false" class="btn-primary">Yangi ariza</button>
            </div>
            <div v-else class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Ismingiz *</label>
                <input v-model="form.name" type="text" class="input-field" placeholder="Masalan: Abdulloh" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Telefon raqamingiz *</label>
                <input v-model="form.phone" type="tel" class="input-field" placeholder="+998 90 123 45 67" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Telefon modeli *</label>
                <input v-model="form.model" type="text" class="input-field" placeholder="Masalan: iPhone 14 Pro" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Muammo tavsifi</label>
                <textarea v-model="form.description" rows="3" class="input-field resize-none"
                  placeholder="Muammoni qisqacha yozing..."></textarea>
              </div>
              <div v-if="formError" class="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2">
                {{ formError }}
              </div>
              <button @click="submitForm" class="btn-accent w-full text-base py-3.5">
                🔧 Usta bilan bog'lanish
              </button>
            </div>
          </div>

          <!-- Guarantees -->
          <div class="mt-6 grid grid-cols-2 gap-3">
            <div class="bg-slate-50 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">🛡️</div>
              <div class="text-xs font-semibold text-slate-900">3 oy kafolat</div>
              <div class="text-xs text-slate-500">Ta'mirlangan qurilma uchun</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">⚡</div>
              <div class="text-xs font-semibold text-slate-900">Tezyorar xizmat</div>
              <div class="text-xs text-slate-500">30 daqiqadan boshlab</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">🔩</div>
              <div class="text-xs font-semibold text-slate-900">Asl ehtiyot qism</div>
              <div class="text-xs text-slate-500">Faqat original qismlar</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">💳</div>
              <div class="text-xs font-semibold text-slate-900">Naqd va karta</div>
              <div class="text-xs text-slate-500">Qulay to'lov usullari</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { repairServices, brandMultipliers } from '@/data/phones'

const selectedService = ref(null)
const selectedModel = ref('')
const submitted = ref(false)
const formError = ref('')

const form = ref({ name: '', phone: '', model: '', description: '' })

const phoneModels = Object.keys(brandMultipliers)

const calculatedPrice = computed(() => {
  if (!selectedService.value || !selectedModel.value) return 0
  const mult = brandMultipliers[selectedModel.value] || 1.0
  return Math.round(selectedService.value.basePrice * mult)
})

function submitForm() {
  formError.value = ''
  if (!form.value.name.trim()) { formError.value = 'Ismingizni kiriting'; return }
  if (!form.value.phone.trim()) { formError.value = 'Telefon raqamingizni kiriting'; return }
  if (!form.value.model.trim()) { formError.value = 'Telefon modelini kiriting'; return }
  submitted.value = true
  form.value = { name: '', phone: '', model: '', description: '' }
}
</script>
