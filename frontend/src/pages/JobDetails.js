// Job Details Page
import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobStart, fetchJobSuccess, fetchJobFailure } from '../redux/slices/jobsSlice';
import jobsService from '../services/jobsService';
import '../styles/jobdetails.css';

const JobDetails = () => {
  const { jobId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedJob, isLoading, error } = useSelector((state) => state.jobs);
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const [showApplyModal, setShowApplyModal] = React.useState(false);

  useEffect(() => {
    loadJobDetails();
  }, [jobId]);

  const loadJobDetails = async () => {
    dispatch(fetchJobStart());
    try {
      const response = await jobsService.getJobById(jobId);
      dispatch(fetchJobSuccess(response));
    } catch (err) {
      dispatch(fetchJobFailure(err.message || 'Failed to load job details'));
    }
  };

  // Check if this is a local job (has recruiter field) or live job (has apply_link)
  const isLocalJob = selectedJob && selectedJob.recruiter;
  const isLiveJob = selectedJob && selectedJob.apply_link;

  const handleApplyClick = () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    if (isLocalJob) {
      // Local job - navigate to apply page
      navigate(`/apply-job/${jobId}`);
    } else if (isLiveJob) {
      // Live job - open external link
      window.open(selectedJob.apply_link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleApply = () => {
    // Application logic will be handled in the next phase
    alert('Application submitted! Check your applications for status updates.');
    setShowApplyModal(false);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (isLoading) {
    return <div className="job-details-container loading">Loading job details...</div>;
  }

  if (error) {
    return (
      <div className="job-details-container error">
        <div className="error-message">{error}</div>
        <Link to="/" className="back-link">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  if (!selectedJob) {
    return (
      <div className="job-details-container not-found">
        <p>Job not found</p>
        <Link to="/" className="back-link">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details-container">
      <Link to="/" className="back-link">
        ← Back to Jobs
      </Link>

      <div className="job-details-header">
        <div className="job-details-title-section">
          <h1 className="job-details-title">{selectedJob.title}</h1>
          <p className="company-name-large">{selectedJob.company_name}</p>
        </div>
      </div>

      <div className="job-details-content">
        {/* Main Content */}
        <main className="job-details-main">
          {/* Quick Info */}
          <section className="quick-info">
            <div className="info-item">
              <span className="info-label">📍 Location:</span>
              <span className="info-value">{selectedJob.location}</span>
            </div>
            <div className="info-item">
              <span className="info-label">💼 Type:</span>
              <span className="info-value">{selectedJob.job_type}</span>
            </div>
            <div className="info-item">
              <span className="info-label">📊 Level:</span>
              <span className="info-value">{selectedJob.experience_level} years</span>
            </div>
            <div className="info-item">
              <span className="info-label">💰 Salary:</span>
              <span className="info-value">
                ₹{selectedJob.salary_min?.toLocaleString()} - ₹{selectedJob.salary_max?.toLocaleString()} LPA
              </span>
            </div>
          </section>

          {/* Description */}
          <section className="job-section">
            <h2>Job Description</h2>
            <div className="job-description-content">
              {selectedJob.description}
            </div>
          </section>

          {/* Requirements */}
          {selectedJob.requirements && (
            <section className="job-section">
              <h2>Requirements</h2>
              <div className="job-requirements">
                {selectedJob.requirements}
              </div>
            </section>
          )}

          {/* Skills */}
          {selectedJob.required_skills && (
            <section className="job-section">
              <h2>Required Skills</h2>
              <div className="skills-list">
                {selectedJob.required_skills.split(',').map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Benefits */}
          {selectedJob.benefits && (
            <section className="job-section">
              <h2>Benefits</h2>
              <div className="benefits-list">
                {selectedJob.benefits.split(',').map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    ✓ {benefit.trim()}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* About Company */}
          <section className="job-section">
            <h2>About {selectedJob.company_name}</h2>
            <div className="company-description">
              {selectedJob.company_description || 'No company information available'}
            </div>
          </section>

          {/* Additional Info */}
          <section className="job-section extra-info">
            <div className="info-box">
              <p>
                <strong>Posted:</strong> {formatDate(selectedJob.created_at)}
              </p>
              <p>
                <strong>Deadline:</strong> {formatDate(selectedJob.deadline || selectedJob.created_at)}
              </p>
              <p>
                <strong>Job ID:</strong> #{selectedJob.id}
              </p>
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="job-details-sidebar">
          <div className="apply-card">
            <h3>Ready to Apply?</h3>
            <button
              onClick={handleApplyClick}
              className={`apply-button ${!isLoggedIn ? 'not-logged-in' : ''}`}
            >
              {!isLoggedIn ? '🔐 Login to Apply' :
               isLocalJob ? '📝 Apply Now' :
               isLiveJob ? '🌐 Apply Externally' :
               '📝 Apply Now'}
            </button>

            {isLoggedIn && (
              <p className="apply-note">
                Applying as <strong>{user?.first_name || user?.username}</strong>
              </p>
            )}

            {isLiveJob && (
              <p className="external-note">
                This job is from an external source. You'll be redirected to apply.
              </p>
            )}

            <div className="job-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Applications</span>
              </div>
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Views</span>
              </div>
            </div>
          </div>

          <div className="share-card">
            <h4>Share This Job</h4>
            <div className="share-buttons">
              <button className="share-btn linkedin">LinkedIn</button>
              <button className="share-btn twitter">Twitter</button>
              <button className="share-btn copy">📋 Copy Link</button>
            </div>
          </div>
        </aside>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowApplyModal(false)}
            >
              ×
            </button>
            <h3>Apply for {selectedJob.title}</h3>
            <div className="apply-form">
              <p>Upload your resume and submit your application.</p>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="file-input"
                placeholder="Choose your resume"
              />
              <textarea
                className="textarea"
                placeholder="Why are you interested in this position?"
                rows="4"
              ></textarea>
              <button onClick={handleApply} className="submit-btn">
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
