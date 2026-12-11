import Image from 'next/image';
import { redirect } from 'next/navigation';
import { staff } from '@/lib/supabase';
import AdminShell from '@/components/admin-shell';

async function logout() {
  'use server';
  const { s } = await staff();
  await s.rpc('log_auth', { a: 'logout' });
  await s.auth.signOut();
  redirect('/login');
}

const metricDefs = [
  ['news', 'Total berita', '▤', 'blue'], ['announcements', 'Pengumuman', '◉', 'gold'], ['events', 'Agenda', '◷', 'violet'],
  ['teachers', 'Guru dan staf', '♙', 'teal'], ['facilities', 'Fasilitas', '⌂', 'blue'], ['achievements', 'Prestasi', '★', 'gold'],
  ['gallery_albums', 'Album galeri', '▦', 'violet'], ['contact_messages', 'Pesan masuk', '✉', 'teal'], ['admissions', 'Pendaftar PPDB', '♧', 'blue']
] as const;

export default async function Dashboard() {
  const { s, role } = await staff();
  if (!role) redirect('/login');
  const { data: { user } } = await s.auth.getUser();
  const isSuper = role === 'Super Admin';
  const visibleMetrics = metricDefs.filter(([table]) => isSuper || !['contact_messages', 'admissions'].includes(table));
  const countResults = await Promise.all(visibleMetrics.map(([table]) => s.from(table).select('id', { count: 'exact', head: true })));
  const metrics = visibleMetrics.map(([table, label, icon, tone], index) => ({ table, label, icon, tone, count: countResults[index].error ? 0 : countResults[index].count ?? 0, failed: Boolean(countResults[index].error) }));
  const since = new Date(); since.setDate(since.getDate() - 6);
  const { data: visitRows, error: visitError } = isSuper
    ? await s.from('visitor_statistics').select('visit_date,visits').gte('visit_date', since.toISOString().slice(0, 10)).order('visit_date', { ascending: true }).limit(7)
    : { data: [], error: null };
  const { data: logs } = isSuper
    ? await s.from('activity_logs').select('id,action,module,detail,created_at').order('id', { ascending: false }).limit(7)
    : { data: [] };
  const { count: newsCount } = await s.from('news').select('id', { count: 'exact', head: true }).eq('status', 'published');
  const maxVisits = Math.max(1, ...(visitRows ?? []).map(v => v.visits ?? 0));
  const shortcuts = [
    ['news','Tambah berita','＋','blue'], ['announcements','Tambah pengumuman','＋','gold'], ['events','Tambah agenda','＋','violet'],
    ['teachers','Tambah guru','＋','teal'], ['facilities','Tambah fasilitas','＋','blue'], ['gallery_albums','Tambah album galeri','＋','violet'],
    ...(isSuper ? [['contact_messages','Kelola pesan','✉','teal'],['admissions','Kelola PPDB','♧','gold']] : [])
  ] as const;

  return <AdminShell role={role} userName={user?.email?.split('@')[0]} logoutAction={logout}>
    <div className="admin-page-heading"><div><span className="admin-eyebrow">RINGKASAN WEBSITE</span><h1>Dashboard</h1><p>Pantau dan kelola aktivitas website sekolah dari satu tempat.</p></div><span className="admin-date-chip">● Sistem terhubung</span></div>
    <section className="admin-hero"><Image src="/uploads/demo/school-campus.svg" alt="Ilustrasi kampus sekolah" fill priority sizes="(max-width: 900px) 100vw, 80vw"/><div className="admin-hero-shade"/><div className="admin-hero-copy"><span>EDUSCHOOL · ADMINISTRATOR</span><h2>Selamat Datang, {user?.email?.split('@')[0] || 'Administrator'}!</h2><p>Kelola informasi, publikasi, dan aktivitas SMA Bina Generasi Bangsa dengan lebih mudah dan terorganisir.</p><div className="admin-hero-actions"><a href="/admin/news">Kelola berita <b>→</b></a><a href="/admin/announcements">Pengumuman <b>→</b></a></div></div><div className="admin-hero-emblem">E</div></section>

    <div className="admin-section-title"><div><span>PERFORMA KONTEN</span><h2>Statistik website</h2></div><small>Data terkini dari database</small></div>
    <section className="admin-metric-grid">{metrics.map(item => <a className={`admin-metric-card tone-${item.tone}`} href={`/admin/${item.table}`} key={item.table}><div className="admin-metric-top"><span className="admin-metric-icon">{item.icon}</span><span className="admin-metric-arrow">↗</span></div><strong>{item.count.toLocaleString('id-ID')}</strong><span>{item.label}</span>{item.failed && <small className="admin-metric-warning">Data belum dapat dimuat</small>}</a>)}{isSuper && <div className="admin-metric-card tone-gold"><div className="admin-metric-top"><span className="admin-metric-icon">◉</span></div><strong>{visitError ? 0 : (visitRows ?? []).reduce((sum, row) => sum + (row.visits ?? 0), 0).toLocaleString('id-ID')}</strong><span>Kunjungan tercatat (7 hari)</span>{visitError && <small className="admin-metric-warning">Data belum dapat dimuat</small>}</div>}</section>

    <div className="admin-lower-grid"><section className="admin-panel"><div className="admin-panel-heading"><div><span>ANALITIK</span><h2>Kunjungan website</h2></div><span className="admin-panel-tag">7 hari terakhir</span></div>{visitError ? <div className="admin-empty">Statistik kunjungan belum dapat dibaca. Periksa tabel visitor_statistics dan kebijakan RLS.</div> : (visitRows?.length ?? 0) === 0 ? <div className="admin-empty">Belum ada data kunjungan yang tercatat.</div> : <div className="admin-chart">{visitRows!.map(row => <div className="admin-chart-col" key={row.visit_date}><strong>{row.visits ?? 0}</strong><div className="admin-chart-track"><i style={{ height: `${Math.max(5, ((row.visits ?? 0) / maxVisits) * 100)}%` }}/></div><small>{new Date(`${row.visit_date}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}</small></div>)}</div>}<p className="admin-chart-note">Grafik menampilkan catatan kunjungan yang tersimpan di database.</p></section>
      <section className="admin-panel"><div className="admin-panel-heading"><div><span>PUBLIKASI</span><h2>Ringkasan berita</h2></div><a href="/admin/news">Lihat semua →</a></div><div className="admin-publication-number"><strong>{newsCount ?? 0}</strong><span>Berita berstatus publikasi</span></div><div className="admin-publication-bar"><i style={{ width: `${Math.min(100, (newsCount ?? 0) ? 100 : 0)}%` }}/></div><p className="admin-chart-note">Jumlah berita dengan status published pada database.</p><a className="admin-outline-link" href="/admin/news">Kelola publikasi berita <b>→</b></a></section></div>

    <section className="admin-panel admin-shortcuts"><div className="admin-panel-heading"><div><span>AKSES CEPAT</span><h2>Pintasan pengelolaan</h2></div><small>Menu sesuai hak akses {role}</small></div><div className="admin-shortcut-grid">{shortcuts.map(([href,label,icon,tone]) => <a className={`admin-shortcut tone-${tone}`} href={`/admin/${href}`} key={href}><span>{icon}</span><b>{label}</b><i>→</i></a>)}</div></section>
    {isSuper && <section className="admin-panel admin-activity"><div className="admin-panel-heading"><div><span>JEJAK SISTEM</span><h2>Aktivitas terbaru</h2></div><span className="admin-panel-tag">7 aktivitas terakhir</span></div>{!logs?.length ? <div className="admin-empty">Belum ada aktivitas administrator yang tercatat.</div> : logs.map(log => <div className="admin-activity-row" key={log.id}><span className="admin-activity-dot"/><div><b>{log.action} · {log.module || 'sistem'}</b><small>{log.detail || 'Aktivitas administrator'}</small></div><time>{new Date(log.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' })}</time></div>)}</section>}
  </AdminShell>;
}
