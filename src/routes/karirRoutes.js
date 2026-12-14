import express from 'express';
import { getKarir, tambahKarir, ubahKarir, hapusKarir } from '../controllers/karirController.js';
import { wajibAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getKarir);
router.post('/', wajibAdmin, tambahKarir);
router.put('/:id', wajibAdmin, ubahKarir);
router.delete('/:id', wajibAdmin, hapusKarir);

export default router;
