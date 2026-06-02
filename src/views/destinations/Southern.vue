<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaLeaf, FaLandmark, FaDrum, FaTree, FaUsers } from 'oh-vue-icons/icons/fa'
addIcons(FaLeaf, FaLandmark, FaDrum, FaTree, FaUsers)

const highlights = [
  { icon: 'fa-landmark', title: 'Nyanza Royal Palace', text: 'Explore the reconstructed royal palace of the Rwandan kings.' },
  { icon: 'fa-drum', title: 'Cultural Performances', text: 'Experience traditional Intore dance and drumming.' },
  { icon: 'fa-tree', title: 'Huye Museum', text: 'Rwanda\'s national museum showcasing the country\'s rich history.' },
  { icon: 'fa-leaf', title: 'Gisagara Tea Farms', text: 'Visit lush green tea plantations in the rolling hills.' },
  { icon: 'fa-users', title: 'Local Communities', text: 'Engage with warm and welcoming local communities.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/visit.jpg')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Southern Province</h1>
      <p class="text-green-200 text-lg">Rich Culture & Royal Heritage</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-green-800 mb-4">About Southern Province</h2>
    <p class="text-gray-600 text-lg">
      The Southern Province is the cultural heartland of Rwanda. From the ancient royal palace of
      Nyanza to the vibrant traditions of Butare, this region offers a deep dive into Rwandan
      history, art, and community life.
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
    <h2 class="text-2xl font-bold mb-4">Plan Your Southern Province Trip</h2>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Contact Us
    </RouterLink>
  </section>
</template>
