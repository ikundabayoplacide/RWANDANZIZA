<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaWater, FaTree, FaFish, FaShip, FaBinoculars } from 'oh-vue-icons/icons/fa'
addIcons(FaWater, FaTree, FaFish, FaShip, FaBinoculars)

const highlights = [
  { icon: 'fa-water', title: 'Lake Kivu', text: 'One of Africa\'s Great Lakes, perfect for boat trips and relaxation.' },
  { icon: 'fa-tree', title: 'Nyungwe Forest', text: 'Ancient rainforest with chimpanzees and canopy walks.' },
  { icon: 'fa-binoculars', title: 'Chimpanzee Trekking', text: 'Track chimpanzees through the lush Nyungwe Forest.' },
  { icon: 'fa-ship', title: 'Boat Tours', text: 'Explore the islands and shores of beautiful Lake Kivu.' },
  { icon: 'fa-fish', title: 'Fishing Villages', text: 'Visit traditional fishing communities along the lake.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/lake-kivu.jpg')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Western Province</h1>
      <p class="text-green-200 text-lg">Lake Kivu & Nyungwe Forest</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-green-800 mb-4">About Western Province</h2>
    <p class="text-gray-600 text-lg">
      The Western Province is a paradise of water and forest. Lake Kivu stretches along the border
      with the DRC, while Nyungwe Forest National Park offers one of Africa's oldest and most
      biodiverse rainforests.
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
    <h2 class="text-2xl font-bold mb-4">Plan Your Western Province Trip</h2>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Contact Us
    </RouterLink>
  </section>
</template>
