// Profile Page
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import '../styles/auth.css';

const Profile = () => {
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    city: '',
    state: '',
    bio: '',
    skills: '',
    experience_years: '',
    education: '',
    resume: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    loadProfile();
  }, [isLoggedIn, navigate]);

  const loadProfile = () => {
    if (user) {
      setForm({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone_number: user.phone_number || '',
        city: user.city || '',
        state: user.state || '',
        bio: user.bio || '',
        skills: user.skills || '',
        experience_years: user.experience_years || '',
        education: user.education || '',
        resume: null, // File input, don't preload
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      // Add text fields
      Object.keys(form).forEach(key => {
        if (key !== 'resume' && form[key]) {
          formData.append(key, form[key]);
        }
      });

      // Add file if selected
      if (form.resume) {
        formData.append('resume', form.resume);
      }

      // Call API to update profile
      const response = await fetch('http://127.0.0.1:8000/api/auth/users/update_profile/', {
        method: 'PUT',
        headers: {
          'Authorization': `Token ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();
      setSuccess('Profile updated successfully!');

      // Update local storage with new user data
      localStorage.setItem('user', JSON.stringify(updatedUser));

      setTimeout(() => {
        setSuccess(null);
      }, 3000);
    } catch (err) {
      setError(err?.message || 'Failed to update profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>Profile</h2>
          <p>You need to <Link to="/login">login</Link> to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card profile-card">
        <h2 className="auth-title">My Profile</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="first_name">First Name</label>
              <input
                id="first_name"
                name="first_name"
                type="text"
                value={form.first_name}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="last_name">Last Name</label>
              <input
                id="last_name"
                name="last_name"
                type="text"
                value={form.last_name}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone_number">Phone Number</label>
            <input
              id="phone_number"
              name="phone_number"
              type="tel"
              value={form.phone_number}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                type="text"
                value={form.city}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input
                id="state"
                name="state"
                type="text"
                value={form.state}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={handleInputChange}
              rows={3}
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills (comma separated)</label>
            <input
              id="skills"
              name="skills"
              type="text"
              value={form.skills}
              onChange={handleInputChange}
              placeholder="e.g. Python, React, Django"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="experience_years">Experience (years)</label>
              <input
                id="experience_years"
                name="experience_years"
                type="number"
                value={form.experience_years}
                onChange={handleInputChange}
                min="0"
                max="50"
              />
            </div>
            <div className="form-group">
              <label htmlFor="education">Education</label>
              <input
                id="education"
                name="education"
                type="text"
                value={form.education}
                onChange={handleInputChange}
                placeholder="e.g. B.Tech Computer Science"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="resume">Resume (PDF, DOC, DOCX)</label>
            <input
              id="resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setForm({...form, resume: e.target.files[0]})}
            />
            <small className="form-hint">Upload your resume to share with employers</small>
          </div>

          <button type="submit" className="auth-button" disabled={isSubmitting}>
            {isSubmitting ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
