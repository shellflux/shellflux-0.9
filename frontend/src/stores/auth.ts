import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User
} from 'firebase/auth'
import { auth } from '@/firebase/config'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref(true)

  const isLoggedIn = computed(() => !!user.value)

  // Initialize auth state listener
  const initAuth = () => {
    onAuthStateChanged(auth, (firebaseUser) => {
      user.value = firebaseUser
      loading.value = false
    })
  }

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      user.value = result.user
      return { success: true, user: result.user }
    } catch (error: any) {
      console.error('Error signing in with Google:', error)
      return { success: false, error: error.message }
    }
  }

  // Sign in with email and password
  const signInWithEmail = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      user.value = result.user
      return { success: true, user: result.user }
    } catch (error: any) {
      console.error('Error signing in with email:', error)
      return { success: false, error: error.message }
    }
  }

  // Create account with email and password
  const createAccount = async (email: string, password: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)
      user.value = result.user
      return { success: true, user: result.user }
    } catch (error: any) {
      console.error('Error creating account:', error)
      return { success: false, error: error.message }
    }
  }

  // Sign out
  const logout = async () => {
    try {
      await signOut(auth)
      user.value = null
      return { success: true }
    } catch (error: any) {
      console.error('Error signing out:', error)
      return { success: false, error: error.message }
    }
  }

  return {
    user,
    loading,
    isLoggedIn,
    initAuth,
    signInWithGoogle,
    signInWithEmail,
    createAccount,
    logout
  }
})

