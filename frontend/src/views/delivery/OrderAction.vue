<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import api from '../../api/axios';

interface Order {
  id: string;
  restaurant: string;
  distance: string;
  payout: string;
}

const props = defineProps<{ order: Order }>();
const emit = defineEmits(['accepted', 'rejected']);
const loading = ref(false);
const auth = useAuthStore();

async function acceptOrder() {
  loading.value = true;
  try {
    await api.post('/orders/accept', { orderId: props.order.id });
    emit('accepted', props.order.id);
  } catch (e) {
    console.error('Failed to accept order', e);
  } finally {
    loading.value = false;
  }
}

async function rejectOrder() {
  loading.value = true;
  try {
    await api.post('/orders/reject', { orderId: props.order.id });
    emit('rejected', props.order.id);
  } catch (e) {
    console.error('Failed to reject order', e);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="flex gap-2 mt-2">
    <button
      @click="acceptOrder"
      :disabled="loading"
      class="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors"
    >
      Accept
    </button>
    <button
      @click="rejectOrder"
      :disabled="loading"
      class="px-4 py-2 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors"
    >
      Reject
    </button>
  </div>
</template>

<style scoped>
/* No extra styles needed */
</style>
