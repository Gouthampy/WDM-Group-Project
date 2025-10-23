import React, { createContext, useContext, useState } from 'react';

// 1. Mock Database (for Phase 2)
// This simulates a real database of users and their roles.
const MOCK_USERS = {
  'admin@uta.edu': { name: 'Dr. Admin', role: 'admin' },
  'prof@uta.edu': { name: 'Dr. Professor', role: 'professor' },
  'qa@uta.edu': { name: 'Ms. QA', role: 'qa' },
  'student@uta.edu': { name: 'John Doe', role: 'student' },
};

// 2. Create the Context
const AuthContext = createContext();

// 3. Create the Provider (the component that wraps your app)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // 'user' will be an object { name, role }

  // Login function
  const login = (email) => {
    // Find the user in our mock database
    const foundUser = MOCK_USERS[email];
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    // For testing, log in anyone else as a student
    setUser({ name: 'Test Student', role: 'student' });
    return true;
  };

  // Logout function
  const logout = () => {
    setUser(null);
  };

  // The 'value' is what all child components get access to
  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Create a custom hook to easily use the context
export function useAuth() {
  return useContext(AuthContext);
}