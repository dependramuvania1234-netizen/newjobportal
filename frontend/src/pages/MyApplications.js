// MyApplications Page
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import jobsService from '../services/jobsService';
import '../styles/jobslist.css';

const MyApplications = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    loadApplications();
  }, [isLoggedIn, navigate]);

  const loadApplications = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await jobsService.getMyApplications();
      setApplications(data.results || []);
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || 'Failed to load applications');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied': return 'status-applied';
      case 'reviewing': return 'status-reviewing';
      case 'shortlisted': return 'status-shortlisted';
      case 'interview': return 'status-interview';
      case 'accepted': return 'status-accepted';
      case 'rejected': return 'status-rejected';
      default: return 'status-default';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (!isLoggedIn) {
    return (
      <div className="jobs-list-container">
        <div className="jobs-header">
          <h1>My Applications</h1>
        </div>
        <div className="jobs-main">
          <p>You need to <Link to="/login">login</Link> to view your applications.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>My Job Applications</h1>
        <p>Track the status of your job applications</p>
      </div>

      <div className="jobs-main">
        {isLoading && <div className="loading">Loading your applications...</div>}
        {error && <div className="error-message">{error}</div>}
        {!isLoading && applications.length === 0 && (
          <div className="no-jobs">
            <p>You haven't applied for any jobs yet.</p>
            <Link to="/" className="filter-btn search-btn">Browse Jobs</Link>
          </div>
        )}

        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="application-header">
                <h3>{app.job_title}</h3>
                <span className={`status-badge ${getStatusColor(app.status)}`}>
                  {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                </span>
              </div>
              <div className="application-body">
                <p className="company-name">{app.company_name}</p>
                <p className="applied-date">Applied on: {formatDate(app.applied_at)}</p>
              </div>
              <div className="application-actions">
                <Link to={`/job/${app.id}`} className="view-btn">
                  View Job Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyApplications;
