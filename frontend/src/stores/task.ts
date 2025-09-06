import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Task {
  id: string
  type: 'text-to-image' | 'image-to-image' | 'inpainting'
  prompt: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  imageUrl?: string
  originalImageUrl?: string
  maskImageUrl?: string
  createdAt: Date
  completedAt?: Date
  error?: string
}

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const currentTask = ref<Task | null>(null)

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date()
    }
    tasks.value.unshift(newTask)
    return newTask
  }

  const updateTaskStatus = (taskId: string, status: Task['status'], data?: Partial<Task>) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.status = status
      if (data) {
        Object.assign(task, data)
      }
      if (status === 'completed' || status === 'error') {
        task.completedAt = new Date()
        if (currentTask.value?.id === taskId) {
          currentTask.value = null
        }
      }
    }
  }

  const setCurrentTask = (task: Task) => {
    currentTask.value = task
    updateTaskStatus(task.id, 'processing')
  }

  const clearTasks = () => {
    tasks.value = []
    currentTask.value = null
  }

  const getPendingTasks = () => {
    return tasks.value.filter(task => task.status === 'pending')
  }

  const getCompletedTasks = () => {
    return tasks.value.filter(task => task.status === 'completed')
  }

  return {
    tasks,
    currentTask,
    addTask,
    updateTaskStatus,
    setCurrentTask,
    clearTasks,
    getPendingTasks,
    getCompletedTasks
  }
})

