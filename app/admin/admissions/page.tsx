import {redirect} from 'next/navigation';
import {staff} from '@/lib/supabase';
import AdminShell from '@/components/admin-shell';

async function logout(){'use server';const {s}=await staff();await s.rpc('log_auth',{a:'logout'});await s.auth.signOut();redirect('/login');}

async function updateAdmission(f:FormData){
  'use server';
  const id=Number(f.get('id'));
  const status=String(f.get('status')??'');
  const admin_notes=String(f.get('admin_notes')??'').trim();
  const {s,role}=await staff();
  if(role!=='Super Admin')redirect('/admin/dashboard');
  if(!Number.isSafeInteger(id)||id<1||!['pending','needs_revision','accepted','rejected'].includes(status))redirect('/admin/admissions?error=Data+tidak+valid');
  const {error}=await s.from('admissions').update({status,admin_notes}).eq('id',id);
  redirect(error?'/admin/admissions?error=Gagal+menyimpan+perubahan':'/admin/admissions?ok=Data+pendaftaran+diperbarui');
}

const statusLabel:Record<string,string>={pending:'Menunggu',needs_revision:'Perlu revisi',accepted:'Diterima',rejected:'Ditolak'};
export default async function P({searchParams}:{searchParams:Promise<{ok?:string,error?:string}>}){
  const {s,role}=await staff();
  if(role!=='Super Admin')redirect('/admin/dashboard');
  const {data:{user}}=await s.auth.getUser();
  const q=await searchParams;
  const {data,error}=await s.from('admissions').select('*').order('created_at',{ascending:false}).limit(100);
  const ids=(data??[]).map(a=>a.id);
  const {data:docs}=ids.length?await s.from('admission_documents').select('*').in('admission_id',ids):{data:[] as any[]};
  const signed:Record<number,string>={};
  for(const d of docs??[]){const {data}=await s.storage.from('admission-documents').createSignedUrl(d.stored_name,600);if(data?.signedUrl)signed[d.id]=data.signedUrl;}
  return <AdminShell role={role} userName={user?.email?.split('@')[0]} logoutAction={logout}><main className="admin-module-page"><div className="admin-page-heading"><div><span className="admin-eyebrow">LAYANAN SEKOLAH</span><h1>Pendaftar PPDB</h1><p>Tinjau data pendaftar, dokumen, dan status penerimaan.</p></div></div><p className="text-secondary">Data pendaftar dan dokumen bersifat pribadi. Halaman ini hanya untuk Super Admin.</p>{q.ok&&<p className="alert alert-success">{q.ok}</p>}{q.error&&<p className="alert alert-danger">{q.error}</p>}{error&&<p className="alert alert-warning">Data pendaftar tidak dapat dimuat. Periksa RLS Supabase.</p>}{!data?.length&&<p>Belum ada pendaftar.</p>}{data?.map(a=><article className="card card-body mb-3" key={a.id}><div className="d-flex justify-content-between flex-wrap gap-2"><h2 className="h5">{a.name}</h2><span className="badge text-bg-secondary">{statusLabel[a.status]??a.status}</span></div><p className="mb-1"><strong>No. Registrasi:</strong> {a.registration_no}</p><p className="mb-1"><strong>Email:</strong> {a.email??'-'} · <strong>Wali:</strong> {a.guardian_name??'-'} · <strong>Telepon:</strong> {a.guardian_phone??'-'}</p><p className="mb-1"><strong>Sekolah asal:</strong> {a.previous_school??'-'} · <strong>Jenjang:</strong> {a.target_level??'-'}</p><p className="mb-2"><strong>Alamat:</strong> {a.address??'-'}</p>{a.notes&&<p><strong>Catatan pendaftar:</strong> {a.notes}</p>}{(docs??[]).filter(d=>d.admission_id===a.id).map(d=><div key={d.id} className="small mb-1">{d.document_type}: {signed[d.id]?<a href={signed[d.id]} target="_blank" rel="noreferrer">{d.original_name}</a>:<span>Dokumen tidak tersedia</span>}</div>)}<form action={updateAdmission} className="border-top pt-3 mt-3"><input type="hidden" name="id" value={a.id}/><label className="form-label">Status</label><select name="status" defaultValue={a.status} className="form-select mb-2"><option value="pending">Menunggu</option><option value="needs_revision">Perlu revisi</option><option value="accepted">Diterima</option><option value="rejected">Ditolak</option></select><label className="form-label">Catatan admin</label><textarea name="admin_notes" defaultValue={a.admin_notes??''} rows={2} className="form-control mb-2"/><button className="btn btn-primary btn-sm">Simpan perubahan</button></form></article>)}</main></AdminShell>;
}
