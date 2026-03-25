// JobCard Component
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/jobcard.css';

// Generate a consistent color from company name
const getCompanyColor = (name = '') => {
  const colors = [
    'linear-gradient(135deg, #667eea, #764ba2)',
    'linear-gradient(135deg, #f093fb, #f5576c)',
    'linear-gradient(135deg, #4facfe, #00f2fe)',
    'linear-gradient(135deg, #43e97b, #38f9d7)',
    'linear-gradient(135deg, #fa709a, #fee140)',
    'linear-gradient(135deg, #a18cd1, #fbc2eb)',
    'linear-gradient(135deg, #fda085, #f6d365)',
    'linear-gradient(135deg, #89f7fe, #66a6ff)',
    'linear-gradient(135deg, #1a56db, #3b82f6)',
    'linear-gradient(135deg, #059669, #10b981)',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

const formatSalary = (min, max) => {
  if (!min && !max) return null;
  const fmt = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(0)}L` : `₹${n.toLocaleString('en-IN')}`;
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  if (min) return `From ${fmt(min)}`;
  return `Up to ${fmt(max)}`;
};

const getJobTypeLabel = (type = '') => {
  const map = {
    full_time: 'Full-Time', part_time: 'Part-Time',
    contract: 'Contract', freelance: 'Freelance',
    internship: 'Internship', 'Full-time': 'Full-Time',
    'Part-time': 'Part-Time',
  };
  return map[type] || type;
};

const JobCard = ({ job }) => {
  const [isBookmarked, setIsBookmarked] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    return saved.some(s => s.id === job.id);
  });

  const truncateDescription = (str) => {
    if (!str) return 'Description not available.';
    return str.length > 110 ? str.substring(0, 110) + '…' : str;
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    if (isBookmarked) {
      localStorage.setItem('savedJobs', JSON.stringify(savedJobs.filter(s => s.id !== job.id)));
    } else {
      savedJobs.push(job);
      localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    }
    setIsBookmarked(!isBookmarked);
  };

  const salary = formatSalary(job.salary_min, job.salary_max);
  const initial = (job.company_name || '?').charAt(0).toUpperCase();
  const logoColor = getCompanyColor(job.company_name);

  return (
    <div className="job-card">
      {/* Header */}
      <div className="job-card-header">
        <div className="company-logo-placeholder" style={{ background: logoColor }}>
          {initial}
        </div>
        <div className="job-title-section">
          <h3 className="job-title" title={job.title}>{job.title}</h3>
          <p className="company-name">{job.company_name || 'Company'}</p>
        </div>
        {salary && <span className="salary-badge">{salary}</span>}
      </div>

      {/* Body */}
      <div className="job-card-body">
        <p className="job-description">{truncateDescription(job.description)}</p>
        <div className="job-tags">
          {job.location && (
            <span className="tag tag-location">📍 {job.location}</span>
          )}
          {job.job_type && (
            <span className="tag tag-type">💼 {getJobTypeLabel(job.job_type)}</span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="job-card-footer">
        <span className="posted-date">
          {job.recruiter ? '🏢 Local' : '🌐 Live'}
        </span>
        <div className="job-actions">
          <button
            onClick={handleBookmark}
            className={`bookmark-btn${isBookmarked ? ' bookmarked' : ''}`}
            title={isBookmarked ? 'Remove from saved' : 'Save job'}
            aria-label={isBookmarked ? 'Remove from saved jobs' : 'Save this job'}
          >
            {isBookmarked ? '❤️' : '🤍'}
          </button>

          {job.apply_link ? (
            <a href={job.apply_link} target="_blank" rel="noreferrer" className="view-btn">
              Apply Now →
            </a>
          ) : (
            <Link to={`/job/${job.id}`} className="view-btn">
              View Details →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
