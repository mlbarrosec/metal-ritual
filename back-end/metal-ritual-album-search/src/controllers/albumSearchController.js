const { generateAlbum } = require("../services/groqService");

async function getAlbum(req, res) {
    const { genre, isUnderground, excludedAlbums } = req.body; // Recebe os dados do corpo da requisição

    try {

        if(!genre) {
            return res.status(400).json({ error: "Gênero não fornecido" });
        }

        const album = await generateAlbum(genre, isUnderground, excludedAlbums);
        res.json(album);

    } catch (error) {
        console.error("Error generating album:", error.message);
        res.status(500).json({ 
            error: "Falha ao buscar o álbum",
            message: error.message 
        });
    }
       
}

module.exports = {
    getAlbum,
};

/*
 * CONTROLLER - O que é?
 * Um controller é uma camada intermediária que recebe requisições HTTP, processa a lógica de negócio
 * e retorna respostas ao cliente. Ele atua como intermediário entre as rotas (routes) e os serviços.
 * 
 * O que este código faz:
 * - getAlbum: Recebe uma requisição GET com um gênero de música nos parâmetros da URL
 * - Valida se o gênero foi fornecido, retornando erro 400 se não houver
 * - Chama o serviço groqService para gerar um álbum baseado no gênero
 * - Retorna o álbum gerado em formato JSON
 * - Trata erros durante o processo, retornando erro 500 se algo falhar
 */

