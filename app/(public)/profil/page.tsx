import {db} from '@/lib/supabase';
import {src} from '@/lib/sections';

export default async function Profil(){
  const s=await db();
  const [{data:school},{data:leaders}]=await Promise.all([
    s.from('school_settings').select('school_name,short_name,tagline,hero_image,logo,profile,history,vision,mission,address,founded_year,total_students,principal_name,principal_photo,principal_message').maybeSingle(),
    s.from('teachers').select('id,name,position,subject,photo').eq('status','published').order('sort_order',{ascending:true}).limit(30)
  ]);
  const name=school?.school_name||'SMA Bina Generasi Bangsa';
  const hasIdentity=school?.address||school?.founded_year||school?.total_students;
  const mission=school?.mission?.split(/\r?\n/).map((v:string)=>v.replace(/^[-•\d.)\s]+/, '').trim()).filter(Boolean)||[];
  return <main>
    <section className="profile-hero" style={school?.hero_image?{'--profile-image':`url("${src(school.hero_image)}")`} as React.CSSProperties:undefined}>
      <div className="profile-hero-shade"/><div className="container profile-hero-content">
        <span className="eyebrow">Mengenal sekolah kami</span><h1>{name}</h1>
        {school?.tagline&&<p>{school.tagline}</p>}
        <a className="btn btn-gold" href="#tentang">Jelajahi profil <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section className="section" id="tentang"><div className="container"><div className="row g-5 align-items-center">
      <div className="col-lg-5"><span className="eyebrow">Tentang kami</span><h2 className="display-6 fw-bold mt-2">Tempat bertumbuh dan meraih masa depan.</h2><p className="text-secondary">Informasi resmi mengenai {name}.</p>{school?.logo&&<img className="profile-school-logo" src={src(school.logo)} alt={`Logo ${name}`}/>}</div>
      <div className="col-lg-7"><div className="profile-copy">{school?.profile?<div>{school.profile.split(/\r?\n/).filter(Boolean).map((p:string,i:number)=><p key={i}>{p}</p>)}</div>:<div className="empty"><strong>Profil sekolah belum tersedia.</strong><p className="mb-0 mt-2">Informasi profil akan ditampilkan setelah dilengkapi oleh pengelola sekolah.</p></div>}</div></div>
    </div></div></section>
    {school?.history&&<section className="section section-soft"><div className="container"><div className="row g-4 align-items-start"><div className="col-lg-4"><span className="eyebrow">Perjalanan kami</span><h2 className="display-6 fw-bold">Sejarah sekolah</h2>{school.founded_year&&<div className="history-year">{school.founded_year}</div>}</div><div className="col-lg-8"><div className="panel profile-copy">{school.history.split(/\r?\n/).filter(Boolean).map((p:string,i:number)=><p key={i}>{p}</p>)}</div></div></div></div></section>}
    {(school?.vision||school?.mission)&&<section className="section"><div className="container"><div className="section-head"><div><span className="eyebrow">Arah dan tujuan</span><h2>Visi &amp; Misi</h2></div></div><div className="row g-4">{school?.vision&&<div className="col-lg-5"><article className="vision-card h-100"><span className="badge-soft">Visi</span><h3>Visi sekolah</h3><p>{school.vision}</p></article></div>}{school?.mission&&<div className="col-lg-7"><article className="panel h-100"><span className="badge-soft">Misi</span><h3 className="h4 fw-bold mt-3">Langkah yang kami jalankan</h3>{mission.length>1?<ol className="mission-list">{mission.map((m:string,i:number)=><li key={i}>{m}</li>)}</ol>:<p className="profile-copy">{school.mission}</p>}</article></div>}</div></div></section>}
    {hasIdentity&&<section className="section section-soft"><div className="container"><div className="section-head"><div><span className="eyebrow">Informasi resmi</span><h2>Identitas sekolah</h2></div></div><div className="row g-3">{[['Nama sekolah',name],['Tahun berdiri',school?.founded_year],['Jumlah peserta didik',school?.total_students],['Alamat',school?.address]].filter(x=>x[1]).map(([label,value])=><div className="col-md-6 col-lg-3" key={String(label)}><div className="identity-card"><span>{label}</span><strong>{value}</strong></div></div>)}</div></div></section>}
    {school?.principal_message&&<section className="section"><div className="container"><div className="principal-card"><div className="row align-items-center g-4">{school.principal_photo&&<div className="col-sm-3"><img src={src(school.principal_photo)} alt={school.principal_name||'Kepala sekolah'} className="principal-photo"/></div>}<div className={school.principal_photo?'col-sm-9':'col-12'}><span className="eyebrow">Sambutan kepala sekolah</span><p className="principal-quote">“{school.principal_message}”</p>{school.principal_name&&<strong>{school.principal_name}</strong>}</div></div></div></div></section>}
    {leaders?.length>0&&<section className="section section-soft"><div className="container"><div className="section-head"><div><span className="eyebrow">Pendidik dan tenaga kependidikan</span><h2>Guru &amp; staf sekolah</h2></div><a className="link-arrow" href="/guru">Lihat semua →</a></div><div className="row g-3">{leaders.slice(0,4).map((p:any)=><div className="col-6 col-lg-3" key={p.id}><article className="person-card h-100">{p.photo?<img src={src(p.photo)} alt={p.name}/>:<div className="person-placeholder">{p.name?.slice(0,1)}</div>}<div className="p-3"><h3 className="h6 mb-1">{p.name}</h3><small>{p.position||p.subject||'Pendidik'}</small></div></article></div>)}</div></div></section>}
  </main>;
}
