import pendaftaran from '../data/pendaftaran.js';

const buatHandler = (jenis, daftar) => (req, res) => {
  const { nama, nim, judul, dosenPembimbing } = req.body ?? {};
  const data = { nama, nim, judul, dosenPembimbing };
  const fieldKosong = Object.entries(data).find(
    ([, value]) => typeof value !== 'string' || value.trim() === ''
  );

  if (fieldKosong) {
    return res.status(400).json({
      status: 'error',
      message: `Field ${fieldKosong[0]} wajib diisi dengan teks.`,
    });
  }

  const dataBaru = {
    id: Date.now(),
    ...Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, value.trim()])
    ),
    status: 'Menunggu',
    dibuatPada: new Date().toISOString(),
  };

  daftar.push(dataBaru);
  return res.status(201).json({
    status: 'success',
    message: `Pendaftaran ${jenis} berhasil dikirim.`,
    data: dataBaru,
    jumlah: daftar.length,
  });
};

export const daftarProposal = buatHandler('proposal', pendaftaran.proposal);
export const daftarSidangAkhir = buatHandler('sidang akhir', pendaftaran.sidangAkhir);
export const daftarSidangTutup = buatHandler('sidang tutup', pendaftaran.sidangTutup);
const JENIS = {
  proposal: pendaftaran.proposal,
  'sidang-akhir': pendaftaran.sidangAkhir,
  'sidang-tutup': pendaftaran.sidangTutup,
};
const STATUS = ['Menunggu', 'Disetujui', 'Ditolak'];

// Mencari data berdasarkan jenis dan id dari URL.
function cari(req) {
  const daftar = Object.hasOwn(JENIS, req.params.jenis) ? JENIS[req.params.jenis] : [];
  const index = daftar.findIndex((item) => item.id === Number(req.params.id));
  return { daftar, index };
}

const tidakAda = (res) =>
  res.status(404).json({ status: 'error', message: 'Data pendaftaran tidak ditemukan.' });

export const lihatPendaftaran = (_req, res) => {
  res.json({ status: 'success', message: 'Data pendaftaran berhasil diambil.', data: JENIS });
};

export const ubahPendaftaran = (req, res) => {
  const { daftar, index } = cari(req);
  if (index === -1) return tidakAda(res);

  const perubahan = {};
  for (const field of ['nama', 'nim', 'judul', 'dosenPembimbing', 'status']) {
    const value = req.body?.[field];
    if (value === undefined) continue;
    if (typeof value !== 'string' || value.trim() === '') {
      return res.status(400).json({ status: 'error', message: `Field ${field} wajib diisi dengan teks.` });
    }
    perubahan[field] = value.trim();
  }

  if (perubahan.status && !STATUS.includes(perubahan.status)) {
    return res.status(400).json({ status: 'error', message: `Status harus salah satu dari: ${STATUS.join(', ')}.` });
  }

  Object.assign(daftar[index], perubahan);
  return res.json({ status: 'success', message: 'Data pendaftaran berhasil diubah.', data: daftar[index] });
};

export const hapusPendaftaran = (req, res) => {
  const { daftar, index } = cari(req);
  if (index === -1) return tidakAda(res);
  daftar.splice(index, 1);
  return res.json({ status: 'success', message: 'Data pendaftaran berhasil dihapus.' });
};
