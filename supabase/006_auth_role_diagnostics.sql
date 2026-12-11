-- EduSchool: penguatan pembacaan role untuk Supabase Auth + Next.js 15.
-- Jalankan setelah 001_schema.sql dan 002_seed.sql.

create or replace function public.my_role()
returns text
language sql
stable
security definer
set search_path = public, auth
set row_security = off
as $$
  select r.name
  from public.users u
  join public.roles r on r.id = u.role_id
  where u.auth_id = auth.uid()
    and u.is_active = 1
  limit 1;
$$;

revoke all on function public.my_role() from public;
grant execute on function public.my_role() to authenticated;

-- Fungsi hanya mencatat login/logout untuk akun aktif yang role-nya valid.
create or replace function public.log_auth(a text)
returns void
language plpgsql
security definer
set search_path = public, auth
set row_security = off
as $$
begin
  if a not in ('login', 'logout') then
    return;
  end if;
  insert into public.activity_logs(user_id, action, module)
  select u.id, a, 'auth'
  from public.users u
  join public.roles r on r.id = u.role_id
  where u.auth_id = auth.uid() and u.is_active = 1;
end;
$$;

revoke all on function public.log_auth(text) from public;
grant execute on function public.log_auth(text) to authenticated;

-- DIAGNOSTIK: jalankan bagian SELECT ini setelah membuat akun Auth.
-- Hasil yang benar: setiap akun admin/editor memiliki pasangan public.users,
-- email cocok, role_name = Super Admin atau Editor, dan is_active = 1.
select
  a.id as auth_user_id,
  a.email as auth_email,
  u.id as public_user_id,
  u.email as public_email,
  r.name as role_name,
  u.is_active,
  case
    when u.id is null then 'BELUM ADA PASANGAN public.users'
    when lower(coalesce(u.email, '')) <> lower(coalesce(a.email, '')) then 'EMAIL BERBEDA'
    when u.is_active <> 1 then 'AKUN NONAKTIF'
    when r.name not in ('Super Admin', 'Editor') then 'ROLE TIDAK DIKENALI'
    else 'OK'
  end as status_pemeriksaan
from auth.users a
left join public.users u on u.auth_id = a.id
left join public.roles r on r.id = u.role_id
order by a.created_at desc;

-- Jika akun Auth belum mempunyai pasangan public.users, gunakan pola berikut
-- setelah mengganti email dan role yang diinginkan. Jangan membuat pasangan
-- untuk akun yang tidak dikenal.
-- insert into public.users(role_id, username, name, email, auth_id)
-- select r.id, 'admin-sekolah', 'Administrator Sekolah', a.email, a.id
-- from auth.users a cross join public.roles r
-- where lower(a.email) = lower('EMAIL_AKUN_AUTH')
--   and r.name = 'Super Admin'
--   and not exists (select 1 from public.users u where u.auth_id = a.id);
