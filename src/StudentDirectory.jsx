import React, {useEffect, useState} from 'react';

import AuthForm from './AuthForm.jsx';
import {supabase} from './supabase.js';

const endpoint = (import.meta.env.VITE_API_URL || 'http://localhost:3001') + '/users/profiles';

async function getAllUsers(signal,token) {
  const response = await fetch(endpoint, {signal,headers:{Authorization:'Bearer '+token}});
  if (!response.ok) throw new Error('The directory could not be loaded.');
  const users = await response.json();
  if (!Array.isArray(users)) throw new Error('Unexpected directory response.');
  return users.map(user => ({
    id: 'api-' + user.id,
    name: [user.first_name, user.last_name].filter(Boolean).join(' ') || 'Student',
    caption: [user.major,user.user_profiles?.bio].filter(Boolean).join(' · '),
    image: user.profile_picture_url ? new URL(user.profile_picture_url, endpoint).href : '',
  }));
}

export default function StudentDirectory({renderCards}) {
  const [session,setSession] = useState(null);
  useEffect(() => {
    const listener = supabase?.auth.onAuthStateChange((_event,next) => setSession(next));
    return () => listener?.data.subscription.unsubscribe();
  }, []);
  const [students, setStudents] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!session) return;
    const controller = new AbortController();
    getAllUsers(controller.signal,session.access_token)
      .then(rows => { if (!controller.signal.aborted) setStudents(rows); })
      .catch(reason => { if (!controller.signal.aborted) setError(reason.message); });
    return () => controller.abort();
  }, [attempt,session]);
  if (!session) return <AuthForm />;
  if (error) return <div role="alert">{error} <button onClick={() => { setError(''); setAttempt(n => n + 1); }}>Retry</button></div>;
  if (!students) return <p role="status">Loading the campus directory…</p>;
  return renderCards(students, 'No students in the directory yet.');
}
