<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navbar from './components/shared/Navbar.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />
    <main class="flex-grow">
      <RouterView />
    </main>
    <footer class="bg-slate-900 text-white py-12">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="col-span-2">
            <h2 class="text-2xl font-bold font-outfit mb-4">GFood</h2>
            <p class="text-slate-400 max-w-sm">
              Your premium neighborhood food delivery marketplace. Fresh, fast, and always delicious.
            </p>
          </div>
          <div>
            <h3 class="font-bold mb-4">Join Us</h3>
            <ul class="space-y-2 text-slate-400">
              <li><router-link to="/register-restaurant">Become a Partner</router-link></li>
              <li><router-link to="/register-driver">Drive with Us</router-link></li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-4">Support</h3>
            <ul class="space-y-2 text-slate-400">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">
          <p>&copy; 2026 GFood Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
.container {
  max-width: 1280px;
}
</style>
