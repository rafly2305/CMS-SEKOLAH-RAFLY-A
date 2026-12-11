import {redirect} from 'next/navigation';
import {staff} from '@/lib/supabase';
import AdminShell from '@/components/admin-shell';

async function logout(){'use server';const {s}=await staff();await s.rpc('log_auth',{a:'logout'});await s.auth.signOut();redirect('/login');}

async function markRead(f:FormData){
  'use server';
  const id=Number(f.get('id'));
  const {s,role}=await staff();
  if(role!=='Super Admin')redirect('/admin/dashboard');
  if(!Number.isSafeInteger(id)||id<1)redirect('/admin/contact_messages?error=ID+tidak+valid');
  const {error}=await s.from('contact_messages').update({is_read:1}).eq('id',id);
  redirect(error?'/admin/contact_messages?error=Gagal+memperbarui+pesan':'/admin/contact_messages?ok=Pesan+ditandai+dibaca');
}

export default async function P({searchParams}:{searchParams:Promise<{ok?:string,error?:string}>}){
  const {s,role}=await staff();
  if(role!=='Super Admin')redirect('/admin/dashboard');
  const {data:{user}}=await s.auth.getUser();
  const q=await searchParams;
  const {data,error}=await s.from('contact_messages').select('*').order('created_at',{ascending:false}).limit(100);
  return <AdminShell role={role} userName={user?.email?.split('@')[0]} logoutAction={logout}><main className="admin-module-page"><div className="admin-page-heading"><div><span className="admin-eyebrow">LAYANAN SEKOLAH</span><h1>Pesan Masuk</h1><p>Baca dan tindak lanjuti pesan dari pengunjung website.</p></div></div>{q.ok&&<p className="alert alert-success">{q.ok}</p>}{q.error&&<p className="alert alert-danger">{q.error}</p>}{error&&<p className="alert alert-warning">Pesan tidak dapat dimuat. Periksa RLS Supabase.</p>}{!data?.length&&<p>Belum ada pesan masuk.</p>}{data?.map(m=><article className="card card-body mb-3" key={m.id}><div className="d-flex justify-content-between gap-2"><h2 className="h5">{m.subject||'Pesan tanpa subjek'}</h2><span className={'badge '+(m.is_read?'text-bg-secondary':'text-bg-warning')}>{m.is_read?'Dibaca':'Belum dibaca'}</span></div><p className="mb-1"><strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a> {m.phone&&`· ${m.phone}`}</p><p className="mb-2" style={{whiteSpace:'pre-wrap'}}>{m.message}</p><small className="text-secondary">{new Date(m.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})}</small>{!m.is_read&&<form action={markRead} className="mt-2"><input type="hidden" name="id" value={m.id}/><button className="btn btn-sm btn-primary">Tandai sudah dibaca</button></form>}</article>)}</main></AdminShell>;
}
