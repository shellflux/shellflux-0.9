<script setup>
import { ref } from 'vue';
// Importa a nossa configuração do Firebase e a função para chamar o backend
import { functions } from '../firebaseConfig';
import { httpsCallable } from 'firebase/functions';

// Cria "caixas" reativas para guardar a informação do nosso componente
const prompt = ref(''); // Guarda o que o utilizador digita no campo de texto
const imageUrl = ref(''); // Guarda o URL da imagem gerada pela IA
const isLoading = ref(false); // Controla se estamos a mostrar uma mensagem de "a carregar"
const errorMessage = ref(''); // Guarda qualquer mensagem de erro

// Esta é a função que será chamada quando o botão for clicado
async function generateImage() {
  if (!prompt.value) {
    errorMessage.value = 'Por favor, insira um prompt.';
    return;
  }

  // Prepara para o estado de "a carregar"
  isLoading.value = true;
  errorMessage.value = '';
  imageUrl.value = '';

  try {
    // Prepara a chamada para a nossa Cloud Function "generateImageWithAI"
    const callGenerateImage = httpsCallable(functions, 'generateImageWithAI');

    // Chama a função, enviando o prompt e o modelo como dados
    const result = await callGenerateImage({
      prompt: prompt.value,
      model: 'imagen-3.0-generate-002',
    });

    // Pega o URL da imagem da resposta e guarda-o na nossa "caixa" reativa
    imageUrl.value = result.data.imageUrl;

  } catch (error) {
    console.error("Erro ao chamar a função:", error);
    errorMessage.value = 'Ocorreu um erro ao gerar a imagem. Tente novamente.';
  } finally {
    // Termina o estado de "a carregar", quer tenha sucesso ou falhe
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="generator-container">
    <!-- Secção de Controlo (Input e Botão) -->
    <div class="controls">
      <textarea
        v-model="prompt"
        placeholder="Descreva a imagem que você quer criar... ex: um gato astronauta a flutuar no espaço"
      ></textarea>
      <button @click="generateImage" :disabled="isLoading">
        {{ isLoading ? 'A Gerar...' : 'Gerar Imagem' }}
      </button>
    </div>

    <!-- Secção de Resultados -->
    <div class="results">
      <!-- Mostra a mensagem de erro, se existir -->
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
      
      <!-- Mostra a mensagem de "a carregar", se estiver a carregar -->
      <p v-if="isLoading">A IA está a pensar... por favor, aguarde.</p>

      <!-- Mostra a imagem, se o URL existir -->
      <img v-if="imageUrl" :src="imageUrl" alt="Imagem gerada por IA" />
    </div>
  </div>
</template>

<style scoped>
.generator-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

textarea {
  width: 100%;
  min-height: 80px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
  font-family: inherit;
}

button {
  padding: 12px 20px;
  font-size: 16px;
  font-weight: bold;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #0056b3;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.results {
  text-align: center;
  min-height: 200px;
}

.error {
  color: red;
}

img {
  max-width: 100%;
  border-radius: 8px;
  margin-top: 20px;
}
</style>