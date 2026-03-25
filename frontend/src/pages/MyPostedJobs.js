// MyPostedJobs Page - Recruiter's posted jobs
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import jobsService from '../services/jobsService';
import '../styles/jobslist.css';

const JOB_TYPE_LABELS = {
  full_time: 'Full Time',
  part_time: 'Part Time',
  contract: 'Contract',
  freelance: 'Freelance',
  internship: 'Internship',
};

const EXPERIENCE_LABELS = {
  fresher: 'Fresher',
  '0_1': '0–1 Year',
  '1_3': '1–3 Years',
  '3_5': '3–5 Years',
  '5_plus': '5+ Years',
};

const MyPostedJobs = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyJobs = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await jobsService.getMyPostedJobs();
        setJobs(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err?.response?.data?.detail || err?.message || 'Failed to load your jobs.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyJobs();
  }, []);

  if (user?.role !== 'recruiter') {
    return (
      <div className="jobs-list-container">
        <div className="error-message" style={{ padding: '20px', textAlign: 'center' }}>
          Access denied. Only recruiters can view posted jobs.
        </div>
      </div>
    );
  }

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Not specified';
    const fmt = (n) => `₹${(n / 100000).toFixed(1)}L`;
    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min) return `From ${fmt(min)}`;
    return `Up to ${fmt(max)}`;
  };

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>My Posted Jobs</h1>
        <p>Manage all the jobs you have posted.</p>
        <button
          className="filter-btn search-btn"
          onClick={() => navigate('/post-job')}
          style={{ marginTop: '10px' }}
        >
          + Post New Job
        </button>
      </div>

      <div className="jobs-main">
        {isLoading && <div className="loading">Loading your jobs...</div>}
        {error && (
          <div className="error-message" style={{ padding: '15px', background: '#fde8e8', borderRadius: '4px' }}>
            {error}
          </div>
        )}

        {!isLoading && !error && jobs.length === 0 && (
          <div className="no-jobs" style={{ textAlign: 'center', padding: '40px' }}>
            <p>You haven't posted any jobs yet.</p>
            <button
              className="filter-btn search-btn"
              onClick={() => navigate('/post-job')}
              style={{ marginTop: '15px' }}
            >
              Post Your First Job
            </button>
          </div>
        )}

        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job.id} className="job-card" style={{ background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, color: '#2c3e50', fontSize: '18px' }}>{job.title}</h3>
                <span
                  style={{
                    padding: '3px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    background: job.is_active ? '#d4edda' : '#f8d7da',
                    color: job.is_active ? '#155724' : '#721c24',
                  }}
                >
                  {job.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <p style={{ margin: '0 0 5px', color: '#3498db', fontWeight: '600' }}>{job.company_name}</p>

              <div className="job-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '10px 0', color: '#666', fontSize: '14px' }}>
                <span>📍 {job.location || job.city}</span>
                <span>💼 {JOB_TYPE_LABELS[job.job_type] || job.job_type}</span>
                <span>🎓 {EXPERIENCE_LABELS[job.experience_required] || job.experience_required}</span>
                <span>💰 {formatSalary(job.salary_min, job.salary_max)}</span>
              </div>

              {job.skills_required && (
                <p style={{ fontSize: '13px', color: '#888', margin: '8px 0' }}>
                  <strong>Skills:</strong> {job.skills_required}
                </p>
              )}

              {job.created_at && (
                <p style={{ fontSize: '12px', color: '#aaa', margin: '8px 0 0' }}>
                  Posted: {new Date(job.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              )}

              <div className="job-actions" style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link
                  to={`/job/${job.id}`}
                  className="filter-btn search-btn"
                  style={{ textDecoration: 'none', textAlign: 'center', flex: 1, padding: '8px' }}
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyPostedJobs;
