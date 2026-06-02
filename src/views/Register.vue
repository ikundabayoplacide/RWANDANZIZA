<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const fullName = ref('')
const email = ref('')
const phone = ref('')
const gender = ref('')
const age = ref('')
const password = ref('')
const confirm = ref('')

function handleRegister() {
  if (password.value !== confirm.value) {
    alert('Passwords do not match')
    return
  }
  // TODO: connect to your backend
  console.log({ fullName: fullName.value, email: email.value, phone: phone.value, gender: gender.value, age: age.value })
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-green-50 py-10">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold text-green-800 mb-6 text-center">Register</h2>
      <form @submit.prevent="handleRegister" class="flex flex-col gap-4">
        <input v-model="fullName" type="text" placeholder="Full Name" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <input v-model="email" type="email" placeholder="Email" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <input v-model="phone" type="tel" placeholder="Phone Number" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <select v-model="gender" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600 text-gray-600">
          <option value="" disabled>Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input v-model="age" type="number" placeholder="Age" min="1" max="120" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <input v-model="password" type="password" placeholder="Password" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <input v-model="confirm" type="password" placeholder="Confirm Password" required
          class="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-green-600" />
        <button type="submit"
          class="bg-green-800 text-white py-2 rounded hover:bg-green-700 font-semibold">Register</button>
      </form>
      <p class="text-center text-sm mt-4 text-gray-600">
        Already have an account?
        <RouterLink to="/login" class="text-green-700 font-semibold hover:underline">Login</RouterLink>
      </p>
    </div>
  </div>
</template>
