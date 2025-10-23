import React, { useState } from 'react';
// You will need to create a CSS module for this page
// import styles from './Profile.module.css';

// Re-use the AuthForm styles for consistency
import authStyles from '../../components/AuthForm/AuthForm.module.css';

function ProfilePage() {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@uta.edu',
    phone: '123-456-7890',
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is the client-side functionality from the video (0:24)
    alert('Profile updated successfully!');
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* Use the same styling as the AuthForm for a consistent look */}
        <form
          className={authStyles.authForm}
          style={{ background: '#fff' }}
          onSubmit={handleSubmit}
        >
          <h2>Your Profile</h2>
          <p
            style={{
              textAlign: 'center',
              marginBottom: '1rem',
              color: 'var(--text-color-light)',
            }}
          >
            Update your personal information below.
          </p>

          <div className={authStyles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={profile.name}
              onChange={handleChange}
            />
          </div>
          <div className={authStyles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
            />
          </div>
          <div className={authStyles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className={`btn ${authStyles.submitButton}`}>
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;