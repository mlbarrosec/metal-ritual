import { searchBandInfos } from "../services/geminiService.js";

// Este controller recebe a requisição, valida o gênero informado e delega ao
// serviço do Gemini a busca de um álbum. Em Node.js, controllers organizam a
// lógica de entrada e saída das rotas: leem dados de `req`, chamam serviços ou
// regras de negócio e enviam a resposta apropriada por meio de `res`. Também
// tratam erros e retornam códigos HTTP adequados, mantendo a rota separada da
// lógica de negócio.

async function getGeminiArtistInfo(req, res) {
    const { bandName, language } = req.body; 
    try {
        
        if(!bandName) {
            return res.status(400).json({ error: "Nome da banda não fornecido" });
        }

        const bandInfoResponse = await searchBandInfos(bandName, language);
        res.json(
            {
                bandName: bandInfoResponse,
                language: language
            }
        );

    } catch (error) {
        console.error("Error searching band infos:", error.message);
        res.status(500).json({ 
            error: "Falha ao buscar informações da banda",
            message: error.message 
        });
    }
}

export { getGeminiArtistInfo };

