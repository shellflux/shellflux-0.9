const API_BASE_URL = 'http://localhost:5000/api'

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Métodos de usuário
  async getUser(userId) {
    return this.request(`/users/${userId}`)
  }

  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  // Métodos de tarefas
  async createTask(formData) {
    return this.request('/tasks', {
      method: 'POST',
      headers: {}, // Remove Content-Type para FormData
      body: formData,
    })
  }

  async getTask(taskId) {
    return this.request(`/tasks/${taskId}`)
  }

  async getUserTasks(userId, page = 1, perPage = 10) {
    return this.request(`/tasks/user/${userId}?page=${page}&per_page=${perPage}`)
  }

  async getTaskStatus(taskId) {
    return this.request(`/tasks/${taskId}/status`)
  }

  async getTaskTypes() {
    return this.request('/tasks/types')
  }

  // Métodos de pagamento
  async getPaymentPlans() {
    return this.request('/payments/plans')
  }

  async createSubscription(subscriptionData) {
    return this.request('/payments/subscribe', {
      method: 'POST',
      body: JSON.stringify(subscriptionData),
    })
  }

  async purchaseCredits(purchaseData) {
    return this.request('/payments/credits', {
      method: 'POST',
      body: JSON.stringify(purchaseData),
    })
  }

  async getUserTransactions(userId, page = 1, perPage = 10) {
    return this.request(`/payments/transactions/${userId}?page=${page}&per_page=${perPage}`)
  }

  async cancelSubscription(userId) {
    return this.request('/payments/cancel-subscription', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    })
  }

  // Método de health check
  async healthCheck() {
    return this.request('/health')
  }
}

export const apiClient = new ApiClient()
export default apiClient

