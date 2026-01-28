<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useRouter } from 'vue-router';
import api from '../../api/axios';
import { 
  ShoppingBag, 
  MapPin,
  Clock,
  Truck,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Search,
  LogOut
} from 'lucide-vue-next';

const auth = useAuthStore();
const router = useRouter();
const orders = ref<any[]>([]);
const loading = ref(true);
const selectedTab = ref<'active' | 'completed'>('active');

const statusColors = {
  PENDING: 'bg-amber-100 text-amber-700',
  ACCEPTED: 'bg-blue-100 text-blue-700',
  PREPARING: 'bg-indigo-100 text-indigo-700',
  ON_THE_WAY: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

const statusIcons = {
  PENDING: AlertCircle,
  ACCEPTED: CheckCircle,
  PREPARING: Clock,
  ON_THE_WAY: Truck,
  DELIVERED: CheckCircle,
  CANCELLED: AlertCircle,
};

async function fetchOrders() {
  try {
    console.log('Fetching orders...');
    const response = await api.get('/orders');
    console.log('Orders fetched:', response.data);
    orders.value = response.data;
  } catch (err: any) {
    console.error('Failed to fetch orders', err);
    console.error('Error details:', err.response?.data || err.message);
  } finally {
    loading.value = false;
  }
}

function getActiveOrders() {
  return orders.value.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.status));
}

function getCompletedOrders() {
  return orders.value.filter(o => ['DELIVERED', 'CANCELLED'].includes(o.status));
}

function viewOrderDetails(orderId: number) {
  console.log('Navigating to order details for ID:', orderId);
  router.push(`/order-tracking/${orderId}`);
}

function placeNewOrder() {
  console.log('Navigating to restaurants');
  router.push('/restaurants');
}

onMounted(() => {
  fetchOrders();
});
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Header -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div class="container mx-auto px-4 py-4 flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
            <span class="text-white font-bold text-xl font-outfit">G</span>
          </div>
          <span class="text-2xl font-bold font-outfit">GFood</span>
        </router-link>

        <div class="flex items-center gap-6">
          <div class="relative">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
            <input type="text" placeholder="Search orders..." class="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
              {{ (auth.user?.name || 'C').charAt(0) }}
            </div>
            <button @click="auth.logout()" class="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors">
              <LogOut :size="18" /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-12">
      <!-- Page Header -->
      <div class="flex items-center justify-between mb-10">
        <div>
          <h1 class="text-4xl font-bold font-outfit text-slate-900 mb-2">My Orders</h1>
          <p class="text-slate-500">Track your deliveries and manage orders</p>
        </div>
        <button @click="placeNewOrder" class="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all">
          <Plus :size="20" /> Place New Order
        </button>
      </div>

      <!-- Tabs -->
      <div class="flex gap-6 mb-8 border-b border-slate-200">
        <button 
          @click="selectedTab = 'active'"
          :class="[
            'pb-4 px-2 font-bold transition-colors',
            selectedTab === 'active'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          Active Orders ({{ getActiveOrders().length }})
        </button>
        <button 
          @click="selectedTab = 'completed'"
          :class="[
            'pb-4 px-2 font-bold transition-colors',
            selectedTab === 'completed'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          Completed ({{ getCompletedOrders().length }})
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12 text-slate-500">
        <p>Loading your orders...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="selectedTab === 'active' && getActiveOrders().length === 0" class="text-center py-12 bg-white rounded-[2rem] border border-slate-100">
        <ShoppingBag :size="40" class="mx-auto text-slate-300 mb-4" />
        <h3 class="text-xl font-bold text-slate-900 mb-2">No Active Orders</h3>
        <p class="text-slate-500 mb-6">You don't have any active orders. Let's change that!</p>
        <button @click="placeNewOrder" class="px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all">
          Browse Restaurants
        </button>
      </div>

      <div v-else-if="selectedTab === 'completed' && getCompletedOrders().length === 0" class="text-center py-12 bg-white rounded-[2rem] border border-slate-100">
        <CheckCircle :size="40" class="mx-auto text-slate-300 mb-4" />
        <h3 class="text-xl font-bold text-slate-900 mb-2">No Completed Orders</h3>
        <p class="text-slate-500">Your completed orders will appear here</p>
      </div>

      <!-- Orders List -->
      <div v-else class="space-y-4">
        <div 
          v-for="order in selectedTab === 'active' ? getActiveOrders() : getCompletedOrders()" 
          :key="order.id"
          class="bg-white rounded-[2rem] p-6 border border-slate-100 hover:shadow-lg transition-all"
        >
          <div class="flex items-start justify-between mb-4">
            <div>
              <h3 class="text-xl font-bold text-slate-900 mb-1">{{ order.restaurant?.name }}</h3>
              <p class="text-slate-500 text-sm">Order #{{ order.id }}</p>
            </div>
            <div :class="['px-4 py-2 rounded-full text-sm font-bold', statusColors[order.status as keyof typeof statusColors] || statusColors.PENDING]">
              {{ order.status }}
            </div>
          </div>

          <!-- Order Details -->
          <div class="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-b border-slate-100">
            <div>
              <p class="text-xs text-slate-500 font-bold mb-1">ORDER TOTAL</p>
              <p class="text-lg font-bold text-slate-900">${{ (order.totalAmount + order.deliveryFee).toFixed(2) }}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500 font-bold mb-1">ITEMS</p>
              <p class="text-lg font-bold text-slate-900">{{ order.items?.length }} item{{ order.items?.length !== 1 ? 's' : '' }}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500 font-bold mb-1">STATUS</p>
              <div class="flex items-center gap-2">
                <component :is="statusIcons[order.status as keyof typeof statusIcons] || AlertCircle" :size="18" :class="['text-' + (order.status === 'DELIVERED' ? 'green' : order.status === 'PENDING' ? 'amber' : 'blue') + '-600']" />
                <p class="font-bold text-slate-900">{{ order.isConfirmed ? 'Confirmed' : 'Pending' }}</p>
              </div>
            </div>
          </div>

          <!-- Timeline Info -->
          <div v-if="order.status !== 'CANCELLED'" class="grid grid-cols-2 gap-4 mb-6">
            <div class="flex items-center gap-3">
              <Clock :size="20" class="text-primary-500" />
              <div>
                <p class="text-xs text-slate-500">Prep Time</p>
                <p class="font-bold text-slate-900">{{ order.preparationTime }} min</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Truck :size="20" class="text-primary-500" />
              <div>
                <p class="text-xs text-slate-500">Est. Delivery</p>
                <p class="font-bold text-slate-900">{{ order.estimatedDeliveryTime }} min</p>
              </div>
            </div>
          </div>

          <div v-if="order.customerLocation" class="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-lg">
            <MapPin :size="20" class="text-primary-500" />
            <div>
              <p class="text-xs text-slate-500">Delivery Address</p>
              <p class="font-bold text-slate-900">{{ order.customerLocation }}</p>
            </div>
          </div>

          <!-- Confirmation Message -->
          <div v-if="order.isConfirmed && order.status !== 'CANCELLED'" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
            <CheckCircle :size="20" class="text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p class="font-bold text-green-900">Order Confirmed!</p>
              <p class="text-sm text-green-700">Your order has been approved by the restaurant. Preparation has started.</p>
            </div>
          </div>

          <!-- Action Button -->
          <button @click="viewOrderDetails(order.id)" class="w-full px-6 py-3 bg-primary-50 text-primary-600 font-bold rounded-xl hover:bg-primary-100 transition-all">
            <Eye :size="18" class="inline mr-2" /> View Details
          </button>
        </div>
      </div>
    </main>
  </div>
</template>
