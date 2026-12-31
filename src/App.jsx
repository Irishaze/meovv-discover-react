import React, {useEffect, useState} from 'react';
import {previewStudents} from './community.js';
import './App.css';

const pages = ['Discover', 'Messages', 'Likes', 'Me'];

function ProfileCard({student, liked, toggle}) {
  const [failedImage, setFailedImage] = useState('');
  return <article>
    <button className="photo" aria-pressed={liked} aria-label={'Like ' + student.name} onClick={() => toggle(student)}>
      {student.image && student.image !== failedImage
        ? <img src={student.image} alt={student.name} onError={() => setFailedImage(student.image)} />
        : <span>{student.name.split(' ').map(word => word[0]).slice(0,2).join('')}</span>}
      {liked && <strong aria-hidden="true">♥</strong>}
    </button>
    <h2>{student.name}</h2><p>{student.caption}</p>
  </article>;
}

function NavBar({page, navigate}) {
  return <nav aria-label="Main">{pages.map(name =>
    <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => navigate(name)}>{name}</button>
  )}</nav>;
}

function Discover({students, renderCards}) {
  const [category, setCategory] = useState('Filters');
  const [search, setSearch] = useState('');
  const matches = students.filter(student =>
    !search || (student[category] || '').toLowerCase().includes(search.trim().toLowerCase())
  );
  return <>
    <div className="filters" role="group" aria-label="Filter profiles">
      {['Filters','Interests','Majors','Clubs'].map(name =>
        <button key={name} aria-pressed={name === category} onClick={() => { setCategory(name); setSearch(''); }}>{name}</button>
      )}
    </div>
    {category !== 'Filters' && <label className="search">Search {category.toLowerCase()}
      <input type="search" value={search} onChange={event => setSearch(event.target.value)} />
    </label>}
    {renderCards(matches, 'No matching profiles.')}
  </>;
}

export default function App() {
  const [page, navigate] = useState('Discover');
  const [likes, setLikes] = useState([]);
  useEffect(() => { document.title = 'Meovv · ' + page; }, [page]);
  function toggle(student) {
    setLikes(current => current.some(item => item.id === student.id)
      ? current.filter(item => item.id !== student.id) : [...current, student]);
  }
  function renderCards(students, empty) {
    if (!students.length) return <p role="status">{empty}</p>;
    return <section className="cards" aria-label="Student profiles">{students.map(student =>
      <ProfileCard key={student.id} student={student} liked={likes.some(item => item.id === student.id)} toggle={toggle} />
    )}</section>;
  }
  return <main><header><span>meovv</span><h1>{page}</h1></header>
    {page === 'Discover' && <Discover students={previewStudents} renderCards={renderCards} />}
    {page === 'Likes' && renderCards(likes, 'Tap a portrait in Discover to save it here.')}
    {page === 'Messages' && <p>No conversations yet.</p>}
    {page === 'Me' && <p>Saved profiles: {likes.length}</p>}
    <NavBar page={page} navigate={navigate} />
  </main>;
}
