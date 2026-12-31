import React, {useEffect, useState} from 'react';
import {previewStudents} from './community.js';
import {BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import StudentDirectory from './StudentDirectory.jsx';
import {AuthProvider,RequireAuth,useAuth} from './AuthContext.jsx';
import AuthForm from './AuthForm.jsx';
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

function NavBar() {
  const {isLoggedIn,logout,loading} = useAuth();
  return <><nav aria-label="Main">{pages.map(name =>
    <NavLink key={name} to={'/' + name.toLowerCase()}>{name}</NavLink>
  )}</nav>
    <div className="account-links">{!loading && (isLoggedIn
      ? <button onClick={logout}>Log out</button>
      : <><Link to="/login">Log in</Link><Link to="/signup">Sign up</Link></>)}</div></>;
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

function CampusApp() {
  const {pathname} = useLocation();
  const titles = {'/students':'Student directory','/login':'Log in','/signup':'Sign up'};
  const page = titles[pathname] || pages.find(name => '/' + name.toLowerCase() === pathname) || 'Discover';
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
    <Routes>
      <Route path="/discover" element={<>
        <Discover students={previewStudents} renderCards={renderCards} />
        <Link className="directory-link" to="/students">Browse campus directory →</Link>
      </>} />
      <Route path="/students" element={<RequireAuth><StudentDirectory renderCards={renderCards} /></RequireAuth>} />
      <Route path="/likes" element={renderCards(likes, 'Tap a portrait in Discover to save it here.')} />
      <Route path="/messages" element={<p>No conversations yet.</p>} />
      <Route path="/me" element={<RequireAuth><p>Saved profiles: {likes.length}</p></RequireAuth>} />
      <Route path="/login" element={<AuthForm key="login" />} />
      <Route path="/signup" element={<AuthForm key="signup" signup />} />
      <Route path="*" element={<Navigate replace to="/discover" />} />
    </Routes>
    <NavBar />
  </main>;
}

export default function App() {
  return <BrowserRouter><AuthProvider><CampusApp /></AuthProvider></BrowserRouter>;
}
