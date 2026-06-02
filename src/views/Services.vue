<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaMapMarkedAlt, FaPaw, FaHotel, FaCar, FaCamera, FaUtensils } from 'oh-vue-icons/icons/fa'
addIcons(FaMapMarkedAlt, FaPaw, FaHotel, FaCar, FaCamera, FaUtensils)

const services = [
  { icon: 'fa-map-marked-alt', title: 'Tour Packages', text: 'Affordable and exciting tour packages across all provinces of Rwanda tailored to your needs.' },
  { icon: 'fa-paw', title: 'Gorilla Trekking', text: 'Get up close with mountain gorillas in Volcanoes National Park with expert guides.' },
  { icon: 'fa-hotel', title: 'Hotel Booking', text: 'Find the best hotels and lodges for your stay, from budget to luxury.' },
  { icon: 'fa-car', title: 'Airport Transfers', text: 'Comfortable and reliable airport pickup and drop-off services.' },
  { icon: 'fa-camera', title: 'Photography Tours', text: 'Guided photography tours to capture Rwanda\'s most stunning landscapes.' },
  { icon: 'fa-utensils', title: 'Food & Culture Tours', text: 'Explore Rwanda\'s rich culinary traditions and cultural heritage.' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/sos1.jpg')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Our Services</h1>
      <p class="text-green-200 text-lg">Everything You Need for the Perfect Rwanda Trip</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-green-50">
    <h2 class="text-3xl font-bold text-green-800 text-center mb-10">What We Offer</h2>
    <div class="flex flex-wrap justify-center gap-6">
      <div v-for="s in services" :key="s.title"
        class="bg-white rounded shadow p-6 text-center w-72 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon :name="s.icon" class="text-green-700" scale="2.5" /></div>
        <h3 class="font-bold text-green-800 text-lg mb-2">{{ s.title }}</h3>
        <p class="text-gray-500 text-sm">{{ s.text }}</p>
      </div>
    </div>
  </section>

  <section class="bg-yellow-400 text-green-900 text-center py-12 px-6">
    <h2 class="text-2xl font-bold mb-4">Ready to Book?</h2>
    <p class="mb-6 text-lg">Contact us today and let us plan your perfect Rwanda adventure.</p>
    <RouterLink to="/contacts" class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700">
      Get in Touch
    </RouterLink>
  </section>
</template>
