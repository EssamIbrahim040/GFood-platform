<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Hero from '../../components/home/Hero.vue';
import { ShoppingBag, Star, Clock, Heart, ArrowRight, Loader2 } from 'lucide-vue-next';
import axios from '../../api/axios';

const featuredRestaurants = ref<any[]>([]);
const loading = ref(true);

async function fetchFeatured() {
  loading.value = true;
  try {
    const response = await axios.get('/restaurants');
    // For now, just take the first 4 as "featured"
    featuredRestaurants.value = response.data.slice(0, 4);
  } catch (err) {
    console.error('Failed to fetch featured restaurants', err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchFeatured();
});
</script>

<template>
  <div>
    <Hero />
    
    <!-- Featured Restaurants -->
    <section class="py-24 container mx-auto px-4 min-h-[400px]">
      <div class="flex items-center justify-between mb-12">
        <div>
          <h2 class="text-4xl font-bold font-outfit text-slate-900 mb-2">Popular near you</h2>
          <p class="text-slate-500">The most ordered restaurants in your area this week</p>
        </div>
        <router-link to="/restaurants" class="flex items-center gap-2 text-primary-600 font-bold hover:gap-3 transition-all">
          View all restaurants <ArrowRight :size="20" />
        </router-link>
      </div>

      <div v-if="loading" class="flex items-center justify-center py-20">
         <Loader2 class="animate-spin text-primary-500" :size="40" />
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="res in featuredRestaurants" :key="res.id" class="group cursor-pointer" @click="$router.push(`/restaurant/${res.id}`)">
          <div class="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4 shadow-lg shadow-slate-200">
            <img :src="res.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500'" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <button class="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-lg">
              <Heart :size="20" />
            </button>
            <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
               <span class="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-slate-900">Featured</span>
               <button class="w-10 h-10 bg-primary-500 text-white rounded-xl flex items-center justify-center shadow-lg"><ShoppingBag :size="20" /></button>
            </div>
          </div>
          
          <div class="flex items-start justify-between">
            <div>
              <h3 class="font-bold text-xl text-slate-900 mb-1 group-hover:text-primary-500 transition-colors">{{ res.name }}</h3>
              <div class="flex items-center gap-4 text-sm text-slate-500 font-medium">
                <span class="flex items-center gap-1"><Clock :size="16" class="text-primary-500" /> {{ res.time || '20-30' }} min</span>
                <span class="flex items-center gap-1"><Star :size="16" class="text-yellow-400 fill-yellow-400" /> {{ res.rating || 5.0 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- App CTA -->
    <section class="py-24 container mx-auto px-4">
       <div class="bg-slate-900 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <div class="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
          <div class="max-w-xl relative z-10">
             <h2 class="text-5xl md:text-6xl font-bold font-outfit text-white leading-tight mb-8">
                Your favorite food, <br />
                <span class="text-primary-500">anywhere, anytime.</span>
             </h2>
             <p class="text-slate-400 text-lg mb-10 leading-relaxed">
                Download the GFood app for the best experience. Get exclusive discounts, real-time tracking, and much more.
             </p>
             <div class="flex flex-wrap gap-4">
                <button class="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl flex items-center gap-3 hover:bg-slate-100 transition-colors">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Apple_logo_black.svg" class="w-6 h-6" />
                   Download on App Store
                </button>
                <button class="px-8 py-4 bg-primary-500 text-white font-bold rounded-2xl flex items-center gap-3 hover:bg-primary-600 transition-colors shadow-xl shadow-primary-500/30">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Play_Store_badge_EN.svg" class="w-6 h-6" />
                   Get it on Google Play
                </button>
             </div>
          </div>
       </div>
    </section>
  </div>
</template>
