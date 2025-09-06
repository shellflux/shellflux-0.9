import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import UploadArea from '@/components/UploadArea.vue'
import CanvasEditor from '@/components/CanvasEditor.vue'
import Login from '@/components/Login.vue'
import Register from '@/components/Register.vue'
import Profile from '@/components/Profile.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/generate',
      name: 'generate',
      component: UploadArea,
      meta: { requiresAuth: true }
    },
    {
      path: '/edit',
      name: 'edit',
      component: CanvasEditor,
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/register',
      name: 'register',
      component: Register
    },
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      meta: { requiresAuth: true }
    },
    {
      path: '/pricing',
      name: 'pricing',
      // component: Pricing, // Will be created later
      component: () => import("../views/PricingView.vue")
    },
    {
      path: '/gallery',
      name: 'gallery',
      // component: Gallery, // Will be created later
      component: () => import("../views/GalleryView.vue"),
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  // Ensure auth state is initialized before checking
  if (authStore.loading) {
    await new Promise(resolve => {
      const unsubscribe = authStore.$onAction(({ name, after }) => {
        if (name === 'initAuth') {
          after(() => {
            unsubscribe()
            resolve(true)
          })
        }
      })
    })
  }

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const isLoggedIn = authStore.isLoggedIn

  if (requiresAuth && !isLoggedIn) {
    next('/login')
  } else if ((to.name === 'login' || to.name === 'register') && isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router
