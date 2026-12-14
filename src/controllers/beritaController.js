import berita from '../data/berita.js';
import buatCrud from '../utils/crud.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getBerita = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data berita berhasil diambil',
        jumlah: berita.length,
        data: berita
    });
};
export const {
    tambah: tambahBerita,
    ubah: ubahBerita,
    hapus: hapusBerita
} = buatCrud({ nama: 'berita', daftar: berita, teks: ['judul', 'tanggal', 'kategori', 'isi'] });
