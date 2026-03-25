// Register Page
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  registerStart,
  registerSuccess,
  registerFailure,
  clearError,
} from '../redux/slices/authSlice';
import authService from '../services/authService';
import '../styles/auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    first_name: '',
    last_name: '',
    role: 'job_seeker',
    city: '',
    state: '',
  });
  const [localErrors, setLocalErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => { if (isLoggedIn) navigate('/'); }, [isLoggedIn, navigate]);
  useEffect(() => { return () => { dispatch(clearError()); }; }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (localErrors[name]) setLocalErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.username.trim()) errors.username = 'Username is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Invalid email format';
    if (!formData.password) errors.password = 'Password is required';
    else if (formData.password.length < 6) errors.password = 'At least 6 characters';
    if (!formData.password_confirm) errors.password_confirm = 'Please confirm password';
    else if (formData.password !== formData.password_confirm) errors.password_confirm = 'Passwords do not match';
    if (!formData.first_name.trim()) errors.first_name = 'First name is required';
    if (!formData.last_name.trim()) errors.last_name = 'Last name is required';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) { setLocalErrors(errors); return; }

    dispatch(registerStart());
    try {
      const response = await authService.register(formData);
      dispatch(registerSuccess({ token: response.token, user: response.user }));
      navigate('/');
    } catch (err) {
      dispatch(registerFailure(err.message || 'Registration failed'));
    }
  };

  return (
    <div className="auth-container">
      {/* Left decorative panel */}
      <div className="auth-panel-left">
        <div className="auth-panel-decoration" />
        <div className="auth-panel-decoration-2" />
        <div className="auth-panel-content">
          <div className="auth-panel-logo">
            <div className="auth-panel-logo-icon">💼</div>
            <span className="auth-panel-logo-text">JobPortal</span>
          </div>
          <h2 className="auth-panel-headline">
            Join thousands of<br /><span>professionals</span><br />finding great jobs.
          </h2>
          <p className="auth-panel-sub">
            Create your free account and start applying to top companies in India today.
          </p>
          <div className="auth-panel-features">
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">✅</span>
              Free account — always
            </div>
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">🔒</span>
              Your data stays private
            </div>
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">💡</span>
              Share & vote on startup ideas
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel-right" style={{ width: '560px' }}>
        <div className="auth-card register-card">
          <div className="auth-logo-mini">
            <div className="auth-logo-mini-icon">💼</div>
            <span className="auth-logo-mini-text"><span>Job</span>Portal</span>
          </div>

          <h2 className="auth-title">Create your account</h2>
          <p className="auth-subtitle">Fill in the details below to get started</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form register-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="first_name" className="form-label">First Name</label>
                <input
                  type="text" id="first_name" name="first_name"
                  value={formData.first_name} onChange={handleInputChange}
                  placeholder="First name"
                  className={`form-input${localErrors.first_name ? ' error' : ''}`}
                  disabled={isLoading}
                />
                {localErrors.first_name && <span className="error-text">{localErrors.first_name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="last_name" className="form-label">Last Name</label>
                <input
                  type="text" id="last_name" name="last_name"
                  value={formData.last_name} onChange={handleInputChange}
                  placeholder="Last name"
                  className={`form-input${localErrors.last_name ? ' error' : ''}`}
                  disabled={isLoading}
                />
                {localErrors.last_name && <span className="error-text">{localErrors.last_name}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text" id="username" name="username"
                value={formData.username} onChange={handleInputChange}
                placeholder="Choose a username"
                className={`form-input${localErrors.username ? ' error' : ''}`}
                disabled={isLoading} autoComplete="username"
              />
              {localErrors.username && <span className="error-text">{localErrors.username}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email" id="email" name="email"
                value={formData.email} onChange={handleInputChange}
                placeholder="your@email.com"
                className={`form-input${localErrors.email ? ' error' : ''}`}
                disabled={isLoading} autoComplete="email"
              />
              {localErrors.email && <span className="error-text">{localErrors.email}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city" className="form-label">City</label>
                <input
                  type="text" id="city" name="city"
                  value={formData.city} onChange={handleInputChange}
                  placeholder="Your city" className="form-input" disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="state" className="form-label">State</label>
                <input
                  type="text" id="state" name="state"
                  value={formData.state} onChange={handleInputChange}
                  placeholder="Your state" className="form-input" disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role" className="form-label">I am a</label>
              <select
                id="role" name="role" value={formData.role}
                onChange={handleInputChange} className="form-input" disabled={isLoading}
              >
                <option value="job_seeker">Job Seeker</option>
                <option value="recruiter">Recruiter / Employer</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password" id="password" name="password"
                  value={formData.password} onChange={handleInputChange}
                  placeholder="Min. 6 characters"
                  className={`form-input${localErrors.password ? ' error' : ''}`}
                  disabled={isLoading} autoComplete="new-password"
                />
                {localErrors.password && <span className="error-text">{localErrors.password}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="password_confirm" className="form-label">Confirm Password</label>
                <input
                  type="password" id="password_confirm" name="password_confirm"
                  value={formData.password_confirm} onChange={handleInputChange}
                  placeholder="Confirm password"
                  className={`form-input${localErrors.password_confirm ? ' error' : ''}`}
                  disabled={isLoading} autoComplete="new-password"
                />
                {localErrors.password_confirm && <span className="error-text">{localErrors.password_confirm}</span>}
              </div>
            </div>

            <button type="submit" className="auth-button" disabled={isLoading}>
              {isLoading ? 'Creating account…' : 'Create Account →'}
            </button>
          </form>

          <p className="auth-link">
            Already have an account?{' '}
            <Link to="/login" className="link">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;