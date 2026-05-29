<template>
  <footer class="bg-green-800 text-white px-8 py-10 mt-10">
    <div class="flex flex-wrap justify-between gap-8">
      <!--this is about of footer-->
      <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">TEMBERURWANDA</h3>
        <p class="text-sm text-green-200">
          Discover the beauty of the land of a Thousand hills
        </p>
      </div>

      <!--Quick links  -->
      <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">Quick Links</h3>
        <ul class="space-y-2 text-sm">
          <li>
            <RouterLink to="/" class="hover:text-yellow-300">Home</RouterLink>
          </li>
          <li>
            <RouterLink to="/about" class="hover:text-yellow-300"
              >About us</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/services" class="hover:text-yellow-300"
              >Services</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/destinations" class="hover:text-yellow-300"
              >Locations</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/contacts" class="hover:text-yellow-300"
              >Contact</RouterLink
            >
          </li>
        </ul>
      </div>

      <!-- Destinations -->
      <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">Destinations</h3>
        <ul class="space-y-2 text-sm">
          <li>
            <RouterLink to="/" class="hover:bg-yellow-300"
              >Northern Province</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/" class="hover:bg-yellow-300"
              >Southern Province Province</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/" class="hover:bg-yellow-300"
              >Eastern Province</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/" class="hover:bg-yellow-300"
              >Western Province</RouterLink
            >
          </li>
          <li>
            <RouterLink to="/" class="hover:bg-yellow-300"
              >Kigali City</RouterLink
            >
          </li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div>
        <h3 class="text-yellow-300 font-bold text-lg mb-3">Contacts</h3>
        <ul class="space-y-2 text-green-300">
          <li>ahantunyaburanga@gmail.com</li>
          <li>+0788823626266262</li>
          <li>Kagugu Kigli_Rwanda</li>
        </ul>
      </div>
    </div>

    <!-- place for copy right-->
    <div class="border-t border-green-600 mt-8 pt-4 text-sm text-green-300">
     <p class="text-center"> © 2025 Visit Rwanda. All rights reserved. Done by Placide</p>
    </div>

  </footer>
</template>
