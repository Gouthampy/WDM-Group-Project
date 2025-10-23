import React from 'react';
import styles from '../Dashboard/Dashboard.module.css';

function ManageUsers() {
  // You would fetch a list of users here
  const users = [
    { name: 'John Doe', role: 'student' },
    { name: 'Dr. Professor', role: 'professor' },
    { name: 'Ms. QA', role: 'qa' },
  ];

  return (
    <div className="container">
      <h1 className={styles.title}>Manage User Roles</h1>
      <p classNameTame={styles.subtitle}>As an Admin, you can assign roles.</p>

      <div style={{ background: '#fff', padding: '1rem', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '0.5rem', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '0.5rem', textAlign: 'left' }}>Role</th>
              <th style={{ padding: '0.5rem', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.name}>
                <td style={{ padding: '0.5rem' }}>{user.name}</td>
                <td style={{ padding: '0.5rem' }}>
                  <select defaultValue={user.role}>
                    <option value="student">Student</option>
                    <option value="qa">QA</option>
                    <option value="professor">Professor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td style={{ padding: '0.5rem' }}>
                  <button className="btn">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageUsers;