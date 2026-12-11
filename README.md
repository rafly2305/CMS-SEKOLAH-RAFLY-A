# EduSchool Next.js + Supabase

Project ini menggunakan Next.js 15, React 19, TypeScript, Supabase Auth/PostgreSQL/Storage, dan siap dikonfigurasi untuk Vercel.

## Persiapan Supabase

1. Buat project Supabase.
2. Jalankan SQL berurutan: `001_schema.sql`, `002_seed.sql`, `003_first_admin.sql` (setelah mengganti email), `004_security_audit.sql`, `005_demo_school_content.sql`, lalu `006_auth_role_diagnostics.sql`.
3. Buat akun di **Authentication → Users**. Nonaktifkan public sign-up jika pendaftaran akun tidak diperlukan.
4. Untuk akun pertama, ubah email pada `003_first_admin.sql` menjadi email akun Auth yang benar, lalu jalankan. SQL ini memasangkan `auth.users.id` ke `public.users.auth_id` dengan role Super Admin.
5. Untuk Editor, buat akun melalui Authentication → Users, lalu masukkan pasangan ke `public.users` dengan `role_id` milik role `Editor`. Contoh SQL:
   ```sql
   insert into public.users(role_id, username, name, email, auth_id)
   select r.id, 'editor-sekolah', 'Editor Sekolah', a.email, a.id
   from auth.users a
   cross join public.roles r
   where lower(a.email) = lower('EMAIL_EDITOR_AUTH')
     and r.name = 'Editor'
     and not exists (select 1 from public.users u where u.auth_id = a.id);
   ```
6. Jalankan query diagnostik di bagian bawah `006_auth_role_diagnostics.sql`. Pastikan akun yang dipakai berstatus `OK`, role `Super Admin` atau `Editor`, dan `is_active = 1`.
7. Buat bucket Storage `school-images` dan `school-documents` sesuai definisi pada SQL schema/security audit. Bucket dokumen sekolah sebaiknya mengikuti kebijakan akses yang telah ditetapkan.

## Environment variable

Salin `.env.example` menjadi `.env.local` dan isi:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (atau publishable key Supabase yang kompatibel)

Jangan gunakan `service_role` key pada browser, variabel `NEXT_PUBLIC_*`, atau source code.

## Menjalankan lokal

```bash
npm ci
npm run dev
```

Buka `/login`. Login dilakukan melalui Supabase `signInWithPassword`, role dibaca melalui RPC `my_role()`, dan sesi disimpan melalui cookie `@supabase/ssr`.

## Build dan deployment Vercel

```bash
npm run typecheck
npm run build
```

Tambahkan kedua environment variable di Vercel (Production/Preview/Development sesuai kebutuhan). Tambahkan domain deployment ke Supabase Authentication → URL Configuration. Pastikan URL redirect dan Site URL memakai domain yang benar.

## Modul yang tersedia

- Login Supabase dan role Super Admin/Editor.
- Dashboard statistik konten, kunjungan, ringkasan publikasi, aktivitas terbaru, dan pintasan.
- CRUD berita, kategori, halaman, banner, pengumuman, agenda, guru/staf, fasilitas, foto fasilitas, ekstrakurikuler, foto ekstrakurikuler, program, prestasi, album/foto galeri, testimoni, dokumen, dan pengaturan sekolah.
- Super Admin: pesan masuk dan pendaftar PPDB.
- Upload gambar JPG/PNG/WebP dan dokumen PDF melalui Supabase Storage.
- Konten publik sekolah dan seed demonstrasi di `005_demo_school_content.sql`.

## Pemeriksaan autentikasi jika gagal login

1. Pastikan email/password akun Auth benar.
2. Pastikan akun mempunyai baris `public.users` dengan `auth_id` sama dengan `auth.users.id`.
3. Pastikan `role_id` menunjuk `public.roles.name` bernilai `Super Admin` atau `Editor`.
4. Pastikan `is_active = 1`.
5. Jalankan ulang `006_auth_role_diagnostics.sql` untuk memeriksa pasangan akun.
6. Pastikan URL dan anon/publishable key sesuai project Supabase yang sama dengan database yang berisi tabel di atas.
7. Jika mengubah URL/domain Vercel, periksa Supabase Auth URL Configuration dan cookie browser.

## Batasan yang masih perlu dipahami

- Dashboard hanya menampilkan angka dari tabel yang ada. Jika tabel kosong, angka menjadi 0. Jika query gagal, angka 0 disertai label bahwa data belum dapat dimuat.
- Grafik kunjungan hanya memakai `visitor_statistics`. Tidak ada angka kunjungan demo yang disamarkan sebagai produksi.
- Pesan masuk dan PPDB hanya dapat dikelola Super Admin. Form publik untuk membuat pesan/pendaftaran perlu diaktifkan/dibuat terpisah jika belum tersedia.
- Manajemen akun Auth (buat/reset/nonaktifkan akun) tetap dilakukan melalui Supabase Dashboard; halaman CMS tidak mengubah sistem autentikasi.
- Pengujian login end-to-end memerlukan kredensial dan project Supabase milik pemilik project. Kredensial tidak disertakan di arsip ini.
