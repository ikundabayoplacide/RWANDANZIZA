<script setup>
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import {
  FaCity, FaMountain, FaWater, FaHorse, FaLeaf,
  FaMapMarkedAlt, FaPaw, FaHotel
} from 'oh-vue-icons/icons/fa'

addIcons(FaCity, FaMountain, FaWater, FaHorse, FaLeaf, FaMapMarkedAlt, FaPaw, FaHotel)
</script>

<template>

  <!-- Hero Section -->
  <section
    class="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/sos1.jpg')"
  >
    <div class="bg-black/40 bg-opacity-50 absolute inset-0">
    </div>
    <div class="relative text-center px-4">
      <h1 class="text-5xl font-bold mb-4">Welcome to Rwanda</h1>
      <p class="text-xl mb-8 text-green-200">The Land of a Thousand Hills</p>
      <RouterLink to="/destinations/kigali" class="bg-yellow-400 text-green-900 font-bold px-6 py-3 rounded hover:bg-yellow-300">
        Explore Now
      </RouterLink>
    </div>
  </section>

  <!-- About Section -->
  <section class="py-16 px-8 bg-white text-center">
    <h2 class="text-3xl font-bold text-green-800 mb-4">Why Visit Rwanda?</h2>
    <p class="text-gray-600 max-w-2xl mx-auto text-lg">
      Rwanda is a beautiful country in East Africa known for its stunning landscapes,
      mountain gorillas, vibrant culture, and warm hospitality. Come and experience it yourself.
    </p>
  </section>

  <!-- Destinations Section -->
  <section class="py-16 px-8 bg-green-50">
    <h2 class="text-3xl font-bold text-green-800 text-center mb-10">Top Destinations</h2>
    <div class="flex flex-wrap justify-center gap-6">

      <div class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon name="fa-city" class="text-green-700" scale="2.5" /></div>
        <h3 class="text-xl font-bold text-green-800 mb-2">Kigali City</h3>
        <p class="text-gray-500 text-sm mb-4">The clean and vibrant capital of Rwanda.</p>
        <RouterLink to="/destinations/kigali" class="text-green-700 font-semibold hover:text-yellow-500">Learn More →</RouterLink>
      </div>

      <div class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon name="fa-mountain" class="text-green-700" scale="2.5" /></div>
        <h3 class="text-xl font-bold text-green-800 mb-2">Northern Province</h3>
        <p class="text-gray-500 text-sm mb-4">Home to Volcanoes National Park and gorillas.</p>
        <RouterLink to="/destinations/northern" class="text-green-700 font-semibold hover:text-yellow-500">Learn More →</RouterLink>
      </div>

      <div class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon name="fa-water" class="text-green-700" scale="2.5" /></div>
        <h3 class="text-xl font-bold text-green-800 mb-2">Western Province</h3>
        <p class="text-gray-500 text-sm mb-4">Beautiful Lake Kivu and Nyungwe Forest.</p>
        <RouterLink to="/destinations/western" class="text-green-700 font-semibold hover:text-yellow-500">Learn More →</RouterLink>
      </div>

      <div class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon name="fa-horse" class="text-green-700" scale="2.5" /></div>
        <h3 class="text-xl font-bold text-green-800 mb-2">Eastern Province</h3>
        <p class="text-gray-500 text-sm mb-4">Akagera National Park with amazing wildlife.</p>
        <RouterLink to="/destinations/eastern" class="text-green-700 font-semibold hover:text-yellow-500">Learn More →</RouterLink>
      </div>

      <div class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg">
        <div class="flex justify-center mb-3"><VIcon name="fa-leaf" class="text-green-700" scale="2.5" /></div>
        <h3 class="text-xl font-bold text-green-800 mb-2">Southern Province</h3>
        <p class="text-gray-500 text-sm mb-4">Rich culture and the Nyanza Royal Palace.</p>
        <RouterLink to="/destinations/southern" class="text-green-700 font-semibold hover:text-yellow-500">Learn More →</RouterLink>
      </div>

    </div>
  </section>

  <!-- Services Section -->
  <section class="py-16 px-8 bg-white text-center">
    <h2 class="text-3xl font-bold text-green-800 mb-10">Our Services</h2>
    <div class="flex flex-wrap justify-center gap-6">

      <div class="p-6 border rounded w-64 hover:shadow">
        <div class="flex justify-center mb-3"><VIcon name="fa-map-marked-alt" class="text-green-700" scale="2.5" /></div>
        <h3 class="font-bold text-green-800 text-lg mb-2">Tour Packages</h3>
        <p class="text-gray-500 text-sm">Affordable and exciting tour packages across Rwanda.</p>
      </div>

      <div class="p-6 border rounded w-64 hover:shadow">
        <div class="flex justify-center mb-3"><VIcon name="fa-paw" class="text-green-700" scale="2.5" /></div>
        <h3 class="font-bold text-green-800 text-lg mb-2">Gorilla Trekking</h3>
        <p class="text-gray-500 text-sm">Get up close with mountain gorillas in Volcanoes National Park.</p>
      </div>

      <div class="p-6 border rounded w-64 hover:shadow">
        <div class="flex justify-center mb-3"><VIcon name="fa-hotel" class="text-green-700" scale="2.5" /></div>
        <h3 class="font-bold text-green-800 text-lg mb-2">Hotel Booking</h3>
        <p class="text-gray-500 text-sm">Find the best hotels and lodges for your stay in Rwanda.</p>
      </div>

    </div>
  </section>

</template>
