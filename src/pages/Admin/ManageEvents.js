import React from 'react';
import { FiPlus } from 'react-icons/fi';
import InfoCard from '../../components/InfoCard/InfoCard';
// We can re-use the dashboard styles for the grid
import styles from '../Dashboard/Dashboard.module.css';

function ManageEvents() {
  return (
    <div className="container">
      <h1 className={styles.title}>Manage Events</h1>
      <p className={styles.subtitle}>
        As an Admin or Professor, you can create and update events.
      </p>

      <section className={styles.cardGrid}>
        {/* This is how you'd add a "Create" button */}
        <InfoCard
          title="Create New Event"
          iconComponent={<FiPlus />}
          iconColor="blue"
        >
          <p>Click here to add a new campus event.</p>
          {/* This button would link to a <Link to="/admin/events/new"> */}
          <button className="btn" style={{ marginTop: '1rem' }}>
            Create Event
          </button>
        </InfoCard>

        <InfoCard title="Existing Event: Career Fair" iconColor="green">
          <p>Click to edit or delete this event.</p>
        </InfoCard>
      </section>
    </div>
  );
}

export default ManageEvents;