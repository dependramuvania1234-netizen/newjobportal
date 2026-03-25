// Login Page
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  clearError,
} from '../redux/slices/authSlice';
import authService from '../services/authService';
import '../styles/auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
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
    if (!formData.password) errors.password = 'Password is required';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) { setLocalErrors(errors); return; }

    dispatch(loginStart());
    try {
      const response = await authService.login(formData.username, formData.password);
      dispatch(loginSuccess({ token: response.token, user: response.user }));
      navigate('/');
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'));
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
            Your next big<br /><span>career move</span><br />starts here.
          </h2>
          <p className="auth-panel-sub">
            Access thousands of job opportunities across India. Connect with top recruiters and land your dream role.
          </p>
          <div className="auth-panel-features">
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">🎯</span>
              Personalized job recommendations
            </div>
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">🚀</span>
              One-click apply to jobs
            </div>
            <div className="auth-panel-feature">
              <span className="auth-feature-icon">📊</span>
              Track all your applications
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel-right">
        <div className="auth-card login-card">
          <div className="auth-logo-mini">
            <div className="auth-logo-mini-icon">💼</div>
            <span className="auth-logo-mini-text"><span>Job</span>Portal</span>
          </div>

          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Sign in to your account to continue</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter your username"
                className={`form-input${localErrors.username ? ' error' : ''}`}
                disabled={isLoading}
                autoComplete="username"
              />
              {localErrors.username && <span className="error-text">{localErrors.username}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className={`form-input${localErrors.password ? ' error' : ''}`}
                disabled={isLoading}
                autoComplete="current-password"
              />
              {localErrors.password && <span className="error-text">{localErrors.password}</span>}
            </div>

            <button type="submit" className="auth-button" disabled={isLoading}>
              {isLoading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p className="auth-link">
            Don't have an account?{' '}
            <Link to="/register" className="link">Create one free →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
