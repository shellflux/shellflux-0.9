<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { onMounted } from 'vue'

const authStore = useAuthStore()

onMounted(() => {
  authStore.initAuth()
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <header class="bg-white shadow-md p-4 flex justify-between items-center">
      <div class="flex items-center">
        <img alt="Shellflux Logo" src="/shellflux-logo.svg" class="h-8 mr-3" />
        <RouterLink to="/" class="text-2xl font-bold text-gray-800">Shellflux</RouterLink>
      </div>
      <nav class="flex space-x-4">
        <RouterLink to="/generate" class="text-gray-600 hover:text-blue-600">Gerar</RouterLink>
        <RouterLink to="/edit" class="text-gray-600 hover:text-blue-600">Editar</RouterLink>
        <RouterLink to="/gallery" class="text-gray-600 hover:text-blue-600">Galeria</RouterLink>
        <RouterLink to="/pricing" class="text-gray-600 hover:text-blue-600">Preços</RouterLink>
        <RouterLink v-if="!authStore.isLoggedIn" to="/login" class="text-gray-600 hover:text-blue-600">Login</RouterLink>
        <RouterLink v-if="authStore.isLoggedIn" to="/profile" class="text-gray-600 hover:text-blue-600">Perfil</RouterLink>
        <button v-if="authStore.isLoggedIn" @click="authStore.logout()" class="text-gray-600 hover:text-blue-600">Sair</button>
      </nav>
    </header>

    <main class="flex-grow container mx-auto p-4">
      <RouterView />
    </main>

    <footer class="bg-gray-800 text-white p-4 text-center">
      <p>&copy; 2025 Shellflux. Todos os direitos reservados.</p>
    </footer>
  </div>
</template>

<style>
/* Adicione estilos globais do Tailwind aqui, se necessário */
</style>
