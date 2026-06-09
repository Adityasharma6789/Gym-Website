import React, { useState, useContext, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Dumbbell, Menu, X, LogOut, User, Sun, Moon } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [theme, setTheme] = useState(localStorage.getItem('gymTheme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gymTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <Dumbbell className="logo-icon" />
          <span>IRON<span>TEMPLE</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/programs" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Programs</NavLink>
          <NavLink to="/trainers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Trainers</NavLink>
          <NavLink to="/pricing" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Pricing</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </div>

        {/* CTA Buttons / Profile */}
        <div className="navbar-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn" title="Toggle Theme" style={{ marginRight: '1rem' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {user ? (
            <div className="user-menu">
              <Link to="/dashboard" className="btn btn-outline-orange btn-dashboard">
                <User size={18} />
                <span>Dashboard</span>
              </Link>
              <button onClick={handleLogout} className="btn-logout" title="Log Out">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="nav-link-login">Login</Link>
              <Link to="/register" className="btn btn-primary">Join Now</Link>
            </div>
          )}
        </div>

        {/* Mobile Header Actions (Toggle + Menu) */}
        <div className="mobile-header-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn" title="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>About</NavLink>
          <NavLink to="/programs" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>Programs</NavLink>
          <NavLink to="/trainers" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>Trainers</NavLink>
          <NavLink to="/pricing" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>Pricing</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}>Contact</NavLink>

          <div className="mobile-actions">
            {user ? (
              <div className="mobile-user">
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="btn btn-outline-orange w-full">
                  <User size={18} />
                  <span>Dashboard ({user.name})</span>
                </Link>
                <button onClick={handleLogout} className="btn btn-secondary w-full">
                  <LogOut size={18} />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <div className="mobile-auth">
                <Link to="/login" onClick={() => setIsOpen(false)} className="btn btn-secondary w-full">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="btn btn-primary w-full">Join Now</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
