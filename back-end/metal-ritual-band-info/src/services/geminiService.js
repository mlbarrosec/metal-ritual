// A camada de services concentra a lógica de negócio e integrações externas,
// mantendo controllers e rotas focados apenas em receber requisições e enviar respostas.
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

// Instancia o cliente do Google Gemini com a chave de API do arquivo .env
const googleAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Promise: objeto que representa um valor disponível no futuro (resolvido ou rejeitado); aqui pausa a execução por "ms" milissegundos antes de continuar.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const bandInfoFormatJson = {
    type: 'object',
    properties: {
        bandName: { type: 'string', description: 'Name of the band' },
        originCountry: { type: 'string', description: 'Band country of origin' },
        originCity: { type: 'string', description: 'The band founding city' },
        formationYear: { type: 'string', description: 'Band formation year' },
        description: { type: 'string', description: 'A brief description and an interesting fact about the band' },
        members: {
            type: 'array',
            items: {type: 'string'},
            description: 'Current list of band members and their respective instruments'
        },
        mainAlbums: {
            type: 'array',
            items: { type: 'string' },
            description: 'The band three main albums and their release dates'
        }
    },
    required: ['bandName', 'originCountry', 'originCity', 'formationYear', 'description', 'members', 'mainAlbums'],
    additionalProperties: false
};

const bandInfoFormat = z.fromJSONSchema(bandInfoFormatJson);

// Função auxiliar para gerar conteúdo com o modelo Gemini, incluindo lógica de retry.
async function callGeminiApi(modelName, prompt, maxRetries = 3) {
  
    // laço de tentativas para lidar com erros temporários (503, 429 ou "high demand") do modelo Gemini
    for (let attempt = 1; attempt <= maxRetries; attempt++) {

        console.log(`Tentativa ${attempt} de ${maxRetries} para gerar conteúdo com o modelo ${modelName}.`);
        try {
            // Chama a API do Gemini para gerar conteúdo com o prompt fornecido
            const response = await googleAi.models.generateContent({
                model: modelName,
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseJsonSchema: bandInfoFormatJson,
                    httpOptions: { timeout: 60_000 }
                }
            });

            const bandInfo = bandInfoFormat.parse(JSON.parse(response.text));
            
            return bandInfo
            
        } catch (error) {
            // verifica se o erro é temporário (503, 429 ou "high demand") e se ainda há tentativas restantes
            const hasTemporaryError = error?.status === 503 || error?.status === 429 || error?.message?.includes('high demand');

            // verifica se é um erro temporário e se ainda há tentativas restantes
            if (hasTemporaryError && attempt < maxRetries) {
                // aguarda um tempo antes de tentar novamente (exponencial backoff)
                // espera 2s na primeira tentativa, 4s na segunda, etc.                                
                const waitTime = attempt * 2000;

                // Lança um aviso no console sobre a tentativa falha e o tempo de espera antes da próxima tentativa
                console.warn(`[Aviso] Modelo ocupado. Tentativa ${attempt} falhou. Tentando novamente em ${waitTime / 1000}s...`);
                await sleep(waitTime);
            } else {
                // Se for outro tipo de erro ou acabaram as tentativas, repassa o erro
                throw error; 
            }
        }
        
    }
}

// Função principal que busca informações de uma banda usando o modelo Gemini
// essa função é chamada pelo controller, que por sua vez é acionado pela rota
async function searchBandInfos(bandName, language) {

    // prompt que será enviado ao modelo Gemini, solicitando informações específicas sobre a banda
    const prompt = `Find information about the band ${bandName}. Include the year of formation, city and country of origin, current members and their instruments. Describe the band and its characteristics, and add a fun fact and three key albums with their release dates. Return the information in the following language: ${language}.`;

    // Chama a função de retry para lidar com possíveis erros temporários do modelo Gemini
    try {
        const result = await callGeminiApi('gemini-3-flash-preview', prompt, 5);
        
        // para saida em projetos html, converte o resultado em HTML usando a biblioteca marked
        // const htmlResult = marked.parse(result); // Converte o resultado em HTML usando a biblioteca marked
        // console.log("Resultado do Gemini (HTML):", htmlResult); // Loga o resultado em HTML para depuração
        return result;
        
    } catch (error) {
        console.error("Error in retry:", error.message);
        throw new Error("Falha definitiva após todas tentativas " + error.message);
    }    

}

export { searchBandInfos };

