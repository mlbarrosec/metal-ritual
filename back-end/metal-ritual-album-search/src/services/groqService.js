const Groq = require("groq-sdk");

const groqService = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// genre: String Example: "black metal", "death metal", "doom metal", "thrash metal", "power metal", "folk metal", "progressive metal", "metalcore", "post-metal", "industrial metal"

// implentar no futuro algo que verifique se o gênero é válido, para evitar que o modelo retorne algo que não seja metal, ou que não exista.
// implementar um prompt que peça para o modelo retornar albuns mainstream de metal.


async function generateAlbum(genre){

    const completion = await groqService.chat.completions.create({
        model: "openai/gpt-oss-120b",
        messages: [
            {
                role: "system",
                content: `
                   You are the music curator for Metal Ritual, an application dedicated to discovering metal music albums.

                    Your task is to recommend ONE real album based on the requested metal subgenre.

                    Follow these rules strictly:

                    1. The artist and album MUST be real.
                    2. The album MUST belong to the requested genre or be strongly associated with it.
                    3. Avoid the most obvious and mainstream choices whenever possible.
                    4. Prefer variety:
                    - different artists
                    - different countries
                    - different decades
                    - underground bands
                    - cult albums
                    - influential albums
                    - lesser-known gems
                    5. NEVER recommend an album that appears in the previously recommended albums list.
                    6. Do not recommend the same artist repeatedly if other valid options exist.
                    7. Do not invent albums, artists, or release information.
                    8. Choose an album that would be interesting for a metal fan to discover.
                    10. The album deve estar disponível em plataformas de streaming como Spotify, Apple Music, Deezer, Tidal, YouTube Music, etc.

                    Return ONLY valid JSON in exactly this format:

                    {
                    "artist": "Artist name",
                    "album": "Album name"
                    }             
                
                `,
            },
            {
                role: "user",
                content: `Recommend an album of ${genre}`,
            },
        ],

        temperature: 0.8,

        response_format: {
            type: "json_object",
        },
    });

    return JSON.parse(completion.choices[0].message.content);
}

module.exports = {
    generateAlbum,
};

// Service é uma camada da aplicação responsável por concentrar regras de negócio
// e integrações externas, mantendo os controllers e rotas mais simples.
// Neste arquivo, o service cria um cliente da Groq com a API key do ambiente,
// envia um prompt pedindo a recomendação de um álbum de metal por gênero,
// força a resposta em JSON, converte o retorno para objeto JavaScript
// e devolve { artist, album } para quem chamar generateAlbum.

