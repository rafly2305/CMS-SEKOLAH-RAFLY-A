import {notFound} from 'next/navigation';
import clean from 'sanitize-html';
import {db} from '@/lib/supabase';
import {sections,src} from '@/lib/sections';
import {demoSections} from '@/lib/demo-content';

export default async function SectionPage({params}:{params:Promise<{section:string}>}){
  const {section}=await params;const config=sections[section];const s=await db();
  if(!config){const {data}=await s.from('pages').select('*').eq('slug',section).eq('status','published').maybeSingle();if(!data)notFound();return <main><section className="page-hero"><div className="container"><span className="eyebrow">Informasi sekolah</span><h1>{data.title}</h1>{data.excerpt&&<p>{data.excerpt}</p>}</div></section><article className="container section"><div className="content-narrow prose" dangerouslySetInnerHTML={{__html:clean(data.content??'')}}/></article></main>}
  const {data,error}=await s.from(config.table).select('*').eq('status','published').order(config.order,{ascending:config.order==='sort_order'||config.order==='start_at'});
  const demoItems=demoSections[section]||[];
  const items=[...(data||[]),...demoItems.filter((d:any)=>!(data||[]).some((item:any)=>(item.slug&&item.slug===d.slug)||((item.title||item.name)===(d.title||d.name))))];
  return <main><section className="page-hero"><div className="container"><span className="eyebrow">Informasi sekolah</span><h1>{config.title}</h1><p>Informasi resmi {config.title.toLowerCase()} SMA Bina Generasi Bangsa.</p></div></section><section className="container section">{!items.length?<div className="empty"><strong>Belum ada informasi yang dipublikasikan.</strong><p className="mb-0 mt-2">Konten akan ditampilkan di halaman ini setelah tersedia.</p></div>:<div className="row g-4">{items.map((item:any)=>{const image=item.photo??item.main_image??item.cover_image??item.image;const title=item.title??item.name;return <div className="col-sm-6 col-lg-4" key={item.id}><article className="public-content-card h-100">{image?<img src={src(image)} alt={title}/>:<div className="public-card-placeholder"><span>{config.title}</span></div>}<div className="p-4"><h2 className="h5 fw-bold">{config.detail?<a href={`/${section}/${item.slug}`}>{title}</a>:title}</h2>{(item.position||item.short_description||item.description||item.content)&&<p className="text-secondary mb-2">{item.position??item.short_description??item.description??item.content}</p>}{item.start_at&&<small className="text-secondary">{new Date(item.start_at).toLocaleString('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'})}{item.location?` · ${item.location}`:''}</small>}{item.file_path&&<a className="d-block mt-3" href={src(item.file_path)}>Unduh dokumen →</a>}</div></article></div>})}</div>}</section></main>;
}
