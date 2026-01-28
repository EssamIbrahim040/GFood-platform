<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../../api/axios';
import {
  Clock,
  Truck,
  CheckCircle,
  ArrowLeft,
  Loader2,
  MapPin,
  ShoppingBag,
  AlertCircle,
  Circle,
  ChevronLeft,
  Package,
  Phone
} from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();
const order = ref<any>(null);
const loading = ref(true);
const error = ref('');

const statusSteps = [
  { status: 'PENDING', label: 'Order Placed', icon: ShoppingBag },
  { status: 'ACCEPTED', label: 'Confirmed', icon: CheckCircle },
  { status: 'PREPARING', label: 'Preparing', icon: Clock },
  { status: 'ON_THE_WAY', label: 'On the Way', icon: Truck },
  { status: 'DELIVERED', label: 'Delivered', icon: CheckCircle },
];

const statusColors = {
  PENDING: 'bg-amber-100 text-amber-700',
  ACCEPTED: 'bg-blue-100 text-blue-700',
  PREPARING: 'bg-indigo-100 text-indigo-700',
  ON_THE_WAY: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

const currentStepIndex = computed(() => {
  if (!order.value) return 0;
  return statusSteps.findIndex(s => s.status === order.value.status);
});

const estimatedDeliveryTime = computed(() => {
  if (!order.value) return 0;
  const created = new Date(order.value.createdAt);
  const estimated = new Date(created.getTime() + order.value.estimatedDeliveryTime * 60000);
  return estimated;
});

async function fetchOrder() {
  try {
    const orderId = route.params.id;
    console.log('Fetching order with ID:', orderId);
    
    const response = await api.get(`/orders/${orderId}`);
    console.log('Order response:', response.data);
    
    order.value = response.data;
    error.value = '';
  } catch (err: any) {
    console.error('Failed to fetch order', err);
    console.error('Error details:', err.response?.data || err.message);
    error.value = err.response?.data?.message || 'Failed to load order details. Please try again.';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchOrder();
  // Poll for updates every 5 seconds
  const interval = setInterval(fetchOrder, 5000);
  return () => clearInterval(interval);
});
</script>



<template>
  <div class="min-h-screen bg-slate-50">
    <header class="bg-white border-b border-slate-100 p-4 sticky top-0 z-30">
      <div class="max-w-3xl mx-auto flex items-center justify-between">
        <router-link to="/" class="p-2 hover:bg-slate-50 rounded-xl transition-colors">
          <ChevronLeft :size="24" />
        </router-link>
        <h1 class="font-bold font-outfit text-lg">Order #{{ order.id }}</h1>
        <div class="w-10"></div>
      </div>
    </header>

    <main class="max-w-3xl mx-auto p-4 md:p-8">
      <!-- Status Card -->
      <div class="bg-primary-600 rounded-[2rem] p-8 text-white mb-8 relative overflow-hidden shadow-xl shadow-primary-500/20">
        <div class="relative z-10">
          <div class="text-white/60 text-sm font-bold uppercase tracking-widest mb-2">Estimated Arrival</div>
          <div class="text-4xl font-bold font-outfit mb-6">{{ order.estimatedTime }}</div>
          
          <div class="flex items-center gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
            <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center animate-pulse">
              <Package :size="24" />
            </div>
            <div>
              <div class="font-bold text-lg">Restaurant is preparing your food</div>
              <div class="text-white/60 text-sm">Deliciousness is on its way!</div>
            </div>
          </div>
        </div>
        <!-- Decorative bg -->
        <div class="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <!-- Tracking Steps -->
      <div class="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm mb-8">
        <h2 class="text-xl font-bold font-outfit mb-8">Order Status</h2>
        <div class="space-y-0">
          <div v-for="(step, index) in statusSteps" :key="step.status" class="flex gap-4 relative">
            <!-- Line -->
            <div v-if="index !== statusSteps.length - 1" 
              class="absolute left-[11px] top-6 w-[2px] h-[calc(100%-12px)]"
              :class="index < currentStepIndex && index + 1 <= currentStepIndex ? 'bg-emerald-500' : 'bg-slate-100'"
            ></div>
            
            <div class="relative z-10 pt-1">
              <CheckCircle v-if="index <= currentStepIndex" class="text-emerald-500" :size="24" />
              <Circle v-else class="text-slate-200" :size="24" />
            </div>
            <div class="pb-8 flex-grow flex justify-between">
              <div>
                <div class="font-bold" :class="index <= currentStepIndex ? 'text-slate-900' : 'text-slate-400'">{{ step.label }}</div>
              </div>
              <div v-if="step.status === 'ON_THE_WAY' && index <= currentStepIndex" class="text-primary-500 font-bold text-sm flex items-center gap-1">
                <Truck :size="14" /> Track Driver
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Details -->
      <div class="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
        <h2 class="text-xl font-bold font-outfit mb-6">Delivery Details</h2>
        <div class="flex items-start gap-3 mb-8">
          <div class="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
            <MapPin :size="20" />
          </div>
          <div>
            <div class="text-sm text-slate-500 mb-1">Pick up & Delivery Address</div>
            <div class="font-bold text-slate-900">{{ order.restaurant }}</div>
            <div class="text-slate-500">{{ order.address }}</div>
          </div>
        </div>

        <div class="border-t border-slate-100 pt-6">
          <div v-for="item in order.items" :key="item.name" class="flex justify-between items-center mb-4">
            <div class="flex items-center gap-3">
              <span class="w-6 h-6 bg-slate-100 rounded text-xs flex items-center justify-center font-bold text-slate-600">{{ item.qty }}x</span>
              <span class="font-medium text-slate-700">{{ item.name }}</span>
            </div>
            <div class="font-bold text-slate-900">${{ item.price.toFixed(2) }}</div>
          </div>
          <div class="border-t border-slate-100 mt-4 pt-4 flex justify-between items-center">
            <div class="text-lg font-bold font-outfit">Total Paid</div>
            <div class="text-2xl font-bold font-outfit text-primary-600">${{ order.total.toFixed(2) }}</div>
          </div>
        </div>

        <button class="w-full mt-8 py-4 bg-slate-900 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
          <Phone :size="20" /> Contact Support
        </button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.font-outfit {
  font-family: 'Outfit', sans-serif;
}
</style>
