-- Buat akun terlebih dahulu di Supabase Authentication > Users.
-- Ganti email di bawah dengan email akun Auth yang sudah dibuat.
insert into public.users(role_id, username, name, email, auth_id)
select r.id, 'admin', 'Administrator', a.email, a.id
from auth.users a
cross join public.roles r
where lower(a.email) = lower('GANTI@sekolah.sch.id')
  and r.name = 'Super Admin'
on conflict (auth_id) do update
set role_id = excluded.role_id,
    email = excluded.email,
    is_active = 1,
    updated_at = now();
