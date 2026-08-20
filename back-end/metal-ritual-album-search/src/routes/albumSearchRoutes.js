const express = require('express');
const { getAlbum } = require('../controllers/albumSearchController');

const router = express.Router();

router.get('/:genre', getAlbum);

module.exports = router;