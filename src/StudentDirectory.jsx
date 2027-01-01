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
    id: 'api-' + user.id, raw: user,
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
  return <>{renderCards(students, 'No students in the directory yet.')}<DirectoryEditor students={students} refresh={() => setAttempt(n => n + 1)} /></>;
}

function DirectoryEditor({students,refresh}) {
  const [id,setId] = useState('');
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  const user = students.find(student => student.raw.id === id)?.raw;
  async function submit(event) {
    event.preventDefault();
    const method = event.nativeEvent.submitter?.value === 'delete' ? 'DELETE' : id ? 'PUT' : 'POST';
    if (method === 'DELETE' && !window.confirm('Delete this directory record?')) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    try {
      const response = await fetch(id ? endpoint + '/' + encodeURIComponent(id) : endpoint, {
        method,headers:{'Content-Type':'application/json'},
        body:method === 'DELETE' ? undefined : JSON.stringify(fields)
      });
      if (!response.ok) throw new Error('Could not save the change (' + response.status + ').');
      setMessage('Directory updated.');
      setId('');
      event.target.reset();
      refresh();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  return <section><h2>Manage directory</h2>
    <label>Record <select value={id} onChange={e => setId(e.target.value)}>
      <option value="">New student</option>
      {students.map(s => <option key={s.id} value={s.raw.id}>{s.name}</option>)}
    </select></label>
    <form key={id} onSubmit={submit}>
      <label>First name<input name="first_name" required defaultValue={user?.first_name} /></label>
      <label>Last name<input name="last_name" required defaultValue={user?.last_name} /></label>
      <label>Email<input type="email" name="email" required defaultValue={user?.email} /></label>
      <button disabled={busy}>{id ? 'Update' : 'Create'}</button>
      {id && <button disabled={busy} value="delete" formNoValidate>Delete</button>}
    </form>
    <p role="status">{message}</p>
  </section>;
}
