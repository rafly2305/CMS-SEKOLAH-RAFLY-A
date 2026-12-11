import {createServerClient,type CookieOptions} from '@supabase/ssr';import {cookies} from 'next/headers';
export async function db(){const c=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>c.getAll(),setAll:(l:{name:string,value:string,options:CookieOptions}[])=>{try{l.forEach(x=>c.set(x.name,x.value,x.options))}catch{}}}})}
export async function staff(){const s=await db();const {data}=await s.rpc('my_role');return{s,role:data as string|null}}
