// Importa as bibliotecas necessárias, incluindo HttpsError para reportar erros
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { logger } = require("firebase-functions");
const fetch = require("node-fetch");

exports.generateImageWithAI = onCall(async (request) => {
  const prompt = request.data.prompt;
  const model = request.data.model;

  // !! PASSO IMPORTANTE !!
  // COLE A SUA CHAVE DE API QUE ACABOU DE GERAR AQUI DENTRO DAS ASPAS
  const apiKey = "AIzaSyDYICUohVAbltgcscNWB5tpSzdA3lVuRQY";

  logger.info(`Recebido pedido para o modelo ${model} com o prompt: ${prompt}`);

  let apiUrl = '';
  let payload = {};

  if (model === 'imagen-3.0-generate-002') {
    apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;
    payload = {
      instances: [{ prompt: prompt }],
      parameters: { "sampleCount": 1 }
    };
  } else {
    logger.error("Modelo não suportado ainda:", model);
    // Esta é a forma corrigida de reportar o erro
    throw new HttpsError('invalid-argument', 'Modelo de IA não suportado.');
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorBody = await response.json();
      logger.error("Erro da API:", errorBody);
      throw new Error(`Erro da API: ${response.status}`);
    }

    const result = await response.json();
    const base64Data = result.predictions[0].bytesBase64Encoded;

    if (!base64Data) {
      throw new Error("A API não retornou uma imagem válida.");
    }

    return { imageUrl: `data:image/png;base64,${base64Data}` };

  } catch (error) {
    logger.error("Erro ao chamar a API de IA:", error);
    // E esta é a outra forma corrigida de reportar o erro
    throw new HttpsError('internal', 'Falha ao gerar a imagem.');
  }
});