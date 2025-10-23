import React, { useState } from 'react';
import AuthForm from '../../components/AuthForm/AuthForm';
import { useAuth } from '../../context/AuthContext'; // <-- IMPORT
import { useNavigate } from 'react-router-dom'; // <-- THIS LINE IS FIXED

function LoginPage() {
  const { login } = useAuth(); // <-- USE OUR CONTEXT
  const navigate = useNavigate();
  const [error, setError] = useState('');

  // This is a new handler to use our context's login
  const handleLogin = (formData) => {
    setError('');
    // For Phase 2, we just use the email
    const loggedIn = login(formData.email); // Pass the email to our context

    if (loggedIn) {
      navigate('/dashboard'); // Redirect on success
    } else {
      setError('Invalid email or password'); // Show an error
    }
  };

  return (
    <AuthForm
      title="Campus Portal Login"
      buttonText="Login"
      onSubmit={handleLogin} // <-- Pass the NEW handler
      footerText="Not a student?"
      footerLink="/signup"
      footerLinkText="Sign up here"
      error={error} // <-- Pass down the error state
    />
  );
}

export default LoginPage;