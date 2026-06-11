import axiosInstance from './axiosInstance';

// Apply to a job (seeker)
export const applyToJob = async (applicationData) => {
  const response = await axiosInstance.post('/applications', applicationData);
  return response.data;
};

// Get seeker's applications
export const getMyApplications = async () => {
  const response = await axiosInstance.get('/applications/my');
  return response.data;
};

// Get all applicants for a company
export const getApplicants = async (filters = {}) => {
  const response = await axiosInstance.get('/applications/company', { params: filters });
  return response.data;
};

// Get applicants for specific job
export const getJobApplicants = async (jobId) => {
  const response = await axiosInstance.get(`/applications/job/${jobId}`);
  return response.data;
};

// Update application status (company: shortlist/reject/under review)
export const updateApplicationStatus = async (applicationId, status) => {
  const response = await axiosInstance.patch(`/applications/${applicationId}/status`, { status });
  return response.data;
};

// Get application details
export const getApplicationDetails = async (applicationId) => {
  const response = await axiosInstance.get(`/applications/${applicationId}`);
  return response.data;
};

// Check if seeker already applied to a job
export const checkApplied = async (jobId) => {
  const response = await axiosInstance.get(`/applications/check/${jobId}`);
  return response.data;
};

// Get application statistics (company dashboard)
export const getApplicationStats = async () => {
  const response = await axiosInstance.get('/applications/stats');
  return response.data;
};

// Withdraw application (seeker)
export const withdrawApplication = async (applicationId) => {
  const response = await axiosInstance.delete(`/applications/${applicationId}`);
  return response.data;
};
