import karir from '../data/karir.js';
import buatCrud from '../utils/crud.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getKarir = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data informasi karir berhasil diambil',
        jumlah: karir.length,
        data: karir
    });
};
export const {
    tambah: tambahKarir,
    ubah: ubahKarir,
    hapus: hapusKarir
} = buatCrud({ nama: 'karir', daftar: karir, teks: ['posisi', 'perusahaan', 'lokasi', 'status'], list: ['kualifikasi'] });
