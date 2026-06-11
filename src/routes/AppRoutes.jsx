import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Jobs from '../pages/public/Jobs';
import JobDetail from '../pages/public/JobDetail';
import Contact from '../pages/public/Contact';
import Register from '../pages/public/Register';

// Auth Pages
import SeekerLogin from '../pages/auth/SeekerLogin';
import CompanyLogin from '../pages/auth/CompanyLogin';
import VendorLogin from '../pages/auth/VendorLogin';

// Seeker Pages
import SeekerDashboard from '../pages/seeker/Dashboard';
import SeekerProfile from '../pages/seeker/Profile';
import SeekerApplications from '../pages/seeker/Applications';

// Company Pages
import CompanyDashboard from '../pages/company/Dashboard';
import PostJob from '../pages/company/PostJob';
import JobsList from '../pages/company/JobsList';
import Applicants from '../pages/company/Applicants';
import Vendors from '../pages/company/Vendors';

// Vendor Pages
import VendorDashboard from '../pages/vendor/Dashboard';
import SubmitCandidate from '../pages/vendor/SubmitCandidate';
import MySubmissions from '../pages/vendor/MySubmissions';
import AddVendor from '../pages/vendor/AddVendor';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/register" element={<Register />} />

      {/* Auth Routes */}
      <Route path="/login" element={<SeekerLogin />} />
      <Route path="/company/login" element={<CompanyLogin />} />
      <Route path="/vendor/login" element={<VendorLogin />} />

      {/* Seeker Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['seeker']}>
            <SeekerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute allowedRoles={['seeker']}>
            <SeekerProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/applications"
        element={
          <ProtectedRoute allowedRoles={['seeker']}>
            <SeekerApplications />
          </ProtectedRoute>
        }
      />

      {/* Company Protected Routes */}
      <Route
        path="/company/dashboard"
        element={
          <ProtectedRoute allowedRoles={['company']}>
            <CompanyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/jobs"
        element={
          <ProtectedRoute allowedRoles={['company']}>
            <JobsList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/jobs/new"
        element={
          <ProtectedRoute allowedRoles={['company']}>
            <PostJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/applicants"
        element={
          <ProtectedRoute allowedRoles={['company']}>
            <Applicants />
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/vendors"
        element={
          <ProtectedRoute allowedRoles={['company']}>
            <Vendors />
          </ProtectedRoute>
        }
      />

      {/* Vendor Protected Routes */}
      <Route
        path="/vendor/dashboard"
        element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <VendorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/submit"
        element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <SubmitCandidate />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/submissions"
        element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <MySubmissions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/add-vendor"
        element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <AddVendor />
          </ProtectedRoute>
        }
      />

      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
