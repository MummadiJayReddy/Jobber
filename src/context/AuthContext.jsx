import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');

    if (token && userRole && userId) {
      setUser({
        id: userId,
        role: userRole,
        name: userName || 'User',
        token,
      });

      // Load mock profile based on role
      if (userRole === 'seeker') {
        setProfile(mockUsers.seeker);
      } else if (userRole === 'company') {
        setProfile(mockUsers.company);
      } else if (userRole === 'vendor') {
        setProfile(mockUsers.vendor);
      }
    }

    setLoading(false);
  }, []);

  // Mock login handler for job seekers
  const seekerLogin = async (credentials) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock validation - accept any credentials
    const mockUser = {
      id: 'seeker-1',
      role: 'seeker',
      name: credentials.email.split('@')[0],
      token: 'mock-jwt-token-' + Date.now(),
    };

    handleAuthSuccess(mockUser, mockUsers.seeker);
    toast.success('Welcome back!');
    return { user: mockUser };
  };

  // Mock login handler for companies
  const companyLogin = async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser = {
      id: 'company-1',
      role: 'company',
      name: 'TechCorp Inc.',
      token: 'mock-jwt-token-' + Date.now(),
    };

    handleAuthSuccess(mockUser, mockUsers.company);
    toast.success('Welcome back!');
    return { user: mockUser };
  };

  // Mock login handler for vendors
  const vendorLogin = async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser = {
      id: 'vendor-1',
      role: 'vendor',
      name: 'Talent Agency Pro',
      token: 'mock-jwt-token-' + Date.now(),
    };

    handleAuthSuccess(mockUser, mockUsers.vendor);
    toast.success('Welcome back!');
    return { user: mockUser };
  };

  // Mock registration handler for job seekers
  const register = async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockUser = {
      id: 'seeker-' + Date.now(),
      role: 'seeker',
      name: userData.get?.('full_name') || 'New User',
      token: 'mock-jwt-token-' + Date.now(),
    };

    const newProfile = {
      ...mockUsers.seeker,
      id: mockUser.id,
      full_name: userData.get?.('full_name') || 'New User',
      email: userData.get?.('email') || 'user@example.com',
    };

    handleAuthSuccess(mockUser, newProfile);
    toast.success('Account created successfully!');
    return { user: mockUser };
  };

  // Handle successful authentication
  const handleAuthSuccess = (userData, userProfile) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('userRole', userData.role);
    localStorage.setItem('userId', userData.id);
    localStorage.setItem('userName', userData.name);
    setUser(userData);
    setProfile(userProfile);
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    setUser(null);
    setProfile(null);
    toast.success('Logged out successfully');
  };

  // Check if user has specific role
  const hasRole = (requiredRoles) => {
    if (!user) return false;
    if (Array.isArray(requiredRoles)) {
      return requiredRoles.includes(user.role);
    }
    return user.role === requiredRoles;
  };

  // Check if authenticated
  const isAuthenticated = () => {
    return !!user && !!user.token;
  };

  // Update user info
  const updateUser = (updatedData) => {
    setUser((prev) => ({
      ...prev,
      ...updatedData,
    }));
    if (updatedData.name) {
      localStorage.setItem('userName', updatedData.name);
    }
  };

  // Update profile
  const updateProfile = (updatedProfile) => {
    setProfile((prev) => ({
      ...prev,
      ...updatedProfile,
    }));
  };

  const value = {
    user,
    profile,
    loading,
    seekerLogin,
    companyLogin,
    vendorLogin,
    register,
    logout,
    hasRole,
    isAuthenticated,
    updateUser,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
