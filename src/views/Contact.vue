<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', message: '' })
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
  form.value = { name: '', email: '', message: '' }
}
</script>

<template>
  <section class="relative h-72 bg-cover bg-center flex items-center justify-center text-white"
    style="background-image: url('/src/assets/images/hero.png')">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative text-center">
      <h1 class="text-5xl font-bold mb-2">Contact Us</h1>
      <p class="text-green-200 text-lg">We'd love to hear from you</p>
    </div>
  </section>

  <section class="py-16 px-8 bg-white">
    <div class="max-w-5xl mx-auto flex flex-col md:flex-row gap-12">

      <!-- Contact Info -->
      <div class="flex-1">
        <h2 class="text-2xl font-bold text-green-800 mb-6">Get In Touch</h2>
        <ul class="space-y-4 text-gray-600">
          <li>📧 <span class="ml-2">ahantunyaburanga@gmail.com</span></li>
          <li>📞 <span class="ml-2">+250 788 823 626</span></li>
          <li>📍 <span class="ml-2">Kagugu, Kigali, Rwanda</span></li>
        </ul>

        <div class="mt-8">
          <h3 class="text-lg font-bold text-green-800 mb-2">Opening Hours</h3>
          <p class="text-gray-600">Monday – Friday: 8:00 AM – 6:00 PM</p>
          <p class="text-gray-600">Saturday: 9:00 AM – 4:00 PM</p>
          <p class="text-gray-600">Sunday: Closed</p>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="flex-1">
        <div v-if="submitted" class="bg-green-100 text-green-800 p-4 rounded mb-6 font-semibold">
          ✅ Thank you! We'll get back to you soon.
        </div>
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input v-model="form.name" type="text" required placeholder="Your name"
              class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input v-model="form.email" type="email" required placeholder="your@email.com"
              class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea v-model="form.message" required rows="5" placeholder="How can we help you?"
              class="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
          </div>
          <button type="submit"
            class="bg-green-800 text-white font-bold px-8 py-3 rounded hover:bg-green-700 w-full">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
