<script setup>
import { ref } from 'vue'
import { OhVueIcon as VIcon, addIcons } from 'oh-vue-icons'
import { FaLeaf, FaUsers, FaStar, FaHeart, FaGlobeAfrica, FaHandshake, FaUserTie, FaUserAlt } from 'oh-vue-icons/icons/fa'

addIcons(FaLeaf, FaUsers, FaStar, FaHeart, FaGlobeAfrica, FaHandshake, FaUserTie, FaUserAlt)

const stats = ref([
  { number: '1000+', label: 'Happy Tourists' },
  { number: '5', label: 'Provinces Covered' },
  { number: '10+', label: 'Years Experience' },
  { number: '50+', label: 'Tour Packages' },
])

const team = ref([
  { name: 'Alice Uwase', role: 'Tour Guide', icon: 'fa-user-alt' },
  { name: 'Jean Pierre', role: 'Travel Planner', icon: 'fa-user-tie' },
  { name: 'Grace Mutoni', role: 'Customer Support', icon: 'fa-user-alt' },
])

const values = ref([
  { icon: 'fa-leaf', title: 'Eco-Friendly', text: 'We care about Rwanda\'s nature and promote sustainable tourism.' },
  { icon: 'fa-users', title: 'Community First', text: 'We support local communities and businesses in every province.' },
  { icon: 'fa-heart', title: 'Passion', text: 'We are passionate about sharing Rwanda\'s beauty with the world.' },
  { icon: 'fa-handshake', title: 'Trust', text: 'We build lasting relationships with our clients and partners.' },
  { icon: 'fa-star', title: 'Quality', text: 'We deliver top-quality experiences that exceed expectations.' },
  { icon: 'fa-globe-africa', title: 'Local Expertise', text: 'Born and raised in Rwanda, we know every corner of this land.' },
])
</script>

<template>

  <!-- Hero Section -->
  <section class="bg-green-800/40 text-white text-center py-20 px-6"
  style="background-image: url('/src/assets/images/lake-kivu.jpg');"
  >
    <h1 class="text-4xl font-bold mb-4 text-green-600">About Us</h1>
    <p class="text-green-800 text-lg max-w-xl mx-auto">
      We are a passionate team dedicated to showing you the best of Rwanda —
      from its misty volcanoes to its warm-hearted people.
    </p>
  </section>

  <!-- Story Section -->
  <section class="py-16 px-8 bg-white">
    <div class="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
      <div class="flex-1 text-center md:text-left">
        <h2 class="text-3xl font-bold text-green-800 mb-4">Our Story</h2>
        <p class="text-gray-600 text-lg mb-4">
          Founded in 2014, Rwanda Tours was born out of a deep love for this incredible country.
          We started as a small group of local guides who wanted to share Rwanda's hidden gems
          with the world.
        </p>
        <p class="text-gray-600 text-lg">
          Today, we have grown into a full-service travel company, helping thousands of visitors
          discover the magic of Rwanda every year.
        </p>
      </div>
      <div class="flex-1 bg-green-50 rounded-lg p-8 text-center">
        <div class="text-6xl mb-4">🌍</div>
        <p class="text-green-800 font-semibold text-xl">"Rwanda — The Land of a Thousand Hills"</p>
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="bg-green-700 text-white py-12 px-8">
    <div class="flex flex-wrap justify-center gap-10 text-center">
      <div v-for="stat in stats" :key="stat.label">
        <p class="text-4xl font-bold">{{ stat.number }}</p>
        <p class="text-green-200 mt-1">{{ stat.label }}</p>
      </div>
    </div>
  </section>

  <!-- Values Section -->
  <section class="py-16 px-8 bg-green-50">
    <h2 class="text-3xl font-bold text-green-800 text-center mb-10">Our Values</h2>
    <div class="flex flex-wrap justify-center gap-6">
      <div
        v-for="value in values"
        :key="value.title"
        class="bg-white rounded shadow p-6 text-center w-64 hover:shadow-lg"
      >
        <div class="flex justify-center mb-3">
          <VIcon :name="value.icon" class="text-green-700" scale="2.5" />
        </div>
        <h3 class="font-bold text-green-800 text-lg mb-2">{{ value.title }}</h3>
        <p class="text-gray-500 text-sm">{{ value.text }}</p>
      </div>
    </div>
  </section>

  <!-- Team Section -->
  <section class="py-16 px-8 bg-white text-center">
    <h2 class="text-3xl font-bold text-green-800 mb-10">Meet Our Team</h2>
    <div class="flex flex-wrap justify-center gap-8">
      <div
        v-for="member in team"
        :key="member.name"
        class="bg-green-50 rounded-lg p-8 w-56 hover:shadow-lg"
      >
        <div class="flex justify-center mb-4"><VIcon :name="member.icon" class="text-green-700" scale="3" /></div>
        <h3 class="font-bold text-green-800 text-lg">{{ member.name }}</h3>
        <p class="text-gray-500 text-sm mt-1">{{ member.role }}</p>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="bg-yellow-400 text-green-900 text-center py-14 px-6">
    <h2 class="text-3xl font-bold mb-4">Ready to Explore Rwanda?</h2>
    <p class="text-lg mb-6">Let us plan your perfect trip today.</p>
    <RouterLink
      to="/destinations/kigali"
      class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700"
    >
      Get Started
    </RouterLink>
  </section>

</template>
