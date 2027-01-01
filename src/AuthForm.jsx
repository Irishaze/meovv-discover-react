import React, {useState} from 'react';
import {Navigate,useLocation} from 'react-router-dom';
import {useAuth} from './AuthContext.jsx';
import {supabase} from './supabase.js';

export default function AuthForm({signup=false}) {
  const auth = useAuth();
  const location = useLocation();
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const credentials = {email:fields.get('email'),password:fields.get('password')};
      const {error} = signup ? await auth.signup(credentials) : await auth.login(credentials);
      setMessage(error?.message || (signup ? 'Check your email to confirm your account.' : 'Signed in.'));
    } catch { setMessage('Authentication service unavailable.'); }
    finally { setBusy(false); }
  }
  if (auth.isLoggedIn) return <Navigate replace to={location.state?.from || '/students'} />;
  if (!supabase) return <p role="status">Connect this app to Supabase to enable sign-in.</p>;
  return <form onSubmit={submit}>
    <label>Email<input type="email" name="email" autoComplete="email" required /></label>
    <label>Password<input type="password" name="password" minLength={6} autoComplete={signup ? 'new-password' : 'current-password'} required /></label>
    <button disabled={busy}>{signup ? 'Sign up' : 'Log in'}</button>
    <p role="status">{message}</p>
  </form>;
}
