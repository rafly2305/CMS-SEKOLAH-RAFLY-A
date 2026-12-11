'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/supabase';

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) return { error: 'Email dan password wajib diisi.' };

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { error: 'Konfigurasi Supabase belum lengkap. Periksa environment variable di .env.local atau Vercel.' };
  }

  const supabase = await db();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const message = error.message.toLowerCase();
    if (message.includes('invalid login credentials')) return { error: 'Email atau password tidak sesuai.' };
    if (message.includes('email not confirmed')) return { error: 'Email akun belum dikonfirmasi di Supabase Authentication.' };
    return { error: `Login gagal: ${error.message}` };
  }

  const { data: role, error: roleError } = await supabase.rpc('my_role');
  if (roleError || !role || !['Super Admin', 'Editor'].includes(String(role))) {
    await supabase.auth.signOut();
    return { error: roleError
      ? 'Autentikasi berhasil, tetapi role gagal dibaca. Periksa fungsi my_role() dan kebijakan RLS.'
      : 'Akun berhasil diautentikasi, tetapi belum terdaftar sebagai Super Admin atau Editor yang aktif pada tabel public.users.' };
  }

  await supabase.rpc('log_auth', { a: 'login' });
  redirect('/admin/dashboard');
}
