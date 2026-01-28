<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useRouter } from 'vue-router';
import { UserPlus, Mail, Lock, User, Loader2, Store, Truck, Shield } from 'lucide-vue-next';

const auth = useAuthStore();
const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');
const role = ref('CUSTOMER');
const error = ref('');

const roles = [
  { id: 'CUSTOMER', label: 'Customer', icon: User, description: 'Order food from local restaurants' },
  { id: 'RESTAURANT_OWNER', label: 'Restaurant', icon: Store, description: 'List your restaurant and grow your business' },
  { id: 'DRIVER', label: 'Driver', icon: Truck, description: 'Deliver food and earn on your schedule' },
  { id: 'ADMIN', label: 'Admin', icon: Shield, description: 'Manage the platform and prices' },
];

async function handleRegister() {
  error.value = '';
  try {
    // Note: The backend register expects { email, name, password, role }
    await auth.register({ 
      email: email.value, 
      name: name.value, 
      password: password.value, 
      role: role.value 
    });
    
    if (role.value === 'RESTAURANT_OWNER') {
      router.push('/restaurant-dashboard');
    } else if (role.value === 'DRIVER') {
      router.push('/delivery-dashboard');
    } else if (role.value === 'ADMIN') {
      router.push('/admin-dashboard');
    } else {
      // CUSTOMER
      router.push('/customer-dashboard');
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Registration failed. Please try again.';
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <div class="w-full max-w-2xl">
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
      <div class="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <h2 class="text-3xl font-bold font-outfit text-slate-900 mb-2">Create an account</h2>
        <p class="text-slate-500 mb-8">Join the GFood community today</p>

        <form @submit.prevent="handleRegister" class="space-y-6">
          <div v-if="error" class="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
            {{ error }}
          </div>

          <!-- Role Selection -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button 
              v-for="r in roles" 
              :key="r.id"
              type="button"
              @click="role = r.id"
              :class="[
                role === r.id ? 'border-primary-500 ring-2 ring-primary-500/10 bg-primary-50/30' : 'border-slate-100 bg-white hover:border-slate-200',
                'p-4 rounded-2xl border-2 transition-all flex flex-col items-center text-center'
              ]"
            >
              <component :is="r.icon" :class="role === r.id ? 'text-primary-500' : 'text-slate-400'" :size="24" class="mb-2" />
              <div class="font-bold text-slate-900 text-sm">{{ r.label }}</div>
              <div class="text-[10px] text-slate-500 mt-1 leading-tight">{{ r.description }}</div>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Name</label>
              <div class="relative">
                <User class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
                <input 
                  v-model="name"
                  type="text" 
                  required
                  class="input-field pl-12" 
                  placeholder="John Doe"
                />
              </div>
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
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
            <div class="relative">
              <Lock class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
              <input 
                v-model="password"
                type="password" 
                required
                minlength="6"
                class="input-field pl-12" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <div class="pt-4">
            <button 
              type="submit" 
              :disabled="auth.loading"
              class="w-full btn-primary flex items-center justify-center gap-2 py-4 text-lg"
            >
              <Loader2 v-if="auth.loading" class="animate-spin" :size="20" />
              <UserPlus v-else :size="20" />
              Create Account
            </button>
          </div>
        </form>

        <div class="mt-8 pt-8 border-t border-slate-100 text-center text-slate-600 font-medium">
          Already have an account? 
          <router-link to="/login" class="text-primary-600 font-bold hover:text-primary-700 ml-1">Log in here</router-link>
        </div>
      </div>
      
      <!-- Footer Note -->
      <p class="mt-8 text-center text-sm text-slate-400">
        By creating an account, you agree to our 
        <a href="#" class="underline">Terms of Service</a> and 
        <a href="#" class="underline">Privacy Policy</a>.
      </p>
    </div>
  </div>
</template>
