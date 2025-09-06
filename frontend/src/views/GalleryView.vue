<template>
  <div class="gallery-page bg-gray-100 py-8">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">Sua Galeria de Imagens</h2>

      <div v-if="authStore.loading" class="text-center text-gray-600">
        Carregando galeria...
      </div>

      <div v-else-if="!authStore.isLoggedIn" class="text-center text-gray-600">
        <p class="mb-4">Você precisa estar logado para ver sua galeria.</p>
        <router-link to="/login" class="text-blue-600 hover:underline">Fazer Login</router-link>
      </div>

      <div v-else-if="images.length === 0" class="text-center text-gray-600">
        <p>Você ainda não gerou nenhuma imagem. Comece a criar agora!</p>
        <router-link to="/generate" class="text-blue-600 hover:underline mt-4 block">Gerar Imagem</router-link>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="image in images" :key="image.id" class="bg-white rounded-lg shadow-md overflow-hidden">
          <img :src="image.url" :alt="image.prompt" class="w-full h-48 object-cover" />
          <div class="p-4">
            <p class="text-sm text-gray-700 mb-2 truncate">{{ image.prompt }}</p>
            <p class="text-xs text-gray-500">Gerado em: {{ new Date(image.createdAt).toLocaleDateString() }}</p>
            <div class="mt-4 flex justify-between items-center">
              <button
                @click="downloadImage(image.url, image.id)"
                class="bg-blue-500 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-600 transition-colors"
              >
                Download
              </button>
              <button
                @click="editImage(image.url)"
                class="bg-purple-500 text-white px-3 py-1 rounded-md text-sm hover:bg-purple-600 transition-colors"
              >
                Editar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { db } from '@/firebase/config'
import { collection, query, where, orderBy, onSnapshot, type DocumentData } from 'firebase/firestore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const images = ref<DocumentData[]>([])
let unsubscribe: (() => void) | null = null

onMounted(() => {
  if (authStore.isLoggedIn) {
    fetchUserImages()
  } else {
    // Watch for login state change
    const unwatch = authStore.$subscribe((mutation, state) => {
      if (state.isLoggedIn) {
        fetchUserImages()
        unwatch() // Unsubscribe after login
      }
    })
  }
})

onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
  }
})

const fetchUserImages = () => {
  if (!authStore.user) return

  const q = query(
    collection(db, `users/${authStore.user.uid}/images`),
    orderBy("createdAt", "desc")
  )

  unsubscribe = onSnapshot(q, (snapshot) => {
    images.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  }, (error) => {
    console.error("Error fetching images: ", error)
  })
}

const downloadImage = (url: string, id: string) => {
  const link = document.createElement('a')
  link.href = url
  link.download = `shellflux-image-${id}.png`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const editImage = (url: string) => {
  // Navigate to the editor and pass the image URL
  router.push({ name: 'edit', query: { imageUrl: url } })
}
</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>


