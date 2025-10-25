import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const { register } = useAuth(); // Get the register function from context
  const navigate = useNavigate(); // Hook for routing
  const [loading, setLoading] = useState(false); // State for loading indicator
  const [err, setErr] = useState(null); // State for error messages

  const handleRegister = async (name, email, password) => {
    setLoading(true); // Start loading
    setErr(null); // Reset any previous error
    try {
      await register(name, email, password); // Attempt to register the user
      navigate('/dashboard'); // Navigate to dashboard on success
    } catch (e) {
      setErr(e?.message || 'Registration failed'); // Set error message if registration fails
    } finally {
      setLoading(false); // End loading regardless of success or failure
    }
  };

  return (
    <>
      <Header />
      <div className="container" style={{ padding: 32 }}>
        <div style={{ maxWidth: 420, margin: '0 auto' }}>
          <RegisterForm onSubmit={handleRegister} loading={loading} /> {/* Render RegisterForm */}
          {err && <div style={{ color: '#f77', marginTop: 12 }}>{err}</div>} {/* Display error message */}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RegisterPage;
