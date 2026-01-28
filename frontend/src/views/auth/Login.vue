<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useRouter } from 'vue-router';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-vue-next';

const auth = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const error = ref('');

async function handleLogin() {
  error.value = '';
  try {
    await auth.login({ email: email.value, password: password.value });
    if (auth.userRole === 'RESTAURANT_OWNER') {
      router.push('/restaurant-dashboard');
    } else if (auth.userRole === 'ADMIN') {
      router.push('/admin-dashboard');
    } else if (auth.userRole === 'DRIVER') {
      router.push('/delivery-dashboard');
    } else {
      // CUSTOMER
      router.push('/customer-dashboard');
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Login failed. Please check your credentials.';
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-10">
        <router-link to="/" class="inline-flex items-center gap-2">
          <div class="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
            <span class="text-white font-bold text-2xl font-outfit">G</span>
          </div>
          <span class="text-3xl font-bold font-outfit tracking-tight">GFood</span>
        </router-link>
      </div>

      <!-- Card -->
      <div class="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <h2 class="text-3xl font-bold font-outfit text-slate-900 mb-2">Welcome back</h2>
        <p class="text-slate-500 mb-8">Login to manage your orders and profile</p>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div v-if="error" class="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
            {{ error }}
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
            <div class="relative">
              <Mail class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
              <input 
                v-model="email"
                type="email" 
                required
                class="input-field pl-12" 
                placeholder="name@example.com"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
            <div class="relative">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
              <input 
                v-model="password"
                type="password" 
                required
                class="input-field pl-12" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="rounded border-slate-300 text-primary-500 focus:ring-primary-500" />
              <span class="text-slate-600">Remember me</span>
            </label>
            <a href="#" class="text-primary-600 font-bold hover:text-primary-700">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            :disabled="auth.loading"
            class="w-full btn-primary flex items-center justify-center gap-2 py-4"
          >
            <Loader2 v-if="auth.loading" class="animate-spin" :size="20" />
            <LogIn v-else :size="20" />
            Sign In
          </button>
        </form>

        <div class="mt-8 pt-8 border-t border-slate-100 text-center text-slate-600">
          Don't have an account? 
          <router-link to="/register" class="text-primary-600 font-bold hover:text-primary-700 ml-1">Create account</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
