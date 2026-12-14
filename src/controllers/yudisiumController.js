import yudisium from '../data/yudisium.js';
import { ambilTeks, ambilDaftar } from '../utils/validasi.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getYudisium = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data yudisium berhasil diambil',
        data: yudisium
    });
};
/**
 * Mengubah tanggal, tempat, dan syarat yudisium.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const ubahYudisium = (req, res) => {
    const { data, fieldKosong } = ambilTeks(req.body, ['tanggal', 'lokasi']);
    const persyaratan = ambilDaftar(req.body?.persyaratan);

    if (fieldKosong || persyaratan.length === 0) {
        return res.status(400).json({
            status: 'error',
            message: `Field ${fieldKosong ?? 'persyaratan'} wajib diisi.`
        });
    }

    Object.assign(yudisium.jadwal, data);
    yudisium.persyaratan = persyaratan;

    return res.json({
        status: 'success',
        message: 'Info yudisium berhasil diubah',
        data: yudisium
    });
};
