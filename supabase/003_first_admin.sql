-- Buat user di Authentication > Users, ganti email di bawah, lalu jalankan.
insert into users(role_id,username,name,email,auth_id)
select r.id,'admin','Administrator',a.email,a.id from auth.users a, roles r where a.email='GANTI@sekolah.sch.id' and r.name='Super Admin';
