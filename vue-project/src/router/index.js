import { createWebHistory, createRouter } from 'vue-router'
import HomeViews from '@/views/HomeViews.vue'
import ContactsView from '@/views/ContactsView.vue'
import AboutView from '@/views/AboutView.vue'
const routes = [
    {
        path:'/',
        component:HomeViews

    },
    {
        path:'/about',
        component:AboutView

    },
    {
        path:'/contacts',
        component:ContactsView

    }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router