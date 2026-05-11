import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
// Swapped FiPackage for FiGrid to represent Volunteers
import { FiMenu, FiX, FiHome, FiAlertTriangle, FiLogIn, FiLogOut, FiGrid } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="url(#gradient1)" />
              <path d="M20 8L28 24H12L20 8Z" fill="white" />
              <path d="M14 26H26V30H14V26Z" fill="white" />
              <circle cx="20" cy="18" r="3" fill="url(#gradient1)" />
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="40" y2="40">
                  <stop stopColor="#4a9eca" />
                  <stop offset="1" stopColor="#68b984" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">Safe<span className="logo-highlight">NEST</span></span>
        </Link>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <Link 
            to={user ? "/dashboard" : "/"} 
            className={`nav-link ${isActive(user ? '/dashboard' : '/') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiHome /> {user ? 'Dashboard' : 'Home'}
          </Link>
          
          <Link 
            to="/alerts" 
            className={`nav-link ${isActive('/alerts') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <FiAlertTriangle /> Alerts
          </Link>

          {/* UPDATED: Removed Resources and added Volunteers */}
          {user && (
            <Link 
              to="/volunteers" 
              className={`nav-link ${isActive('/volunteers') ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              <FiGrid /> Volunteers
            </Link>
          )}
          
          <div className="nav-actions">
            <ThemeToggle />
            {user ? (
              <div className="user-menu">
                <span className="user-name">{user.username}</span>
                <button onClick={handleLogout} className="nav-btn logout-btn">
                  <FiLogOut /> Logout
                </button>
              </div>
            ) : (
              <Link to="/signin" className="nav-btn signin-btn" onClick={() => setIsOpen(false)}>
                <FiLogIn /> Sign In
              </Link>
            )}
          </div>
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;