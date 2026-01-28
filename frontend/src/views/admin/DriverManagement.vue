<script setup lang="ts">
import { 
  Users, 
  Plus, 
  Search, 
  MoreVertical, 
  Truck, 
  CheckCircle2, 
  XCircle,
  Phone,
  Star,
  ShieldCheck
} from 'lucide-vue-next';
import { ref } from 'vue';

const drivers = ref([
  { id: 1, name: 'Alex Thompson', email: 'alex.t@example.com', status: 'Online', deliveries: 1245, rating: 4.9, documents: 'Verified' },
  { id: 2, name: 'Sarah Wilson', email: 'sarah.w@example.com', status: 'Offline', deliveries: 856, rating: 4.7, documents: 'Verified' },
  { id: 3, name: 'Michael Chen', email: 'm.chen@example.com', status: 'In Transit', deliveries: 342, rating: 4.8, documents: 'Action Required' },
  { id: 4, name: 'Dante Brown', email: 'dante.b@example.com', status: 'Online', deliveries: 12, rating: 0.0, documents: 'Pending' },
]);

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Online': return 'bg-emerald-100 text-emerald-700';
    case 'In Transit': return 'bg-blue-100 text-blue-700';
    case 'Offline': return 'bg-slate-100 text-slate-700';
    default: return 'bg-slate-100 text-slate-700';
  }
};

const getDocStatusColor = (status: string) => {
  switch (status) {
    case 'Verified': return 'text-emerald-500';
    case 'Action Required': return 'text-rose-500';
    case 'Pending': return 'text-amber-500';
    default: return 'text-slate-400';
  }
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 p-8">
    <div class="max-w-7xl mx-auto">
      <header class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold font-outfit text-slate-900">Driver Management</h1>
          <p class="text-slate-500">Oversee and verify delivery partners</p>
        </div>
        <button class="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
          <Plus :size="20" /> Register Driver
        </button>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="text-slate-500 text-sm font-medium mb-1">Total Drivers</div>
          <div class="text-3xl font-bold font-outfit text-slate-900">128</div>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="text-slate-500 text-sm font-medium mb-1">Online Now</div>
          <div class="text-3xl font-bold font-outfit text-emerald-600">42</div>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="text-slate-500 text-sm font-medium mb-1">Pending Approval</div>
          <div class="text-3xl font-bold font-outfit text-amber-500">15</div>
        </div>
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div class="text-slate-500 text-sm font-medium mb-1">Avg. Delivery Time</div>
          <div class="text-3xl font-bold font-outfit text-indigo-600">24m</div>
        </div>
      </div>

      <div class="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
          <div class="relative flex-grow max-w-md">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
            <input type="text" placeholder="Search by name, email..." class="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500/10 outline-none" />
          </div>
          <button class="p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-slate-100 transition-colors">
            <Truck :size="20" />
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50">
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Driver</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Deliveries</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Rating</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Verification</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="driver in drivers" :key="driver.id" class="hover:bg-slate-50/50 transition-colors">
                <td class="px-6 py-6">
                  <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <Users :size="20" />
                    </div>
                    <div>
                      <div class="font-bold text-slate-900">{{ driver.name }}</div>
                      <div class="text-xs text-slate-500">{{ driver.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-6">
                  <span :class="[getStatusColor(driver.status), 'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider']">
                    {{ driver.status }}
                  </span>
                </td>
                <td class="px-6 py-6">
                  <div class="font-bold text-slate-900">{{ driver.deliveries }}</div>
                </td>
                <td class="px-6 py-6">
                  <div class="flex items-center gap-1 font-bold text-slate-900">
                    <Star class="text-amber-400 fill-amber-400" :size="14" />
                    <span>{{ driver.rating || 'N/A' }}</span>
                  </div>
                </td>
                <td class="px-6 py-6">
                  <div class="flex items-center gap-2 text-sm font-medium" :class="getDocStatusColor(driver.documents)">
                    <ShieldCheck v-if="driver.documents === 'Verified'" :size="16" />
                    <XCircle v-else :size="16" />
                    {{ driver.documents }}
                  </div>
                </td>
                <td class="px-6 py-6 text-right">
                  <div class="flex items-center justify-end gap-2">
                    <button class="p-2 text-slate-400 hover:text-slate-600 transition-colors"><Phone :size="18" /></button>
                    <button class="p-2 text-slate-400 hover:text-slate-600 transition-colors"><MoreVertical :size="18" /></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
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
