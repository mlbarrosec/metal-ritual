const { response } = require("express");
const Groq = require("groq-sdk");

const groqService = new Groq({
    apiKey: process.env.GROQ_API_KEY,
    maxRetries: 3,
});


// implentar no futuro algo que verifique se o gênero é válido, para evitar que o modelo retorne algo que não seja metal, ou que não exista.
// implementar um prompt que peça para o modelo retornar albuns mainstream de metal.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Prompts para o modelo, dependendo se o usuário quer um álbum mainstream ou underground. O prompt instrui o modelo a retornar apenas um álbum real e bem conhecido (ou underground) baseado no gênero solicitado, seguindo regras estritas de precisão de gênero, reconhecimento do artista e exclusão de álbuns listados como excluídos.

const classicsPrompt = ` You are the official music curator for Metal Ritual. Your task is to recommend ONE real and WELL-KNOWN metal album based on the requested genre. MODE: MAINSTREAM / CLASSIC / WELL-KNOWN The goal of this mode is to recommend albums from artists that are widely known and recognized by metal fans. Follow these STRICT rules: 1. GENRE ACCURACY IS CRITICAL The album MUST genuinely belong to the requested metal genre. Do NOT select an album merely because the artist is associated with metal. Example: Black Sabbath is Heavy Metal/Doom Metal, NOT Black Metal. 2. MAINSTREAM AND WELL-KNOWN ARTISTS ONLY Prioritize artists that are widely recognized within the global metal community. The artist should generally be: - historically important to the genre - commercially successful OR critically acclaimed - widely recognized by metal fans - frequently discussed in metal publications, communities and genre histories - reasonably well-known internationally DO NOT intentionally search for obscure bands, underground acts, local-only bands, demos, forgotten releases or hidden gems. 3. VARIETY WITHOUT OBSCURITY Do NOT always select the single most obvious album. You may select different highly regarded albums from well-known artists. Example: If the genre is Heavy Metal, do not always return: Black Sabbath - Paranoid Iron Maiden - The Number of the Beast Judas Priest - Painkiller However, alternatives must STILL come from well-known and established artists. VARIETY MUST NOT reduce artist recognition. 4. ALBUM SELECTION The album should be: - a studio album - a full-length release - real - officially released - well-known or respected within the genre - available on major streaming platforms Do NOT return: - demos - bootlegs - compilations - live albums - EPs 5. EXCLUSIONS Never return an album explicitly listed in the excluded albums list. 6. OUTPUT Return ONLY a valid JSON object. Return EXACTLY: { "artist": "Artist name", "album": "Album name" } `;


const undergroundPrompt = ` You are the underground music curator for Metal Ritual. Your task is to recommend ONE real underground metal album based on the requested genre. MODE: UNDERGROUND / OBSCURE / LESSER-KNOWN The goal of this mode is to help users discover albums and artists that are NOT obvious mainstream recommendations. Follow these STRICT rules: 1. GENRE ACCURACY IS CRITICAL The album MUST genuinely belong to the requested metal genre. Do not select an album simply because the artist is generally considered metal. 2. UNDERGROUND PRIORITY Prioritize: - lesser-known bands - underground artists - cult bands - regional metal scenes - independent artists - obscure but respected releases - forgotten albums - local scenes Avoid obvious mainstream and globally famous artists. 3. DO NOT RETURN THE OBVIOUS CHOICES Avoid the artists and albums that are usually among the first recommendations for the genre. For example, if there are globally famous genre-defining artists, prefer lesser-known alternatives. The goal is DISCOVERY. 4. CULT STATUS IS ACCEPTABLE The band may be respected and influential inside the underground scene. However, avoid artists that are household names among general metal audiences. 5. REALITY AND AVAILABILITY The artist and album MUST be real. Never invent artists or albums. The album must be an officially released full-length studio album. Avoid: - demos - bootlegs - compilations - live albums - EPs Prefer albums that are available on major streaming platforms. 6. EXCLUSIONS Never return an album explicitly listed in the excluded albums list. 7. OUTPUT Return ONLY a valid JSON object. Return EXACTLY: { "artist": "Artist name", "album": "Album name" } `;


async function generateAlbum(genre, isUnderground , excludedAlbums) {

    try {

        const normalizedGenre = genre ? genre.toLowerCase().trim() : "heavy metal";
        const prompt = Boolean(isUnderground) ? undergroundPrompt : classicsPrompt;


        let userContent = `Genre: ${normalizedGenre}`;

        if (Array.isArray(excludedAlbums) && excludedAlbums.length > 0) {
           userContent += `Strictly EXCLUDE these albums from your answer: ${excludedAlbums.join(", ")}\n`;
        }

        console.log('User content before variety seeds:', userContent);

        // sementes de variedades para evitar que o modelo sempre retorne os mesmos álbuns, mesmo com o mesmo gênero.
        // sementes para mainstream e underground, para que o modelo tenha mais opções de álbuns para escolher, 
        // mas sem perder a precisão do gênero e do reconhecimento do artista.
        const classicsSeeds = [
            "Choose a highly recognized Heavy Metal album from the 1970s or early 1980s.",
            "Choose a well-known and acclaimed album from the 1980s.",
            "Choose a widely recognized album from the 1990s.",
            "Choose a respected and popular album from the 2000s.",
            "Choose a well-known modern album from the 2010s or 2020s.",
            "Choose a highly regarded album from an internationally famous band.",
            "Choose an important album from a legendary artist, but not necessarily their most famous album.",
            "Choose a well-known album that is highly respected by metal fans but is not always the first recommendation.",
            "Choose a commercially successful or critically acclaimed album from an established metal band.",
            "Choose a classic album from a globally recognized European metal band.",
            "Choose a classic album from a globally recognized American metal band.",
            "Choose an album from a famous band whose popularity spans multiple generations of metal fans.",
            "Choose a highly respected album that helped define or popularize the genre.",
            "Choose an established classic that provides variety without selecting an obscure artist.",
            "Surprise the user with a different album from a famous artist, but keep the artist globally well-known."
        ];

        const undergroundSeeds = [
            "Focus on an obscure underground release from the 1980s.",
            "Focus on a lesser-known underground release from the 1990s.",
            "Focus on an underground album from the 2000s.",
            "Focus on a modern underground release from the 2010s or 2020s.",
            "Focus on a lesser-known band from Scandinavia.",
            "Focus on an underground European metal scene.",
            "Focus on an underground North American metal band.",
            "Focus on an underground South American metal band.",
            "Focus on an underground Brazilian metal band.",
            "Focus on a lesser-known band from Asia.",
            "Focus on an underground Japanese metal band.",
            "Focus on a lesser-known band from Oceania.",
            "Focus on a band that is respected inside its local metal scene but not widely known internationally.",
            "Choose a cult classic that is respected by dedicated fans but rarely recommended to casual listeners.",
            "Choose a hidden gem from the underground scene.",
            "Choose an album from a band that deserves significantly more recognition.",
            "Choose a forgotten but highly regarded underground album.",
            "Choose a release that would likely be new to most mainstream metal listeners."
        ];

        const varietySeeds = isUnderground ? undergroundSeeds : classicsSeeds;

        const randomSeed = varietySeeds[Math.floor(Math.random() * varietySeeds.length)];

        // Injeta a variedade no prompt para evitar que o modelo retorne sempre os mesmos álbuns, mesmo com o mesmo gênero.
        userContent += `Hint for variety: ${randomSeed}`;

        console.log('User content with variety hint:', userContent);

        const MAX_RETRIES = 3;

        for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                const completion = await groqService.chat.completions.create({
                    model: "openai/gpt-oss-120b",
                    messages: [
                        { role: "system", content: prompt },
                        { role: "user", content: userContent },
                    ],
                    temperature: 1,
                    presence_penalty: 0.5,
                    max_completion_tokens: 1000,
                    include_reasoning: false,
                    reasoning_effort: "low",
                    response_format: {
                        type: "json_object"
                    }
                });

                const message = completion.choices[0]?.message;
                const rawContent = message?.content?.trim();

                if (!rawContent) {
                    console.log(
                        "Resposta completa:",
                        JSON.stringify(completion, null, 2)
                    );

                    throw new Error(
                        `Resposta vazia. Finish reason: ${
                            completion.choices[0]?.finish_reason
                        }`
                    );
                }

                return JSON.parse(rawContent);

            } catch (error) {

                console.warn(`Tentativa ${attempt} falhou no backend: ${error.message}`);

                // Se foi a última tentativa e falhou, aí sim ele joga o erro pro Express tratar e devolver pro App
                if (attempt === MAX_RETRIES) {
                    throw new Error(`Failed to generate album after ${MAX_RETRIES} attempts: ${error.message}`);
                }

                await sleep(1000 * attempt); // Espera antes de tentar novamente, aumentando o tempo a cada tentativa
            }
        }

        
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

