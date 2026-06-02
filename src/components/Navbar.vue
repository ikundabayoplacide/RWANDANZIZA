<template>
  <nav class="bg-green-800 text-white px-8 py-4 flex items-center justify-between shadow-lg w-full">
    <RouterLink to="/">
      <img src="../assets/images/visit.jpg" alt="logo" class="h-10" />
    </RouterLink>

    <ul class="flex gap-8 text-sm font-medium items-center">
      <li><RouterLink to="/" class="hover:text-yellow-300">Home</RouterLink></li>
      <li><RouterLink to="/about" class="hover:text-yellow-300">About</RouterLink></li>
      <li><RouterLink to="/services" class="hover:text-yellow-300">Services</RouterLink></li>

      <!-- Gallery Dropdown -->
      <li class="relative group">
        <span class="hover:text-yellow-300 cursor-pointer">Gallery <span>▾</span></span>
        <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded shadow w-40 top-full left-0 z-50 transition-opacity">
          <li><RouterLink to="/gallery" class="block px-4 py-2 hover:bg-green-200">Photos</RouterLink></li>
          <li><RouterLink to="/gallery" class="block px-4 py-2 hover:bg-green-200">Videos</RouterLink></li>
        </ul>
      </li>

      <!-- Destinations Dropdown -->
      <li class="relative group">
        <span class="hover:text-yellow-300 cursor-pointer">Destinations <span>▾</span></span>
        <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded shadow w-48 top-full left-0 z-50 transition-opacity">
          <li><RouterLink to="/destinations/northern" class="block px-4 py-2 hover:bg-green-200">Northern Province</RouterLink></li>
          <li><RouterLink to="/destinations/western" class="block px-4 py-2 hover:bg-green-200">Western Province</RouterLink></li>
          <li><RouterLink to="/destinations/eastern" class="block px-4 py-2 hover:bg-green-200">Eastern Province</RouterLink></li>
          <li><RouterLink to="/destinations/southern" class="block px-4 py-2 hover:bg-green-200">Southern Province</RouterLink></li>
          <li><RouterLink to="/destinations/kigali" class="block px-4 py-2 hover:bg-green-200">Kigali City</RouterLink></li>
        </ul>
      </li>

      <li><RouterLink to="/contacts" class="hover:text-yellow-300">Contact</RouterLink></li>
      <li><RouterLink to="/login" class="bg-yellow-400 text-green-900 px-4 py-1 rounded font-semibold hover:bg-yellow-300">Login</RouterLink></li>
    </ul>
  </nav>
</template>
