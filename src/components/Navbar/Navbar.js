import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
// --- NEW ---
import { useAuth } from '../../context/AuthContext'; // 1. Import useAuth
// --- END NEW ---
import {
  FiHome,
  FiGrid,
  FiClock,
  FiBell,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiSettings, // New Icon
  FiUsers,    // New Icon
} from 'react-icons/fi';

function Navbar({ onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  // --- NEW ---
  const { user } = useAuth(); // 2. Get the current user
  // --- END NEW ---

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  // --- NEW ---
  // Helper to check for admin/professor roles
  const canManage = user && (user.role === 'admin' || user.role === 'professor');
  const isAdmin = user && user.role === 'admin';
  // --- END NEW ---

  return (
    <header className={styles.navbar}>
      <nav className={styles.navContainer}>
        <NavLink to="/dashboard" className={styles.logo}>
          CampusPortal
        </NavLink>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div
          className={`${styles.navMenu} ${isMenuOpen ? styles.menuOpen : ''}`}
        >
          {/* --- STUDENT LINKS --- */}
          <NavLink to="/dashboard" className={styles.navLink}>
            <FiHome /> <span>Home</span>
          </NavLink>
          <NavLink to="/events" className={styles.navLink}>
            <FiGrid /> <span>Events</span>
          </NavLink>
          <NavLink to="/schedules" className={styles.navLink}>
            <FiClock /> <span>Schedules</span>
          </NavLink>
          <NavLink to="/announcements" className={styles.navLink}>
            <FiBell /> <span>Announcements</span>
          </NavLink>

          {/* --- ADMIN/PROFESSOR LINKS (Conditionally Rendered) --- */}
          {canManage && (
            <NavLink to="/admin/events" className={styles.navLink}>
              <FiSettings /> <span>Manage Events</span>
            </NavLink>
          )}

          {/* --- ADMIN ONLY LINK (Conditionally Rendered) --- */}
          {isAdmin && (
            <NavLink to="/admin/users" className={styles.navLink}>
              <FiUsers /> <span>Manage Users</span>
            </NavLink>
          )}

          {/* --- COMMON LINKS --- */}
          <NavLink to="/profile" className={styles.navLink}>
            <FiUser /> <span>Profile</span>
          </NavLink>
          <button
            onClick={handleLogoutClick}
            className={`${styles.navLink} ${styles.logoutButton}`}
          >
            <FiLogOut /> <span>Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;