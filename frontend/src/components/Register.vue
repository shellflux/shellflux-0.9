<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Registrar</h2>
      
      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            id="email"
            v-model="email"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="seu@email.com"
            required
          />
        </div>
        <div class="mb-6">
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Senha</label>
          <input
            type="password"
            id="password"
            v-model="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Sua senha (mínimo 6 caracteres)"
            required
          />
        </div>
        
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isLoading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Registrando...
          </span>
          <span v-else>Registrar</span>
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-gray-600">Ou registre-se com</p>
        <button
          @click="signInWithGoogle"
          :disabled="isLoading"
          class="mt-4 w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img src="/google-logo.svg" alt="Google Logo" class="h-5 w-5 mr-2" />
          Google
        </button>
      </div>

      <p v-if="error" class="mt-4 text-center text-red-600 text-sm">{{ error }}</p>

      <p class="mt-6 text-center text-sm text-gray-600">
        Já tem uma conta? 
        <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-500">Entrar</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref<string | null>(null)
const isLoading = ref(false)

const handleRegister = async () => {
  isLoading.value = true
  error.value = null
  const { success, error: authError } = await authStore.createAccount(email.value, password.value)
  if (success) {
    router.push('/') // Redirect to home or dashboard
  } else {
    error.value = authError
  }
  isLoading.value = false
}

const signInWithGoogle = async () => {
  isLoading.value = true
  error.value = null
  const { success, error: authError } = await authStore.signInWithGoogle()
  if (success) {
    router.push('/') // Redirect to home or dashboard
  } else {
    error.value = authError
  }
  isLoading.value = false
}
</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>


