<template>
  <div>
    <!-- Hero -->
    <section class="bg-amber-50 border-b border-amber-100 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-amber-600 text-sm font-semibold tracking-widest uppercase">Tez va oson</span>
        <h1 class="text-4xl font-extrabold tracking-tight text-slate-900 mt-2">
          Eski telefoningizni soting
        </h1>
        <p class="text-slate-600 mt-3 text-lg max-w-xl">
          Bepul e'lon bering. 24 soat ichida administrator siz bilan bog'lanadi. Pulni tez oling.
        </p>
      </div>
    </section>

    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <!-- Success -->
      <div v-if="submitted" class="text-center py-16 card p-8">
        <div class="text-7xl mb-4">🎉</div>
        <h2 class="text-2xl font-bold text-slate-900 mb-3">E'lon qabul qilindi!</h2>
        <p class="text-slate-500 mb-2">E'loningiz administrator tomonidan tekshirilgandan so'ng katalogga qo'shiladi.</p>
        <p class="text-slate-500 mb-8">Siz bilan <strong>24 soat</strong> ichida bog'lanamiz.</p>
        <button @click="submitted = false" class="btn-primary">Yana e'lon berish</button>
      </div>

      <!-- Form -->
      <div v-else class="card p-8">
        <h2 class="text-xl font-bold text-slate-900 mb-6">📋 Telefon ma'lumotlari</h2>

        <div class="space-y-5">
          <!-- Model -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">Telefon modeli *</label>
              <input v-model="form.model" type="text" class="input-field" placeholder="iPhone 13 Pro" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">Rangi *</label>
              <input v-model="form.color" type="text" class="input-field" placeholder="Qora, Oq, Ko'k..." />
            </div>
          </div>

          <!-- Memory & Brand -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">Brend *</label>
              <select v-model="form.brand" class="input-field">
                <option value="">— Tanlang —</option>
                <option>Apple</option>
                <option>Samsung</option>
                <option>Xiaomi</option>
                <option>Huawei</option>
                <option>Oppo</option>
                <option>Boshqa</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1.5">Xotira hajmi</label>
              <select v-model="form.memory" class="input-field">
                <option value="">— Tanlang —</option>
                <option>64GB</option>
                <option>128GB</option>
                <option>256GB</option>
                <option>512GB</option>
                <option>1TB</option>
              </select>
            </div>
          </div>

          <!-- Condition rating -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">
              Holati * — <span class="text-emerald-600 font-bold">{{ form.condition }}/10</span>
            </label>
            <div class="flex gap-1.5">
              <button
                v-for="n in 10"
                :key="n"
                @click="form.condition = n"
                class="flex-1 h-9 rounded-lg text-sm font-semibold transition-all duration-100 cursor-pointer"
                :class="n <= form.condition
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'"
              >
                {{ n }}
              </button>
            </div>
            <div class="flex justify-between text-xs text-slate-400 mt-1 px-0.5">
              <span>Juda yomon</span>
              <span>Ideal</span>
            </div>
          </div>

          <!-- Price -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">So'ralayotgan narx *</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
              <input v-model="form.price" type="number" min="0" class="input-field pl-8" placeholder="350" />
            </div>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Qo'shimcha ma'lumot</label>
            <textarea v-model="form.description" rows="3" class="input-field resize-none"
              placeholder="Batareya holati, qutisi bormi, aksessuarlar..."></textarea>
          </div>

          <!-- Photo upload mock -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Rasmlar</label>
            <div
              class="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-emerald-300 transition-colors cursor-pointer bg-slate-50"
              @click="triggerFileInput"
            >
              <div class="text-4xl mb-2">📸</div>
              <p class="text-sm font-medium text-slate-700">Rasm qo'shish uchun bosing</p>
              <p class="text-xs text-slate-400 mt-1">JPG, PNG — max 5MB, 4 tagacha</p>
              <input ref="fileInput" type="file" multiple accept="image/*" class="hidden" @change="handleFileChange" />
            </div>
            <div v-if="uploadedFiles.length > 0" class="flex flex-wrap gap-2 mt-3">
              <span
                v-for="(f, i) in uploadedFiles"
                :key="i"
                class="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1"
              >
                📎 {{ f }}
                <button @click="uploadedFiles.splice(i,1)" class="ml-1 text-red-400 hover:text-red-600">×</button>
              </span>
            </div>
          </div>

          <!-- Seller info -->
          <div class="border-t border-slate-100 pt-5">
            <h3 class="font-semibold text-slate-900 mb-4">📞 Bog'lanish ma'lumotlari</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Ismingiz *</label>
                <input v-model="form.sellerName" type="text" class="input-field" placeholder="Sardor" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1.5">Telefon raqam *</label>
                <input v-model="form.sellerPhone" type="tel" class="input-field" placeholder="+998 90 000 00 00" />
              </div>
            </div>
          </div>

          <!-- Notice -->
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <span class="text-xl">ℹ️</span>
            <p class="text-sm text-amber-800">
              E'loningiz <strong>administrator tomonidan tekshirilgandan so'ng</strong> katalogga qo'shiladi.
              Tekshiruv vaqti — 24 soat ichida. Siz bilan bog'lanamiz.
            </p>
          </div>

          <!-- Error -->
          <div v-if="formError" class="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-2">
            {{ formError }}
          </div>

          <button @click="submitForm" class="btn-accent w-full text-base py-4">
            📤 E'lonni yuborish
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const submitted = ref(false)
const formError = ref('')
const fileInput = ref(null)
const uploadedFiles = ref([])

const form = ref({
  model: '', color: '', brand: '', memory: '',
  condition: 7, price: '', description: '',
  sellerName: '', sellerPhone: ''
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileChange(e) {
  const files = Array.from(e.target.files).slice(0, 4)
  uploadedFiles.value = files.map(f => f.name)
}

function submitForm() {
  formError.value = ''
  if (!form.value.model.trim()) { formError.value = 'Telefon modelini kiriting'; return }
  if (!form.value.brand) { formError.value = 'Brendni tanlang'; return }
  if (!form.value.price) { formError.value = 'Narxni kiriting'; return }
  if (!form.value.sellerName.trim()) { formError.value = 'Ismingizni kiriting'; return }
  if (!form.value.sellerPhone.trim()) { formError.value = 'Telefon raqamingizni kiriting'; return }
  submitted.value = true
  form.value = { model: '', color: '', brand: '', memory: '', condition: 7, price: '', description: '', sellerName: '', sellerPhone: '' }
  uploadedFiles.value = []
}
</script>
