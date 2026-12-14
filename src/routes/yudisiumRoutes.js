import express from 'express';
import { getYudisium, ubahYudisium } from '../controllers/yudisiumController.js';
import { wajibAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getYudisium);
router.put('/', wajibAdmin, ubahYudisium);

export default router;
