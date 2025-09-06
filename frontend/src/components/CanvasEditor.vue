<template>
  <div class="canvas-editor">
    <div class="bg-white rounded-lg shadow-lg p-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Editor de Canvas</h2>
      
      <!-- Toolbar -->
      <div class="toolbar mb-6 flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
        <!-- Tool Selection -->
        <div class="flex items-center space-x-2">
          <label class="text-sm font-medium text-gray-700">Ferramenta:</label>
          <select v-model="currentTool" class="px-3 py-1 border border-gray-300 rounded-md text-sm">
            <option value="brush">Pincel</option>
            <option value="eraser">Borracha</option>
            <option value="rectangle">Retângulo</option>
            <option value="circle">Círculo</option>
          </select>
        </div>

        <!-- Brush Size -->
        <div class="flex items-center space-x-2">
          <label class="text-sm font-medium text-gray-700">Tamanho:</label>
          <input
            v-model="brushSize"
            type="range"
            min="1"
            max="50"
            class="w-20"
          />
          <span class="text-sm text-gray-600">{{ brushSize }}px</span>
        </div>

        <!-- Color Picker -->
        <div class="flex items-center space-x-2">
          <label class="text-sm font-medium text-gray-700">Cor:</label>
          <input
            v-model="brushColor"
            type="color"
            class="w-8 h-8 border border-gray-300 rounded cursor-pointer"
          />
        </div>

        <!-- Zoom Controls -->
        <div class="flex items-center space-x-2">
          <label class="text-sm font-medium text-gray-700">Zoom:</label>
          <button
            @click="zoomOut"
            class="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
          >
            -
          </button>
          <span class="text-sm text-gray-600 min-w-[60px] text-center">{{ Math.round(zoom * 100) }}%</span>
          <button
            @click="zoomIn"
            class="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
          >
            +
          </button>
        </div>

        <!-- Actions -->
        <div class="flex items-center space-x-2 ml-auto">
          <button
            @click="clearCanvas"
            class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
          >
            Limpar
          </button>
          <button
            @click="undoLastAction"
            :disabled="!canUndo"
            class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            Desfazer
          </button>
        </div>
      </div>

      <!-- Canvas Container -->
      <div class="canvas-container relative border border-gray-300 rounded-lg overflow-hidden bg-gray-100">
        <div
          ref="canvasContainer"
          class="relative"
          :style="{ transform: `scale(${zoom})`, transformOrigin: 'top left' }"
        >
          <!-- Base Image Canvas -->
          <canvas
            ref="baseCanvas"
            :width="canvasWidth"
            :height="canvasHeight"
            class="absolute top-0 left-0 bg-white"
          ></canvas>
          
          <!-- Mask Canvas (for drawing) -->
          <canvas
            ref="maskCanvas"
            :width="canvasWidth"
            :height="canvasHeight"
            class="absolute top-0 left-0 cursor-crosshair"
            @mousedown="startDrawing"
            @mousemove="draw"
            @mouseup="stopDrawing"
            @mouseleave="stopDrawing"
          ></canvas>
        </div>
      </div>

      <!-- Prompt Input for Inpainting -->
      <div class="mt-6">
        <label for="inpaintPrompt" class="block text-sm font-medium text-gray-700 mb-2">
          Prompt para Inpainting
        </label>
        <textarea
          id="inpaintPrompt"
          v-model="inpaintPrompt"
          rows="2"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Descreva o que você quer na área marcada..."
        ></textarea>
      </div>

      <!-- Action Buttons -->
      <div class="mt-6 flex justify-center space-x-4">
        <button
          @click="processInpainting"
          :disabled="!inpaintPrompt.trim() || isProcessing"
          class="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span v-if="isProcessing" class="flex items-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processando...
          </span>
          <span v-else>Aplicar Inpainting</span>
        </button>
        
        <button
          @click="saveCanvas"
          class="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          Salvar Canvas
        </button>
      </div>

      <!-- Result Display -->
      <div v-if="resultImage" class="mt-6">
        <h3 class="text-lg font-medium text-gray-800 mb-3">Resultado do Inpainting</h3>
        <div class="bg-gray-50 rounded-lg p-4">
          <img :src="resultImage" alt="Inpainting Result" class="max-w-full h-auto rounded-lg mx-auto" />
        </div>
      </div>

      <!-- Error Display -->
      <div v-if="error" class="mt-4 bg-red-50 border border-red-200 rounded-md p-4">
        <div class="flex">
          <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          <div class="ml-3">
            <h3 class="text-sm font-medium text-red-800">Erro no processamento</h3>
            <p class="mt-1 text-sm text-red-700">{{ error }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useTaskStore } from '@/stores/task'
import { useAuthStore } from '@/stores/auth'
import { httpsCallable } from 'firebase/functions'
import { functions } from '@/firebase/config'

const taskStore = useTaskStore()
const authStore = useAuthStore()

// Canvas refs
const baseCanvas = ref<HTMLCanvasElement | null>(null)
const maskCanvas = ref<HTMLCanvasElement | null>(null)
const canvasContainer = ref<HTMLDivElement | null>(null)

// Canvas properties
const canvasWidth = ref(800)
const canvasHeight = ref(600)
const zoom = ref(1)

// Drawing state
const isDrawing = ref(false)
const currentTool = ref<'brush' | 'eraser' | 'rectangle' | 'circle'>('brush')
const brushSize = ref(20)
const brushColor = ref('#000000')
const lastX = ref(0)
const lastY = ref(0)

// Canvas contexts
let baseCtx: CanvasRenderingContext2D | null = null
let maskCtx: CanvasRenderingContext2D | null = null

// History for undo functionality
const canvasHistory = ref<ImageData[]>([])
const canUndo = ref(false)

// Inpainting
const inpaintPrompt = ref('')
const isProcessing = ref(false)
const resultImage = ref<string | null>(null)
const error = ref<string | null>(null)

// Base image
const baseImageUrl = ref<string | null>(null)

onMounted(() => {
  initializeCanvas()
})

const initializeCanvas = () => {
  if (baseCanvas.value && maskCanvas.value) {
    baseCtx = baseCanvas.value.getContext('2d')
    maskCtx = maskCanvas.value.getContext('2d')
    
    if (maskCtx) {
      maskCtx.lineCap = 'round'
      maskCtx.lineJoin = 'round'
      saveCanvasState()
    }
  }
}

const saveCanvasState = () => {
  if (maskCtx && maskCanvas.value) {
    const imageData = maskCtx.getImageData(0, 0, canvasWidth.value, canvasHeight.value)
    canvasHistory.value.push(imageData)
    if (canvasHistory.value.length > 20) {
      canvasHistory.value.shift()
    }
    canUndo.value = canvasHistory.value.length > 1
  }
}

const getMousePos = (event: MouseEvent) => {
  if (!maskCanvas.value) return { x: 0, y: 0 }
  
  const rect = maskCanvas.value.getBoundingClientRect()
  return {
    x: (event.clientX - rect.left) / zoom.value,
    y: (event.clientY - rect.top) / zoom.value
  }
}

const startDrawing = (event: MouseEvent) => {
  if (!maskCtx) return
  
  isDrawing.value = true
  const pos = getMousePos(event)
  lastX.value = pos.x
  lastY.value = pos.y
  
  saveCanvasState()
  
  if (currentTool.value === 'brush' || currentTool.value === 'eraser') {
    maskCtx.beginPath()
    maskCtx.moveTo(pos.x, pos.y)
  }
}

const draw = (event: MouseEvent) => {
  if (!isDrawing.value || !maskCtx) return
  
  const pos = getMousePos(event)
  
  maskCtx.lineWidth = brushSize.value
  
  if (currentTool.value === 'brush') {
    maskCtx.globalCompositeOperation = 'source-over'
    maskCtx.strokeStyle = brushColor.value
    maskCtx.lineTo(pos.x, pos.y)
    maskCtx.stroke()
  } else if (currentTool.value === 'eraser') {
    maskCtx.globalCompositeOperation = 'destination-out'
    maskCtx.lineTo(pos.x, pos.y)
    maskCtx.stroke()
  } else if (currentTool.value === 'rectangle') {
    // Clear and redraw rectangle
    const lastState = canvasHistory.value[canvasHistory.value.length - 1]
    if (lastState) {
      maskCtx.putImageData(lastState, 0, 0)
    }
    
    maskCtx.globalCompositeOperation = 'source-over'
    maskCtx.strokeStyle = brushColor.value
    maskCtx.lineWidth = brushSize.value
    maskCtx.strokeRect(
      Math.min(lastX.value, pos.x),
      Math.min(lastY.value, pos.y),
      Math.abs(pos.x - lastX.value),
      Math.abs(pos.y - lastY.value)
    )
  } else if (currentTool.value === 'circle') {
    // Clear and redraw circle
    const lastState = canvasHistory.value[canvasHistory.value.length - 1]
    if (lastState) {
      maskCtx.putImageData(lastState, 0, 0)
    }
    
    const radius = Math.sqrt(Math.pow(pos.x - lastX.value, 2) + Math.pow(pos.y - lastY.value, 2))
    maskCtx.globalCompositeOperation = 'source-over'
    maskCtx.strokeStyle = brushColor.value
    maskCtx.lineWidth = brushSize.value
    maskCtx.beginPath()
    maskCtx.arc(lastX.value, lastY.value, radius, 0, 2 * Math.PI)
    maskCtx.stroke()
  }
}

const stopDrawing = () => {
  if (!isDrawing.value) return
  isDrawing.value = false
  
  if (maskCtx && (currentTool.value === 'brush' || currentTool.value === 'eraser')) {
    maskCtx.beginPath()
  }
}

const clearCanvas = () => {
  if (maskCtx) {
    maskCtx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
    saveCanvasState()
  }
}

const undoLastAction = () => {
  if (canvasHistory.value.length > 1 && maskCtx) {
    canvasHistory.value.pop() // Remove current state
    const previousState = canvasHistory.value[canvasHistory.value.length - 1]
    maskCtx.putImageData(previousState, 0, 0)
    canUndo.value = canvasHistory.value.length > 1
  }
}

const zoomIn = () => {
  zoom.value = Math.min(zoom.value * 1.2, 3)
}

const zoomOut = () => {
  zoom.value = Math.max(zoom.value / 1.2, 0.1)
}

const loadBaseImage = (imageUrl: string) => {
  if (!baseCtx || !baseCanvas.value) return
  
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    // Resize canvas to fit image
    canvasWidth.value = img.width
    canvasHeight.value = img.height
    
    // Redraw on both canvases
    if (baseCanvas.value && maskCanvas.value) {
      baseCanvas.value.width = img.width
      baseCanvas.value.height = img.height
      maskCanvas.value.width = img.width
      maskCanvas.value.height = img.height
      
      baseCtx?.drawImage(img, 0, 0)
      initializeCanvas()
    }
  }
  img.src = imageUrl
}

const processInpainting = async () => {
  if (!inpaintPrompt.value.trim() || !maskCanvas.value || !baseCanvas.value) return
  
  if (!authStore.isLoggedIn) {
    error.value = 'Você precisa estar logado para processar inpainting.'
    return
  }

  isProcessing.value = true
  error.value = null
  resultImage.value = null

  try {
    // Get base image as base64
    const baseImageBase64 = baseCanvas.value.toDataURL('image/png')
    
    // Get mask as base64
    const maskImageBase64 = maskCanvas.value.toDataURL('image/png')

    // Add task to queue
    const task = taskStore.addTask({
      type: 'inpainting',
      prompt: inpaintPrompt.value,
      originalImageUrl: baseImageBase64,
      maskImageUrl: maskImageBase64
    })

    taskStore.setCurrentTask(task)

    // Call Firebase Function
    const generateImageWithAI = httpsCallable(functions, 'generateImageWithAI')
    const result = await generateImageWithAI({
      prompt: inpaintPrompt.value,
      imageBase64: baseImageBase64,
      maskBase64: maskImageBase64
    })

    const data = result.data as any

    if (data.success && data.imageUrl) {
      resultImage.value = data.imageUrl
      taskStore.updateTaskStatus(task.id, 'completed', {
        imageUrl: data.imageUrl
      })
    } else {
      throw new Error(data.error || 'Erro desconhecido no inpainting')
    }
  } catch (err: any) {
    console.error('Error processing inpainting:', err)
    error.value = err.message || 'Erro ao processar inpainting. Tente novamente.'
    if (taskStore.currentTask) {
      taskStore.updateTaskStatus(taskStore.currentTask.id, 'error', {
        error: error.value
      })
    }
  } finally {
    isProcessing.value = false
  }
}

const saveCanvas = () => {
  if (maskCanvas.value) {
    const link = document.createElement('a')
    link.href = maskCanvas.value.toDataURL('image/png')
    link.download = `shellflux-mask-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

// Watch for tool changes to update cursor
watch(currentTool, (newTool) => {
  if (maskCanvas.value) {
    switch (newTool) {
      case 'brush':
        maskCanvas.value.style.cursor = 'crosshair'
        break
      case 'eraser':
        maskCanvas.value.style.cursor = 'grab'
        break
      case 'rectangle':
      case 'circle':
        maskCanvas.value.style.cursor = 'crosshair'
        break
    }
  }
})

// Expose method to load base image
defineExpose({
  loadBaseImage
})
</script>

<style scoped>
.canvas-container {
  max-width: 100%;
  max-height: 70vh;
  overflow: auto;
}
</style>

