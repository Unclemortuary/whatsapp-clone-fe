import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/components/home-page.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/home/john_doe',
    },
    {
      path: '/home/:username',
      component: HomePage,
    }],
})

export default router
