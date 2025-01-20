import AppLayout from '@/layout/AppLayout.vue';
import { authMiddleware, unAuthMiddleware } from '@/middleware/index.js';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: AppLayout,
            beforeEnter: authMiddleware,
            children: [
                {
                    path: '/',
                    name: 'dashboard',
                    component: () => import('@/pages/dashboard/index.vue')
                },
                {
                    path: '/users',
                    name: 'users',
                    component: () => import('@/pages/users/index.vue')
                },
                {
                    path: '/user/:id',
                    name: 'user-details',
                    component: () => import('@/pages/users/details/index.vue')
                },
                {
                    path: '/user/add',
                    name: 'users-add',
                    component: () => import('@/pages/users/add/index.vue')
                },
                {
                    path: '/user/edit/:id',
                    name: 'users-edit',
                    component: () => import('@/pages/users/edit/index.vue')
                },
                {
                    path: '/teams',
                    name: 'teams',
                    component: () => import('@/pages/teams/index.vue')
                },
                {
                    path: '/team/add',
                    name: 'team-add',
                    component: () => import('@/pages/teams/add/index.vue')
                },
                {
                    path: '/team/edit/:id',
                    name: 'team-edit',
                    component: () => import('@/pages/teams/edit/index.vue')
                },
                {
                    path: '/technologies',
                    name: 'technology',
                    component: () => import('@/pages/technologies/index.vue')
                },
                {
                    path: '/technology/add',
                    name: 'technology-add',
                    component: () => import('@/pages/technologies/add/index.vue')
                },
                {
                    path: '/technology/edit/:id',
                    name: 'technology-edit',
                    component: () => import('@/pages/technologies/edit/index.vue')
                },
                {
                    path: '/settings',
                    name: 'settings',
                    component: () => import('@/pages/settings/index.vue')
                },
                {
                    path: '/resources',
                    name: 'resources',
                    component: () => import('@/pages/resource/index.vue')
                },
                {
                    path: '/resource/add',
                    name: 'resource-add',
                    component: () => import('@/pages/resource/add/index.vue')
                },
                {
                    path: '/resource/edit/:id',
                    name: 'resource-edit',
                    component: () => import('@/pages/resource/edit/index.vue')
                }
            ]
        },
        {
            path: '/login',
            name: 'login',
            beforeEnter: unAuthMiddleware
            // component: () => import('@/views/pages/Landing.vue')
        },
        {
            path: '/pages/notfound',
            name: 'notfound'
            // component: () => import('@/views/pages/NotFound.vue')
        },
        {
            path: '/login',
            name: 'Login',
            component: () => import('@/pages/login/index.vue')
        },
        {
            path: '/auth/login',
            name: 'login'
            // component: () => import('@/views/pages/auth/Login.vue')
        },
        {
            path: '/auth/access',
            name: 'accessDenied'
            // component: () => import('@/views/pages/auth/Access.vue')
        },
        {
            path: '/auth/error',
            name: 'error'
            // component: () => import('@/views/pages/auth/Error.vue')
        }
    ]
});

export default router;
