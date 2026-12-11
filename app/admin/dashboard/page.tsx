import {redirect} from 'next/navigation';
import {staff} from '@/lib/supabase';
import {modules,superOnly} from '@/lib/modules';

async function logout(){'use server';const {s}=await staff();await s.rpc('log_auth',{a:'logout'});await s.auth.signOut();redirect('/login');}

const labels:Record<string,string>={news:'Berita',news_categories:'Kategori berita',pages:'Halaman informasi',banners:'Banner',announcements:'Pengumuman',events:'Agenda',teachers:'Guru & staf',facilities:'Fasilitas',facility_images:'Foto fasilitas',extracurriculars:'Ekstrakurikuler',extracurricular_images:'Foto ekstrakurikuler',programs:'Program sekolah',achievements:'Prestasi',gallery_albums:'Album galeri',gallery_images:'Foto galeri',testimonials:'Testimoni',documents:'Dokumen',school_settings:'Pengaturan sekolah'};

export default async function P(){
  const {s,role}=await staff();
  if(!role)redirect('/login');
  const su=role==='Super Admin';
  const allowed=Object.keys(modules).filter(k=>su||!superOnly.includes(k));
  const metrics=[['news','Berita'],['announcements','Pengumuman'],['events','Agenda'],['teachers','Guru & staf'],['facilities','Fasilitas'],['achievements','Prestasi'],...(su?[['contact_messages','Pesan masuk'],['admissions','Pendaftar PPDB']]:[])];
  const counts=await Promise.all(metrics.map(([t])=>s.from(t).select('id',{count:'exact',head:true})));
  const logs=su?(await s.from('activity_logs').select('id,action,module,detail,created_at,users(name)').order('id',{ascending:false}).limit(15)).data:null;
  const since=new Date();since.setDate(since.getDate()-6);const visits=su?((await s.from('visitor_statistics').select('visits').gte('visit_date',since.toISOString().slice(0,10)).order('visit_date',{ascending:false})).data??[]):[];
  const totalVisits=visits?.reduce((n,x)=>n+(x.visits??0),0)??0;
  return <main className="container-fluid py-4">
    <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4"><div><h1 className="h2 mb-1">Dashboard Admin</h1><p className="text-secondary mb-0">Masuk sebagai {role}</p></div><form action={logout}><button className="btn btn-outline-danger">Logout</button></form></header>
    <section className="row g-3 mb-4">{metrics.map(([t,l],i)=><div className="col-6 col-lg-3" key={t}><div className="card card-body h-100"><span className="text-secondary">{l}</span><strong className="fs-3">{counts[i].error?'—':counts[i].count??0}</strong>{t==='contact_messages'&&<a href="/admin/contact_messages">Kelola pesan →</a>}{t==='admissions'&&<a href="/admin/admissions">Kelola pendaftar →</a>}</div></div>)}{su&&<div className="col-6 col-lg-3"><div className="card card-body h-100"><span className="text-secondary">Kunjungan 7 hari terakhir</span><strong className="fs-3">{totalVisits}</strong></div></div>}</section>
    <section className="card card-body mb-4"><h2 className="h5">Pengelolaan Konten</h2><div className="d-flex flex-wrap gap-2">{allowed.map(k=><a className="btn btn-sm btn-outline-primary" key={k} href={'/admin/'+k}>{labels[k]??k.replaceAll('_',' ')}</a>)}</div></section>
    {su&&<section className="card card-body"><h2 className="h5">Aktivitas Terbaru</h2>{!logs?.length&&<p className="text-secondary">Belum ada aktivitas tercatat.</p>}{logs?.map(l=><div key={l.id} className="border-bottom py-2"><div className="small text-secondary">{new Date(l.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})}</div><strong>{l.users?.[0]?.name??'Pengguna'}</strong> · {l.action} · {l.module}{l.detail?` · ${l.detail}`:''}</div>)}</section>}
  </main>;
}
