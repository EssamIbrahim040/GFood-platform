import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: () => import('../views/customer/Home.vue'),
        },
        {
            path: '/login',
            component: () => import('../views/auth/Login.vue'),
        },
        {
            path: '/register',
            component: () => import('../views/auth/Register.vue'),
        },
        {
            path: '/restaurants',
            component: () => import('../views/customer/Restaurants.vue'),
        },
        {
            path: '/restaurant/:id',
            component: () => import('../views/customer/RestaurantDetails.vue'),
        },
        {
            path: '/customer-dashboard',
            component: () => import('../views/customer/Dashboard.vue'),
            meta: { requiresAuth: true, role: 'CUSTOMER' },
        },
        {
            path: '/order-tracking/:id',
            component: () => import('../views/customer/OrderTracking.vue'),
            meta: { requiresAuth: true, role: 'CUSTOMER' },
        },
        {
            path: '/offers',
            component: () => import('../views/customer/Offers.vue'),
        },
        {
            path: '/restaurant-dashboard',
            component: () => import('../views/restaurant/Dashboard.vue'),
            meta: { requiresAuth: true, role: 'RESTAURANT_OWNER' },
        },
        {
            path: '/admin-dashboard',
            component: () => import('../views/admin/Dashboard.vue'),
            meta: { requiresAuth: true, role: 'ADMIN' },
        },
        {
            path: '/delivery-dashboard',
            component: () => import('../views/delivery/Dashboard.vue'),
            meta: { requiresAuth: true, role: 'DRIVER' },
        },
        {
            path: '/admin/restaurants',
            component: () => import('../views/admin/RestaurantManagement.vue'),
            meta: { requiresAuth: true, role: 'ADMIN' },
        },
        {
            path: '/admin/drivers',
            component: () => import('../views/admin/DriverManagement.vue'),
            meta: { requiresAuth: true, role: 'ADMIN' },
        },
    ],
});

router.beforeEach(async (to, from, next) => {
    const auth = useAuthStore();
    if (!auth.user && auth.token) {
        await auth.fetchUserProfile();
    }

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return next('/login');
    } else if (to.meta.role && auth.userRole !== to.meta.role) {
        return next('/');
    } else {
        return next();
    }
});

export default router;
