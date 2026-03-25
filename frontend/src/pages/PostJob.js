// PostJob Page - Recruiter can post a new job
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import jobsService from '../services/jobsService';
import '../styles/applyjob.css';

const initialForm = {
  title: '',
  description: '',
  company_name: '',
  location: '',
  city: '',
  state: '',
  salary_min: '',
  salary_max: '',
  job_type: 'full_time',
  experience_required: 'fresher',
  skills_required: '',
};

const JOB_TYPES = [
  { value: 'full_time', label: 'Full Time' },
  { value: 'part_time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'internship', label: 'Internship' },
];

const EXPERIENCE_LEVELS = [
  { value: 'fresher', label: 'Fresher' },
  { value: '0_1', label: '0–1 Year' },
  { value: '1_3', label: '1–3 Years' },
  { value: '3_5', label: '3–5 Years' },
  { value: '5_plus', label: '5+ Years' },
];

const PostJob = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  // Only recruiters can access this page
  if (user?.role !== 'recruiter') {
    return (
      <div className="apply-job-container">
        <div className="error-message" style={{ padding: '20px', textAlign: 'center' }}>
          Access denied. Only recruiters can post jobs.
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Job title is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.company_name.trim()) errors.company_name = 'Company name is required';
    if (!formData.location.trim()) errors.location = 'Location is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.state.trim()) errors.state = 'State is required';
    if (!formData.skills_required.trim()) errors.skills_required = 'Skills are required';
    if (formData.salary_min && formData.salary_max) {
      if (Number(formData.salary_min) > Number(formData.salary_max)) {
        errors.salary_min = 'Min salary cannot be greater than max salary';
      }
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        salary_min: formData.salary_min ? Number(formData.salary_min) : null,
        salary_max: formData.salary_max ? Number(formData.salary_max) : null,
      };
      await jobsService.postJob(payload);
      setSuccessMsg('Job posted successfully!');
      setFormData(initialForm);
      setTimeout(() => navigate('/my-posted-jobs'), 1500);
    } catch (err) {
      const data = err?.response?.data;
      if (data && typeof data === 'object') {
        // Map backend field errors
        const backendErrors = {};
        Object.entries(data).forEach(([key, val]) => {
          backendErrors[key] = Array.isArray(val) ? val.join(' ') : String(val);
        });
        setFieldErrors(backendErrors);
        setError('Please fix the errors below.');
      } else {
        setError(err?.message || 'Failed to post job. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="apply-job-container">
      <div className="job-header">
        <h1>Post a New Job</h1>
        <p style={{ color: '#666', marginTop: '5px' }}>
          Fill in the details below to publish your job listing.
        </p>
      </div>

      {error && <div className="error-message" style={{ marginBottom: '15px', padding: '12px', background: '#fde8e8', borderRadius: '4px' }}>{error}</div>}
      {successMsg && <div className="success-message" style={{ marginBottom: '15px', padding: '12px', background: '#e8f8ee', borderRadius: '4px', color: '#27ae60' }}>{successMsg}</div>}

      <form className="application-form" onSubmit={handleSubmit}>
        <h2>Job Details</h2>

        <div className="form-group">
          <label>Job Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Senior React Developer"
            className={`form-input ${fieldErrors.title ? 'error' : ''}`}
            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {fieldErrors.title && <span className="error-message">{fieldErrors.title}</span>}
        </div>

        <div className="form-group">
          <label>Company Name *</label>
          <input
            type="text"
            name="company_name"
            value={formData.company_name}
            onChange={handleChange}
            placeholder="e.g. Tech Solutions Pvt. Ltd."
            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {fieldErrors.company_name && <span className="error-message">{fieldErrors.company_name}</span>}
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            placeholder="Describe the job role, responsibilities, and requirements..."
          />
          {fieldErrors.description && <span className="error-message">{fieldErrors.description}</span>}
        </div>

        <div className="form-group">
          <label>Skills Required *</label>
          <input
            type="text"
            name="skills_required"
            value={formData.skills_required}
            onChange={handleChange}
            placeholder="e.g. React, Node.js, MongoDB"
            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {fieldErrors.skills_required && <span className="error-message">{fieldErrors.skills_required}</span>}
          <span className="form-hint">Separate skills with commas</span>
        </div>

        <div className="form-group">
          <label>Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Bangalore, Karnataka"
            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          {fieldErrors.location && <span className="error-message">{fieldErrors.location}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Bangalore"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {fieldErrors.city && <span className="error-message">{fieldErrors.city}</span>}
          </div>
          <div className="form-group">
            <label>State *</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="e.g. Karnataka"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {fieldErrors.state && <span className="error-message">{fieldErrors.state}</span>}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label>Job Type</label>
            <select
              name="job_type"
              value={formData.job_type}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              {JOB_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Experience Required</label>
            <select
              name="experience_required"
              value={formData.experience_required}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            >
              {EXPERIENCE_LEVELS.map((e) => (
                <option key={e.value} value={e.value}>{e.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label>Min Salary (₹/year)</label>
            <input
              type="number"
              name="salary_min"
              value={formData.salary_min}
              onChange={handleChange}
              placeholder="e.g. 500000"
              min="0"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {fieldErrors.salary_min && <span className="error-message">{fieldErrors.salary_min}</span>}
          </div>
          <div className="form-group">
            <label>Max Salary (₹/year)</label>
            <input
              type="number"
              name="salary_max"
              value={formData.salary_max}
              onChange={handleChange}
              placeholder="e.g. 1200000"
              min="0"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
            {fieldErrors.salary_max && <span className="error-message">{fieldErrors.salary_max}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/my-posted-jobs')}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting...' : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;
