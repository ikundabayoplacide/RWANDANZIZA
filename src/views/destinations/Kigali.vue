<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaCity, FaUtensils, FaLandmark, FaShoppingBag, FaTree } from 'oh-vue-icons/icons/fa'
addIcons(FaCity, FaUtensils, FaLandmark, FaShoppingBag, FaTree)

const highlights = [
  { icon: 'fa-landmark', title: 'Kigali Genocide Memorial', text: 'A powerful memorial honoring the victims of the 1994 genocide.' },
  { icon: 'fa-city', title: 'Kimironko Market', text: 'A vibrant local market full of crafts, food, and culture.' },
  { icon: 'fa-utensils', title: 'Local Cuisine', text: 'Taste authentic Rwandan dishes in the heart of the capital.' },
  { icon: 'fa-shopping-bag', title: 'Nyamirambo', text: 'A lively neighborhood known for its nightlife and street food.' },
  { icon: 'fa-tree', title: 'Nyandungu Eco Park', text: 'A green urban park perfect for relaxation and nature walks.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/hero.png')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Kigali City</h1>
      <p class="text-green-200 text-lg">The Clean & Vibrant Capital of Rwanda</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-green-800 mb-4">About Kigali</h2>
    <p class="text-gray-600 text-lg">
      Kigali is one of Africa's cleanest and most organized cities. Known for its rolling hills,
      friendly people, and rapid development, it serves as the political, economic, and cultural
      heart of Rwanda.
    </p>
  </section>

  <section class="py-12 px-8 bg-green-50">
    <h2 class="text-3xl font-bold text-green-800 text-center mb-10">Top Highlights</h2>
    <div class="flex flex-wrap justify-center gap-6">
      <div v-for="h in highlights" :key="h.title"
        class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon :name="h.icon" class="text-green-700" scale="2.5" /></div>
        <h3 class="font-bold text-green-800 text-lg mb-2">{{ h.title }}</h3>
        <p class="text-gray-500 text-sm">{{ h.text }}</p>
      </div>
    </div>
  </section>

  <section class="bg-yellow-400 text-green-900 text-center py-12 px-6">
    <h2 class="text-2xl font-bold mb-4">Plan Your Kigali Visit</h2>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Contact Us
    </RouterLink>
  </section>
</template>
