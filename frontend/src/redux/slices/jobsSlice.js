// Redux Jobs Slice
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
  selectedJob: null,
  isLoading: false,
  error: null,
  pagination: {
    current_page: 1,
    total_pages: 1,
    total_jobs: 0,
    page_size: 10,
  },
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    // Fetch jobs
    fetchJobsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchJobsSuccess: (state, action) => {
      state.isLoading = false;
      state.jobs = action.payload.results || action.payload;
      if (action.payload.pagination) {
        state.pagination = action.payload.pagination;
      }
      state.error = null;
    },
    fetchJobsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch single job
    fetchJobStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchJobSuccess: (state, action) => {
      state.isLoading = false;
      state.selectedJob = action.payload;
      state.error = null;
    },
    fetchJobFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Clear selected job
    clearSelectedJob: (state) => {
      state.selectedJob = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchJobsStart,
  fetchJobsSuccess,
  fetchJobsFailure,
  fetchJobStart,
  fetchJobSuccess,
  fetchJobFailure,
  clearSelectedJob,
  clearError,
} = jobsSlice.actions;

export default jobsSlice.reducer;
