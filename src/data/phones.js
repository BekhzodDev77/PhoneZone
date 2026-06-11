export const phones = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    brand: "Apple",
    memory: "256GB",
    status: "Yangi",
    price: "$1,099",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1694825045261-bd7cdc2e0a3c?w=500&auto=format&fit=crop&q=80",
    color: "Natural Titanium",
    description: "A17 Pro chip, 48MP kamera, USB-C, ProMotion display"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    memory: "512GB",
    status: "Yangi",
    price: "$950",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1707412911484-7b0440f2530e?w=500&auto=format&fit=crop&q=80",
    color: "Titanium Black",
    description: "Snapdragon 8 Gen 3, 200MP kamera, S Pen kiradi"
  },
  {
    id: 3,
    name: "iPhone 14",
    brand: "Apple",
    memory: "128GB",
    status: "B/U",
    price: "$580",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?w=500&auto=format&fit=crop&q=80",
    color: "Midnight",
    description: "A15 Bionic chip, 12MP kamera, zo'r holat — 90% batareya"
  },
  {
    id: 4,
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    memory: "512GB",
    status: "Yangi",
    price: "$720",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80",
    color: "White",
    description: "Leica kamera, Snapdragon 8 Gen 3, 90W tez zaryadlash"
  },
  {
    id: 5,
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    memory: "256GB",
    status: "Yangi",
    price: "$380",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&auto=format&fit=crop&q=80",
    color: "Iceblue",
    description: "Exynos 1480, 50MP kamera, 5000mAh batareya"
  },
  {
    id: 6,
    name: "iPhone 13",
    brand: "Apple",
    memory: "128GB",
    status: "B/U",
    price: "$450",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&auto=format&fit=crop&q=80",
    color: "Pink",
    description: "A15 Bionic, 12MP kamera, ideal holat — original batareya"
  },
  {
    id: 7,
    name: "Xiaomi Redmi Note 13 Pro",
    brand: "Xiaomi",
    memory: "256GB",
    status: "Yangi",
    price: "$280",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80",
    color: "Midnight Black",
    description: "200MP kamera, 5100mAh, AMOLED 120Hz display"
  },
  {
    id: 8,
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    memory: "256GB",
    status: "B/U",
    price: "$520",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1688426527849-e1dab2893f11?w=500&auto=format&fit=crop&q=80",
    color: "Phantom Black",
    description: "Snapdragon 8 Gen 2, 50MP kamera, 95% batareya"
  }
]

export const repairServices = [
  { id: 1, name: "Ekran almashtirish", icon: "🖥️", basePrice: 80, time: "1-2 soat" },
  { id: 2, name: "Batareya almashtirish", icon: "🔋", basePrice: 40, time: "30 daqiqa" },
  { id: 3, name: "Suv zarari ta'miri", icon: "💧", basePrice: 60, time: "2-4 soat" },
  { id: 4, name: "Kamera ta'miri", icon: "📷", basePrice: 70, time: "1-2 soat" },
  { id: 5, name: "Zaryadlash portini ta'mirlash", icon: "⚡", basePrice: 35, time: "30 daqiqa" },
  { id: 6, name: "Korpus almashtirish", icon: "🔧", basePrice: 50, time: "1-3 soat" },
]

export const brandMultipliers = {
  "iPhone 15 Pro": 2.5,
  "iPhone 15": 2.2,
  "iPhone 14": 1.8,
  "iPhone 13": 1.5,
  "iPhone 12": 1.2,
  "Samsung Galaxy S24": 2.0,
  "Samsung Galaxy S23": 1.7,
  "Samsung Galaxy A55": 1.2,
  "Xiaomi 14": 1.4,
  "Xiaomi Redmi Note 13": 1.0,
  "Boshqa model": 1.0,
}
