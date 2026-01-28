<script setup lang="ts">
import { Search, MapPin, ArrowRight } from 'lucide-vue-next';
import { ref } from 'vue';

const address = ref('');
</script>

<template>
  <section class="relative bg-white pt-16 pb-24 overflow-hidden">
    <!-- Background Accents -->
    <div class="absolute top-0 right-0 w-1/3 h-full bg-primary-50/50 -skew-x-12 translate-x-1/2"></div>
    <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl"></div>

    <div class="container mx-auto px-4 relative">
      <div class="max-w-3xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-6">
          <span class="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
          Now delivering in your neighborhood
        </div>
        
        <h1 class="text-6xl md:text-7xl font-bold font-outfit leading-tight text-slate-900 mb-8">
          Deliciousness delivered <br />
          <span class="text-primary-500 italic">to your doorstep.</span>
        </h1>
        
        <p class="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed">
          Order from the best local restaurants and get your favorite food delivered fast. 
          Freshly prepared, carefully handled.
        </p>

        <!-- Search / Address Bar -->
        <div class="flex flex-col md:flex-row gap-4 p-2 bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 max-w-2xl">
          <div class="flex-grow flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl group transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-500/10">
            <MapPin class="text-slate-400 group-focus-within:text-primary-500" :size="20" />
            <input 
              v-model="address"
              type="text" 
              placeholder="Enter your delivery address" 
              class="bg-transparent border-none outline-none w-full font-medium text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <button class="btn-primary flex items-center justify-center gap-2">
            Find Food
            <Search :size="20" />
          </button>
        </div>

        <!-- Quick Features -->
        <div class="mt-12 flex flex-wrap gap-8">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
              <span class="text-green-600 font-bold">✓</span>
            </div>
            <span class="font-medium text-slate-600 text-sm">No minimum order</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <span class="text-blue-600 font-bold">⚡</span>
            </div>
            <span class="font-medium text-slate-600 text-sm">30 min delivery</span>
          </div>
        </div>
      </div>
      
      <!-- Decorative Image (Placeholder for now) -->
      <div class="hidden lg:block absolute top-0 right-0 w-2/5 aspect-square">
        <div class="w-full h-full bg-gradient-to-br from-primary-200 to-primary-500 rounded-3xl rotate-6 overflow-hidden shadow-2xl relative">
          <div class="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
           <div class="absolute inset-x-8 top-12 bottom-12 flex flex-col justify-end">
              <div class="bg-white/90 p-6 rounded-2xl shadow-xl">
                 <div class="flex items-center gap-4 mb-3">
                    <div class="w-12 h-12 rounded-lg bg-primary-100"></div>
                    <div>
                       <div class="font-bold text-slate-900">Spicy Ramen</div>
                       <div class="text-xs text-slate-500">Ichiraku Ramen</div>
                    </div>
                 </div>
                 <div class="flex items-center justify-between">
                    <span class="font-bold text-primary-600">$12.50</span>
                    <button class="bg-primary-500 text-white p-2 rounded-lg"><ArrowRight :size="16" /></button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  </section>
</template>
