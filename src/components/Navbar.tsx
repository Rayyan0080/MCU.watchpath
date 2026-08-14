import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Atom } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/timeline', label: 'Timeline' },
    { to: '/movies', label: 'Movies' },
    { to: '/tv-shows', label: 'TV Shows' },
    { to: '/upcoming', label: 'Upcoming' },
    { to: '/universes', label: 'Universes' },
    { to: '/watch-paths', label: 'Watch Paths' },
    { to: '/search', label: 'Search' },
    { to: '/about', label: 'About' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
            <div className="logo-icon">
              <Atom size={20} />
            </div>
            MCU Graph
          </NavLink>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="navbar-actions">
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <>
          <div className="mobile-nav-overlay" onClick={closeMenu} />
          <div className="mobile-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </>
      )}
    </>
  );
};
