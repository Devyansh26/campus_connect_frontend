import { Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home.jsx';
import EventDetails from './pages/EventDetails.jsx';
import CreateEvent from './pages/CreateEvent.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './AuthContext';
import Predict from './pages/Predict.jsx';

export default function App() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <>
      <nav className='nav'>
        <Link to='/'>Home</Link>
        <Link to='/predict'>Placement Predictor</Link>
        {user && user.role === 'admin' && <Link to='/create'>Create Event</Link>}
        <span className='spacer' />
        <button
          className='theme-toggle'
          onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          aria-label='Toggle theme'
        >
          <svg className='sun-icon' viewBox='0 0 24 24'>
            <circle cx='12' cy='12' r='5' />
            <line x1='12' y1='1' x2='12' y2='3' />
            <line x1='12' y1='21' x2='12' y2='23' />
            <line x1='4.22' y1='4.22' x2='5.64' y2='5.64' />
            <line x1='18.36' y1='18.36' x2='19.78' y2='19.78' />
            <line x1='1' y1='12' x2='3' y2='12' />
            <line x1='21' y1='12' x2='23' y2='12' />
            <line x1='4.22' y1='19.78' x2='5.64' y2='18.36' />
            <line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
          </svg>
          <svg className='moon-icon' viewBox='0 0 24 24'>
            <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79' />
          </svg>
        </button>
        {user ? (
          <>
            <span>Hi, {user.name} ({user.role})</span>
            <button className='link-button' onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to='/login'>Login</Link>
            <Link to='/register'>Register</Link>
          </>
        )}
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/events/:id' element={<EventDetails />} />
        <Route
          path='/create'
          element={
            <ProtectedRoute role='admin'>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/predict' element={<Predict />} />
        <Route path='*' element={<main className='container'><p>Page not found</p></main>} />
      </Routes>
    </>
  );
}

