<script setup lang="ts">
import { Tag, Timer, Zap, ArrowRight, Gift } from 'lucide-vue-next';

const offers = [
  { 
    id: 1, 
    title: '50% OFF your first order', 
    code: 'WELCOME50', 
    color: 'bg-primary-500', 
    icon: Gift,
    description: 'Use this code at checkout to save 50% on your first meal with GFood. Maximum discount $15.'
  },
  { 
    id: 2, 
    title: 'Free Delivery on Weekends', 
    code: 'WEEKEND88', 
    color: 'bg-indigo-600', 
    icon: Truck,
    description: 'No delivery fee on all orders above $20 every Saturday and Sunday. Let us handle the traffic.'
  },
  { 
    id: 3, 
    title: '$10 Cashback on Large Orders', 
    code: 'CASHBACK10', 
    color: 'bg-emerald-600', 
    icon: Zap,
    description: 'Get $10 back in your GFood wallet on all orders over $50. Perfect for family dinners.'
  },
];

import { Truck } from 'lucide-vue-next';
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-12 pb-24">
    <div class="container mx-auto px-4 max-w-5xl">
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-bold mb-4">
          <Tag :size="16" /> Exclusive Rewards
        </div>
        <h1 class="text-5xl font-bold font-outfit text-slate-900 mb-4">Current Offers</h1>
        <p class="text-slate-500 text-lg max-w-2xl mx-auto">
          Save big on your favorite meals with GFood exclusive discounts and promotional offers.
        </p>
      </div>

      <div class="space-y-8">
        <div v-for="offer in offers" :key="offer.id" class="group bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-xl hover:shadow-slate-200/50 transition-all">
          <div :class="[offer.color, 'md:w-64 p-10 flex flex-col items-center justify-center text-white relative overflow-hidden shrink-0']">
            <!-- Decorative circle -->
            <div class="absolute -top-12 -right-12 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
            <component :is="offer.icon" :size="64" class="mb-4 relative z-10" />
            <div class="text-xs font-bold uppercase tracking-widest opacity-80 relative z-10">Promo Code</div>
            <div class="text-2xl font-bold font-outfit mt-1 relative z-10">{{ offer.code }}</div>
          </div>
          
          <div class="flex-grow p-10 flex flex-col justify-center">
            <h2 class="text-3xl font-bold font-outfit text-slate-900 mb-4">{{ offer.title }}</h2>
            <p class="text-slate-500 mb-8 leading-relaxed max-w-xl">{{ offer.description }}</p>
            
            <div class="flex flex-wrap items-center gap-6">
              <button class="px-8 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all active:scale-95 flex items-center gap-2">
                Copy Code <ArrowRight :size="18" />
              </button>
              <div class="flex items-center gap-2 text-sm text-slate-400 font-medium">
                <Timer :size="18" /> Limited time offer
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Help -->
      <div class="mt-20 p-10 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 text-center">
         <h3 class="text-xl font-bold text-indigo-900 mb-2">Need help with a promo code?</h3>
         <p class="text-indigo-700/70 mb-6">Contact our support team if you have any trouble applying a discount to your order.</p>
         <button class="px-6 py-2.5 bg-white text-indigo-900 font-bold rounded-xl shadow-sm border border-indigo-200 hover:bg-indigo-100/50 transition-all">
           Go to Help Center
         </button>
      </div>
    </div>
  </div>
</template>
