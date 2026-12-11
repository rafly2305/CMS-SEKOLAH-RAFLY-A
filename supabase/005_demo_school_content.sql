-- DATA DUMMY SMA BINA GENERASI BANGSA
-- Khusus kebutuhan demonstrasi/tugas kuliah. Seluruh identitas, kontak, nama, dan riwayat di bawah adalah fiktif.
-- Jalankan setelah 001_schema.sql dan 002_seed.sql. Tidak mengubah struktur tabel maupun autentikasi.

UPDATE school_settings
SET school_name = 'SMA Bina Generasi Bangsa',
    short_name = 'SMA BGB',
    tagline = 'Membentuk generasi cerdas, berkarakter, kreatif, dan siap menghadapi masa depan.',
    total_students = 864,
    founded_year = 2008,
    logo = 'assets/logo-sma-bina-generasi-bangsa.png',
    hero_image = 'uploads/demo/school-campus.svg',
    principal_name = 'Dr. Ahmad Pratama, M.Pd.',
    principal_photo = 'uploads/demo/teacher-01.svg',
    principal_message = 'Selamat datang di SMA Bina Generasi Bangsa. Kami percaya setiap peserta didik memiliki potensi untuk berkembang. Melalui pembelajaran yang bermakna, lingkungan yang aman, serta kolaborasi antara sekolah dan keluarga, kami berupaya mendampingi generasi muda agar tumbuh menjadi pribadi yang berilmu, berkarakter, mandiri, dan peduli terhadap lingkungan sekitar.',
    address = 'Jl. Pendidikan Raya No. 18, Kelurahan Sukamaju, Kecamatan Cendekia, Kota Tangerang Selatan, Banten 15417',
    phone = '(021) 5550-2028',
    email = 'info@smabgb.sch.id',
    service_hours = 'Senin–Jumat, 07.00–15.30 WIB',
    whatsapp = '6281255502028',
    vision = 'Terwujudnya lulusan yang berkarakter, unggul dalam prestasi, adaptif terhadap perkembangan teknologi, serta memiliki kepedulian sosial dan lingkungan.',
    mission = 'Menyelenggarakan pembelajaran aktif, kreatif, efektif, dan menyenangkan yang berpusat pada peserta didik.
Menanamkan nilai keimanan, kejujuran, disiplin, tanggung jawab, dan rasa hormat dalam kehidupan sehari-hari.
Mengembangkan potensi akademik dan nonakademik melalui kegiatan intrakurikuler, kokurikuler, dan ekstrakurikuler.
Meningkatkan literasi, numerasi, kemampuan berpikir kritis, kreativitas, dan kecakapan digital.
Membangun budaya sekolah yang aman, inklusif, sehat, bersih, dan ramah lingkungan.
Memperkuat kerja sama antara sekolah, orang tua, alumni, dan masyarakat.',
    history = 'SMA Bina Generasi Bangsa merupakan sekolah menengah atas fiktif yang dalam simulasi ini didirikan pada tahun 2008 di Kota Tangerang Selatan. Sekolah ini dibangun dengan semangat menyediakan lingkungan belajar yang mendorong peserta didik untuk mengenali potensi, mengembangkan karakter, dan meraih cita-cita.

Pada masa awal operasional, kegiatan pembelajaran dilaksanakan dengan fasilitas ruang kelas dan perpustakaan sederhana. Seiring perkembangan sekolah, fasilitas pembelajaran terus dilengkapi, termasuk laboratorium komputer, laboratorium sains, ruang kegiatan siswa, serta sarana olahraga.

Memasuki tahun 2018, sekolah mulai mengembangkan program literasi digital dan pembelajaran berbasis proyek untuk mendukung keterampilan abad ke-21. Berbagai kegiatan akademik, seni, olahraga, dan sosial kemudian menjadi bagian dari pembinaan minat serta bakat peserta didik.

Saat ini, SMA Bina Generasi Bangsa dalam skenario tugas ini digambarkan sebagai sekolah yang terus berupaya meningkatkan mutu pembelajaran, memperkuat kolaborasi, dan menciptakan lingkungan pendidikan yang positif.',
    profile = 'SMA Bina Generasi Bangsa (SMA BGB) adalah sekolah menengah atas fiktif yang berlokasi di Kota Tangerang Selatan, Banten. Sekolah ini dirancang sebagai lingkungan pendidikan yang mendukung perkembangan akademik, karakter, kreativitas, dan keterampilan sosial peserta didik.

Dengan dukungan tenaga pendidik dan kependidikan, kegiatan pembelajaran dilaksanakan melalui pendekatan yang aktif dan kolaboratif. Peserta didik didorong untuk bertanya, berdiskusi, melakukan praktik, menghasilkan karya, serta berpartisipasi dalam berbagai kegiatan sekolah.

Selain pembelajaran di kelas, sekolah menyediakan kegiatan pengembangan diri melalui organisasi siswa dan ekstrakurikuler seperti Pramuka, Paskibra, olahraga, seni, serta Coding & Robotika. Berbagai fasilitas pendukung disiapkan untuk menciptakan pengalaman belajar yang seimbang antara pengetahuan, keterampilan, dan pembentukan karakter.',
    privacy = 'Kebijakan privasi ini merupakan contoh untuk keperluan demonstrasi CMS. Website simulasi tidak digunakan untuk mengumpulkan data pribadi secara nyata. Pada penerapan sesungguhnya, sekolah perlu menjelaskan jenis data yang dikumpulkan, tujuan penggunaan, masa penyimpanan, hak pengguna, serta kontak pengelola data.',
    seo_title = 'SMA Bina Generasi Bangsa | Sekolah Berkarakter dan Berprestasi',
    seo_description = 'Website profil dan informasi SMA Bina Generasi Bangsa, sekolah menengah atas dengan fokus pada karakter, prestasi, kreativitas, dan literasi digital.',
    seo_keywords = 'SMA Bina Generasi Bangsa, SMA BGB, profil sekolah, pendidikan, sekolah menengah atas'
WHERE id = 1;

UPDATE banners
SET title = 'Membangun Generasi Unggul untuk Masa Depan',
    subtitle = 'Lingkungan belajar yang mendukung karakter, kreativitas, prestasi, dan kecakapan digital.',
    button_label = 'Jelajahi Profil',
    button_url = '/profil',
    image = 'uploads/demo/school-campus.svg',
    status = 'published',
    sort_order = 1
WHERE id = (SELECT id FROM banners ORDER BY sort_order, id LIMIT 1);

UPDATE pages SET
  title = 'Profil Sekolah',
  excerpt = 'Mengenal SMA Bina Generasi Bangsa dan lingkungan pendidikannya.',
  content = '<p>SMA Bina Generasi Bangsa (SMA BGB) adalah sekolah menengah atas fiktif yang berlokasi di Kota Tangerang Selatan, Banten. Sekolah ini mengembangkan pembelajaran yang mendorong prestasi, karakter, kreativitas, dan kecakapan digital.</p><p>Melalui pembelajaran aktif, kegiatan pengembangan diri, dan lingkungan sekolah yang positif, peserta didik didampingi untuk mengenali potensi serta mempersiapkan masa depan.</p>',
  status = 'published'
WHERE slug = 'profil';

UPDATE pages SET
  title = 'Sejarah Sekolah',
  excerpt = 'Perjalanan SMA Bina Generasi Bangsa sejak 2008.',
  content = '<p>SMA Bina Generasi Bangsa merupakan sekolah fiktif dalam proyek demonstrasi CMS yang didirikan pada tahun 2008 di Kota Tangerang Selatan.</p><p>Seiring perkembangan, sekolah melengkapi fasilitas pembelajaran, mengembangkan literasi digital, pembelajaran berbasis proyek, serta kegiatan akademik dan nonakademik.</p><p>Informasi sejarah ini merupakan data simulasi dan dapat disunting melalui dashboard admin.</p>',
  status = 'published'
WHERE slug = 'sejarah';

UPDATE pages SET
  title = 'Visi dan Misi',
  excerpt = 'Arah pengembangan pendidikan dan budaya sekolah.',
  content = '<h3>Visi</h3><p>Terwujudnya lulusan yang berkarakter, unggul dalam prestasi, adaptif terhadap perkembangan teknologi, serta memiliki kepedulian sosial dan lingkungan.</p><h3>Misi</h3><ol><li>Menyelenggarakan pembelajaran aktif, kreatif, efektif, dan menyenangkan.</li><li>Menanamkan keimanan, kejujuran, disiplin, tanggung jawab, dan rasa hormat.</li><li>Mengembangkan potensi akademik dan nonakademik peserta didik.</li><li>Meningkatkan literasi, numerasi, kreativitas, dan kecakapan digital.</li><li>Membangun lingkungan sekolah yang aman, inklusif, sehat, dan ramah lingkungan.</li></ol>',
  status = 'published'
WHERE slug = 'visi-misi';

UPDATE pages SET
  title = 'Struktur Organisasi',
  excerpt = 'Susunan pengelola dan penanggung jawab kegiatan sekolah (data simulasi).',
  content = '<h3>Kepala Sekolah</h3><p>Dr. Ahmad Pratama, M.Pd.</p><h3>Wakil Kepala Sekolah</h3><ul><li>Wakil Kepala Sekolah Bidang Kurikulum: Siti Rahmawati, S.Pd.</li><li>Wakil Kepala Sekolah Bidang Kesiswaan: Budi Santoso, S.Pd.</li><li>Wakil Kepala Sekolah Bidang Sarana dan Prasarana: Dimas Prakoso, S.Kom.</li><li>Wakil Kepala Sekolah Bidang Hubungan Masyarakat: Ayu Lestari, S.Pd.</li></ul><h3>Unit Pendukung</h3><ul><li>Tata Usaha dan Administrasi</li><li>Bimbingan dan Konseling</li><li>Perpustakaan dan Laboratorium</li><li>Wali Kelas dan Pembina Ekstrakurikuler</li></ul><p><em>Catatan: nama dan jabatan merupakan data fiktif untuk kebutuhan tugas kuliah.</em></p>',
  status = 'published'
WHERE slug = 'struktur-organisasi';

-- Data guru/staf teratas pada halaman profil menggunakan jabatan struktural simulasi.
UPDATE teachers SET position='Kepala Sekolah', subject='Manajemen Sekolah', bio='Kepala sekolah dalam skenario data dummy SMA Bina Generasi Bangsa.' WHERE sort_order=1;
UPDATE teachers SET position='Wakil Kepala Sekolah Bidang Kurikulum', subject='Matematika', bio='Mengkoordinasikan perencanaan dan pelaksanaan kurikulum sekolah.' WHERE sort_order=2;
UPDATE teachers SET position='Wakil Kepala Sekolah Bidang Kesiswaan', subject='IPA Terpadu', bio='Mengkoordinasikan pembinaan peserta didik dan kegiatan kesiswaan.' WHERE sort_order=3;
UPDATE teachers SET position='Wakil Kepala Sekolah Bidang Sarana dan Prasarana', subject='Informatika', bio='Mengkoordinasikan pengelolaan fasilitas dan sarana pembelajaran.' WHERE sort_order=4;

-- Agenda contoh dibuat pada tanggal mendatang agar tampil pada homepage.
UPDATE events SET start_at='2027-01-04 08:00:00', end_at='2027-01-04 10:00:00', title='Hari Pertama Semester Genap', description='Pembukaan kegiatan belajar mengajar dan pengarahan awal semester genap.', location='Lapangan Utama', status='published' WHERE title='Rapat Awal Semester';
UPDATE events SET start_at='2027-01-15 09:00:00', end_at='2027-01-15 12:00:00', title='Pameran Karya dan Inovasi Siswa', description='Pameran hasil proyek pembelajaran, karya seni, dan inovasi peserta didik.', location='Aula Sekolah', status='published' WHERE title='Pameran Karya Siswa';
UPDATE events SET start_at='2027-01-22 08:00:00', end_at='2027-01-23 15:00:00', title='Class Meeting Semester Ganjil', description='Kegiatan olahraga dan kreativitas antarkelas untuk mempererat kebersamaan.', location='Lapangan dan Aula', status='published' WHERE title='Class Meeting';
UPDATE events SET start_at='2027-02-05 09:00:00', end_at='2027-02-05 12:00:00', title='Seminar Literasi Digital', description='Seminar pengenalan keamanan digital, etika bermedia, dan pemanfaatan teknologi.', location='Aula Sekolah', status='published' WHERE title='Seminar Literasi Digital';

UPDATE announcements SET title='Informasi Awal Semester Genap', content='Kegiatan belajar semester genap tahun ajaran 2026/2027 dimulai pada Senin, 4 Januari 2027. Peserta didik diharapkan hadir tepat waktu dengan mengenakan seragam sesuai ketentuan.', published_at=NOW(), status='published' WHERE title='Ujian Tengah Semester';
UPDATE announcements SET title='Program Jumat Literasi', content='Setiap Jumat pagi, peserta didik mengikuti kegiatan membaca, berbagi ringkasan bacaan, dan diskusi singkat bersama wali kelas.', published_at=NOW() - INTERVAL '1 day', status='published' WHERE title='Kegiatan Literasi Jumat';
UPDATE announcements SET title='Pemeliharaan dan Penataan Perpustakaan', content='Perpustakaan sekolah akan menjalani penataan koleksi dan area baca. Layanan peminjaman tetap diinformasikan melalui petugas perpustakaan.', published_at=NOW() - INTERVAL '2 days', status='published' WHERE title='Pemeliharaan Fasilitas';
