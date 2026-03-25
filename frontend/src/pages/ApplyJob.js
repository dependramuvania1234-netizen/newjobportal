// ApplyJob Page
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import jobsService from '../services/jobsService';
import '../styles/jobslist.css';

const ApplyJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const [job, setJob] = useState(null);
  const [form, setForm] = useState({
    coverLetter: '',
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
    loadJobDetails();
  }, [jobId, isLoggedIn, navigate]);

  const loadJobDetails = async () => {
    try {
      const response = await jobsService.getJobById(jobId);
      setJob(response);
    } catch (err) {
      setError('Failed to load job details');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) { // 5MB limit
      setError('File size must be less than 5MB');
      return;
    }
    setForm((prev) => ({
      ...prev,
      resume: file,
    }));
  };

  const validateForm = () => {
    if (!form.coverLetter.trim()) {
      return 'Cover letter is required';
    }
    if (form.coverLetter.length < 50) {
      return 'Cover letter must be at least 50 characters';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('job_id', jobId);
      formData.append('cover_letter', form.coverLetter);
      if (form.resume) {
        formData.append('resume', form.resume);
      }

      await jobsService.applyForJob(formData);
      setSuccess('Application submitted successfully! Redirecting to your applications...');
      setTimeout(() => {
        navigate('/my-applications');
      }, 2000);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="jobs-list-container">
        <div className="jobs-header">
          <h1>Apply for Job</h1>
        </div>
        <div className="jobs-main">
          <p>You need to <Link to="/login">login</Link> to apply for jobs.</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="jobs-list-container">
        <div className="loading">Loading job details...</div>
      </div>
    );
  }

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>Apply for Job</h1>
        <p>Submit your application for: <strong>{job.title}</strong> at <strong>{job.company_name}</strong></p>
      </div>

      <div className="jobs-main">
        <form className="job-post-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="coverLetter">Cover Letter *</label>
            <textarea
              id="coverLetter"
              name="coverLetter"
              value={form.coverLetter}
              onChange={handleInputChange}
              required
              rows={8}
              placeholder="Tell us why you're interested in this position and why you're a good fit..."
            />
            <small className="form-hint">Minimum 50 characters</small>
          </div>

          <div className="form-group">
            <label htmlFor="resume">Resume (Optional)</label>
            <input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            <small className="form-hint">Accepted formats: PDF, DOC, DOCX (Max 5MB)</small>
            {form.resume && (
              <div className="file-info">
                Selected: {form.resume.name} ({(form.resume.size / 1024 / 1024).toFixed(2)} MB)
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="filter-btn search-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
            <Link to={`/job/${jobId}`} className="filter-btn reset-btn">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
