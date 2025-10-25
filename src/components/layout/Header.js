import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth(); // Destructure user and logout from AuthContext
  const navigate = useNavigate(); // Hook for programmatic navigation

  return (
    <header className="landing-header">
      <div className="container">
        {/* Logo and Brand Name Section */}
        <div className="logo-section">
          <img 
            className="logo-image" 
            src="/assets/images/final-design.png" 
            alt="BeRealEstateAi Logo" 
          />
          <div className="brand-name">BeRealEstateAi</div>
        </div>

        {/* Authentication Buttons Section */}
        <div className="auth-buttons">
          {/* Link to Home */}
          <Link to="/" className="btn btn-outline-small">Home</Link>

          {/* Conditional Rendering based on User Authentication */}
          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline-small">Login</Link>
              <Link to="/register" className="btn btn-outline">Sign up</Link>
            </>
          ) : (
            <>
              {/* Greeting User */}
              <span className="user-greeting">Hi, {user.name}</span>
              
              {/* Logout Button with Navigation */}
              <button
                className="btn btn-outline-small"
                onClick={() => {
                  logout(); // Perform logout
                  navigate('/'); // Navigate to Home after logout
                }}
              >
                Logout
              </button>
              
              {/* Link to Dashboard */}
              <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
