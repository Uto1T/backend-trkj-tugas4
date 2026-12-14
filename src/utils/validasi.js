// Mengembalikan teks yang sudah dirapikan, atau nama field pertama yang kosong.
export function ambilTeks(body, fields) {
  const data = {};
  for (const field of fields) {
    const value = body?.[field];
    if (typeof value !== 'string' || value.trim() === '') return { fieldKosong: field };
    data[field] = value.trim();
  }
  return { data };
}

// Menerima array berisi teks dan membuang baris kosong.
export function ambilDaftar(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string').map((item) => item.trim()).filter(Boolean);
}
