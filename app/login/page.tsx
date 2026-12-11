import Image from 'next/image';
import { redirect } from 'next/navigation';
import { staff } from '@/lib/supabase';
import LoginForm from './login-form';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ config?: string; reason?: string }> }) {
  const q = await searchParams;
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (configured) {
    const { s, role } = await staff();
    const { data: { user } } = await s.auth.getUser();
    if (user && role && ['Super Admin', 'Editor'].includes(role)) redirect('/admin/dashboard');
  }
  return <main className="login-page">
    <section className="login-visual"><Image src="/uploads/demo/school-campus.svg" alt="Ilustrasi lingkungan sekolah" fill priority sizes="(max-width: 850px) 100vw, 55vw" className="login-campus"/><div className="login-visual-shade"/><div className="login-visual-content"><div className="login-brand"><span className="login-brand-mark">E</span><span>EduSchool<small>School Content Management System</small></span></div><div className="login-visual-copy"><span className="login-eyebrow">SMA BINA GENERASI BANGSA</span><h1>Mengelola informasi sekolah, lebih mudah dan terarah.</h1><p>Ruang kerja digital untuk mengelola informasi, kegiatan, dan cerita inspiratif sekolah.</p></div><div className="login-visual-foot">Membangun generasi cerdas untuk masa depan.</div></div></section>
    <section className="login-panel"><div className="login-panel-inner"><div className="login-mobile-brand"><span className="login-brand-mark">E</span><b>EduSchool</b></div><span className="login-eyebrow login-eyebrow-blue">ADMINISTRATOR PORTAL</span><h2>Selamat Datang Kembali</h2><p className="login-lead">Masuk ke panel pengelolaan website sekolah.</p>{!configured && <div className="login-error" role="alert"><span>!</span><p>Konfigurasi Supabase belum lengkap. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY pada .env.local atau Vercel.</p></div>}{q.reason === 'session' && <div className="login-error" role="status"><span>!</span><p>Sesi berakhir atau tidak valid. Silakan masuk kembali.</p></div>}<LoginForm/><div className="login-admin-note"><span>♙</span><p><strong>Area khusus administrator</strong><br/>Halaman ini hanya dapat diakses oleh administrator dan pengelola sekolah yang memiliki akun terdaftar.</p></div><p className="login-copyright">© {new Date().getFullYear()} EduSchool · SMA Bina Generasi Bangsa</p></div></section>
  </main>;
}
