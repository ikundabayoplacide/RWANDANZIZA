<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaHorse, FaPaw, FaWater, FaTree, FaCamera } from 'oh-vue-icons/icons/fa'
addIcons(FaHorse, FaPaw, FaWater, FaTree, FaCamera)

const highlights = [
  { icon: 'fa-paw', title: 'Akagera National Park', text: 'Rwanda\'s only savanna park with lions, elephants, and hippos.' },
  { icon: 'fa-horse', title: 'Game Drives', text: 'Exciting safari game drives through the African savanna.' },
  { icon: 'fa-water', title: 'Lake Ihema', text: 'Boat safaris on Lake Ihema to spot hippos and crocodiles.' },
  { icon: 'fa-camera', title: 'Bird Watching', text: 'Over 500 bird species make this a birder\'s paradise.' },
  { icon: 'fa-tree', title: 'Rusumo Falls', text: 'Stunning waterfalls on the Tanzania border.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/hero.png')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Eastern Province</h1>
      <p class="text-green-200 text-lg">Akagera National Park & Wildlife Safari</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-green-800 mb-4">About Eastern Province</h2>
    <p class="text-gray-600 text-lg">
      The Eastern Province is Rwanda's safari destination. Akagera National Park offers the classic
      African savanna experience with the Big Five, while the region's lakes and wetlands provide
      incredible birdwatching opportunities.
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
    <h2 class="text-2xl font-bold mb-4">Plan Your Eastern Province Trip</h2>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Contact Us
    </RouterLink>
  </section>
</template>
