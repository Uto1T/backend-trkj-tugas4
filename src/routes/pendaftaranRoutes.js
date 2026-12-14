import express from 'express';
import {
  daftarProposal,
  daftarSidangAkhir,
  daftarSidangTutup,
  lihatPendaftaran,
  ubahPendaftaran,
  hapusPendaftaran,
} from '../controllers/pendaftaranController.js';
import { wajibAdmin } from '../middleware/auth.js';

const router = express.Router();

// Publik: mahasiswa mengirim pendaftaran.
router.post('/proposal', daftarProposal);
router.post('/sidang-akhir', daftarSidangAkhir);
router.post('/sidang-tutup', daftarSidangTutup);

// Khusus admin.
router.get('/', wajibAdmin, lihatPendaftaran);
router.patch('/:jenis/:id', wajibAdmin, ubahPendaftaran);
router.delete('/:jenis/:id', wajibAdmin, hapusPendaftaran);

export default router;
