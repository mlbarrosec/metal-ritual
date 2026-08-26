const express = require('express');
const { getAlbum } = require('../controllers/albumSearchController');

const router = express.Router();

//router.get('/:genre', getAlbum);

router.post('/', getAlbum);

module.exports = router;