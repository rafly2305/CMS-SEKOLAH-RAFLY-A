'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { modules } from '@/lib/modules';

const titles: Record<string, string> = {
  dashboard: 'Dashboard', news: 'Berita', news_categories: 'Kategori berita', pages: 'Halaman informasi', banners: 'Banner',
  announcements: 'Pengumuman', events: 'Agenda', teachers: 'Guru dan staf', facilities: 'Fasilitas', facility_images: 'Foto fasilitas',
  extracurriculars: 'Ekstrakurikuler', extracurricular_images: 'Foto ekstrakurikuler', programs: 'Program sekolah', achievements: 'Prestasi',
  gallery_albums: 'Album galeri', gallery_images: 'Foto galeri', testimonials: 'Testimoni', documents: 'Dokumen',
  contact_messages: 'Pesan masuk', admissions: 'Pendaftar PPDB', school_settings: 'Pengaturan sekolah'
};
const groups = [
  { label: 'UTAMA', links: [['dashboard','Dashboard','⌂']] },
  { label: 'KONTEN WEBSITE', links: [['news','Berita','▤'],['news_categories','Kategori berita','◫'],['pages','Halaman informasi','▧'],['banners','Banner','▣'],['announcements','Pengumuman','◉'],['events','Agenda','◷']] },
  { label: 'PROFIL SEKOLAH', links: [['teachers','Guru dan staf','♙'],['facilities','Fasilitas','⌂'],['facility_images','Foto fasilitas','▧'],['extracurriculars','Ekstrakurikuler','⚑'],['extracurricular_images','Foto ekstrakurikuler','▧'],['programs','Program sekolah','◇'],['achievements','Prestasi','★'],['gallery_albums','Album galeri','▦'],['gallery_images','Foto galeri','▧'],['testimonials','Testimoni','❞'],['documents','Dokumen','▧']] },
  { label: 'LAYANAN', links: [['contact_messages','Pesan masuk','✉'],['admissions','Pendaftar PPDB','♧'],['school_settings','Pengaturan sekolah','⚙']] }
] as const;

export default function AdminShell({ children, role, userName, logoutAction }: { children: ReactNode; role: string; userName?: string | null; logoutAction: () => Promise<void> }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isSuper = role === 'Super Admin';
  const title = pathname.includes('/admin/') ? (titles[pathname.split('/').filter(Boolean).at(-1) || 'dashboard'] || 'Dashboard') : 'Dashboard';
  return <div className={`admin-frame ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'mobile-sidebar-open' : ''}`}>
    <button className="admin-mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup navigasi" />
    <aside className="admin-sidebar">
      <Link href="/admin/dashboard" className="admin-brand"><span className="admin-brand-icon">E</span><span className="admin-brand-copy"><b>EduSchool</b><small>SMA Bina Generasi Bangsa</small></span></Link>
      <div className="admin-sidebar-scroll">{groups.map(group => <div className="admin-nav-group" key={group.label}><p>{group.label}</p>{group.links.filter(([key]) => (key !== 'school_settings' || isSuper) && (key !== 'contact_messages' && key !== 'admissions' || isSuper) && (key === 'dashboard' || key in modules || key === 'contact_messages' || key === 'admissions')).map(([key,label,icon]) => <Link key={key} href={`/admin/${key === 'dashboard' ? 'dashboard' : key}`} onClick={() => setMobileOpen(false)} className={`admin-nav-link ${pathname.endsWith(key) || (key === 'dashboard' && pathname === '/admin/dashboard') ? 'active' : ''}`}><span className="admin-nav-icon">{icon}</span><span className="admin-nav-label">{label}</span></Link>)}</div>)}</div>
      <div className="admin-sidebar-bottom"><span className="admin-role-dot"/><span className="admin-nav-label">{role}</span><form action={logoutAction}><button className="admin-logout" type="submit"><span>↪</span><span className="admin-nav-label">Keluar</span></button></form></div>
    </aside>
    <div className="admin-main"><header className="admin-topbar"><button className="admin-menu-toggle" onClick={() => setMobileOpen(v => !v)} aria-label="Buka navigasi">☰</button><div className="admin-breadcrumb"><span>Admin</span><b>/</b><strong>{title}</strong></div><div className="admin-top-user"><span className="admin-avatar">{(userName || 'A').slice(0,1).toUpperCase()}</span><span><b>{userName || 'Administrator'}</b><small>{role}</small></span></div><button className="admin-collapse" onClick={() => setCollapsed(v => !v)} aria-label="Ciutkan sidebar">⇤</button></header><div className="admin-content">{children}</div><footer className="admin-footer">EduSchool CMS <span>·</span> SMA Bina Generasi Bangsa</footer></div>
  </div>;
}
