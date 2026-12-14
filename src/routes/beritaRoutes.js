import express from 'express';
import { getBerita, tambahBerita, ubahBerita, hapusBerita } from '../controllers/beritaController.js';
import { wajibAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getBerita);
router.post('/', wajibAdmin, tambahBerita);
router.put('/:id', wajibAdmin, ubahBerita);
router.delete('/:id', wajibAdmin, hapusBerita);

export default router;
