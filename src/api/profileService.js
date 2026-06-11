import axiosInstance from './axiosInstance';

// Get current user's profile
export const getProfile = async () => {
  const response = await axiosInstance.get('/profile');
  return response.data;
};

// Update user's profile
export const updateProfile = async (profileData) => {
  const response = await axiosInstance.put('/profile', profileData);
  return response.data;
};

// Upload resume
export const uploadResume = async (formData) => {
  const response = await axiosInstance.post('/profile/resume', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Upload profile photo
export const uploadPhoto = async (formData) => {
  const response = await axiosInstance.post('/profile/photo', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Delete resume
export const deleteResume = async () => {
  const response = await axiosInstance.delete('/profile/resume');
  return response.data;
};

// Get profile completion percentage
export const getProfileCompletion = async () => {
  const response = await axiosInstance.get('/profile/completion');
  return response.data;
};

// Get profile by ID (public view)
export const getProfileById = async (userId) => {
  const response = await axiosInstance.get(`/profile/${userId}`);
  return response.data;
};

// Update profile skills
export const updateSkills = async (skills) => {
  const response = await axiosInstance.put('/profile/skills', { skills });
  return response.data;
};

// Add education entry
export const addEducation = async (educationData) => {
  const response = await axiosInstance.post('/profile/education', educationData);
  return response.data;
};

// Update education entry
export const updateEducation = async (educationId, educationData) => {
  const response = await axiosInstance.put(`/profile/education/${educationId}`, educationData);
  return response.data;
};

// Delete education entry
export const deleteEducation = async (educationId) => {
  const response = await axiosInstance.delete(`/profile/education/${educationId}`);
  return response.data;
};
