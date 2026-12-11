import {notFound} from 'next/navigation';
import {db} from '@/lib/supabase';
import {sections,src} from '@/lib/sections';import {demoSections,demoGalleryImages} from '@/lib/demo-content';
const photos:Record<string,[string,string]>={fasilitas:['facility_images','facility_id'],ekstrakurikuler:['extracurricular_images','extracurricular_id'],galeri:['gallery_images','album_id']};
export default async function DetailPage({params}:{params:Promise<{section:string,slug:string}>}){
  const {section,slug}=await params;const config=sections[section];if(!config?.detail)notFound();const s=await db();
  const {data}=await s.from(config.table).select('*').eq('slug',slug).eq('status','published').maybeSingle();const item=data||(demoSections[section]||[]).find((x:any)=>x.slug===slug);if(!item)notFound();
  const photoConfig=photos[section];const [table,foreignKey]=photoConfig;const {data:images}=await s.from(table).select('*').eq(foreignKey,item.id).order('sort_order');
  const title=item.title??item.name;
  return <main><section className="page-hero"><div className="container"><a className="text-white-50 text-decoration-none" href={`/${section}`}>← {config.title}</a><h1 className="mt-3">{title}</h1>{item.short_description&&<p>{item.short_description}</p>}</div></section><article className="container section"><div className="content-narrow">{(item.main_image||item.cover_image)&&<img className="detail-img mb-4" src={src(item.main_image??item.cover_image)} alt={title}/ >}{item.description&&<div className="prose mb-4">{item.description.split(/\r?\n/).filter(Boolean).map((p:string,i:number)=><p key={i}>{p}</p>)}</div>}{(images?.length?images.map((photo:any)=>photo.image):section==='galeri'?demoGalleryImages:[]).length?<div className="row g-3">{(images?.length?images.map((photo:any)=>photo.image):demoGalleryImages).map((photo:string,i:number)=><div className="col-6 col-md-4" key={`${photo}-${i}`}><img className="gallery-thumb" src={src(photo)} alt={`${title} ${i+1}`}/></div>)}</div>:<div className="empty">Belum ada foto tambahan.</div>}</div></article></main>;
}
