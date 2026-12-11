-- Jalankan setelah 001-003. Tidak menghapus data.
begin;
do $$declare t text;begin
 foreach t in array array['admissions','admission_documents','contact_messages','navigation_menus','visitor_statistics'] loop
  execute format('drop policy if exists staff on %I',t);
  execute format('create policy staff on %I for all to authenticated using (my_role()=''Super Admin'') with check (my_role()=''Super Admin'')',t);
 end loop;
 foreach t in array array['facility','extracurricular'] loop
  execute format('drop policy public_read on %I',t||'_images');
  execute format('create policy public_read on %I for select using (exists(select 1 from %I p where p.id=%I and p.status=''published''))',t||'_images',case t when 'facility' then 'facilities' else 'extracurriculars' end,t||'_id');
 end loop;
end$$;
drop policy public_read on gallery_images;
create policy public_read on gallery_images for select using (exists(select 1 from gallery_albums a where a.id=album_id and a.status='published'));

drop policy staff_files on storage.objects;
create policy staff_files on storage.objects for all to authenticated
 using (bucket_id in ('school-images','school-documents') and public.my_role() is not null)
 with check (bucket_id in ('school-images','school-documents') and public.my_role() is not null);
drop policy if exists admin_admission_files on storage.objects;
create policy admin_admission_files on storage.objects for all to authenticated
 using (bucket_id='admission-documents' and public.my_role()='Super Admin') with check (bucket_id='admission-documents' and public.my_role()='Super Admin');
update storage.buckets set file_size_limit=3145728, allowed_mime_types=array['image/jpeg','image/png','image/webp'] where id='school-images';
update storage.buckets set file_size_limit=3145728, allowed_mime_types=array['application/pdf'] where id in ('school-documents','admission-documents');

drop policy if exists staff on activity_logs;
drop policy if exists super_read on activity_logs;
create policy super_read on activity_logs for select to authenticated using (my_role()='Super Admin');
create or replace function log_change() returns trigger language plpgsql security definer set search_path=public as $$
declare r jsonb := to_jsonb(case when tg_op='DELETE' then old else new end);
begin
 if auth.uid() is not null then
  insert into activity_logs(user_id,action,module,detail) values((select id from users where auth_id=auth.uid()),lower(tg_op),tg_table_name,coalesce(r->>'title',r->>'name',r->>'school_name',r->>'id'));
 end if;
 return null;
end$$;
do $$declare t text;begin
 for t in select tablename from pg_tables where schemaname='public' and tablename not in ('activity_logs','visitor_statistics') loop
  execute format('drop trigger if exists log_change on %I',t);
  execute format('create trigger log_change after insert or update or delete on %I for each row execute function log_change()',t);
 end loop;
end$$;
create or replace function log_auth(a text) returns void language sql security definer set search_path=public as $$
 insert into activity_logs(user_id,action,module) select id,a,'auth' from users where auth_id=auth.uid() and my_role() is not null and a in ('login','logout')$$;
commit;
