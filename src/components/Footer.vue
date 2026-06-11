<template>
  <footer class="bg-slate-900 text-slate-300 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">P</span>
            </div>
            <span class="font-bold text-white text-xl tracking-tight">Phone<span class="text-emerald-400">Zone</span></span>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed">
            Toshkentdagi ishonchli telefon do'koni. Premium sifat, real narxlar va kafolatlangan xizmat.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">Xizmatlar</h3>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/shop" class="hover:text-emerald-400 transition-colors">📱 Telefon sotib olish</RouterLink></li>
            <li><RouterLink to="/repair" class="hover:text-emerald-400 transition-colors">🔧 Ta'mirlash xizmati</RouterLink></li>
            <li><RouterLink to="/sell" class="hover:text-emerald-400 transition-colors">💰 Telefonni sotish</RouterLink></li>
            <li><RouterLink to="/cart" class="hover:text-emerald-400 transition-colors">🛒 Savat</RouterLink></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white font-semibold mb-4">Bog'lanish</h3>
          <ul class="space-y-2 text-sm">
            <li class="flex items-center gap-2">
              <span>📍</span>
              <span>Toshkent, Chilonzor tumani</span>
            </li>
            <li class="flex items-center gap-2">
              <span>📞</span>
              <span>+998 90 123 45 67</span>
            </li>
            <li class="flex items-center gap-2">
              <span>🕐</span>
              <span>Du–Yak: 09:00 – 20:00</span>
            </li>
            <li class="flex items-center gap-2">
              <span>✈️</span>
              <a href="#" class="hover:text-emerald-400 transition-colors">Telegram: @phonezone_uz</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-slate-500">
        <p>© 2024 PhoneZone. Barcha huquqlar himoyalangan.</p>
        <p>Toshkent, O'zbekiston 🇺🇿</p>
      </div>
    </div>
  </footer>
</template>
