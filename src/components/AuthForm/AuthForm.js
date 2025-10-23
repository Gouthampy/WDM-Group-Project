import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AuthForm.module.css';
import { FiMail, FiLock, FiUser } from 'react-icons/fi';

function AuthForm({
  title,
  buttonText,
  isSignUp = false,
  onSubmit,
  footerText,
  footerLink,
  footerLinkText,
  error, // <-- NEW PROP
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp && formData.password !== formData.confirmPassword) {
      // For sign up, we just check passwords
      if (onSubmit) onSubmit(formData);
    } else {
      // For login, we pass all form data to the handler
      if (onSubmit) onSubmit(formData);
    }
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <h2>{title}</h2>
        {/* Use the new error prop */}
        {error && <p className={styles.errorText}>{error}</p>}

        {isSignUp && (
          <div className={styles.formGroup}>
            <label htmlFor="fullName">Full Name</label>
            <div className={styles.inputGroup}>
              <FiUser className={styles.inputIcon} />
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        )}

        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <div className={styles.inputGroup}>
            <FiMail className={styles.inputIcon} />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="user@uta.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Password</label>
          <div className={styles.inputGroup}>
            <FiLock className={styles.inputIcon} />
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {isSignUp && (
          <div className={styles.formGroup}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className={styles.inputGroup}>
              <FiLock className={styles.inputIcon} />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        )}

        <button type="submit" className={`btn ${styles.submitButton}`}>
          {buttonText}
        </button>

        <div className={styles.footerLink}>
          {footerText} <Link to={footerLink}>{footerLinkText}</Link>
        </div>
      </form>
    </div>
  );
}

export default AuthForm;