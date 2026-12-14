import { ambilTeks, ambilDaftar } from './validasi.js';

// Membuat handler tambah, ubah, dan hapus untuk data berbentuk array (Berita dan Karir).
export default function buatCrud({ nama, daftar, teks, list = [] }) {
  const baca = (body) => {
    const { data, fieldKosong } = ambilTeks(body, teks);
    if (fieldKosong) return { pesan: `Field ${fieldKosong} wajib diisi.` };
    for (const field of list) {
      data[field] = ambilDaftar(body[field]);
      if (data[field].length === 0) return { pesan: `Field ${field} minimal berisi satu baris.` };
    }
    return { data };
  };

  const tidakAda = (res) =>
    res.status(404).json({ status: 'error', message: `Data ${nama} tidak ditemukan.` });

  return {
    tambah(req, res) {
      const { data, pesan } = baca(req.body);
      if (pesan) return res.status(400).json({ status: 'error', message: pesan });
      const id = daftar.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const baru = { id, ...data };
      daftar.push(baru);
      return res.status(201).json({ status: 'success', message: `Data ${nama} berhasil ditambahkan.`, data: baru });
    },
    ubah(req, res) {
      const item = daftar.find((d) => d.id === Number(req.params.id));
      if (!item) return tidakAda(res);
      const { data, pesan } = baca(req.body);
      if (pesan) return res.status(400).json({ status: 'error', message: pesan });
      Object.assign(item, data);
      return res.json({ status: 'success', message: `Data ${nama} berhasil diubah.`, data: item });
    },
    hapus(req, res) {
      const index = daftar.findIndex((d) => d.id === Number(req.params.id));
      if (index === -1) return tidakAda(res);
      daftar.splice(index, 1);
      return res.json({ status: 'success', message: `Data ${nama} berhasil dihapus.` });
    },
  };
}
