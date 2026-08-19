const express = require('express');

const { searchAlbums, searchArtists } = require('../services/spotify.services');

const router = express.Router();

router.get('/albums', async (req, res, next) => {
    const { title, artist } = req.query;

    if(!title) {
       const error = new Error('O título do álbum é obrigatório');
       error.status = 400;
       return next(error);
    }

    if(!artist) {
        const error = new Error('O nome do artista é obrigatório');
        error.status = 400;
        return next(error);
    }

    try {
        const data = await searchAlbums(title, artist);

        res.json({
            results: data
        });
    } catch (error) {
        next(error); // Passa o erro para o middleware de tratamento de erros
    }
});

router.get('/artists', async (req, res, next) => {
    const { q } = req.query;

    if(!q) {
        return res.status(400).json({ error: 'Parâmetro "q" é obrigatório' });
    }

    try {
        const artists = await searchArtists(q);
        res.json(artists);
    } catch (error) {
        next(error); // Passa o erro para o middleware de tratamento de erros
    }
});

module.exports = router;