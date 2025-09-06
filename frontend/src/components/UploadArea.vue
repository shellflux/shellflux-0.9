<template>
  <div class="upload-area">
    <div 
      class="upload-zone"
      :class="{ 'drag-over': isDragOver, 'uploading': isUploading }"
      @drop="handleDrop"
      @dragover.prevent="isDragOver = true"
      @dragleave="isDragOver = false"
      @click="triggerFileInput"
    >
      <input 
        ref="fileInput"
        type="file"
        accept="image/*"
        @change="handleFileSelect"
        class="hidden"
      />
      
      <div v-if="!selectedFile && !isUploading" class="upload-prompt">
        <div class="upload-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17 8L12 3L7 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 3V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3>Arraste uma imagem aqui</h3>
        <p>ou clique para selecionar</p>
        <div class="supported-formats">
          <span>Suporta: JPG, PNG, GIF, BMP, TIFF, WebP</span>
        </div>
      </div>

      <div v-else-if="selectedFile && !isUploading" class="file-preview">
        <img :src="previewUrl" :alt="selectedFile.name" class="preview-image" />
        <div class="file-info">
          <h4>{{ selectedFile.name }}</h4>
          <p>{{ formatFileSize(selectedFile.size) }}</p>
        </div>
        <button @click="removeFile" class="remove-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

      <div v-else-if="isUploading" class="uploading-state">
        <div class="spinner"></div>
        <h3>Processando imagem...</h3>
        <p>{{ uploadProgress }}%</p>
      </div>
    </div>

    <div v-if="selectedFile && !isUploading" class="task-options">
      <div class="task-type-selector">
        <label>Tipo de processamento:</label>
        <select v-model="selectedTaskType" class="task-select">
          <option v-for="taskType in taskTypes" :key="taskType.id" :value="taskType.id">
            {{ taskType.name }} ({{ taskType.credits_cost }} créditos)
          </option>
        </select>
      </div>

      <div class="task-settings" v-if="selectedTaskType">
        <div v-if="selectedTaskType === 'upscale'" class="setting-group">
          <label>Fator de ampliação:</label>
          <select v-model="settings.scale_factor">
            <option value="2">2x</option>
            <option value="4">4x</option>
            <option value="8">8x</option>
          </select>
        </div>

        <div v-if="selectedTaskType === 'style_transfer'" class="setting-group">
          <label>Estilo:</label>
          <select v-model="settings.style">
            <option value="artistic">Artístico</option>
            <option value="cartoon">Cartoon</option>
            <option value="oil_painting">Pintura a óleo</option>
          </select>
        </div>
      </div>

      <button @click="processImage" class="process-btn" :disabled="!selectedTaskType">
        Processar Imagem
      </button>
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { apiClient } from '../lib/api.js'

export default {
  name: 'UploadArea',
  emits: ['task-created'],
  setup(props, { emit }) {
    const isDragOver = ref(false)
    const isUploading = ref(false)
    const selectedFile = ref(null)
    const previewUrl = ref('')
    const fileInput = ref(null)
    const selectedTaskType = ref('remove_background')
    const taskTypes = ref([])
    const settings = ref({
      scale_factor: '2',
      style: 'artistic'
    })
    const uploadProgress = ref(0)
    const error = ref('')

    const loadTaskTypes = async () => {
      try {
        const response = await apiClient.getTaskTypes()
        taskTypes.value = response.task_types
      } catch (err) {
        console.error('Erro ao carregar tipos de tarefa:', err)
        error.value = 'Erro ao carregar tipos de tarefa'
      }
    }

    const handleDrop = (e) => {
      e.preventDefault()
      isDragOver.value = false
      
      const files = e.dataTransfer.files
      if (files.length > 0) {
        handleFile(files[0])
      }
    }

    const handleFileSelect = (e) => {
      const files = e.target.files
      if (files.length > 0) {
        handleFile(files[0])
      }
    }

    const handleFile = (file) => {
      if (!isValidFile(file)) {
        error.value = 'Tipo de arquivo não suportado'
        return
      }

      if (file.size > 16 * 1024 * 1024) { // 16MB
        error.value = 'Arquivo muito grande (máximo 16MB)'
        return
      }

      selectedFile.value = file
      error.value = ''
      
      // Criar preview
      const reader = new FileReader()
      reader.onload = (e) => {
        previewUrl.value = e.target.result
      }
      reader.readAsDataURL(file)
    }

    const isValidFile = (file) => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff', 'image/webp']
      return validTypes.includes(file.type)
    }

    const triggerFileInput = () => {
      if (!isUploading.value) {
        fileInput.value.click()
      }
    }

    const removeFile = () => {
      selectedFile.value = null
      previewUrl.value = ''
      error.value = ''
      if (fileInput.value) {
        fileInput.value.value = ''
      }
    }

    const formatFileSize = (bytes) => {
      if (bytes === 0) return '0 Bytes'
      const k = 1024
      const sizes = ['Bytes', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const processImage = async () => {
      if (!selectedFile.value || !selectedTaskType.value) return

      isUploading.value = true
      uploadProgress.value = 0
      error.value = ''

      try {
        const formData = new FormData()
        formData.append('file', selectedFile.value)
        formData.append('user_id', '1') // Usuário demo
        formData.append('task_type', selectedTaskType.value)
        formData.append('settings', JSON.stringify(settings.value))

        // Simular progresso
        const progressInterval = setInterval(() => {
          if (uploadProgress.value < 90) {
            uploadProgress.value += 10
          }
        }, 200)

        const response = await apiClient.createTask(formData)
        
        clearInterval(progressInterval)
        uploadProgress.value = 100

        emit('task-created', response.task)
        
        // Reset form
        setTimeout(() => {
          removeFile()
          isUploading.value = false
          uploadProgress.value = 0
        }, 1000)

      } catch (err) {
        console.error('Erro ao processar imagem:', err)
        error.value = err.message || 'Erro ao processar imagem'
        isUploading.value = false
        uploadProgress.value = 0
      }
    }

    onMounted(() => {
      loadTaskTypes()
    })

    return {
      isDragOver,
      isUploading,
      selectedFile,
      previewUrl,
      fileInput,
      selectedTaskType,
      taskTypes,
      settings,
      uploadProgress,
      error,
      handleDrop,
      handleFileSelect,
      triggerFileInput,
      removeFile,
      formatFileSize,
      processImage
    }
  }
}
</script>

<style scoped>
.upload-area {
  max-width: 600px;
  margin: 0 auto;
}

.upload-zone {
  border: 2px dashed #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #f8fafc;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-zone:hover {
  border-color: #3b82f6;
  background: #eff6ff;
}

.upload-zone.drag-over {
  border-color: #3b82f6;
  background: #dbeafe;
}

.upload-zone.uploading {
  cursor: not-allowed;
  opacity: 0.8;
}

.hidden {
  display: none;
}

.upload-prompt {
  color: #64748b;
}

.upload-icon {
  color: #94a3b8;
  margin-bottom: 1rem;
}

.upload-prompt h3 {
  margin: 0.5rem 0;
  color: #1e293b;
  font-size: 1.25rem;
}

.upload-prompt p {
  margin: 0.5rem 0;
  color: #64748b;
}

.supported-formats {
  margin-top: 1rem;
  font-size: 0.875rem;
  color: #94a3b8;
}

.file-preview {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.preview-image {
  max-width: 200px;
  max-height: 200px;
  border-radius: 8px;
  object-fit: cover;
}

.file-info h4 {
  margin: 0;
  color: #1e293b;
  font-size: 1rem;
}

.file-info p {
  margin: 0.25rem 0 0 0;
  color: #64748b;
  font-size: 0.875rem;
}

.remove-btn {
  position: absolute;
  top: -8px;
  right: calc(50% - 100px - 16px);
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s;
}

.remove-btn:hover {
  background: #dc2626;
}

.uploading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: #3b82f6;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e2e8f0;
  border-top: 3px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.task-options {
  margin-top: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.task-type-selector {
  margin-bottom: 1.5rem;
}

.task-type-selector label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #1e293b;
}

.task-select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
}

.task-settings {
  margin-bottom: 1.5rem;
}

.setting-group {
  margin-bottom: 1rem;
}

.setting-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #1e293b;
  font-size: 0.875rem;
}

.setting-group select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.875rem;
  background: white;
}

.process-btn {
  width: 100%;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.process-btn:hover:not(:disabled) {
  background: #2563eb;
}

.process-btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.error-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 8px;
  border: 1px solid #fecaca;
  text-align: center;
}
</style>

