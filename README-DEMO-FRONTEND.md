# SMA Bina Generasi Bangsa — Demo Frontend

Project ini telah dilengkapi konten demonstrasi lokal agar website publik tidak kosong meskipun tabel konten Supabase belum berisi data.

## Konten demo
- Homepage: hero sekolah, berita, pengumuman, agenda, statistik, galeri, guru, sambutan kepala sekolah, dan CTA.
- Profil: deskripsi, sejarah, visi-misi, identitas, sambutan, dan guru.
- Halaman publik: guru, pengumuman, agenda, prestasi, fasilitas, ekstrakurikuler, program, galeri, dan dokumen.
- Detail berita dan album galeri/fasilitas/ekstrakurikuler memakai fallback demo agar tautan tidak berakhir di halaman kosong.
- Ilustrasi sekolah, guru, fasilitas, kegiatan, dan galeri menggunakan aset SVG lokal di `public/uploads/demo/`.

Semua nama, angka, informasi, berita, dan agenda adalah data fiktif untuk keperluan tugas kuliah. Data demo hanya menjadi fallback tampilan; konten CMS dari Supabase tetap diprioritaskan dan tidak ada tabel, autentikasi, maupun struktur database yang diubah.

## Menjalankan
```bash
npm ci
npm run build
npm run dev
```
Pastikan `.env.local` tetap berisi URL dan anon key Supabase seperti deployment sebelumnya.
