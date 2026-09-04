// A camada de rotas define os endpoints HTTP e encaminha as requisições
// para os controllers; regras de negócio devem permanecer no controller.
import express from 'express';

import { getGeminiAlbum } from '../controllers/getBandInfosController.js';

const router = express.Router();


router.post('/', getGeminiAlbum);

export default router;
  