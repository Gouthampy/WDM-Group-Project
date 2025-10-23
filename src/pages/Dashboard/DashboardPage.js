import React from 'react';
import InfoCard from '../../components/InfoCard/InfoCard';
import styles from './Dashboard.module.css';
import { FiCalendar, FiClock, FiBell, FiSettings, FiUsers } from 'react-icons/fi';
// --- NEW ---
import { useAuth } from '../../context/AuthContext'; // 1. Import useAuth
import { Link } from 'react-router-dom';
// --- END NEW ---

function DashboardPage() {
  // --- NEW ---
  const { user } = useAuth(); // 2. Get the current user
  const isAdmin = user && user.role === 'admin';
  // --- END NEW ---

  return (
    <div className="container">
      {/* --- NEW: Greet the user by name --- */}
      <h1 className={styles.title}>Welcome, {user ? user.name : 'User'}!</h1>
      <p className={styles.subtitle}>
        Here's a quick overview of what's happening on campus.
      </p>

      {/* --- NEW: ADMIN PANEL --- */}
      {isAdmin && (
        <>
          <h2 className={styles.sectionTitle}>Admin Panel</h2>
          <section className={styles.cardGrid}>
            <Link to="/admin/events" className={styles.adminLink}>
              <InfoCard
                title="Manage Events"
                iconComponent={<FiSettings />}
                iconColor="blue"
              >
                <p>Create, update, or delete campus events.</p>
              </InfoCard>
            </Link>
            <Link to="/admin/users" className={styles.adminLink}>
              <InfoCard
                title="Manage Users"
                iconComponent={<FiUsers />}
                iconColor="orange"
              >
                <p>Assign roles (QA, Professor, Admin) to students.</p>
              </InfoCard>
            </Link>
            {/* You can add more admin cards here */}
          </section>
          <hr className={styles.divider} />
          <h2 className={styles.sectionTitle}>Student View</h2>
        </>
      )}
      {/* --- END NEW --- */}

      <section className={styles.cardGrid}>
        <InfoCard
          title="Upcoming Events"
          iconComponent={<FiCalendar />}
          iconColor="blue"
        >
          <ul>
            <li>Homecoming Rally - Oct 20</li>
            <li>Career Fair - Oct 22</li>
          </ul>
        </InfoCard>

        <InfoCard
          title="Today's Schedules"
          iconComponent={<FiClock />}
          iconColor="green"
        >
          <ul>
            <li>Library Hours: 8 AM - 11 PM</li>
            <li>Shuttle Service: 7 AM - 10 PM</li>
          </ul>
        </InfoCard>

        <InfoCard
          title="Latest Announcements"
          iconComponent={<FiBell />}
          iconColor="orange"
        >
          <ul>
            <li>Fall break scheduled for Nov 25-27.</li>
            <li>New dining options available in the UC.</li>
          </ul>
        </InfoCard>
      </section>
    </div>
  );
}

export default DashboardPage;