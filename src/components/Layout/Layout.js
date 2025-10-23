import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import styles from './Layout.module.css';

// The 'Outlet' component from react-router-dom renders the active child route
// (e.g., DashboardPage, EventsPage, etc.)
function Layout({ onLogout }) {
  return (
    <div className={styles.layout}>
      <Navbar onLogout={onLogout} />
      <main className={styles.mainContent}>
        {/* Outlet renders the matched child route component */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;