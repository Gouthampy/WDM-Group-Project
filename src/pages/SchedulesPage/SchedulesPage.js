import React from 'react';
import InfoCard from '../../components/InfoCard/InfoCard';

function SchedulesPage() {
  return (
    <div className="container">
      <h1>Campus Schedules</h1>
      <p>View building hours, shuttle times, and more.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <InfoCard title="Library Hours" icon="📚">
          Mon-Fri: 8 AM - 11 PM, Sat-Sun: 10 AM - 8 PM
        </InfoCard>
        <InfoCard title="Campus Shuttle" icon="🚌">
          Blue Route runs every 15 minutes from 7 AM to 10 PM.
        </InfoCard>
      </div>
    </div>
  );
}

export default SchedulesPage;