<template>
  <div class="task-queue bg-white rounded-lg shadow-lg p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Fila de Tarefas</h2>
    
    <div v-if="taskStore.tasks.length === 0" class="text-center text-gray-600">
      Nenhuma tarefa na fila.
    </div>

    <div v-else>
      <div v-for="task in taskStore.tasks" :key="task.id" class="mb-4 p-4 border rounded-md"
        :class="{
          'border-blue-300 bg-blue-50': task.status === 'pending' || task.status === 'processing',
          'border-green-300 bg-green-50': task.status === 'completed',
          'border-red-300 bg-red-50': task.status === 'error'
        }">
        <div class="flex justify-between items-center mb-2">
          <h3 class="font-semibold text-gray-800">{{ task.type === 'text-to-image' ? 'Texto para Imagem' : task.type === 'image-to-image' ? 'Imagem para Imagem' : 'Inpainting' }}</h3>
          <span class="text-sm font-medium"
            :class="{
              'text-blue-700': task.status === 'pending' || task.status === 'processing',
              'text-green-700': task.status === 'completed',
              'text-red-700': task.status === 'error'
            }">
            {{ task.status === 'pending' ? 'Pendente' : task.status === 'processing' ? 'Processando...' : task.status === 'completed' ? 'Concluído' : 'Erro' }}
          </span>
        </div>
        <p class="text-gray-700 text-sm mb-2">Prompt: {{ task.prompt }}</p>
        <p v-if="task.error" class="text-red-600 text-sm">Erro: {{ task.error }}</p>
        <div v-if="task.imageUrl" class="mt-3">
          <img :src="task.imageUrl" alt="Generated Image" class="max-w-full h-auto rounded-md" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTaskStore } from '@/stores/task'

const taskStore = useTaskStore()
</script>


