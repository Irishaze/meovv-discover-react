import React, {useState} from 'react';
import {supabase} from './supabase.js';

export default function AuthForm({signup=false}) {
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const credentials = {email:fields.get('email'),password:fields.get('password')};
      const {error} = signup ? await supabase.auth.signUp(credentials) : await supabase.auth.signInWithPassword(credentials);
      setMessage(error?.message || (signup ? 'Check your email to confirm your account.' : 'Signed in.'));
    } catch { setMessage('Authentication service unavailable.'); }
    finally { setBusy(false); }
  }
  if (!supabase) return <p role="status">Connect this app to Supabase to enable sign-in.</p>;
  return <form onSubmit={submit}>
    <label>Email<input type="email" name="email" autoComplete="email" required /></label>
    <label>Password<input type="password" name="password" minLength={6} autoComplete={signup ? 'new-password' : 'current-password'} required /></label>
    <button disabled={busy}>{signup ? 'Sign up' : 'Log in'}</button>
    <p role="status">{message}</p>
  </form>;
}
