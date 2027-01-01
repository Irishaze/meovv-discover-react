import React, {useState} from 'react';
import {Link} from 'react-router-dom';

const storageKey = 'meovv.profile.v1';
const fields = ['Name', 'College', 'Hometown'];

function readProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (fields.every(field => typeof saved?.[field] === 'string')) return saved;
  } catch { /* A fresh profile can still be created without stored data. */ }
  return null;
}

export default function Me({likesCount}) {
  const [profile, setProfile] = useState(readProfile);
  const [editing, setEditing] = useState(!profile);
  const [message, setMessage] = useState('');

  function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = Object.fromEntries(fields.map(field => [field, form.get(field).trim()]));
    if (!next.Name) { setMessage('Enter a name to save your profile.'); return; }
    try { localStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { setMessage('Your browser could not save this profile.'); return; }
    setProfile(next);
    setEditing(false);
    setMessage('Profile saved on this device.');
  }

  return <section className="me-panel">
    <h2>{editing ? (profile ? 'Edit profile' : 'Create your profile') : profile.Name}</h2>
    {editing ? <form onSubmit={save}>
      {fields.map(field => <label key={field}>{field}
        <input name={field} maxLength={100} required={field === 'Name'} defaultValue={profile?.[field] || ''} />
      </label>)}
      <button type="submit">Save profile</button>
      {profile && <button type="button" onClick={() => { setEditing(false); setMessage(''); }}>Cancel</button>}
    </form> : <>
      <dl>{fields.slice(1).map(field => <div key={field}><dt>{field}</dt><dd>{profile[field] || '—'}</dd></div>)}</dl>
      <button onClick={() => { setEditing(true); setMessage(''); }}>Edit profile</button>
    </>}
    <p role="status">{message}</p>
    <Link to="/likes">Saved profiles ({likesCount}) →</Link>
  </section>;
}
