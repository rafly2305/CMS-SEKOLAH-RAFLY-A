import {Slider} from '@/components/ui';
import {db} from '@/lib/supabase';

export default async function Home(){
  const s=await db();
  await s.rpc('bump_visit');
  const [{data:set},{data:b},{data:news},{data:announcements},{data:events}]=await Promise.all([
    s.from('school_settings').select('school_name,short_name,tagline,logo,principal_message').maybeSingle(),
    s.from('banners').select('id,title,subtitle,image,button_label,button_url').eq('status','published').order('sort_order',{ascending:true}),
    s.from('news').select('id,title,slug,excerpt,published_at').eq('status','published').order('published_at',{ascending:false}).limit(3),
    s.from('announcements').select('id,title,published_at').eq('status','published').order('published_at',{ascending:false}).limit(3),
    s.from('events').select('id,title,start_at,location').eq('status','published').gte('start_at',new Date().toISOString()).order('start_at',{ascending:true}).limit(3)
  ]);
  return <main className="container py-4">
    {b?.length?<Slider items={b}/>:<header className="text-center py-5"><h1>{set?.school_name??'SMA Bina Generasi Bangsa'}</h1><p className="lead">{set?.tagline}</p></header>}
    {set?.principal_message&&<section className="card card-body mb-4"><h2 className="h4">Sambutan Kepala Sekolah</h2><p className="mb-0">{set.principal_message}</p></section>}
    <section className="mb-4"><div className="d-flex justify-content-between align-items-center mb-3"><h2 className="h4 mb-0">Berita Terbaru</h2><a href="/berita">Lihat semua</a></div><div className="row g-3">{news?.map(n=><div className="col-md-4" key={n.id}><a className="card card-body h-100 text-decoration-none" href={'/berita/'+n.slug}><h3 className="h5">{n.title}</h3><p className="mb-0">{n.excerpt}</p></a></div>)}</div>{!news?.length&&<p>Belum ada berita yang dipublikasikan.</p>}</section>
    <div className="row g-4"><section className="col-md-6"><h2 className="h4">Pengumuman</h2>{announcements?.map(a=><div className="border-bottom py-2" key={a.id}><a href="/pengumuman">{a.title}</a></div>)}{!announcements?.length&&<p>Belum ada pengumuman.</p>}</section><section className="col-md-6"><h2 className="h4">Agenda Mendatang</h2>{events?.map(e=><div className="border-bottom py-2" key={e.id}><a href="/agenda">{e.title}</a><div className="small text-secondary">{new Date(e.start_at).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'})}{e.location?` · ${e.location}`:''}</div></div>)}{!events?.length&&<p>Belum ada agenda mendatang.</p>}</section></div>
  </main>;
}
