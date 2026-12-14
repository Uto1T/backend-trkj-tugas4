# Backend TRKJ

REST API Program Studi Teknik Rekayasa Komputer (TRKJ) menggunakan Node.js dan Express.js.

## Teknologi
- Node.js
- Express.js
- CORS
- JavaScript ES Modules

## Menjalankan Backend

```bash
npm install
npm run dev
```

Server berjalan pada `http://localhost:3000`.

## Endpoint GET

- `GET /api/profil`
- `GET /api/dosen`
- `GET /api/berita`
- `GET /api/karir`
- `GET /api/pedoman`
- `GET /api/yudisium`

## Endpoint POST Pendaftaran

Semua endpoint menerima JSON dengan field `nama`, `nim`, `judul`, dan `dosenPembimbing`.

- `POST /api/pendaftaran/proposal`
- `POST /api/pendaftaran/sidang-akhir`
- `POST /api/pendaftaran/sidang-tutup`

Contoh body:

```json
{
  "nama": "Nama Mahasiswa",
  "nim": "123456",
  "judul": "Judul Tugas Akhir",
  "dosenPembimbing": "Nama Dosen"
}
```

Data pendaftaran disimpan dalam array di memori server. Data hanya tersedia selama proses server berjalan dan akan hilang ketika server dimulai ulang. Penyimpanan database atau file permanen tidak digunakan.

## Endpoint Admin (Tugas 4)

Login: `POST /api/login` dengan body `{"username":"admin","password":"admin123"}`. Token pada respons dikirim lewat header `Authorization: Bearer <token>`.

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| GET | `/api/pendaftaran` | Melihat semua pendaftar |
| PATCH | `/api/pendaftaran/:jenis/:id` | Mengubah data atau status |
| DELETE | `/api/pendaftaran/:jenis/:id` | Menghapus pendaftar |
| POST | `/api/berita`, `/api/karir` | Menambah data |
| PUT | `/api/berita/:id`, `/api/karir/:id` | Mengubah data |
| DELETE | `/api/berita/:id`, `/api/karir/:id` | Menghapus data |
| PUT | `/api/yudisium` | Mengubah tanggal, lokasi, dan persyaratan |

Nilai `:jenis`: `proposal`, `sidang-akhir`, `sidang-tutup`.
Status: `Menunggu` (bawaan), `Disetujui`, `Ditolak`.

Semua perubahan hanya disimpan di memori, sehingga kembali ke data awal saat server dimulai ulang.
Akun admin yang ditulis di kode hanya untuk keperluan 
tugas.

## Repo Backend
https://github.com/Uto1T/backend-trkj-tugas4