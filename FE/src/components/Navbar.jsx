import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, openAuth, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" id="logoLink">
        <span className="logo-mark">↻</span> Route<span>Opt</span>
      </Link>
      <div className="nav-center">
        <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
        <Link to="/optimizer" className={isActive('/optimizer') ? 'active' : ''}>Optimizer</Link>
        <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>Dashboard</Link>
        <Link to="/about" className={isActive('/about') ? 'active' : ''}>About Us</Link>
      </div>
      <div className="nav-actions">
        {user && (
          <span
            id="navUserLabel"
            style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginRight: '0.5rem' }}
          >
            {user.name || user.email}
          </span>
        )}
        {!user && (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => openAuth('login')}>
              Login
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => openAuth('signup')}>
              Sign Up
            </button>
          </>
        )}
        {user && (
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            Log out
          </button>
        )}
      </div>
    </nav>
  );
}
