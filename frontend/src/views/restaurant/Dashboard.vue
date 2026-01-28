<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useAuthStore } from '../../stores/auth';
import api from '../../api/axios';
import { 
  BarChart3, 
  ShoppingBag, 
  UtensilsCrossed, 
  Settings, 
  Plus, 
  Search,
  ChevronDown,
  Upload,
  Trash2,
  X,
  AlertCircle
} from 'lucide-vue-next';

const auth = useAuthStore();
const showAddModal = ref(false);
const products = ref<any[]>([]);
const restaurant = ref<any>(null);
const error = ref('');
const searchQuery = ref('');

const formData = ref({
  name: '',
  description: '',
  price: 0,
  imageUrl: '',
  category: '',
  ingredients: '',
  preparationTime: 0,
});

const stats = ref([
  { label: 'Total Orders', value: '0', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Active Items', value: '0', icon: UtensilsCrossed, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Revenue', value: '$0', icon: BarChart3, color: 'text-green-600', bg: 'bg-green-50' },
]);

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value;
  return products.value.filter(product =>
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    product.ingredients?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

async function fetchRestaurant() {
  try {
    console.log('Fetching restaurants...');
    const response = await api.get('/restaurants');
    console.log('Restaurants response:', response.data);
    
    restaurant.value = response.data.find((r: any) => r.ownerId === auth.user?.id);
    
    // If no restaurant found, create one
    if (!restaurant.value) {
      console.log('No restaurant found, creating one...');
      const createResponse = await api.post('/restaurants', {
        name: `${auth.user?.name}'s Restaurant`,
        address: '123 Main St',
        phone: '(123) 456-7890',
      });
      console.log('Restaurant created:', createResponse.data);
      restaurant.value = createResponse.data;
    }
    
    if (restaurant.value) {
      await fetchProducts();
    }
  } catch (err: any) {
    console.error('Failed to fetch restaurant', err);
    console.error('Error details:', err.response?.data || err.message);
    error.value = 'Failed to load restaurant data';
  }
}

async function fetchProducts() {
  try {
    console.log('Fetching products for restaurant ID:', restaurant.value.id);
    const response = await api.get(`/products/restaurant/${restaurant.value.id}`);
    console.log('Products response:', response.data);
    
    products.value = response.data;
    stats.value[1].value = products.value.length.toString();
  } catch (err: any) {
    console.error('Failed to fetch products', err);
    console.error('Error details:', err.response?.data || err.message);
  }
}

async function addProduct() {
  if (!formData.value.name || !formData.value.price) {
    error.value = 'Please fill in required fields (Name and Price)';
    return;
  }

  if (!restaurant.value) {
    error.value = 'Restaurant not found. Please refresh the page.';
    return;
  }

  try {
    const payload = {
      name: formData.value.name,
      description: formData.value.description,
      price: formData.value.price,
      imageUrl: formData.value.imageUrl,
      category: formData.value.category,
      ingredients: formData.value.ingredients,
      preparationTime: formData.value.preparationTime,
      restaurantId: restaurant.value.id,
    };

    console.log('Sending product data:', payload);

    await api.post('/products', payload);
    
    showAddModal.value = false;
    resetForm();
    error.value = '';
    await fetchProducts();
  } catch (err: any) {
    console.error('Failed to add product', err);
    error.value = err.response?.data?.message || err.message || 'Failed to add product. Please try again.';
  }
}

async function deleteProduct(productId: number) {
  console.log('Deleting product with ID:', productId);
  try {
    await api.delete(`/products/${productId}`);
    console.log('Product deleted successfully');
    await fetchProducts();
  } catch (err: any) {
    console.error('Failed to delete product', err);
    error.value = err.response?.data?.message || 'Failed to delete product';
  }
}

function resetForm() {
  formData.value = {
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    category: '',
    ingredients: '',
    preparationTime: 0,
  };
  error.value = '';
}

onMounted(() => {
  fetchRestaurant();
});
</script>

<template>
  <div class="min-h-screen bg-[#fcfcfd] flex">
    <!-- Sidebar -->
    <aside class="w-72 bg-white border-r border-slate-100 flex flex-col p-6 sticky top-0 h-screen">
      <router-link to="/" class="flex items-center gap-2 mb-12">
        <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
          <span class="text-white font-bold text-lg font-outfit">G</span>
        </div>
        <span class="text-xl font-bold font-outfit tracking-tight">GFood</span>
      </router-link>

      <nav class="space-y-2 flex-grow">
        <button class="w-full flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-bold transition-all">
          <BarChart3 :size="20" /> Overview
        </button>
        <button class="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
          <ShoppingBag :size="20" /> Orders
        </button>
        <button class="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
          <UtensilsCrossed :size="20" /> Menu Items
        </button>
      </nav>

      <!-- Profile Section -->
      <div class="mt-auto pt-6 border-t border-slate-100">
        <div class="flex items-center gap-3 p-2 bg-slate-50 rounded-2xl">
          <div class="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
            {{ (auth.user?.name || 'R').charAt(0) }}
          </div>
          <div class="flex-grow min-w-0">
             <div class="font-bold text-slate-900 truncate">{{ auth.user?.name || 'Restaurant' }}</div>
             <div class="text-xs text-slate-500 truncate">Owner</div>
          </div>
          <button @click="auth.logout()" class="text-slate-400 hover:text-slate-600">
            <ChevronDown :size="16" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow p-10 overflow-y-auto">
      <!-- Header -->
      <header class="flex items-center justify-between mb-12">
        <div>
           <h1 class="text-4xl font-bold font-outfit text-slate-900 mb-2">Restaurant Dashboard</h1>
           <p class="text-slate-500 text-lg italic">{{ restaurant?.name || 'Loading...' }}</p>
        </div>
        <button @click="showAddModal = true" class="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all">
          <Plus :size="20" /> Add New Item
        </button>
      </header>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div v-for="stat in stats" :key="stat.label" class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div :class="[stat.bg, stat.color, 'w-12 h-12 rounded-2xl flex items-center justify-center mb-4']">
            <component :is="stat.icon" :size="24" />
          </div>
          <div class="text-slate-500 font-medium mb-1">{{ stat.label }}</div>
          <div class="text-3xl font-bold font-outfit text-slate-900">{{ stat.value }}</div>
        </div>
      </div>

      <!-- Products Table -->
      <div class="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div class="p-8 border-b border-slate-50 flex items-center justify-between">
          <h2 class="text-2xl font-bold font-outfit text-slate-900">Menu Items</h2>
          <div class="relative max-w-xs w-full">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
            <input v-model="searchQuery" type="text" placeholder="Search items..." class="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/10 transition-all outline-none" />
          </div>
        </div>

        <div v-if="products.length === 0" class="p-8 text-center text-slate-500">
          <p>No menu items yet. Add your first item!</p>
        </div>

        <div v-else-if="filteredProducts.length === 0" class="p-8 text-center text-slate-500">
          <p>No items match your search.</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 text-slate-500 text-sm font-bold">
                <th class="px-8 py-4">Item Name</th>
                <th class="px-8 py-4">Category</th>
                <th class="px-8 py-4">Price</th>
                <th class="px-8 py-4">Prep Time</th>
                <th class="px-8 py-4">Ingredients</th>
                <th class="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="product in filteredProducts" :key="product.id" class="hover:bg-slate-50/50 transition-colors">
                <td class="px-8 py-5 font-bold text-slate-900">{{ product.name }}</td>
                <td class="px-8 py-5 text-slate-600">{{ product.category || 'N/A' }}</td>
                <td class="px-8 py-5 font-bold text-slate-900">${{ product.price.toFixed(2) }}</td>
                <td class="px-8 py-5 text-slate-600">{{ product.preparationTime }}m</td>
                <td class="px-8 py-5 text-slate-600 text-sm">{{ product.ingredients || 'N/A' }}</td>
                <td class="px-8 py-5 text-right">
                   <button @click="deleteProduct(product.id)" class="text-red-600 hover:text-red-700 font-bold">
                     <Trash2 :size="18" />
                   </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- Add Product Modal -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-[2rem] p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-3xl font-bold font-outfit text-slate-900">Add New Menu Item</h2>
          <button @click="showAddModal = false" class="text-slate-400 hover:text-slate-600">
            <X :size="24" />
          </button>
        </div>

        <div class="space-y-4">
          <!-- Item Name -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Item Name *</label>
            <input v-model="formData.name" type="text" placeholder="e.g., Grilled Chicken Burger" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Price -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Price (USD) *</label>
            <input v-model.number="formData.price" type="number" placeholder="9.99" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Category -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Category</label>
            <input v-model="formData.category" type="text" placeholder="e.g., Burgers, Salads" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Description</label>
            <textarea v-model="formData.description" placeholder="Describe your item..." class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" rows="3"></textarea>
          </div>

          <!-- Ingredients -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Ingredients</label>
            <input v-model="formData.ingredients" type="text" placeholder="e.g., Chicken, Lettuce, Tomato, Cheese" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Preparation Time -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Preparation Time (minutes)</label>
            <input v-model.number="formData.preparationTime" type="number" placeholder="15" class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Image URL -->
          <div>
            <label class="block text-sm font-bold text-slate-900 mb-2">Image URL</label>
            <input v-model="formData.imageUrl" type="text" placeholder="https://..." class="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <!-- Buttons -->
          <div class="flex gap-4 mt-8">
            <button @click="addProduct" class="flex-1 px-6 py-3 bg-primary-500 text-white font-bold rounded-xl hover:bg-primary-600 transition-all">
              Add Item
            </button>
            <button @click="showAddModal = false; resetForm()" class="flex-1 px-6 py-3 border border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-all">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
