import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Função auxiliar para aguardar X milissegundos
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithRetry(modelName, prompt, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      // Verifica se é erro 503 (sobrecarga) ou 429 (limite de requisições)
      const isTemporaryError = error?.status === 503 || error?.status === 429 || error?.message?.includes('high demand');

      if (isTemporaryError && attempt < maxRetries) {
        const waitTime = attempt * 2000; // Espera 2s, depois 4s, etc.
        console.warn(`[Aviso] Modelo ocupado. Tentativa ${attempt} falhou. Tentando novamente em ${waitTime / 1000}s...`);
        await sleep(waitTime);
      } else {
        // Se for outro tipo de erro ou acabaram as tentativas, repassa o erro
        throw error;
      }
    }
  }
}

async function main() {
  try {
    const text = await generateWithRetry('gemini-3-flash-preview', 'Explique o que é computação quântica.');
    console.log('--- Resposta do Gemini ---');
    console.log(text);
  } catch (err) {
    console.error('Falha definitiva após tentativas:', err.message);
  }
}

main();