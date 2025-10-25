import React, { createContext, useContext, useState } from 'react';
import { loginApi, registerApi } from '../services/authService';

// Create the AuthContext
const AuthContext = createContext(undefined);

// AuthProvider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // User state to manage authentication

  // Login function
  const login = async (email, password) => {
    const u = await loginApi(email, password); // Call login API
    setUser(u); // Set user state with the returned user
  };

  // Register function
  const register = async (name, email, password) => {
    const u = await registerApi(name, email, password); // Call register API
    setUser(u); // Set user state with the returned user
  };

  // Logout function
  const logout = () => {
    setUser(null); // Reset user state to null
  };

  // Provide context to children components
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
