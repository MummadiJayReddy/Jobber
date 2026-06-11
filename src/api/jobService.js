import axiosInstance from './axiosInstance';

// Get all jobs with optional filters
export const getJobs = async (params = {}) => {
  const response = await axiosInstance.get('/jobs', { params });
  return response.data;
};

// Get single job by ID
export const getJobById = async (jobId) => {
  const response = await axiosInstance.get(`/jobs/${jobId}`);
  return response.data;
};

// Create new job (company only)
export const postJob = async (jobData) => {
  const response = await axiosInstance.post('/jobs', jobData);
  return response.data;
};

// Update existing job (company only)
export const updateJob = async (jobId, jobData) => {
  const response = await axiosInstance.put(`/jobs/${jobId}`, jobData);
  return response.data;
};

// Delete job (company only)
export const deleteJob = async (jobId) => {
  const response = await axiosInstance.delete(`/jobs/${jobId}`);
  return response.data;
};

// Get company's posted jobs
export const getCompanyJobs = async () => {
  const response = await axiosInstance.get('/jobs/company');
  return response.data;
};

// Get recommended jobs for seeker
export const getRecommendedJobs = async () => {
  const response = await axiosInstance.get('/jobs/recommended');
  return response.data;
};

// Get featured jobs for homepage
export const getFeaturedJobs = async (limit = 6) => {
  const response = await axiosInstance.get('/jobs/featured', { params: { limit } });
  return response.data;
};

// Search jobs
export const searchJobs = async (query, filters = {}) => {
  const response = await axiosInstance.get('/jobs/search', {
    params: { query, ...filters },
  });
  return response.data;
};

// Get job statistics (company dashboard)
export const getJobStats = async () => {
  const response = await axiosInstance.get('/jobs/stats');
  return response.data;
};
