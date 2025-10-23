import React from 'react';
import { Link } from 'react-router-dom';

function UnauthorizedPage() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '5rem' }}>
      <h1>Access Denied</h1>
      <p style={{ fontSize: '1.2rem', margin: '1rem 0' }}>
        You do not have permission to view this page.
      </p> {/* <-- THIS LINE IS FIXED (was </S>) */}
      <Link to="/dashboard" className="btn">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default UnauthorizedPage;