import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from '../api/axios';

export const useAuthStore = defineStore('auth', () => {
    const user = ref<any>(null);
    const token = ref<string | null>(localStorage.getItem('token'));
    const loading = ref(false);

    const isAuthenticated = computed(() => !!token.value);
    const userRole = computed(() => user.value?.role);

    async function login(credentials: any) {
        loading.value = true;
        try {
            const response = await axios.post('/auth/login', credentials);
            token.value = response.data.access_token;
            localStorage.setItem('token', token.value!);
            await fetchUserProfile();
            return true;
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        } finally {
            loading.value = false;
        }
    }

    async function register(userData: any) {
        loading.value = true;
        try {
            const response = await axios.post('/auth/register', userData);
            token.value = response.data.access_token;
            localStorage.setItem('token', token.value!);
            await fetchUserProfile();
            return true;
        } catch (error) {
            console.error('Registration failed', error);
            throw error;
        } finally {
            loading.value = false;
        }
    }

    async function fetchUserProfile() {
        if (!token.value) return;
        try {
            const response = await axios.get('/auth/me');
            user.value = response.data;
        } catch (error) {
            logout();
        }
    }

    function logout() {
        user.value = null;
        token.value = null;
        localStorage.removeItem('token');
    }

    return {
        user,
        token,
        loading,
        isAuthenticated,
        userRole,
        login,
        register,
        logout,
        fetchUserProfile
    };
});
