// IdeasList Page
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import jobsService from '../services/jobsService';
import '../styles/jobslist.css';

const IdeasList = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [votingState, setVotingState] = useState({});
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newIdea, setNewIdea] = useState({
    title: '',
    description: '',
    category: 'other',
    target_market: '',
    problem_statement: '',
    solution: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadIdeas = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await jobsService.getIdeas();
      setIdeas(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || 'Failed to fetch ideas');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadIdeas();
  }, []);

  const handleVote = async (ideaId, voteValue) => {
    if (!isLoggedIn) {
      setError('Login to vote on ideas.');
      return;
    }
    setVotingState((prev) => ({ ...prev, [ideaId]: true }));
    setError(null);

    try {
      await jobsService.voteIdea(ideaId, voteValue);
      // Update the local state immediately for better UX
      setIdeas(prevIdeas =>
        prevIdeas.map(idea =>
          idea.id === ideaId
            ? { ...idea, total_votes: (idea.total_votes || 0) + voteValue }
            : idea
        )
      );
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || 'Unable to submit vote');
    } finally {
      setVotingState((prev) => ({ ...prev, [ideaId]: false }));
    }
  };

  const handleNewIdeaChange = (e) => {
    const { name, value } = e.target;
    setNewIdea((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitIdea = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setError('Login to submit ideas.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const createdIdea = await jobsService.submitIdea(newIdea);
      setIdeas(prev => [createdIdea, ...prev]);
      setNewIdea({
        title: '',
        description: '',
        category: 'other',
        target_market: '',
        problem_statement: '',
        solution: '',
      });
      setShowSubmitForm(false);
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || 'Failed to submit idea');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="jobs-list-container">
      <div className="jobs-header">
        <h1>Startup Ideas</h1>
        <p>Explore community ideas and vote for the ones you love.</p>
        {isLoggedIn && (
          <button
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="filter-btn search-btn"
          >
            {showSubmitForm ? 'Cancel' : '+ Submit New Idea'}
          </button>
        )}
      </div>

      {showSubmitForm && (
        <div className="submit-idea-form">
          <h3>Submit Your Startup Idea</h3>
          <form onSubmit={handleSubmitIdea}>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                name="title"
                value={newIdea.title}
                onChange={handleNewIdeaChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={newIdea.description}
                onChange={handleNewIdeaChange}
                required
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={newIdea.category}
                onChange={handleNewIdeaChange}
              >
                <option value="fintech">FinTech</option>
                <option value="edtech">EdTech</option>
                <option value="healthtech">HealthTech</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="saas">SaaS</option>
                <option value="aiml">AI/ML</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Target Market</label>
              <input
                type="text"
                name="target_market"
                value={newIdea.target_market}
                onChange={handleNewIdeaChange}
                placeholder="e.g. Young professionals, Students"
              />
            </div>
            <div className="form-group">
              <label>Problem Statement</label>
              <textarea
                name="problem_statement"
                value={newIdea.problem_statement}
                onChange={handleNewIdeaChange}
                rows={2}
                placeholder="What problem does this solve?"
              />
            </div>
            <div className="form-group">
              <label>Solution</label>
              <textarea
                name="solution"
                value={newIdea.solution}
                onChange={handleNewIdeaChange}
                rows={2}
                placeholder="How does it solve the problem?"
              />
            </div>
            <button type="submit" className="filter-btn search-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Idea'}
            </button>
          </form>
        </div>
      )}

      <div className="jobs-main">
        {isLoading && <div className="loading">Loading ideas...</div>}
        {error && <div className="error-message">{error}</div>}
        {!isLoading && ideas.length === 0 && (
          <div className="no-jobs">
            <p>No ideas found yet. Be the first to submit one!</p>
          </div>
        )}

        <div className="jobs-grid">
          {ideas.map((idea) => (
            <div key={idea.id} className="job-card">
              <h3>{idea.title}</h3>
              <p>{idea.description}</p>
              <div className="job-meta">
                <span>Votes: {idea.total_votes ?? 0}</span>
                <span>Category: {idea.category || 'General'}</span>
              </div>
              <div className="job-actions">
                <button
                  className="filter-btn search-btn"
                  onClick={() => handleVote(idea.id, 1)}
                  disabled={votingState[idea.id]}
                >
                  👍 Upvote
                </button>
                <button
                  className="filter-btn reset-btn"
                  onClick={() => handleVote(idea.id, -1)}
                  disabled={votingState[idea.id]}
                >
                  👎 Downvote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IdeasList;
