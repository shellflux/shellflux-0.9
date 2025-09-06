<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Perfil do Usuário</h2>
      
      <div v-if="authStore.user" class="text-center">
        <p class="text-lg text-gray-700 mb-2"><strong>Email:</strong> {{ authStore.user.email }}</p>
        <p class="text-lg text-gray-700 mb-4"><strong>UID:</strong> {{ authStore.user.uid }}</p>
        
        <button
          @click="handleLogout"
          :disabled="isLoading"
          class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isLoading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Saindo...
          </span>
          <span v-else>Sair</span>
        </button>
      </div>
      <div v-else class="text-center text-gray-600">
        <p>Nenhum usuário logado.</p>
        <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-500">Faça login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const isLoading = ref(false)

const handleLogout = async () => {
  isLoading.value = true
  const { success } = await authStore.logout()
  if (success) {
    router.push('/login')
  }
  isLoading.value = false
}
</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>


