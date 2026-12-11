'use client';

import { useActionState, useState } from 'react';
import { loginAction, type LoginState } from './actions';

const initial: LoginState = {};

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);
  const [visible, setVisible] = useState(false);
  return <form action={action} className="login-form">
    {state.error && <div className="login-error" role="alert"><span aria-hidden="true">!</span><p>{state.error}</p></div>}
    <label htmlFor="email">Alamat email</label>
    <div className="login-input-wrap"><span aria-hidden="true">✉</span><input id="email" name="email" type="email" autoComplete="username" placeholder="nama@sekolah.sch.id" required /></div>
    <label htmlFor="password">Password</label>
    <div className="login-input-wrap"><span aria-hidden="true">⌑</span><input id="password" name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" placeholder="Masukkan password" required /><button type="button" className="password-toggle" onClick={() => setVisible(v => !v)} aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}>{visible ? 'Sembunyikan' : 'Lihat'}</button></div>
    <button className="login-submit" type="submit" disabled={pending}>{pending ? <><span className="login-spinner"/> Memverifikasi...</> : 'Masuk ke Dashboard'} <span aria-hidden="true">→</span></button>
    <p className="login-secure">Akses aman melalui Supabase Authentication</p>
  </form>;
}
