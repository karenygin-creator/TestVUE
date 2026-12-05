import { createWebHistory, createRouter } from 'vue-router'
import HomeViews from '@/views/HomeViews.vue'
import ContactsView from '@/views/ContactsView.vue'
import AboutView from '@/views/AboutView.vue'
const routes = [
    {
        path:'/',
        name:"home",
        component:HomeViews

    },
    {
        path:'/about-us',
        name:"about",
        component:AboutView

    },
    {
        path:'/contacts',
        name:"contacts",
        component:ContactsView

    }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router