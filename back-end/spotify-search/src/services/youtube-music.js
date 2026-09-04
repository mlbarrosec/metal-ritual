/**
 * Serviço de integração com o YouTube Music usado pela aplicação de busca de músicas.
 *
 * API utilizada: `ytmusic-api`, cliente não oficial que inicializa uma sessão com o
 * YouTube Music e disponibiliza a busca de álbuns por meio de `searchAlbums`.
 *
 * A aplicação consulta um álbum a partir de seu nome e artista, remove informações
 * entre parênteses do título, seleciona preferencialmente um resultado do mesmo artista
 * e retorna a URL da playlist correspondente no YouTube Music. Caso não haja resultado
 * ou ocorra erro, o serviço retorna a última URL encontrada (ou `null`).
 */

import YTMusic from "ytmusic-api";

const ytmusic = new YTMusic();

let isSearching = false; // Variável de controle para evitar múltiplas buscas simultâneas

let youtubeUrlAlbum = null;

/**
 * Inicializa o cliente do YouTube Music quando necessário, busca um álbum pelo
 * nome e artista e retorna a URL da playlist do álbum com a melhor correspondência.
 */
async function getAlbumLinkInYTMusic(albumName, artistName) {
    try {

        if (!isSearching) {
            await ytmusic.initialize();
            isSearching = true; // Define a variável como true para indicar que uma busca está em andamento
        }

        const cleanAlbumName = albumName.replace(/ *\([^)]*\) */g, "").trim();

        const query = `${cleanAlbumName} ${artistName}`;        

        const searchResults = await ytmusic.searchAlbums(query);

        const bestMatch = searchResults?.find(album => {
            return album.artist?.name?.toLowerCase() === artistName.toLowerCase();
        }) || searchResults[0];

        if (bestMatch) {           
            youtubeUrlAlbum = `https://music.youtube.com/playlist?list=${bestMatch.playlistId}`;        
            return youtubeUrlAlbum;
        }

        return youtubeUrlAlbum; // Retorna null se nenhum álbum correspondente for encontrado

    } catch (error) {
        console.error("Erro ao buscar o álbum no YouTube Music:", error);
        return youtubeUrlAlbum; // Retorna null em caso de erro`;
    }
}

export { getAlbumLinkInYTMusic };