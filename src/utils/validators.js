// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (supports international formats)
export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
};

// Password strength validation (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
export const isStrongPassword = (password) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

// URL validation
export const isValidUrl = (url) => {
  if (!url) return true; // Optional URLs are valid
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// LinkedIn URL validation
export const isValidLinkedInUrl = (url) => {
  if (!url) return true;
  const linkedInRegex = /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/;
  return linkedInRegex.test(url);
};

// Required field validation
export const isRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value !== null && value !== undefined;
};

// Min length validation
export const minLength = (value, min) => {
  if (!value) return false;
  return value.length >= min;
};

// Max length validation
export const maxLength = (value, max) => {
  if (!value) return true;
  return value.length <= max;
};

// Numeric range validation
export const isInRange = (value, min, max) => {
  const num = Number(value);
  return !isNaN(num) && num >= min && num <= max;
};

// Date validation (not in past)
export const isFutureDate = (date) => {
  const inputDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return inputDate >= today;
};

// Date validation (must be past)
export const isPastDate = (date) => {
  const inputDate = new Date(date);
  const today = new Date();
  return inputDate < today;
};

// Age validation (18+)
export const isAdult = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1 >= 18;
  }
  return age >= 18;
};

// File size validation (in MB)
export const isValidFileSize = (file, maxSizeMB) => {
  if (!file) return true;
  return file.size <= maxSizeMB * 1024 * 1024;
};

// File type validation
export const isValidFileType = (file, allowedTypes) => {
  if (!file) return true;
  return allowedTypes.includes(file.type);
};

// PDF validation
export const isPDF = (file) => {
  if (!file) return true;
  return file.type === 'application/pdf';
};

// Image validation
export const isImage = (file) => {
  if (!file) return true;
  const imageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  return imageTypes.includes(file.type);
};

// Salary validation
export const isValidSalary = (min, max) => {
  if (!min && !max) return true;
  if (min && max) {
    return Number(max) >= Number(min);
  }
  return true;
};

// Year validation (education)
export const isValidGraduationYear = (year) => {
  const currentYear = new Date().getFullYear();
  const inputYear = Number(year);
  return inputYear >= 1950 && inputYear <= currentYear + 10;
};
