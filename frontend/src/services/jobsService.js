import apiClient from './api';

const jobsService = {
  // Get all jobs with pagination and filters (Live jobs from RapidAPI)
  getAllJobs: async (page = 1, filters = {}) => {
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.location) params.location = filters.location;
      if (filters.job_type) params.job_type = filters.job_type;

      const response = await apiClient.get('/live-jobs/', { params });
      // Convert array response to paginated format for consistency
      return {
        count: response.data.length,
        next: null,
        previous: null,
        results: response.data
      };
    } catch (error) {
      console.error("Live Jobs API Error:", error);
      throw error;
    }
  },

  // Get local jobs (from database)
  getLocalJobs: async (page = 1, filters = {}) => {
    try {
      const params = { page };
      if (filters.search) params.search = filters.search;
      if (filters.location) params.location = filters.location;

      const response = await apiClient.get('/jobs/', { params });
      return response.data.results || [];
    } catch (error) {
      console.error("Local Jobs API Error:", error);
      throw error;
    }
  },

  // View Detail ke liye
  getJobById: async (jobId) => {
    try {
      const response = await apiClient.get(`/jobs/${jobId}/`);
      return response.data;
    } catch (error) {
      console.error("Job Detail API Error:", error);
      throw error;
    }
  },

  // Apply for a job
  applyForJob: async (applicationData) => {
    const response = await apiClient.post('/applications/', applicationData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get user's applications
  getMyApplications: async () => {
    const response = await apiClient.get('/applications/my_applications/');
    return response.data;
  },

  // Get startup ideas
  getIdeas: async () => {
    try {
      const response = await apiClient.get('/ideas/');
      return response.data.results || [];
    } catch (error) {
      console.error("Ideas API Error:", error);
      throw error;
    }
  },

  // Submit new idea
  submitIdea: async (ideaData) => {
    try {
      const response = await apiClient.post('/ideas/', ideaData);
      return response.data;
    } catch (error) {
      console.error("Submit Idea API Error:", error);
      throw error;
    }
  },

  // Vote on idea
  voteIdea: async (ideaId, voteValue) => {
    try {
      const response = await apiClient.post(`/ideas/${ideaId}/vote/`, {
        vote: voteValue
      });
      return response.data;
    } catch (error) {
      console.error("Vote Idea API Error:", error);
      throw error;
    }
  },

  // Post a new job (Recruiter)
  postJob: async (jobData) => {
    try {
      const response = await apiClient.post('/jobs/', jobData);
      return response.data;
    } catch (error) {
      console.error("Post Job API Error:", error);
      throw error;
    }
  },

  // Get recruiter's posted jobs
  getMyPostedJobs: async () => {
    try {
      const response = await apiClient.get('/jobs/my_jobs/');
      return response.data.results || response.data || [];
    } catch (error) {
      console.error("My Posted Jobs API Error:", error);
      throw error;
    }
  },

  searchJobs: async (query) => jobsService.getAllJobs(1, { search: query }),
  filterJobs: async (filters) => jobsService.getAllJobs(1, filters),
};

export default jobsService;