import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, isAdmin, isDonor, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">+</span>
          BloodConnect
        </NavLink>
        <button className="menu-toggle" type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          Menu
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/search" onClick={() => setOpen(false)}>
            Find donors
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/request-blood" onClick={() => setOpen(false)}>
              Request blood
            </NavLink>
          )}
          {isAuthenticated && (
            <NavLink to="/my-requests" onClick={() => setOpen(false)}>
              My requests
            </NavLink>
          )}
          {isAuthenticated && !isDonor && (
            <NavLink to="/become-donor" onClick={() => setOpen(false)}>
              Become a donor
            </NavLink>
          )}
          {isDonor && (
            <NavLink to="/dashboard" onClick={() => setOpen(false)}>
              Donor dashboard
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" onClick={() => setOpen(false)}>
              Admin
            </NavLink>
          )}
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-primary" onClick={() => setOpen(false)}>
                Register
              </NavLink>
            </>
          ) : (
            <button className="linkish" type="button" onClick={handleLogout}>
              Logout{user?.name ? ` (${user.name.split(' ')[0]})` : ''}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
