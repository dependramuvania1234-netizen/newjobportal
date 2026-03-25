// Jobs List Page
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobsStart, fetchJobsSuccess, fetchJobsFailure } from '../redux/slices/jobsSlice';
import jobsService from '../services/jobsService';
import JobCard from '../components/JobCard';
import '../styles/jobslist.css';

const JobsList = () => {
  const dispatch = useDispatch();
  const { jobs, isLoading, error, pagination } = useSelector((state) => state.jobs);
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const [filters, setFilters] = useState({
    search: '',
    job_type: '',
    location: '',
    salary_min: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [showRecommendations, setShowRecommendations] = useState(false);

  useEffect(() => {
    loadJobs(currentPage);
    if (isLoggedIn && user?.skills) {
      loadRecommendations();
    }
  }, [isLoggedIn, user]);

  const loadJobs = async (page = 1) => {
    dispatch(fetchJobsStart());
    try {
      const response = await jobsService.getAllJobs(page, filters);
      dispatch(fetchJobsSuccess(response));
    } catch (err) {
      dispatch(fetchJobsFailure(err.message || 'Failed to load jobs'));
    }
  };

  const loadRecommendations = async () => {
    try {
      const localJobsResponse = await jobsService.getLocalJobs(1, {});
      const userSkills = user?.skills?.toLowerCase().split(',').map(s => s.trim()) || [];
      const recommendations = localJobsResponse.filter(job => {
        const jobSkills = job.skills_required?.toLowerCase() || '';
        return userSkills.some(skill => jobSkills.includes(skill.toLowerCase()));
      }).slice(0, 3);
      setRecommendedJobs(recommendations);
      setShowRecommendations(recommendations.length > 0);
    } catch (err) {
      console.error('Failed to load recommendations:', err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    loadJobs(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    loadJobs(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setFilters({ search: '', job_type: '', location: '', salary_min: '' });
    setCurrentPage(1);
  };

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">🇮🇳 India's #1 Job Portal</div>
            <h1 className="hero-title">
              Find Your Dream Job<br />
              <span>in India</span>
            </h1>
            <p className="hero-subtitle">
              Connect with top companies across India. Discover thousands of opportunities tailored to your skills and experience.
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{pagination.total_jobs > 0 ? `${pagination.total_jobs}+` : '10K+'}</strong>
                <span>Live Jobs</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>500+</strong>
                <span>Companies</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>50K+</strong>
                <span>Candidates</span>
              </div>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="hero-floating-card">
              <div className="hero-card-icon">💼</div>
              <div className="hero-card-text">
                <p>Senior React Developer</p>
                <span>₹25L – ₹45L • Bangalore</span>
              </div>
            </div>
            <div className="hero-floating-card">
              <div className="hero-card-icon">🚀</div>
              <div className="hero-card-text">
                <p>Data Scientist</p>
                <span>₹18L – ₹32L • Mumbai</span>
              </div>
            </div>
            <div className="hero-floating-card">
              <div className="hero-card-icon">🎨</div>
              <div className="hero-card-text">
                <p>UI/UX Designer</p>
                <span>₹12L – ₹22L • Remote</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <div className="jobs-list-container">
        <div className="jobs-content">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-sidebar-title">
              🔍 Filter Jobs
            </div>
            <form onSubmit={handleSearch} className="filters-form">
              <div className="filter-group">
                <label className="filter-label">Search</label>
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Job title, company..."
                  className="filter-input"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Job Type</label>
                <select
                  name="job_type"
                  value={filters.job_type}
                  onChange={handleFilterChange}
                  className="filter-input"
                >
                  <option value="">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="City or State"
                  className="filter-input"
                />
              </div>

              <div className="filter-group">
                <label className="filter-label">Min. Salary</label>
                <input
                  type="number"
                  name="salary_min"
                  value={filters.salary_min}
                  onChange={handleFilterChange}
                  placeholder="In LPA"
                  className="filter-input"
                />
              </div>

              <div className="filter-actions">
                <button type="submit" className="filter-btn search-btn">🔍 Search</button>
                <button type="button" onClick={handleReset} className="filter-btn reset-btn">Reset</button>
              </div>
            </form>
          </aside>

          {/* Jobs Main */}
          <main className="jobs-main">
            {isLoading && <div className="loading"></div>}
            {error && <div className="error-message">{error}</div>}

            {!isLoading && !error && jobs.length === 0 && (
              <div className="no-jobs">
                <p>No jobs found. Try adjusting your filters.</p>
              </div>
            )}

            {/* Recommendations */}
            {showRecommendations && recommendedJobs.length > 0 && (
              <section className="recommendations-section">
                <h2>🎯 Recommended for You</h2>
                <p>Based on your skills: <strong>{user?.skills}</strong></p>
                <div className="jobs-grid recommendations-grid">
                  {recommendedJobs.map((job) => (
                    <JobCard key={`rec-${job.id}`} job={job} />
                  ))}
                </div>
              </section>
            )}

            <div className="jobs-grid">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {/* Pagination */}
            {!isLoading && pagination.total_pages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="page-btn"
                >
                  ← Previous
                </button>
                <div className="page-info">
                  Page {currentPage} of {pagination.total_pages}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === pagination.total_pages}
                  className="page-btn"
                >
                  Next →
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default JobsList;
