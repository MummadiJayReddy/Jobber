import axiosInstance from './axiosInstance';

// Job Seeker authentication
export const seekerLogin = async (credentials) => {
  const response = await axiosInstance.post('/auth/seeker/login', credentials);
  return response.data;
};

export const seekerRegister = async (userData) => {
  const response = await axiosInstance.post('/auth/seeker/register', userData);
  return response.data;
};

// Company authentication
export const companyLogin = async (credentials) => {
  const response = await axiosInstance.post('/auth/company/login', credentials);
  return response.data;
};

export const companyRegister = async (companyData) => {
  const response = await axiosInstance.post('/auth/company/register', companyData);
  return response.data;
};

// Vendor authentication
export const vendorLogin = async (credentials) => {
  const response = await axiosInstance.post('/auth/vendor/login', credentials);
  return response.data;
};

// Logout - clear local storage and optionally call backend
export const logout = async () => {
  try {
    await axiosInstance.post('/auth/logout');
  } catch (error) {
    // Ignore error - just clear local storage anyway
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
  }
};

// Validate current token
export const validateToken = async () => {
  const response = await axiosInstance.get('/auth/validate');
  return response.data;
};

// Request password reset
export const requestPasswordReset = async (email) => {
  const response = await axiosInstance.post('/auth/password-reset', { email });
  return response.data;
};

// Reset password with token
export const resetPassword = async (token, newPassword) => {
  const response = await axiosInstance.post('/auth/password-reset/confirm', {
    token,
    newPassword,
  });
  return response.data;
};
