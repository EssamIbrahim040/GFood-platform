<script setup lang="ts">
import { 
  Store, 
  Plus, 
  Search, 
  MoreVertical, 
  CheckCircle2, 
  XCircle,
  ExternalLink,
  MapPin,
  Clock
} from 'lucide-vue-next';
import { ref } from 'vue';

const restaurants = ref([
  { id: 1, name: 'The Burger Joint', owner: 'John Smith', address: 'Downtown 42nd', status: 'Active', orders: 156, rating: 4.8 },
  { id: 2, name: 'Sushi Zen', owner: 'Yuki Tanaka', address: 'Riverside Walk', status: 'Pending', orders: 0, rating: 0.0 },
  { id: 3, name: 'Pizza Palace', owner: 'Maria Garcia', address: 'Westside Plaza', status: 'Active', orders: 892, rating: 4.5 },
  { id: 4, name: 'Taco Bell', owner: 'Central Corp', address: 'Mall Food Court', status: 'Inactive', orders: 45, rating: 3.2 },
]);

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-emerald-100 text-emerald-700';
    case 'Pending': return 'bg-amber-100 text-amber-700';
    case 'Inactive': return 'bg-rose-100 text-rose-700';
    default: return 'bg-slate-100 text-slate-700';
  }
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 p-8">
    <div class="max-w-7xl mx-auto">
      <header class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold font-outfit text-slate-900">Restaurant Management</h1>
          <p class="text-slate-500">View and manage all registered restaurants on the platform</p>
        </div>
        <button class="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-bold rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20">
          <Plus :size="20" /> Add Restaurant
        </button>
      </header>

      <div class="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
          <div class="relative flex-grow max-w-md">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
            <input type="text" placeholder="Search by name, owner or address..." class="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500/10 outline-none" />
          </div>
          <div class="flex items-center gap-2">
            <select class="px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-500/10 outline-none">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50">
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Restaurant</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Owner</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Orders</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Rating</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="res in restaurants" :key="res.id" class="hover:bg-slate-50/50 transition-colors">
                <td class="px-6 py-6">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 relative">
                      <Store :size="24" />
                      <div v-if="res.status === 'Active'" class="absolute -right-1 -top-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                      <div class="font-bold text-slate-900">{{ res.name }}</div>
                      <div class="text-sm text-slate-500 flex items-center gap-1"><MapPin :size="12" /> {{ res.address }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-6">
                  <div class="font-medium text-slate-700">{{ res.owner }}</div>
                </td>
                <td class="px-6 py-6">
                  <span :class="[getStatusColor(res.status), 'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider']">
                    {{ res.status }}
                  </span>
                </td>
                <td class="px-6 py-6">
                  <div class="font-bold text-slate-900">{{ res.orders }}</div>
                </td>
                <td class="px-6 py-6">
                  <div class="flex items-center gap-1 font-bold text-slate-900">
                    <span v-if="res.rating > 0">{{ res.rating }}★</span>
                    <span v-else class="text-slate-400 font-normal">New</span>
                  </div>
                </td>
                <td class="px-6 py-6 text-right">
                  <div class="flex items-center justify-end gap-2">
                    <button class="p-2 text-slate-400 hover:text-primary-600 transition-colors"><ExternalLink :size="18" /></button>
                    <button class="p-2 text-slate-400 hover:text-slate-600 transition-colors"><MoreVertical :size="18" /></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="p-6 border-t border-slate-100 flex items-center justify-between">
          <div class="text-sm text-slate-500">Showing 4 of 42 restaurants</div>
          <div class="flex items-center gap-2">
            <button class="px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50" disabled>Previous</button>
            <button class="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.font-outfit {
  font-family: 'Outfit', sans-serif;
}
</style>
