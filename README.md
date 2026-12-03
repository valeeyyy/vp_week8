# vp_week8 - Akademik API

Proyek ini merupakan tugas mata kuliah Visual Programming minggu ke-8, berupa REST API sederhana yang dibangun menggunakan Express.js untuk mengelola data mata kuliah dan mahasiswa. Seorang mahasiswa dapat mengikuti lebih dari satu mata kuliah, dan satu mata kuliah dapat diikuti oleh banyak mahasiswa. Oleh karena itu, hubungan antara keduanya dirancang sebagai relasi *many-to-many* melalui tabel perantara `kelas`, yang juga menyimpan informasi tanggal dan jam kelas.

Teknologi yang digunakan: Express.js 5, TypeScript, Prisma ORM, dan PostgreSQL.

## Struktur Basis Data

Basis data yang digunakan bernama `akademik` dan terdiri atas tiga tabel berikut.

| Tabel | Kolom |
|---|---|
| `matakuliah` | id, nama, kode (unik), nama_dosen, image_url |
| `mahasiswa` | id, nama, nim (unik) |
| `kelas` | id, matakuliah_id (FK), mahasiswa_id (FK), tanggal_kelas, jam_kelas |

Tabel `kelas` berfungsi sebagai tabel pivot dengan *foreign key* ke tabel `matakuliah` dan `mahasiswa`. Apabila data mata kuliah atau mahasiswa dihapus, data kelas yang berkaitan akan turut terhapus (*cascade delete*).

## Langkah Menjalankan Proyek

Sebelum menjalankan proyek, pastikan Node.js, pnpm, dan PostgreSQL telah terpasang serta layanan PostgreSQL sedang berjalan.

1. Pasang seluruh dependensi dan salin berkas konfigurasi lingkungan.
   ```bash
   pnpm install
   cp .env.example .env
   ```
2. Sesuaikan nilai `DATABASE_URL` pada berkas `.env` dengan nama pengguna dan kata sandi PostgreSQL yang digunakan.
3. Buat basis data beserta tabelnya.
   ```bash
   npx prisma migrate dev
   ```
4. Isi basis data dengan data contoh (*dummy data*).
   ```bash
   pnpm seed
   ```
5. Jalankan server.
   ```bash
   pnpm dev
   ```
   Server akan berjalan pada alamat `http://localhost:3000`.

Isi tabel dapat diperiksa secara langsung melalui perintah `npx prisma studio`.

## Data Contoh

| Mata Kuliah | Kode | Dosen Pengampu | Mahasiswa |
|---|---|---|---|
| Mobile Application Development | INF204 | Hendra Wijaya | Kevin Tanoto, Nadia Putri |
| Artificial Intelligence | INF311 | Yohana Kristanti | Jonathan Lie, Grace Halim |

Selain itu, terdapat satu mahasiswa tambahan, yaitu Rafael Gunawan, yang mengikuti kedua mata kuliah tersebut.

## Daftar Endpoint

### Mahasiswa

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/mahasiswa` | Menambahkan data mahasiswa |
| GET | `/mahasiswa` | Menampilkan seluruh data mahasiswa |
| PUT | `/mahasiswa/:id` | Memperbarui data mahasiswa berdasarkan ID |
| DELETE | `/mahasiswa/:id` | Menghapus data mahasiswa berdasarkan ID |
| POST | `/mahasiswa/:id/matakuliah` | Mendaftarkan mahasiswa ke mata kuliah tertentu beserta tanggal dan jam kelas |

### Mata Kuliah

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/matakuliah` | Menambahkan data mata kuliah |
| GET | `/matakuliah` | Menampilkan seluruh mata kuliah beserta mahasiswa yang mengikutinya |
| GET | `/matakuliah/:id/jadwal` | Menampilkan jadwal kelas (tanggal dan jam) berdasarkan ID mata kuliah |
| PUT | `/matakuliah/:id` | Memperbarui data mata kuliah berdasarkan ID |
| DELETE | `/matakuliah/:id` | Menghapus data mata kuliah berdasarkan ID |

Pada endpoint `GET /matakuliah`, setiap mahasiswa hanya ditampilkan satu kali pada mata kuliah yang sama, meskipun mahasiswa tersebut terdaftar pada lebih dari satu jadwal kelas.

## Contoh Penggunaan pada Postman

Untuk permintaan dengan method POST dan PUT, pilih **Body → raw → JSON**, kemudian masukkan data sesuai contoh berikut.

Menambahkan mahasiswa (`POST /mahasiswa`):
```json
{ "nama": "Stefanus Ong", "nim": "0706012410060" }
```

Mendaftarkan mahasiswa ke mata kuliah (`POST /mahasiswa/6/matakuliah`):
```json
{ "matakuliahId": 1, "tanggalKelas": "2026-12-23", "jamKelas": "09:30" }
```

Menambahkan mata kuliah (`POST /matakuliah`):
```json
{ "nama": "Software Engineering", "kode": "INF220", "namaDosen": "Michael Setiawan", "imageUrl": "https://picsum.photos/seed/se/400/200" }
```

## Penanganan Kesalahan

| Kode Status | Keterangan |
|---|---|
| 400 | Data wajib tidak diisi atau *foreign key* tidak valid |
| 404 | Data atau rute tidak ditemukan |
| 409 | NIM atau kode mata kuliah telah digunakan |
| 500 | Terjadi kesalahan pada server |
