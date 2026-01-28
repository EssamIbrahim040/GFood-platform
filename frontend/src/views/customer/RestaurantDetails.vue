<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { 
  Star, 
  Clock, 
  MapPin, 
  Plus, 
  Minus, 
  ShoppingBag,
  ArrowLeft,
  Search,
  Loader2,
  X,
  AlertCircle,
  MapPinIcon,
  CheckCircle
} from 'lucide-vue-next';
import api from '../../api/axios';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const restaurant = ref<any>(null);
const products = ref<any[]>([]);
const loading = ref(true);
const error = ref('');
const cart = ref<Map<number, number>>(new Map());
const showLocationModal = ref(false);
const customerLocation = ref('');
const placeOrderLoading = ref(false);
const orderPlaced = ref(false);

const menuCategories = computed(() => {
  const cats = new Set<string>();
  products.value.forEach(p => {
    if (p.category) cats.add(p.category);
  });
  return Array.from(cats);
});

const selectedMenuCategory = ref('');

const filteredProducts = computed(() => {
  if (!products.value) return [];
  if (selectedMenuCategory.value === 'Popular') {
    // For now, treat all as popular if field is missing, or filter if present
    return products.value.filter(p => p.popular !== false);
  }
  return products.value.filter(p => p.category === selectedMenuCategory.value);
});

const cartTotal = computed(() => {
  let total = 0;
  cart.value.forEach((quantity, productId) => {
    const product = products.value.find(p => p.id === productId);
    if (product) total += product.price * quantity;
  });
  return total;
});

const deliveryFee = 5.0;
const grandTotal = computed(() => cartTotal.value + deliveryFee);
const cartItemCount = computed(() => {
  let count = 0;
  cart.value.forEach(qty => count += qty);
  return count;
});

async function fetchDetails() {
  loading.value = true;
  try {
    const id = route.params.id;
    console.log('Fetching restaurant and products for ID:', id);
    
    const [resResponse, prodResponse] = await Promise.all([
      api.get(`/restaurants/${id}`),
      api.get(`/products/restaurant/${id}`)
    ]);
    
    console.log('Restaurant response:', resResponse.data);
    console.log('Products response:', prodResponse.data);
    
    restaurant.value = resResponse.data;
    products.value = Array.isArray(prodResponse.data) ? prodResponse.data : [];
    
    if (products.value.length > 0 && !selectedMenuCategory.value) {
      selectedMenuCategory.value = products.value[0].category || '';
    }
    error.value = '';
  } catch (err: any) {
    console.error('Failed to fetch details', err);
    console.error('Error details:', err.response?.data || err.message);
    error.value = err.response?.data?.message || 'Failed to load restaurant details. Please try again.';
  } finally {
    loading.value = false;
  }
}

function getCartQuantity(productId: number): number {
  return cart.value.get(productId) || 0;
}

async function proceedToCheckout() {
  if (!auth.isAuthenticated) {
    router.push('/login');
    return;
  }

  if (cart.value.size === 0) {
    error.value = 'Please add items to your cart';
    return;
  }

  showLocationModal.value = true;
}

async function placeOrder() {
  if (!customerLocation.value.trim()) {
    error.value = 'Please enter your delivery address';
    return;
  }

  placeOrderLoading.value = true;
  error.value = '';

  try {
    const items = Array.from(cart.value.entries()).map(([productId, quantity]) => ({
      productId,
      quantity,
    }));

    console.log('Placing order with data:', {
      restaurantId: restaurant.value.id,
      customerLocation: customerLocation.value,
      items,
    });

    const response = await api.post('/orders', {
      restaurantId: restaurant.value.id,
      customerLocation: customerLocation.value,
      items,
    });

    console.log('Order created:', response.data);

    // Confirm the order
    const confirmResponse = await api.post(`/orders/${response.data.id}/confirm`);
    console.log('Order confirmed:', confirmResponse.data);

    orderPlaced.value = true;
    cart.value.clear();
    
    // Redirect to order tracking
    setTimeout(() => {
      router.push(`/order-tracking/${response.data.id}`);
    }, 2000);
  } catch (err: any) {
    console.error('Failed to place order', err);
    console.error('Error details:', err.response?.data || err.message);
    error.value = err.response?.data?.message || 'Failed to place order. Please try again.';
  } finally {
    placeOrderLoading.value = false;
  }
}
const addToCart = (product: any) => {
  const currentQty = cart.value.get(product.id) || 0;
  cart.value.set(product.id, currentQty + 1);
};

const removeFromCart = (productId: number) => {
  const currentQty = cart.value.get(productId) || 0;
  if (currentQty > 1) {
    cart.value.set(productId, currentQty - 1);
  } else {
    cart.value.delete(productId);
  }
};
onMounted(() => {
  fetchDetails();
});
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Header -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div class="container mx-auto px-4 py-4 flex items-center justify-between">
        <button @click="router.back()" class="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium">
          <ArrowLeft :size="20" /> Back
        </button>
        <h1 class="text-2xl font-bold font-outfit">Order</h1>
        <div class="w-10"></div>
      </div>
    </header>

    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <Loader2 class="animate-spin text-primary-500" :size="40" />
    </div>

    <!-- Main Content -->
    <div v-else-if="restaurant" class="container mx-auto px-4 py-8">
      <!-- Error Message -->
      <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
        <AlertCircle :size="20" />
        {{ error }}
      </div>

      <div class="grid grid-cols-3 gap-8">
        <!-- Menu Section -->
        <div class="col-span-2">
          <!-- Restaurant Header -->
          <div class="bg-white rounded-[2rem] p-8 mb-8 border border-slate-100">
            <div class="flex items-start justify-between mb-6">
              <div>
                <h2 class="text-3xl font-bold text-slate-900 mb-2">{{ restaurant.name }}</h2>
                <div class="flex items-center gap-6">
                  <div class="flex items-center gap-2 text-slate-600">
                    <Star :size="18" class="text-amber-500 fill-amber-500" />
                    <span class="font-bold">{{ restaurant.rating || '4.5' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <Clock :size="18" />
                    <span class="font-bold">{{ restaurant.deliveryTime || '30-45' }} min</span>
                  </div>
                  <div class="flex items-center gap-2 text-slate-600">
                    <MapPin :size="18" />
                    <span class="font-bold">${{ restaurant.deliveryFee }}</span>
                  </div>
                </div>
              </div>
              <img v-if="restaurant.imageUrl" :src="restaurant.imageUrl" class="w-32 h-32 rounded-2xl object-cover" />
            </div>
            <p class="text-slate-600">{{ restaurant.address }}</p>
          </div>

          <!-- Search & Categories -->
          <div class="mb-8 flex gap-4">
            <div class="relative flex-1">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
              <input type="text" placeholder="Search menu..." class="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
          </div>

          <!-- Category Tabs -->
          <div class="mb-8 flex gap-3 overflow-x-auto pb-2">
            <button 
              v-for="cat in menuCategories"
              :key="cat"
              @click="selectedMenuCategory = cat"
              :class="[
                'px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all',
                selectedMenuCategory === cat
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              ]"
            >
              {{ cat }}
            </button>
          </div>

          <!-- Products Grid -->
          <div class="grid grid-cols-2 gap-6">
            <div v-for="product in filteredProducts" :key="product.id" class="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all">
              <img v-if="product.imageUrl" :src="product.imageUrl" class="w-full h-40 object-cover" />
              <div class="p-4">
                <h3 class="font-bold text-slate-900 mb-1">{{ product.name }}</h3>
                <p class="text-xs text-slate-500 mb-3">{{ product.category }}</p>
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <p class="text-sm text-slate-500">Price</p>
                    <p class="text-lg font-bold text-slate-900">${{ product.price.toFixed(2) }}</p>
                  </div>
                  <div class="text-right">
                    <p class="text-sm text-slate-500">Prep: {{ product.preparationTime }}m</p>
                  </div>
                </div>
                <p v-if="product.ingredients" class="text-xs text-slate-600 mb-4 line-clamp-2">{{ product.ingredients }}</p>
                
                <!-- Add/Remove Buttons -->
                <div v-if="getCartQuantity(product.id) === 0" class="w-full">
                  <button @click="addToCart(product.id)" class="w-full px-4 py-2 bg-primary-500 text-white font-bold rounded-lg hover:bg-primary-600 transition-all flex items-center justify-center gap-2">
                    <Plus :size="18" /> Add
                  </button>
                </div>
                <div v-else class="flex items-center gap-3 justify-center">
                  <button @click="removeFromCart(product.id)" class="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">
                    <Minus :size="18" />
                  </button>
                  <span class="font-bold text-slate-900 w-8 text-center">{{ getCartQuantity(product.id) }}</span>
                  <button @click="addToCart(product.id)" class="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600">
                    <Plus :size="18" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cart Sidebar -->
        <div class="sticky top-20 h-fit">
          <div class="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-lg">
            <h3 class="text-xl font-bold text-slate-900 mb-6">Your Cart</h3>

            <div v-if="cartItemCount === 0" class="text-center py-8 text-slate-500">
              <ShoppingBag :size="32" class="mx-auto mb-3 text-slate-300" />
              <p>Your cart is empty</p>
            </div>

            <div v-else>
              <!-- Cart Items -->
              <div class="space-y-4 mb-6 max-h-64 overflow-y-auto">
                <div v-for="[productId, quantity] in cart" :key="productId" class="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div class="flex-1">
                    <p class="font-bold text-slate-900">{{ products.find(p => p.id === productId)?.name }}</p>
                    <p class="text-sm text-slate-500">x{{ quantity }}</p>
                  </div>
                  <p class="font-bold text-slate-900">${{ (products.find(p => p.id === productId)?.price || 0) * quantity }}</p>
                </div>
              </div>

              <!-- Totals -->
              <div class="space-y-3 py-4 border-t border-b border-slate-100">
                <div class="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span class="font-bold">${{ cartTotal.toFixed(2) }}</span>
                </div>
                <div class="flex items-center justify-between text-slate-600">
                  <span>Delivery Fee</span>
                  <span class="font-bold">${{ deliveryFee.toFixed(2) }}</span>
                </div>
                <div class="flex items-center justify-between text-lg font-bold text-slate-900">
                  <span>Total</span>
                  <span>${{ grandTotal.toFixed(2) }}</span>
                </div>
              </div>

              <!-- Checkout Button -->
              <button @click="proceedToCheckout" class="w-full mt-6 px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all flex items-center justify-center gap-2">
                <ShoppingBag :size="20" /> Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Location Modal -->
    <div v-if="showLocationModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-[2rem] p-8 max-w-md w-full">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-slate-900">Delivery Address</h2>
          <button @click="showLocationModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div v-if="orderPlaced" class="text-center">
          <CheckCircle :size="48" class="mx-auto text-green-600 mb-4" />
          <h3 class="text-xl font-bold text-slate-900 mb-2">Order Confirmed!</h3>
          <p class="text-slate-600 mb-4">Your order has been approved and is being prepared.</p>
        </div>

        <div v-else>
          <div class="mb-6">
            <label class="block text-sm font-bold text-slate-900 mb-2">
              <MapPinIcon :size="18" class="inline mr-2" /> Enter your delivery address
            </label>
            <textarea 
              v-model="customerLocation" 
              placeholder="e.g., 123 Main St, Apt 4B, New York, NY 10001"
              class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none"
              rows="4"
            ></textarea>
          </div>

          <div v-if="error" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {{ error }}
          </div>

          <div class="space-y-3">
            <button 
              @click="placeOrder" 
              :disabled="placeOrderLoading"
              class="w-full px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 disabled:bg-primary-300 transition-all"
            >
              {{ placeOrderLoading ? 'Placing Order...' : 'Place Order' }}
            </button>
            <button 
              @click="showLocationModal = false"
              class="w-full px-6 py-3 border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<template>
  <div class="min-h-screen bg-slate-50">
    <div v-if="loading" class="flex flex-col items-center justify-center h-screen">
       <Loader2 class="animate-spin text-primary-500 mb-4" :size="48" />
       <p class="text-slate-500 font-medium">Loading menu...</p>
    </div>
    
    <template v-else-if="restaurant">
      <!-- Hero Header -->
      <div class="relative h-[400px] md:h-[500px]">
        <img :src="restaurant.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
        
        <div class="absolute top-8 left-8">
          <button 
            @click="router.back()" 
            class="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-white/40 transition-all active:scale-95"
          >
            <ArrowLeft :size="24" />
          </button>
        </div>

        <div class="absolute bottom-12 left-0 right-0">
          <div class="container mx-auto px-4">
            <div class="max-w-4xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 bg-primary-500 text-white rounded-full text-xs font-bold mb-4 shadow-lg shadow-primary-500/30">
                {{ restaurant.category || 'Restaurant' }}
              </div>
              <h1 class="text-4xl md:text-6xl font-bold font-outfit text-white mb-4">
                {{ restaurant.name }}
              </h1>
              <div class="flex flex-wrap items-center gap-6 text-white/90">
                <div class="flex items-center gap-1.5 font-bold">
                  <Star :size="18" class="fill-yellow-400 text-yellow-400" />
                  {{ restaurant.rating || 5.0 }} ({{ restaurant.reviews || 0 }} reviews)
                </div>
                <div class="flex items-center gap-1.5 font-bold">
                  <Clock :size="18" class="text-primary-500" />
                  {{ restaurant.time || '20-30' }} mins
                </div>
                <div class="flex items-center gap-1.5 font-bold">
                  <MapPin :size="18" class="text-primary-500" />
                  {{ restaurant.address || 'Locally Available' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="container mx-auto px-4 py-12">
      <div class="flex flex-col lg:flex-row gap-12">
        <!-- Menu Side -->
        <div class="lg:w-2/3">
          <!-- Info Section -->
          <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm mb-12 flex items-start gap-4">
             <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
               <Info :size="24" />
             </div>
             <div>
               <h3 class="font-bold text-slate-900 mb-1 leading-none">About this restaurant</h3>
               <p class="text-slate-500 leading-relaxed">{{ restaurant.description }}</p>
             </div>
          </div>

          <!-- Menu Categories -->
          <div class="flex items-center gap-3 overflow-x-auto pb-6 mb-12 no-scrollbar ">
            <button 
              v-for="cat in menuCategories" 
              :key="cat"
              @click="selectedMenuCategory = cat"
              :class="[
                selectedMenuCategory === cat ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 font-bold' : 'bg-white text-slate-600 font-medium border border-slate-100',
                'px-6 py-2.5 rounded-2xl whitespace-nowrap transition-all active:scale-95'
              ]"
            >
              {{ cat }}
            </button>
          </div>

          <!-- Product Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div v-for="product in filteredProducts" :key="product.id" class="flex items-center gap-4 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <img :src="product.image" class="w-24 h-24 object-cover rounded-2xl shadow-sm" />
              <div class="flex-grow min-w-0">
                <h4 class="font-bold text-slate-900 mb-1 group-hover:text-primary-500 transition-colors">{{ product.name }}</h4>
                <p class="text-xs text-slate-500 line-clamp-2 mb-2 leading-snug">{{ product.description }}</p>
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-900 tracking-tight">${{ product.price.toFixed(2) }}</span>
                  <button 
                    @click="addToCart(product)"
                    class="w-8 h-8 bg-slate-100 hover:bg-primary-500 hover:text-white rounded-lg flex items-center justify-center transition-all active:scale-90"
                  >
                    <Plus :size="18" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar / Cart Placeholder -->
        <div class="lg:w-1/3">
          <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-28">
            <div class="flex items-center justify-between mb-8">
                <h3 class="text-2xl font-bold font-outfit text-slate-900 leading-none">Your Cart</h3>
                <ShoppingBag class="text-slate-400" :size="24" />
            </div>
            
            <div v-if="cart.size === 0" class="text-center py-12">
               <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <ShoppingBag class="text-slate-200" :size="32" />
               </div>
               <p class="text-slate-400 font-medium">Your cart is empty. <br /> Start adding some deliciousness!</p>
            </div>
            
            <div v-else class="space-y-4 mb-8">
               <div v-for="(quantity, productId) in cart" :key="productId" class="flex items-center justify-between text-sm">
                  <span class="text-slate-700 font-medium">{{ products.find(p => p.id === productId)?.name }}</span>
                  <span class="font-bold text-slate-900">${{ (((products.find(p => p.id === productId)?.price || 0) as number) * Number(quantity)).toFixed(2) }}</span>
               </div>
               
               <div class="pt-6 border-t border-slate-100 flex items-center justify-between text-lg font-bold">
                 <span>Subtotal</span>
                 <span>${{ cartTotal.toFixed(2) }}</span>
               </div>
            </div>

            <button :disabled="cart.size === 0" class="w-full btn-primary py-4 disabled:bg-slate-200 disabled:shadow-none transition-all">
               Checkout ({{ cartItemCount }})
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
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
</style>
