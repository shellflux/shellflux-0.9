<template>
  <main class="container mx-auto px-4 py-8">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        Shellflux - Processamento de Imagens com IA
      </h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Transforme suas imagens com o poder da inteligência artificial. 
        Remova fundos, aumente a resolução, melhore a qualidade e muito mais.
      </p>
    </div>

    <UploadArea @task-created="handleTaskCreated" />

    <div v-if="recentTasks.length > 0" class="mt-12">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Tarefas Recentes</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="task in recentTasks" 
          :key="task.id"
          class="bg-white rounded-lg shadow-md p-6"
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-gray-900">{{ getTaskTypeName(task.task_type) }}</h3>
            <span 
              :class="getStatusClass(task.status)"
              class="px-2 py-1 rounded-full text-xs font-medium"
            >
              {{ getStatusText(task.status) }}
            </span>
          </div>
          
          <div v-if="task.input_file_path" class="mb-4">
            <img 
              :src="`http://localhost:5000/static/${task.input_file_path}`" 
              :alt="task.task_type"
              class="w-full h-32 object-cover rounded-lg"
            />
          </div>

          <div v-if="task.output_file_path && task.status === 'completed'" class="mb-4">
            <h4 class="text-sm font-medium text-gray-700 mb-2">Resultado:</h4>
            <img 
              :src="`http://localhost:5000/static/${task.output_file_path}`" 
              :alt="task.task_type + ' processed'"
              class="w-full h-32 object-cover rounded-lg"
            />
          </div>

          <div class="text-sm text-gray-500">
            <p>Criado: {{ formatDate(task.created_at) }}</p>
            <p v-if="task.completed_at">Concluído: {{ formatDate(task.completed_at) }}</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import { ref, onMounted } from 'vue'
import UploadArea from '../components/UploadArea.vue'
import { apiClient } from '../lib/api.js'

export default {
  name: 'HomeView',
  components: {
    UploadArea
  },
  setup() {
    const recentTasks = ref([])

    const handleTaskCreated = (task) => {
      recentTasks.value.unshift(task)
      // Manter apenas as 6 tarefas mais recentes
      if (recentTasks.value.length > 6) {
        recentTasks.value = recentTasks.value.slice(0, 6)
      }
    }

    const loadRecentTasks = async () => {
      try {
        const response = await apiClient.getUserTasks(1, 1, 6) // Usuário demo
        recentTasks.value = response.tasks || []
      } catch (error) {
        console.error('Erro ao carregar tarefas:', error)
      }
    }

    const getTaskTypeName = (taskType) => {
      const names = {
        'remove_background': 'Remover Fundo',
        'upscale': 'Aumentar Resolução',
        'enhance': 'Melhorar Qualidade',
        'colorize': 'Colorizar',
        'style_transfer': 'Transferência de Estilo'
      }
      return names[taskType] || taskType
    }

    const getStatusClass = (status) => {
      const classes = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'processing': 'bg-blue-100 text-blue-800',
        'completed': 'bg-green-100 text-green-800',
        'failed': 'bg-red-100 text-red-800'
      }
      return classes[status] || 'bg-gray-100 text-gray-800'
    }

    const getStatusText = (status) => {
      const texts = {
        'pending': 'Pendente',
        'processing': 'Processando',
        'completed': 'Concluído',
        'failed': 'Falhou'
      }
      return texts[status] || status
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleString('pt-BR')
    }

    onMounted(() => {
      loadRecentTasks()
    })

    return {
      recentTasks,
      handleTaskCreated,
      getTaskTypeName,
      getStatusClass,
      getStatusText,
      formatDate
    }
  }
}
</script>
