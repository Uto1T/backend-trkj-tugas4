import { randomUUID } from 'node:crypto';

// Login sederhana untuk tugas: akun tetap di kode.
const AKUN_ADMIN = { username: 'admin', password: 'admin123' };
// Token baru dibuat setiap server dijalankan.
const TOKEN = randomUUID();

export function login(req, res) {
  const { username, password } = req.body ?? {};
  if (username !== AKUN_ADMIN.username || password !== AKUN_ADMIN.password) {
    return res.status(401).json({ status: 'error', message: 'Username atau password salah.' });
  }
  return res.json({ status: 'success', message: 'Login berhasil.', data: { token: TOKEN } });
}

export function wajibAdmin(req, res, next) {
  if (req.get('Authorization') !== `Bearer ${TOKEN}`) {
    return res.status(401).json({ status: 'error', message: 'Sesi tidak valid. Silakan login kembali.' });
  }
  return next();
}
