import {notFound} from 'next/navigation';import clean from 'sanitize-html';import {db} from '@/lib/supabase';
export default async function P({params}:{params:Promise<{slug:string}>}){const {data}=await (await db()).from('news').select('*').eq('slug',(await params).slug).eq('status','published').maybeSingle();if(!data)notFound();
return <main className="container py-4"><h1>{data.title}</h1><div dangerouslySetInnerHTML={{__html:clean(data.content)}}/></main>}
