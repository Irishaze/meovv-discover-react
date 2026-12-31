import React, {useEffect, useState} from 'react';

const endpoint = 'https://disc-assignment-5-users-api-aq7m.onrender.com/api/users';

async function getAllUsers(signal) {
  const response = await fetch(endpoint, {signal});
  if (!response.ok) throw new Error('The directory could not be loaded.');
  const users = await response.json();
  if (!Array.isArray(users)) throw new Error('Unexpected directory response.');
  return users.map(user => ({
    id: 'api-' + user.id,
    name: [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Student',
    caption: [user.major, user.graduationYear].filter(Boolean).join(' · ') || user.bio || '',
    image: user.profilePicture ? new URL(user.profilePicture, endpoint).href : '',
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
