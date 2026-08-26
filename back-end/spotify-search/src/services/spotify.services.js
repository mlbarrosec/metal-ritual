// Rotas de token e busca de álbuns na API do Spotify
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API_URL = 'https://api.spotify.com/v1';

// Variáveis para armazenar o token de acesso e seu tempo de expiração
let accessToken = null;
let tokenExpiration = 0;

// Função para obter o token de acesso do Spotify, traz o access token e verifica se ele ainda é válido antes de fazer uma nova requisição
async function getAccessToken() {

    if (accessToken && Date.now() < tokenExpiration) {
        console.log('Usando token existente');
        return accessToken
    }

    // Buffer é usado para trabalhar com dados binários. Aqui, ele converte a string contendo
    // as credenciais (CLIENT_ID:CLIENT_SECRET) para um formato que possa ser encodificado.
    // O Base64 é um padrão de codificação que converte dados binários em um formato de texto seguro.
    // Isso é necessário para o header Authorization da API do Spotify, que requer as credenciais
    // no formato "Basic Base64(CLIENT_ID:CLIENT_SECRET)" para autenticação
    const credential = Buffer
        .from (
            `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
        )
        .toString('base64')
    
    // fetch é uma API nativa do Node.js/JavaScript para fazer requisições HTTP
    // Aqui fazemos uma requisição POST para obter o token de acesso do Spotify
    // Passamos a URL, o método HTTP, headers (com autenticação Basic) e o corpo da requisição
    // https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow
    const response = await fetch(SPOTIFY_TOKEN_URL, {
        method: 'POST',

        headers: {
            Authorization: `Basic ${credential}`,
            'Content-Type': 'application/x-www-form-urlencoded'
        },

        body: new URLSearchParams ({
            grant_type: 'client_credentials'
        })

    });

    if(!response.ok) {
        const error = await response.text();

        throw new Error(
            `Erro ao obter token Spotify ${error}`
        )
    }

    const data = await response.json();

    accessToken = data.access_token    

    tokenExpiration = Date.now() + (data.expires_in - 60) * 1000;

    return accessToken

}

async function spotifyFetch (endpoint) {
    const token = await getAccessToken();

    const response = await fetch (
        `${SPOTIFY_API_URL}${endpoint}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if(!response.ok) {
        const error = await response.text();

         throw new Error(
            `Spotify API error: ${response.status} ${error}`
        )
    }

    return response.json()
}

async function searchAlbums(title, artist) {

    const query = `album:${title} artist:${artist}`;
    const params = new URLSearchParams({
        q: query,
        type: 'album',
        limit: '1',
        market: 'BR'
    })

   const albumResponse = await spotifyFetch(`/search?${params}`)   
   
    var albumData = albumResponse.albums.items.map(album => ({
        id: album.id,
        name: album.name,
        release_date: formatDate(album.release_date),

        artist: album.artists
            .map(artist =>  ({
                name: artist.name,
                artist_id: artist.id
            })),
        
        image: album.images[0]?.url || null,

        spotify_url: album.external_urls.spotify
   }));

   if (!albumData.length) {
    throw new Error('Nenhum álbum encontrado para a consulta fornecida');
   }

   const artistResponse = await spotifyFetch(`/artists/${albumData[0].artist[0].artist_id}`)

   albumData = {
       ...albumData[0],
       artist_url: artistResponse.external_urls.spotify,
       artist_genres: artistResponse.genres,
       artist_images: artistResponse.images[0]?.url || null
   }
   
   return albumData;

}

async function searchArtists(query) {
    const params = new URLSearchParams({
        q: query,
        type: 'artist',
        limit: '1',
        market: 'BR'
    })

    return spotifyFetch(`/search?${params}`)
}

function formatDate(dateString) {

    if (!dateString) {
        return 'Data de lançamento não disponível';
    }

    if (/^\d{4}$/.test(dateString)) {
        return dateString;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        const date = new Date(`${dateString}T00:00:00Z`);
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(date);
    }

    return dateString;

}

module.exports = {
    getAccessToken,
    spotifyFetch,
    searchAlbums,
    searchArtists
}