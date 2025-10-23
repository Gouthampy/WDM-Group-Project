import React from 'react';
import InfoCard from '../../components/InfoCard/InfoCard';
// You will need to create a CSS module for this page
// import styles from './Events.module.css';

function EventsPage() {
  return (
    <div className="container">
      <h1>Campus Events</h1>
      <p>See all upcoming campus events.</p>
      {/* You can re-use your InfoCard component here!
        This is just an example, build it out like the video.
      */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <InfoCard title="Homecoming Rally" icon="🎉">
          Join us at the main plaza for the annual homecoming rally.
        </InfoCard>
        <InfoCard title="Fall Career Fair" icon="💼">
          Meet with top employers from various industries. Business casual attire
          required.
        </InfoCard>
      </div>
    </div>
  );
}

export default EventsPage;