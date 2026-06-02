<template>
<div class="flex items-center justify-center  bg-green-100 min-h-screen">
<div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
<h2 class=" text-2xl font-bold text-green-800 mb-6 text-center">Login</h2>
<form class="flex flex-col gap-4">
<input v-model="email" type="email" placeholder="Please Enter user Email" required
class="border border-gray-300 rounded  px-4 py-2 focus:outline-one focus:border-green-600"/>


<input v-model="password" type="password" placeholder=" Enter  password" required
class="border border-gray-300 rounded  px-4 py-2 focus:outline-one focus:border-green-600"/>

<button type ="submit" 
class="bg-green-800 text-white py-2 rounded hover:bg-green-700 font-semibold">Sign In</button>

</form>
<p class="text-center text-sm mt-4 text-gray-600">
Don't have account? Please create It here

<RouterLink to="/register" class=" text-green-700 font-semibold hover:underline">Register</RouterLink>
</p>
</div>
 </div>




</template>