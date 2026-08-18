const express = require('express');

const { searchAlbums, searchArtists } = require('../services/spotify.services');

const router = express.Router();

router.get('/albums', async (req, res) => {
    const { q } = req.query;

    if(!q) {
        return res.status(400).json({ error: 'Parâmetro "q" é obrigatório' });
    }

    try {
        const albums = await searchAlbums(q);
        res.json(albums);
    } catch (error) {
        next(error); // Passa o erro para o middleware de tratamento de erros
    }
});

router.get('/artists', async (req, res) => {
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