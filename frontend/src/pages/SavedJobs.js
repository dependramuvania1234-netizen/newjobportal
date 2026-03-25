// SavedJobs Page
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import JobCard from '../components/JobCard';
import '../styles/jobslist.css';

const SavedJobs = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    loadSavedJobs();
  }, [isLoggedIn, navigate]);

  const loadSavedJobs = () => {
    const jobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    setSavedJobs(jobs);
  };

  const handleRemoveSaved = (jobId) => {
    const filtered = savedJobs.filter(job => job.id !== jobId);
    setSavedJobs(filtered);
    localStorage.setItem('savedJobs', JSON.stringify(filtered));
  };

  if (!isLoggedIn) {
    return (
      <div className="jobs-list-container">
        <div className="jobs-header">
          <h1>Saved Jobs</h1>
        </div>
        <div className="jobs-main">
          <p>You need to <Link to="/login">login</Link> to view your saved jobs.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>My Saved Jobs</h1>
        <p>Jobs you've bookmarked for later</p>
      </div>

      <div className="jobs-main">
        {savedJobs.length === 0 && (
          <div className="no-jobs">
            <p>You haven't saved any jobs yet.</p>
            <Link to="/" className="filter-btn search-btn">Browse Jobs</Link>
          </div>
        )}

        <div className="jobs-grid">
          {savedJobs.map((job) => (
            <div key={job.id} className="saved-job-wrapper">
              <JobCard job={job} />
              <button
                onClick={() => handleRemoveSaved(job.id)}
                className="remove-saved-btn"
              >
                ❌ Remove from Saved
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavedJobs;
