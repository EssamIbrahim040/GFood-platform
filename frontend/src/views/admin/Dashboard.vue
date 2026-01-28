<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import api from '../../api/axios';
import { 
  Users, 
  ShoppingBag, 
  Store, 
  AlertCircle,
  BarChart,
  ArrowUpRight,
  TrendingUp,
  Search,
  Edit2,
  X,
  Check
} from 'lucide-vue-next';

const auth = useAuthStore();
const products = ref<any[]>([]);
const loading = ref(true);
const editingId = ref<number | null>(null);
const editingPrice = ref<number>(0);

const stats = ref([
  { label: 'Total Users', value: '0', change: '+12%', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Total Orders', value: '0', change: '+18%', icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Restaurants', value: '0', change: '+5%', icon: Store, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Menu Items', value: '0', change: '+24%', icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50' },
]);

const pendingRequests = [
  { id: 1, name: 'The Burger Joint', type: 'Restaurant', status: 'Pending Verification', date: '2h ago' },
  { id: 2, name: 'Alex Driver', type: 'Driver', status: 'Documents Uploaded', date: '5h ago' },
];

async function fetchProducts() {
  try {
    const response = await api.get('/products');
    products.value = response.data;
    stats.value[3].value = products.value.length.toString();
  } catch (err) {
    console.error('Failed to fetch products', err);
  }
}

async function startEditPrice(productId: number, currentPrice: number) {
  editingId.value = productId;
  editingPrice.value = currentPrice;
}

async function savePrice(productId: number) {
  try {
    await api.patch(`/products/${productId}/price`, { price: editingPrice.value });
    await fetchProducts();
    editingId.value = null;
  } catch (err) {
    console.error('Failed to update price', err);
  }
}

function cancelEdit() {
  editingId.value = null;
}

onMounted(async () => {
  await fetchProducts();
  loading.value = false;
});
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Admin Sidebar -->
    <aside class="w-64 bg-slate-900 text-slate-400 flex flex-col p-6 sticky top-0 h-screen">
      <div class="flex items-center gap-2 mb-10 text-white">
        <BarChart class="text-primary-500" :size="24" />
        <span class="text-xl font-bold font-outfit">GFood Admin</span>
      </div>

      <nav class="space-y-1 flex-grow">
        <router-link to="/admin-dashboard" class="flex items-center gap-3 px-4 py-3 hover:bg-white/10 text-white rounded-xl font-medium transition-colors">
          <BarChart :size="20" /> Overview
        </router-link>
        <router-link to="/admin/restaurants" class="flex items-center gap-3 px-4 py-3 hover:text-white transition-colors">
          <Store :size="20" /> Restaurants
        </router-link>
        <router-link to="/admin/drivers" class="flex items-center gap-3 px-4 py-3 hover:text-white transition-colors">
          <Users :size="20" /> Drivers
        </router-link>
        <a href="#" class="flex items-center gap-3 px-4 py-3 hover:text-white transition-colors">
          <ShoppingBag :size="20" /> Orders
        </a>
      </nav>

      <div class="mt-auto pt-6 border-t border-slate-700">
        <button @click="auth.logout()" class="w-full text-left px-4 py-3 hover:bg-white/10 text-slate-400 hover:text-white rounded-xl transition-colors font-medium">
          Logout
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow p-8 overflow-y-auto">
      <header class="flex items-center justify-between mb-10">
        <h1 class="text-3xl font-bold font-outfit text-slate-900">Platform Overview</h1>
        <div class="flex items-center gap-4">
          <div class="relative">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
            <input type="text" placeholder="Search..." class="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500/10 outline-none" />
          </div>
          <div class="w-10 h-10 rounded-full bg-slate-200"></div>
        </div>
      </header>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div v-for="stat in stats" :key="stat.label" class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div class="flex items-start justify-between mb-4">
            <div :class="[stat.bg, stat.color, 'w-12 h-12 rounded-2xl flex items-center justify-center']">
              <component :is="stat.icon" :size="24" />
            </div>
            <span class="text-emerald-600 text-sm font-bold flex items-center gap-1">
              {{ stat.change }} <ArrowUpRight :size="14" />
            </span>
          </div>
          <div class="text-slate-500 font-medium text-sm mb-1">{{ stat.label }}</div>
          <div class="text-2xl font-bold font-outfit text-slate-900">{{ stat.value }}</div>
        </div>
      </div>

      <!-- Menu Items Management -->
      <div class="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-8 border-b border-slate-50">
          <h2 class="text-2xl font-bold font-outfit text-slate-900">All Menu Items</h2>
        </div>

        <div v-if="loading" class="p-8 text-center text-slate-500">
          Loading...
        </div>

        <div v-else-if="products.length === 0" class="p-8 text-center text-slate-500">
          No menu items available
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 text-slate-500 text-sm font-bold">
                <th class="px-8 py-4">Item Name</th>
                <th class="px-8 py-4">Restaurant</th>
                <th class="px-8 py-4">Category</th>
                <th class="px-8 py-4">Price</th>
                <th class="px-8 py-4">Prep Time</th>
                <th class="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="product in products" :key="product.id" class="hover:bg-slate-50/50 transition-colors">
                <td class="px-8 py-5 font-bold text-slate-900">{{ product.name }}</td>
                <td class="px-8 py-5 text-slate-600">{{ product.restaurant?.name || 'Unknown' }}</td>
                <td class="px-8 py-5 text-slate-600">{{ product.category || 'N/A' }}</td>
                <td class="px-8 py-5">
                  <div v-if="editingId === product.id" class="flex items-center gap-2">
                    <span class="text-sm">$</span>
                    <input v-model.number="editingPrice" type="number" step="0.01" class="w-20 px-2 py-1 border border-primary-500 rounded text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
                  </div>
                  <div v-else class="font-bold text-slate-900">${{ product.price.toFixed(2) }}</div>
                </td>
                <td class="px-8 py-5 text-slate-600">{{ product.preparationTime }}m</td>
                <td class="px-8 py-5 text-right">
                  <div v-if="editingId === product.id" class="flex gap-2 justify-end">
                    <button @click="savePrice(product.id)" class="text-green-600 hover:text-green-700 font-bold">
                      <Check :size="18" />
                    </button>
                    <button @click="cancelEdit" class="text-red-600 hover:text-red-700 font-bold">
                      <X :size="18" />
                    </button>
                  </div>
                  <button v-else @click="startEditPrice(product.id, product.price)" class="text-primary-600 hover:text-primary-700 font-bold">
                    <Edit2 :size="18" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Action Required -->
      <div class="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8 mt-10">
        <div class="flex items-center gap-3 mb-6">
          <AlertCircle class="text-amber-500" :size="24" />
          <h2 class="text-xl font-bold font-outfit">Action Required</h2>
        </div>
        <div class="space-y-4">
          <div v-for="req in pendingRequests" :key="req.id" class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                {{ req.type[0] }}
              </div>
              <div>
                <div class="font-bold text-slate-900">{{ req.name }}</div>
                <div class="text-xs text-slate-500">{{ req.type }} • {{ req.date }}</div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold text-amber-600 uppercase tracking-wider">{{ req.status }}</span>
              <button class="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors">Review</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
