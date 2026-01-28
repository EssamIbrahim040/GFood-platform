<script setup lang="ts">
import { 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle2,
  Navigation,
  Navigation2,
  Phone,
  LayoutDashboard,
  History,
  User
} from 'lucide-vue-next';
import OrderAction from '../../components/delivery/OrderAction.vue';
import { ref } from 'vue';

const activeOrder = ref({
  id: 'ORD-8294',
  restaurant: 'Pizza Palace',
  address: '123 Main St, Apt 4B',
  customer: 'John Doe',
  status: 'Picking up',
  items: 3,
  time: '15 mins left'
});

const availableOrders = [
  { id: 'ORD-8295', restaurant: 'Burger King', distance: '1.2 km', payout: '$5.50' },
  { id: 'ORD-8296', restaurant: 'Sushi Zen', distance: '2.5 km', payout: '$8.00' },
  { id: 'ORD-8297', restaurant: 'Taco Bell', distance: '0.8 km', payout: '$4.20' },
];

const stats = [
  { label: 'Today Total', value: '$84.50' },
  { label: 'Deliveries', value: '12' },
  { label: 'Rating', value: '4.9★' }
];

const isOnline = ref(true);
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
    <!-- Sidebar -->
    <aside class="w-full md:w-64 bg-slate-800 p-6 flex flex-col gap-8">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
          <Package class="text-white" :size="24" />
        </div>
        <span class="text-xl font-bold font-outfit">GFood Driver</span>
      </div>

      <nav class="flex flex-col gap-2">
        <a href="#" class="flex items-center gap-3 px-4 py-3 bg-white/5 text-white rounded-xl font-medium">
          <LayoutDashboard :size="20" /> Dashboard
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
          <History :size="20" /> History
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
          <User :size="20" /> Profile
        </a>
      </nav>

      <div class="mt-auto p-4 bg-slate-700/50 rounded-2xl">
        <div class="flex items-center justify-between mb-2 text-sm">
          <span>Status</span>
          <span :class="isOnline ? 'text-emerald-400' : 'text-slate-400'">{{ isOnline ? 'Online' : 'Offline' }}</span>
        </div>
        <button 
          @click="isOnline = !isOnline"
          :class="[
            'w-full py-2 rounded-xl text-sm font-bold transition-colors',
            isOnline ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
          ]"
        >
          {{ isOnline ? 'Go Offline' : 'Go Online' }}
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow p-4 md:p-8 overflow-y-auto">
      <div class="max-w-4xl mx-auto">
        <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 class="text-3xl font-bold font-outfit">Good Afternoon, Alex</h1>
            <p class="text-slate-400">You're currently in the Downtown area</p>
          </div>
          <div class="flex gap-4">
            <div v-for="stat in stats" :key="stat.label" class="bg-slate-800 p-4 rounded-2xl border border-slate-700">
              <div class="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">{{ stat.label }}</div>
              <div class="text-xl font-bold font-outfit">{{ stat.value }}</div>
            </div>
          </div>
        </header>

        <!-- Active Order -->
        <section v-if="activeOrder" class="mb-8">
          <h2 class="text-xl font-bold font-outfit mb-4 flex items-center gap-2">
            <Navigation2 class="text-primary-400" :size="20" /> Active Delivery
          </h2>
          <div class="bg-primary-600 rounded-[2rem] p-8 shadow-2xl shadow-primary-900/20 relative overflow-hidden">
            <div class="relative z-10 flex flex-col md:flex-row justify-between gap-8">
              <div class="flex-grow">
                <div class="flex items-center gap-3 mb-4">
                  <span class="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">{{ activeOrder.status }}</span>
                  <span class="text-white/60 text-sm flex items-center gap-1"><Clock :size="14" /> {{ activeOrder.time }}</span>
                </div>
                <h3 class="text-2xl font-bold mb-2">{{ activeOrder.restaurant }}</h3>
                <div class="flex items-start gap-2 text-white/80 mb-6">
                  <MapPin :size="18" class="shrink-0 mt-1" />
                  <p>{{ activeOrder.address }}</p>
                </div>
                <div class="flex gap-3">
                  <button class="flex-grow md:flex-none px-8 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                    <Navigation :size="20" /> Navigate
                  </button>
                  <button class="p-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors">
                    <Phone :size="20" />
                  </button>
                </div>
              </div>
              <div class="bg-white/10 p-6 rounded-3xl backdrop-blur-sm md:w-64">
                <div class="text-sm text-white/60 mb-1">Customer</div>
                <div class="font-bold text-lg mb-4">{{ activeOrder.customer }}</div>
                <div class="text-sm text-white/60 mb-1">Items</div>
                <div class="font-bold text-lg">{{ activeOrder.items }} items to deliver</div>
                <button class="w-full mt-6 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors">
                  Complete Pickup
                </button>
              </div>
            </div>
            <!-- Decorative circle -->
            <div class="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </section>

        <!-- Available Orders -->
        <section>
          <h2 class="text-xl font-bold font-outfit mb-4">Available Orders Near You</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="order in availableOrders" :key="order.id" class="bg-slate-800 p-6 rounded-3xl border border-slate-700 hover:border-primary-500/50 transition-colors group">
              <div class="flex justify-between items-start mb-4">
                <div>
                  <div class="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">{{ order.id }}</div>
                  <div class="text-lg font-bold">{{ order.restaurant }}</div>
                </div>
                <div class="text-emerald-400 font-bold text-xl font-outfit">{{ order.payout }}</div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-sm text-slate-400">
                  <Navigation :size="14" /> {{ order.distance }}
                </div>
                <OrderAction :order="order" @accepted="availableOrders = availableOrders.filter(o => o.id !== order.id)" @rejected="availableOrders = availableOrders.filter(o => o.id !== order.id)" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.font-outfit {
  font-family: 'Outfit', sans-serif;
}
</style>
