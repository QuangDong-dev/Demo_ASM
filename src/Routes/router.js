import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../Views/Client/HomeView.vue'
import ProductListView from '../Views/Client/ProductListView.vue'
import ProductDetailView from '../Views/Client/ProductDetailView.vue'
import ContactView from '../Views/Client/ContactView.vue'
import CartView from '../Views/Client/CartView.vue'
import LoginView from '../Views/Client/LoginView.vue'
import RegisterView from '../Views/Client/RegisterView.vue'
import ProductList from '../Views/Admin/ProductsList.vue'
import Dashbroad from '../Views/Admin/Dashbroad.vue'

const routes = [
    
    { path: "/", component: HomeView },
    // { path: '/', name: 'Home', component: HomeView },
    { path: '/product', component: ProductListView },
    { path: '/detail', component: ProductDetailView },
    { path: '/contact', component: ContactView },
    { path: '/cart', component: CartView },
    { path: '/login', component: LoginView },
    { path: '/register', component: RegisterView },
    { path: "/admin", component: Dashbroad },
    { path: "/products", component: ProductList }
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})