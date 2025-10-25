import React, { useState } from 'react';

const RegisterForm = ({ onSubmit, loading }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });

  // Function to validate input fields
  const validate = () => {
    const newErrors = { name: '', email: '', password: '' };
    
    // Validate name
    if (!name) newErrors.name = 'Name is required.';
    
    // Validate email
    if (!email) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid.';
    }

    // Validate password
    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
    }
    
    // Set errors and return validation status
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Call validate before submitting
    if (validate()) {
      onSubmit(name, email, password)
        .then(() => {
          // Clear inputs and errors on successful submission
          setName('');
          setEmail('');
          setPassword('');
          setErrors({ name: '', email: '', password: '' });
        })
        .catch(() => { /* handled by parent */ });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="modal-content">
      <div className="modal-header">
        <h2>Create account</h2>
      </div>

      <div className="form-group">
        <label>Name</label>
        <input
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        {errors.name && <p className="error-message">{errors.name}</p>} {/* Display error message for name */}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          className="form-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {errors.email && <p className="error-message">{errors.email}</p>} {/* Display error message for email */}
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          className="form-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {errors.password && <p className="error-message">{errors.password}</p>} {/* Display error message for password */}
      </div>

      <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
        {loading ? 'Creating…' : 'Create account'}
      </button>
    </form>
  );
};

export default RegisterForm;
