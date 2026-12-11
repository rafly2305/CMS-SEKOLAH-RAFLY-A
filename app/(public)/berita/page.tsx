import {db} from '@/lib/supabase';
export default async function P(){const {data}=await (await db()).from('news').select('id,title,slug,excerpt').eq('status','published').order('published_at',{ascending:false});
return <main className="container py-4"><h1>Berita</h1>{data?.map(n=><a className="card card-body mb-3" key={n.id} href={'/berita/'+n.slug}><h5>{n.title}</h5>{n.excerpt}</a>)}</main>}
