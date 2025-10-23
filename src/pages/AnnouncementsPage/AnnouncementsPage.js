import React from 'react';
import InfoCard from '../../components/InfoCard/InfoCard';

function AnnouncementsPage() {
  return (
    <div className="container">
      <h1>Announcements</h1>
      <p>The latest news from the university.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <InfoCard title="Fall Break Dates Confirmed" icon="🍂">
          The university will be closed for Fall break from November 25th to
          27th.
        </InfoCard>
      </div>
    </div>
  );
}

export default AnnouncementsPage;