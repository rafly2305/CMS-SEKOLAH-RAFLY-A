# EduSchool Next.js + Supabase

Project menggunakan Next.js 15, React 19, TypeScript, Supabase Auth, Postgres, dan Supabase Storage. Deployment target: Vercel.

## Menjalankan lokal

1. Buat project Supabase.
2. Jalankan SQL di `supabase/001_schema.sql`, lalu `002_seed.sql`.
3. Buat akun admin melalui **Authentication → Users** dan matikan public sign-up jika pendaftaran akun tidak dibutuhkan.
4. Ganti email contoh pada `supabase/003_first_admin.sql` dengan email akun admin, lalu jalankan SQL tersebut.
5. Jalankan `supabase/004_security_audit.sql` untuk kebijakan akses sensitif, Storage, dan activity log.
6. Salin `.env.example` menjadi `.env.local`, lalu isi:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Jalankan `npm ci`, kemudian `npm run dev`.
8. Buka `/login` untuk masuk ke dashboard.

Jangan pernah menaruh `service_role` key di environment variable `NEXT_PUBLIC_*` atau di browser. Project ini menggunakan anon/publishable key dan RLS untuk operasi aplikasi.

## Deployment Vercel

1. Push project ke GitHub.
2. Import repository di Vercel.
3. Isi dua environment variable Supabase yang sama pada Vercel.
4. Deploy. Pastikan URL Vercel sudah ditambahkan pada Supabase Auth → URL Configuration (Site URL dan Redirect URLs) sesuai domain deployment.

## Fitur yang tersedia

- Login admin melalui Supabase Auth.
- Role Super Admin dan Editor melalui tabel `users` dan fungsi `my_role()`.
- CRUD konten yang terdaftar di `lib/modules.ts`.
- Upload gambar dan PDF ke bucket `school-images` dan `school-documents`.
- Pengelolaan foto detail fasilitas, ekstrakurikuler, dan galeri.
- Homepage dengan banner, berita, pengumuman, dan agenda.
- Halaman publik untuk berita, profil/halaman CMS, guru, pengumuman, agenda, prestasi, fasilitas, ekstrakurikuler, program, galeri, dan dokumen.
- Dashboard statistik ringkas dan activity log untuk Super Admin.
- Halaman Super Admin untuk membaca pesan kontak dan menandai pesan sudah dibaca.
- Halaman Super Admin untuk meninjau pendaftar PPDB, memperbarui status/catatan admin, dan membuka dokumen melalui signed URL.

## Catatan batasan

- Form publik untuk mengirim pesan kontak dan pendaftaran PPDB belum dibuat; halaman admin hanya mengelola data yang sudah masuk ke tabel.
- Manajemen akun admin/editor melalui Supabase Auth belum dibuat di dashboard. Pembuatan akun masih dilakukan melalui Supabase Authentication dan SQL `003_first_admin.sql`.
- Dashboard grafik dan pengelolaan menu navigasi dinamis belum diimplementasikan.
- Sebelum produksi, ganti seluruh seed/demo content dengan data resmi sekolah, periksa kembali kebijakan privasi, kontak, dokumen, dan kebijakan RLS pada project Supabase.
- `004_security_audit.sql` disiapkan agar dapat diterapkan ulang untuk kebijakan dan trigger yang dikelolanya; tetap backup database sebelum perubahan SQL pada project aktif.
