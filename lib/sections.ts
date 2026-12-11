export const sections:Record<string,{table:string,title:string,order:string,detail?:boolean}>= {
  guru:{table:'teachers',title:'Guru & Staff',order:'sort_order'},
  pengumuman:{table:'announcements',title:'Pengumuman',order:'published_at'},
  agenda:{table:'events',title:'Agenda Sekolah',order:'start_at'},
  prestasi:{table:'achievements',title:'Prestasi',order:'year'},
  fasilitas:{table:'facilities',title:'Fasilitas',order:'sort_order',detail:true},
  ekstrakurikuler:{table:'extracurriculars',title:'Ekstrakurikuler',order:'sort_order',detail:true},
  program:{table:'programs',title:'Program Sekolah',order:'sort_order'},
  galeri:{table:'gallery_albums',title:'Galeri',order:'created_at',detail:true},
  dokumen:{table:'documents',title:'Dokumen',order:'created_at'}
};
export const src=(u:string)=>u.startsWith('http://')||u.startsWith('https://')?u:'/'+u.replace(/^\/+/, '');
