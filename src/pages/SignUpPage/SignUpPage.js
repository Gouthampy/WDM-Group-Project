import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../../components/AuthForm/AuthForm';

function SignUpPage() {
  const navigate = useNavigate();

  const handleSignUp = () => {
    // In a real app, you would register the user
    // For Phase 2, we just log and redirect them to login
    console.log('Sign up successful, redirecting to login...');
    navigate('/');
  };

  return (
    <AuthForm
      title="Create Account"
      buttonText="Sign Up"
      isSignUp={true}
      onSubmit={handleSignUp}
      footerText="Already have an account?"
      footerLink="/"
      footerLinkText="Login"
    />
  );
}

export default SignUpPage;