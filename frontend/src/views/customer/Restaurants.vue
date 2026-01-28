<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { Search, MapPin, Star, Clock, Filter, ChevronDown, Loader2 } from 'lucide-vue-next';
import axios from '../../api/axios';

const restaurants = ref<any[]>([]);
const loading = ref(true);
const error = ref('');

const categories = ['All', 'Burgers', 'Italian', 'Japanese', 'Mexican', 'Thai', 'Desserts', 'Salads'];
const selectedCategory = ref('All');
const searchQuery = ref('');

async function fetchRestaurants() {
  loading.value = true;
  try {
    const response = await axios.get('/restaurants');
    restaurants.value = response.data;
  } catch (err) {
    console.error('Failed to fetch restaurants', err);
    error.value = 'Failed to load restaurants. Please try again later.';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchRestaurants();
});

const filteredRestaurants = computed(() => {
  return restaurants.value.filter(res => {
    const matchesCategory = selectedCategory.value === 'All' || res.category === selectedCategory.value;
    const matchesSearch = res.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchesCategory && matchesSearch;
  });
});
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-8 pb-24">
    <div class="container mx-auto px-4">
      <!-- Header / Search -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 class="text-4xl font-bold font-outfit text-slate-900 mb-2">Explore Restaurants</h1>
          <p class="text-slate-500">Find the best food in your area</p>
        </div>
        
        <div class="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div class="relative flex-grow md:w-80">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search for restaurants..." 
              class="input-field pl-12 py-3"
            />
          </div>
          <button class="bg-white border border-slate-200 px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-slate-700 hover:bg-slate-50 transition-all">
            <Filter :size="20" /> Filters
          </button>
        </div>
      </div>

      <!-- Categories Scroll -->
      <div class="flex items-center gap-3 overflow-x-auto pb-6 -mx-4 px-4 no-scrollbar">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="selectedCategory = cat"
          :class="[
            selectedCategory === cat ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 font-bold' : 'bg-white text-slate-600 font-medium border border-slate-100',
            'px-6 py-2.5 rounded-full whitespace-nowrap transition-all active:scale-95'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Restaurant Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <transition-group name="list">
          <div 
            v-for="res in filteredRestaurants" 
            :key="res.id" 
            @click="$router.push(`/restaurant/${res.id}`)"
            class="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer"
          >
            <div class="relative aspect-[16/10] overflow-hidden">
              <img :src="res.imageUrl || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80'" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm">
                {{ res.category }}
              </div>
              <div class="absolute bottom-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                ${{ res.deliveryFee }} Delivery
              </div>
            </div>
            
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <h3 class="text-xl font-bold text-slate-900 group-hover:text-primary-500 transition-colors">{{ res.name }}</h3>
                <div class="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-lg">
                  <Star :size="14" class="fill-yellow-600 text-yellow-600" />
                  <span class="text-xs font-bold">{{ res.rating }}</span>
                </div>
              </div>
              
              <div class="flex items-center gap-6 text-sm text-slate-500 font-medium">
                <div class="flex items-center gap-1.5">
                  <Clock :size="16" class="text-slate-400" />
                  {{ res.deliveryTime }} min
                </div>
                <div class="flex items-center gap-1.5 leading-none">
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  {{ res.reviews }} reviews
                </div>
              </div>
            </div>
          </div>
        </transition-group>
      </div>
      
      <!-- Load More Placeholder -->
      <div class="mt-16 text-center">
         <button class="px-8 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all active:scale-95">
           Load more restaurants
         </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}
</style>
