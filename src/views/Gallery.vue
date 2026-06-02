<script setup>
import { ref } from 'vue'

const activeTab = ref('photos')

const photos = [
  { src: '/src/assets/images/hero.png', caption: 'Rwanda Landscape' },
  { src: '/src/assets/images/lake-kivu.jpg', caption: 'Lake Kivu' },
  { src: '/src/assets/images/sos1.jpg', caption: 'Rwanda Nature' },
  { src: '/src/assets/images/visit.jpg', caption: 'Visit Rwanda' },
  { src: '/src/assets/images/logo.png', caption: 'Rwanda Tours' },
]

const videos = [
  { url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Discover Rwanda' },
  { url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Gorilla Trekking Experience' },
  { url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Lake Kivu Tour' },
]
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/lake-kivu.jpg')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Gallery</h1>
      <p class="text-green-200 text-lg">Explore Rwanda Through Our Lens</p>
    </div>
  </section>

  <!-- Tabs -->
  <div class="flex justify-center gap-4 py-8 bg-white">
    <button @click="activeTab = 'photos'"
      :class="activeTab === 'photos' ? 'bg-green-800 text-white' : 'bg-gray-100 text-green-800'"
      class="px-6 py-2 rounded font-semibold hover:bg-green-700 hover:text-white transition">
      📷 Photos
    </button>
    <button @click="activeTab = 'videos'"
      :class="activeTab === 'videos' ? 'bg-green-800 text-white' : 'bg-gray-100 text-green-800'"
      class="px-6 py-2 rounded font-semibold hover:bg-green-700 hover:text-white transition">
      🎥 Videos
    </button>
  </div>

  <!-- Photos Tab -->
  <section v-if="activeTab === 'photos'" class="py-10 px-8 bg-green-50">
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <div v-for="photo in photos" :key="photo.caption"
        class="rounded overflow-hidden shadow hover:shadow-lg">
        <img :src="photo.src" :alt="photo.caption" class="w-full h-52 object-cover" />
        <p class="text-center text-green-800 font-semibold py-2 bg-white">{{ photo.caption }}</p>
      </div>
    </div>
  </section>

  <!-- Videos Tab -->
  <section v-if="activeTab === 'videos'" class="py-10 px-8 bg-green-50">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <div v-for="video in videos" :key="video.title" class="rounded overflow-hidden shadow hover:shadow-lg">
        <iframe :src="video.url" :title="video.title"
          class="w-full h-52" frameborder="0" allowfullscreen></iframe>
        <p class="text-center text-green-800 font-semibold py-2 bg-white">{{ video.title }}</p>
      </div>
    </div>
  </section>
</template>
