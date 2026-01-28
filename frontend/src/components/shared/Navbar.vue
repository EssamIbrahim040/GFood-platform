<script setup lang="ts">
import { useAuthStore } from '../../stores/auth';
import { ShoppingCart, User, LogOut, Menu } from 'lucide-vue-next';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();
const isMenuOpen = ref(false);

const handleLogout = () => {
    auth.logout();
    router.push('/login');
};
</script>

<template>
  <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
    <div class="container mx-auto px-4 h-20 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-2">
        <div class="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
          <span class="text-white font-bold text-xl font-outfit">G</span>
        </div>
        <span class="text-2xl font-bold font-outfit tracking-tight">GFood</span>
      </router-link>

      <!-- Desktop Links -->
      <div class="hidden md:flex items-center gap-8">
        <router-link to="/restaurants" class="text-slate-600 hover:text-primary-500 font-medium transition-colors">Restaurants</router-link>
        <router-link to="/offers" class="text-slate-600 hover:text-primary-500 font-medium transition-colors">Offers</router-link>
        
        <div class="h-6 w-px bg-slate-200"></div>

        <!-- Cart -->
        <button class="relative p-2 text-slate-600 hover:text-primary-500 transition-colors">
          <ShoppingCart :size="24" />
          <span class="absolute top-0 right-0 w-4 h-4 bg-primary-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">0</span>
        </button>

        <!-- Auth -->
        <template v-if="auth.isAuthenticated">
          <router-link 
            :to="auth.userRole === 'RESTAURANT_OWNER' ? '/restaurant-dashboard' : 
                 auth.userRole === 'DRIVER' ? '/delivery-dashboard' : 
                 auth.userRole === 'ADMIN' ? '/admin-dashboard' : '/'"
            class="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <div class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
              <User :size="18" class="text-slate-600" />
            </div>
            <div class="flex flex-col items-start leading-none">
              <span class="font-bold text-slate-800 text-sm">{{ auth.user?.name }}</span>
              <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{{ auth.userRole }}</span>
            </div>
          </router-link>
          <button @click="handleLogout" class="p-2 text-slate-400 hover:text-red-500 transition-colors">
            <LogOut :size="20" />
          </button>
        </template>
        <template v-else>
          <router-link to="/login" class="text-slate-700 font-semibold hover:text-primary-500 transition-colors">Login</router-link>
          <router-link to="/register" class="btn-primary py-2 px-5 text-sm">Sign Up</router-link>
        </template>
      </div>

      <!-- Mobile Menu Toggle -->
      <button @click="isMenuOpen = !isMenuOpen" class="md:hidden p-2 text-slate-600">
        <Menu :size="24" />
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden bg-white border-t border-slate-100 p-4 space-y-4">
      <router-link to="/restaurants" class="block py-2 text-slate-600 font-medium">Browse Restaurants</router-link>
      <router-link to="/offers" class="block py-2 text-slate-600 font-medium">Special Offers</router-link>
      <div v-if="!auth.isAuthenticated" class="pt-4 border-t border-slate-100 space-y-2">
        <router-link to="/login" class="block text-center py-3 font-semibold">Login</router-link>
        <router-link to="/register" class="block btn-primary text-center">Sign Up</router-link>
      </div>
    </div>
  </nav>
</template>
