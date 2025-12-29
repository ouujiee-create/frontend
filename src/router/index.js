import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'PageHome',
    component: () => import('@/page/pageHome/index.vue'),

  },
  {
    path: '/login',
    name: 'PageLogin',
    component: () => import('@/page/pageLogin/index.vue'),
  },
]

const router = new VueRouter({
  routes
})

export default router
