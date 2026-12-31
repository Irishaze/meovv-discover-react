import React, {useEffect, useState} from 'react';

const endpoint = (import.meta.env.VITE_API_URL || 'http://localhost:3001') + '/users';

async function getAllUsers(signal) {
  const response = await fetch(endpoint, {signal});
  if (!response.ok) throw new Error('The directory could not be loaded.');
  const users = await response.json();
  if (!Array.isArray(users)) throw new Error('Unexpected directory response.');
  return users.map(user => ({
    id: 'api-' + user.id,
    name: [user.first_name, user.last_name].filter(Boolean).join(' ') || 'Student',
    caption: user.major || '',
    image: user.profile_picture_url ? new URL(user.profile_picture_url, endpoint).href : '',
  }));
}

export default function StudentDirectory({renderCards}) {
  const [students, setStudents] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getAllUsers(controller.signal)
      .then(rows => { if (!controller.signal.aborted) setStudents(rows); })
      .catch(reason => { if (!controller.signal.aborted) setError(reason.message); });
    return () => controller.abort();
  }, [attempt]);
  if (error) return <div role="alert">{error} <button onClick={() => { setError(''); setAttempt(n => n + 1); }}>Retry</button></div>;
  if (!students) return <p role="status">Loading the campus directory…</p>;
  return renderCards(students, 'No students in the directory yet.');
}
