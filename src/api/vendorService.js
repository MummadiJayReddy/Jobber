import axiosInstance from './axiosInstance';

// Get all vendors for a company
export const getVendors = async () => {
  const response = await axiosInstance.get('/vendors');
  return response.data;
};

// Add new vendor (company)
export const addVendor = async (vendorData) => {
  const response = await axiosInstance.post('/vendors', vendorData);
  return response.data;
};

// Get vendor breakdown with submission stats
export const getVendorBreakdown = async () => {
  const response = await axiosInstance.get('/vendors/breakdown');
  return response.data;
};

// Remove vendor (company)
export const removeVendor = async (vendorId) => {
  const response = await axiosInstance.delete(`/vendors/${vendorId}`);
  return response.data;
};

// Submit candidate profile (vendor)
export const submitCandidate = async (candidateData) => {
  const response = await axiosInstance.post('/vendors/submit', candidateData);
  return response.data;
};

// Get vendor's submissions
export const getVendorSubmissions = async () => {
  const response = await axiosInstance.get('/vendors/submissions');
  return response.data;
};

// Get vendor dashboard stats
export const getVendorStats = async () => {
  const response = await axiosInstance.get('/vendors/stats');
  return response.data;
};

// Get available job openings for vendor
export const getVendorJobOpenings = async () => {
  const response = await axiosInstance.get('/vendors/jobs');
  return response.data;
};

// Add sub-vendor (vendor)
export const addSubVendor = async (subVendorData) => {
  const response = await axiosInstance.post('/vendors/sub-vendor', subVendorData);
  return response.data;
};

// Get sub-vendors list
export const getSubVendors = async () => {
  const response = await axiosInstance.get('/vendors/sub-vendors');
  return response.data;
};

// Get vendor details
export const getVendorDetails = async (vendorId) => {
  const response = await axiosInstance.get(`/vendors/${vendorId}`);
  return response.data;
};
