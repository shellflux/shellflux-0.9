<template>
  <div class="pricing-page bg-gray-100 py-12">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl font-bold text-center text-gray-800 mb-12">Nossos Planos</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Free Plan -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center border-2 border-blue-500">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Gratuito</h3>
          <p class="text-gray-600 mb-6">Perfeito para começar e experimentar.</p>
          <div class="text-5xl font-bold text-blue-600 mb-6">R$0<span class="text-xl text-gray-500">/mês</span></div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>5 Créditos de Geração</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Acesso Básico às Ferramentas</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>Sem Suporte Prioritário</li>
          </ul>
          <button class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Plano Atual</button>
        </div>

        <!-- Basic Plan -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Básico</h3>
          <p class="text-gray-600 mb-6">Ideal para usuários individuais.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">R$29<span class="text-xl text-gray-500">/mês</span></div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>100 Créditos de Geração</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Acesso Completo às Ferramentas</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Suporte por Email</li>
          </ul>
          <button @click="subscribe("basic")" class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Assinar</button>
        </div>

        <!-- Pro Plan -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Pro</h3>
          <p class="text-gray-600 mb-6">Para profissionais e pequenas equipes.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">R$99<span class="text-xl text-gray-500">/mês</span></div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>500 Créditos de Geração</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Acesso Completo às Ferramentas</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Suporte Prioritário</li>
          </ul>
          <button @click="subscribe("pro")" class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Assinar</button>
        </div>

        <!-- Enterprise Plan -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Empresarial</h3>
          <p class="text-gray-600 mb-6">Soluções customizadas para grandes empresas.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">Customizado</div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Créditos Ilimitados</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Recursos Dedicados</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Gerente de Conta Dedicado</li>
          </ul>
          <button class="w-full bg-gray-600 text-white py-3 px-6 rounded-md hover:bg-gray-700 transition-colors font-semibold">Contate-nos</button>
        </div>
      </div>

      <h3 class="text-3xl font-bold text-center text-gray-800 mt-16 mb-8">Comprar Créditos Avulsos</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Credit Pack 1 -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Pacote Pequeno</h3>
          <p class="text-gray-600 mb-6">Para necessidades pontuais.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">R$10</div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>20 Créditos</li>
          </ul>
          <button @click="buyCredits("small")" class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Comprar</button>
        </div>

        <!-- Credit Pack 2 -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Pacote Médio</h3>
          <p class="text-gray-600 mb-6">Bom valor para uso regular.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">R$45</div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>100 Créditos</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Bônus de 10%</li>
          </ul>
          <button @click="buyCredits("medium")" class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Comprar</button>
        </div>

        <!-- Credit Pack 3 -->
        <div class="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Pacote Grande</h3>
          <p class="text-gray-600 mb-6">Melhor custo-benefício.</p>
          <div class="text-5xl font-bold text-gray-800 mb-6">R$80</div>
          <ul class="text-gray-700 text-left mb-8 space-y-2">
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>200 Créditos</li>
            <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Bônus de 20%</li>
          </ul>
          <button @click="buyCredits("large")" class="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold">Comprar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { httpsCallable } from 'firebase/functions'
import { functions } from '@/firebase/config'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const subscribe = async (planId: string) => {
  if (!authStore.isLoggedIn) {
    alert('Você precisa estar logado para assinar um plano.')
    return
  }
  try {
    const createCheckoutSession = httpsCallable(functions, 'createCheckoutSession')
    const result = await createCheckoutSession({ planId, type: 'subscription' })
    const data = result.data as any
    if (data.url) {
      window.location.href = data.url
    } else {
      alert(data.error || 'Erro ao criar sessão de checkout.')
    }
  } catch (error: any) {
    console.error('Erro ao assinar plano:', error)
    alert('Erro ao assinar plano: ' + error.message)
  }
}

const buyCredits = async (packId: string) => {
  if (!authStore.isLoggedIn) {
    alert('Você precisa estar logado para comprar créditos.')
    return
  }
  try {
    const createCheckoutSession = httpsCallable(functions, 'createCheckoutSession')
    const result = await createCheckoutSession({ packId, type: 'credits' })
    const data = result.data as any
    if (data.url) {
      window.location.href = data.url
    } else {
      alert(data.error || 'Erro ao criar sessão de checkout.')
    }
  } catch (error: any) {
    console.error('Erro ao comprar créditos:', error)
    alert('Erro ao comprar créditos: ' + error.message)
  }
}
</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>


