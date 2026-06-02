<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaMountain, FaPaw, FaTree, FaCamera, FaHiking } from 'oh-vue-icons/icons/fa'
addIcons(FaMountain, FaPaw, FaTree, FaCamera, FaHiking)

const highlights = [
  { icon: 'fa-paw', title: 'Gorilla Trekking', text: 'Trek through Volcanoes National Park to see mountain gorillas up close.' },
  { icon: 'fa-mountain', title: 'Volcanoes National Park', text: 'Home to five volcanoes and breathtaking landscapes.' },
  { icon: 'fa-hiking', title: 'Mount Karisimbi', text: 'Hike to the highest peak in Rwanda at 4,507m.' },
  { icon: 'fa-tree', title: 'Bamboo Forest', text: 'Walk through dense bamboo forests teeming with wildlife.' },
  { icon: 'fa-camera', title: 'Golden Monkeys', text: 'Spot the rare and playful golden monkeys in their natural habitat.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/sos1.jpg')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Northern Province</h1>
      <p class="text-green-200 text-lg">Home of Volcanoes & Mountain Gorillas</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-green-800 mb-4">About Northern Province</h2>
    <p class="text-gray-600 text-lg">
      The Northern Province is Rwanda's most dramatic landscape, dominated by the Virunga volcanoes.
      It is world-famous for gorilla trekking and offers some of the most unique wildlife experiences on the continent.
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
    <h2 class="text-2xl font-bold mb-4">Plan Your Northern Province Trip</h2>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Contact Us
    </RouterLink>
  </section>
</template>
