const Groq = require("groq-sdk");

const groqService = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// genre: String Example: "black metal", "death metal", "doom metal", "thrash metal", "power metal", "folk metal", "progressive metal", "metalcore", "post-metal", "industrial metal"

// implentar no futuro algo que verifique se o gênero é válido, para evitar que o modelo retorne algo que não seja metal, ou que não exista.
// implementar um prompt que peça para o modelo retornar albuns mainstream de metal.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const VALID_GENRES = [
    "black metal", "death metal", "doom metal", "thrash metal", 
    "power metal", "folk metal", "progressive metal", "metalcore", 
    "post-metal", "industrial metal", "heavy metal", "sludge metal",
    "groove metal", "gothic metal", "symphonic metal", "nu metal"
];

const classicsPrompt = `
    You are the music curator for Metal Ritual, an application dedicated to discovering metal music albums.

    Your task is to recommend ONE real album based on the requested metal genre.

    Follow these rules strictly:

    1. The artist and album MUST be real and widely recognized as essential listening in the genre.
    2. Focus on iconic, critically acclaimed, highly influential, or mainstream landmark albums.
    3. The album MUST strictly define or represent the requested genre at its peak.
    4. Do not invent albums, artists, or release information.
    5. The album must be readily available on all major streaming platforms (Spotify, Apple Music, Deezer, etc.).

    Return ONLY valid JSON in exactly this format:

    {
    "artist": "Artist name",
    "album": "Album name"
    }
`;

const undergroundPrompt = `
    You are the music curator for Metal Ritual, an application dedicated to discovering metal music albums.

    Your task is to recommend ONE real album based on the requested metal genre.

    Follow these rules strictly:

    1. The artist and album MUST be real.
    2. The album MUST belong to the requested genre or be strongly associated with it.
    3. Strictly AVOID obvious mainstream choices, commercial giants, and overly famous bands.
    4. Focus on hidden gems, underground bands, cult classics, or highly respected non-mainstream releases.
    5. Prefer variety across different decades, countries, and sub-styles.
    6. Do not invent albums, artists, or release information.
    7. The album MUST be available on major streaming platforms (Spotify, Apple Music, Deezer, etc.).

    Return ONLY valid JSON in exactly this format:

    {
    "artist": "Artist name",
    "album": "Album name"
    }
`;


async function generateAlbum(genre, isUnderground , excludedAlbums) {

    try {

        const normalizedGenre = genre ? genre.toLowerCase().trim() : "heavy metal";

        console.log(`Generating album for genre: ${normalizedGenre}, underground: ${isUnderground}`);
        
        // if(!VALID_GENRES.includes(normalizedGenre)) {
        //     throw new Error(`Invalid genre: ${normalizedGenre}. Valid genres are: ${VALID_GENRES.join(", ")}`);
        // }

        console.log('Is underground:', isUnderground);
        console.log('Excluded albums:', excludedAlbums);
        
        const prompt = isUnderground ? undergroundPrompt : classicsPrompt;

        let userContent = `Genre: ${normalizedGenre}`;

        if (Array.isArray(excludedAlbums) && excludedAlbums.length > 0) {
            userContent += `\nExclude these albums: ${excludedAlbums.join(", ")}`;
        }

        const completion = await groqService.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                { role: "system", content: prompt },
                { role: "user", content: userContent },
            ],
            temperature: 1.0,
            presence_penalty: 0.5,
            max_completion_tokens: 500,
        });

        const responseText = completion.choices[0].message.content.trim();        
        return JSON.parse(responseText);
    } catch (error) {        
        throw new Error(`Failed to generate album: ${error.message}`);
    }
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

