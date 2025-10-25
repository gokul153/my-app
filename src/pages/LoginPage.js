import React, { useState } from 'react';
import Header from '../components/layout/Header';


import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import Footer from '../components/layout/Layout';


const LoginPage = () => {
  const { login } = useAuth(); // Get login function from context
  const navigate = useNavigate(); // Hook for navigation
  const [loading, setLoading] = useState(false); // State to manage loading
  const [error, setError] = useState(null); // State for error messages

  const handleLogin = async (email, password) => {
    setLoading(true); // Start loading
    setError(null); // Reset error before login attempt
    try {
      await login(email, password); // Attempt to log in
      navigate('/dashboard'); // Redirect to dashboard on success
    } catch (e) {
      setError(e?.message || 'Login failed'); // Set error message if login fails
    } finally {
      setLoading(false); // End loading regardless of success or error
    }
  };

  return (
    <>
      <Header />
      <div className="container" style={{ padding: 32 }}>
        <div style={{ maxWidth: 420, margin: '0 auto' }}>
          <LoginForm onSubmit={handleLogin} loading={loading} /> {/* Render LoginForm */}
          {error && <div style={{ color: '#f77', marginTop: 12 }}>{error}</div>} {/* Display error message */}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginPage;
