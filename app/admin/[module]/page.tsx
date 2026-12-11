import {notFound,redirect} from 'next/navigation';
import {staff} from '@/lib/supabase';
import {modules,superOnly,relations,type Field} from '@/lib/modules';
import {Submit,FileInput} from '@/components/ui';
import AdminShell from '@/components/admin-shell';

const stored=(u:string)=>{const m=u.match(/\/object\/public\/(school-images|school-documents)\/(.+)$/);return m?{b:m[1],p:decodeURIComponent(m[2])}:null};
const types:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','application/pdf':'pdf'};
const contentModules=Object.keys(modules).filter(m=>!superOnly.includes(m));

async function mutate(f:FormData){
  'use server';
  const m=String(f.get('_m')??'');
  const fields=modules[m];
  const {s,role}=await staff();
  if(!fields||!role)redirect('/login');
  if(role!=='Super Admin'&&(!contentModules.includes(m)||superOnly.includes(m)))redirect(`/admin/${m}?error=${encodeURIComponent('Akses tidak diizinkan.')}`);
  const back=(k:string,v:string):never=>redirect(`/admin/${m}?${k}=${encodeURIComponent(v)}`);
  const id=Number(f.get('_id'));
  const deleting=f.get('_del')==='1';
  if(m==='school_settings'&&deleting)back('error','Pengaturan sekolah tidak dapat dihapus.');
  const old=id?(await s.from(m).select('*').eq('id',id).maybeSingle()).data:null;
  if(id&&!old)back('error','Data yang akan diubah tidak ditemukan. Muat ulang halaman.');
  if(m==='school_settings'&&!id)back('error','Data pengaturan utama belum tersedia. Jalankan seed awal atau buat data pengaturan dengan ID 1.');
  const row:Record<string,string|number|null>={};
  const added:{b:string,p:string}[]=[];
  const stale:string[]=[];
  const files=fields.filter(x=>x[1]==='image'||x[1]==='file');
  if(deleting){files.forEach(([n])=>old?.[n]&&stale.push(old[n]));}
  else {
    for(const [n,t,req] of fields as Field[]){
      const raw=f.get(n);
      if(t==='image'||t==='file'){
        let v:string|null=old?.[n]??null;
        if(f.get('_rm_'+n)==='on')v=null;
        if(raw instanceof File&&raw.size){
          const ext=types[raw.type];
          if(!ext||(t==='file')!==(ext==='pdf')||raw.size>3*1024*1024)back('error','File harus JPG/PNG/WebP untuk gambar atau PDF untuk dokumen, maksimal 3 MB.');
          const b=t==='image'?'school-images':'school-documents';
          const p=`${m}/${crypto.randomUUID()}.${ext}`;
          const up=await s.storage.from(b).upload(p,raw,{contentType:raw.type,upsert:false});
          if(up.error)back('error','Upload gagal. Periksa format, ukuran, dan izin Storage.');
          added.push({b,p});
          v=s.storage.from(b).getPublicUrl(p).data.publicUrl;
          if(t==='file'){
            row.file_name=raw.name.slice(0,200);
            row.mime_type=raw.type;
            row.file_size=raw.size;
          }
        }
        if(req&&!v)back('error',`${n} wajib diisi.`);
        if(old?.[n]&&old[n]!==v)stale.push(old[n]);
        row[n]=v;
      } else {
        let v=String(raw??'').trim();
        if(n==='slug')v=(v||String(f.get('title')??f.get('name')??'')).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
        if((req||n==='slug')&&!v)back('error',`${n} wajib diisi.`);
        if(t==='number')row[n]=v===''?null:Number(v);
        else row[n]=v||null;
      }
    }
    if('published_at' in row&&row.status==='published'&&!row.published_at)row.published_at=new Date().toISOString();
  }
  const r=deleting
    ?await s.from(m).delete().eq('id',id).select('id')
    :id?await s.from(m).update(row).eq('id',id).select('id')
    :await s.from(m).insert(row).select('id');
  const remove=async(l:{b:string,p:string}[])=>{for(const x of l)await s.storage.from(x.b).remove([x.p]);};
  if(r.error||!r.data?.length){await remove(added);back('error',r.error?.code==='23505'?'Slug atau data sudah digunakan.':r.error?.code==='23503'?'Relasi data tidak valid atau masih digunakan.':'Data gagal disimpan. Periksa isian dan hak akses.');}
  await remove(stale.map(stored).filter((x):x is {b:string,p:string}=>x!==null));
  back('ok',deleting?'Data berhasil dihapus.':'Data berhasil disimpan.');
}

async function logout(){'use server';const {s}=await staff();await s.rpc('log_auth',{a:'logout'});await s.auth.signOut();redirect('/login');}

export default async function P({params,searchParams}:{params:Promise<{module:string}>,searchParams:Promise<{edit?:string,error?:string,ok?:string,cari?:string}>}){
  const {module:m}=await params,q=await searchParams,fields=modules[m];
  if(!fields)notFound();
  const {s,role}=await staff();
  if(!role)redirect('/login');
  const {data:{user}}=await s.auth.getUser();
  if(role!=='Super Admin'&&superOnly.includes(m))return <main className="container py-4"><p className="alert alert-danger">Khusus Super Admin.</p><a href="/admin/dashboard">Kembali ke dashboard</a></main>;
  if(role!=='Super Admin'&&!contentModules.includes(m))return <main className="container py-4"><p className="alert alert-danger">Akses tidak diizinkan.</p></main>;
  const options:Record<string,{id:number,title?:string,name?:string}[]>={};
  for(const [n] of fields){if(relations[n])options[n]=(await s.from(relations[n]).select('*')).data??[];}
  const {data,error}=await s.from(m).select('*').order('id',{ascending:false});
  const currentId=q.edit??(m==='school_settings'?'1':undefined);
  const cur=data?.find(x=>String(x.id)===currentId);
  const visible=(data??[]).filter(x=>String(x.title??x.name??x.school_name??x.caption??x.alt_text??'').toLowerCase().includes((q.cari??'').toLowerCase()));
  return <AdminShell role={role} userName={user?.email?.split('@')[0]} logoutAction={logout}><main className="admin-module-page">
    <div className="admin-page-heading"><div><span className="admin-eyebrow">PENGELOLAAN WEBSITE</span><h1>{m.replaceAll('_',' ')}</h1><p>Tambah, perbarui, cari, dan kelola data {m.replaceAll('_',' ')}.</p></div><span className="admin-date-chip">{role}</span></div>
    {q.ok&&<p className="alert alert-success">{q.ok}</p>}{q.error&&<p className="alert alert-danger">{q.error}</p>}{error&&<p className="alert alert-warning">Data belum dapat dimuat. Periksa izin database dan kebijakan RLS Supabase.</p>}
    <form action={mutate} key={q.edit??(m==='school_settings'?'settings':'new')} className="card card-body mb-3" encType="multipart/form-data">
      <input type="hidden" name="_m" value={m}/><input type="hidden" name="_id" value={cur?.id??''}/>
      {fields.map(([n,t,req])=>{
        if(t==='image'||t==='file')return <label key={n} className="mb-2">{n.replaceAll('_',' ')}{req&&<span className="text-danger"> *</span>}<FileInput name={n} current={cur?.[n]} image={t==='image'}/></label>;
        if(relations[n])return <label key={n} className="mb-2 d-block">{n.replaceAll('_',' ')}{req&&<span className="text-danger"> *</span>}<select name={n} required={req} defaultValue={cur?.[n]??''} className="form-select"><option value="">Pilih</option>{options[n].map(o=><option key={o.id} value={o.id}>{o.title??o.name??`#${o.id}`}</option>)}</select></label>;
        const v=String(cur?.[n]??(t==='status'?'draft':n==='sort_order'?0:''));
        const p={name:n,required:req,className:'form-control mb-2',defaultValue:t==='datetime-local'&&v?v.slice(0,16):v};
        return <label key={n} className="d-block mb-1">{n.replaceAll('_',' ')}{req&&<span className="text-danger"> *</span>}{t==='textarea'?<textarea {...p} rows={4}/>:t==='status'?<select {...p}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select>:<input {...p} type={t}/>}</label>;
      })}
      <div className="d-flex gap-2 mt-2"><Submit label="Simpan"/>{q.edit&&<a className="btn btn-outline-secondary btn-sm" href={'/admin/'+m}>Batal</a>}</div>
    </form>
    <form className="mb-2"><input name="cari" defaultValue={q.cari} placeholder="Cari data" className="form-control"/></form>
    {!visible.length&&<p>Belum ada data.</p>}
    {visible.map(x=><div key={x.id} className="d-flex flex-wrap align-items-center gap-2 border-bottom py-2"><span className="me-auto">{x.title??x.name??x.school_name??x.caption??x.alt_text??('#'+x.id)}</span><a href={'?edit='+x.id}>Edit</a>{m!=='school_settings'&&<form action={mutate}><input type="hidden" name="_m" value={m}/><input type="hidden" name="_id" value={x.id}/><Submit del label="Hapus" confirmText="Hapus data ini?"/></form>}</div>)}
  </main></AdminShell>;
}
