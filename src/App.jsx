import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import AppRoutes from './routes/AppRoutes';

const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard') ||
                       location.pathname.startsWith('/company') ||
                       location.pathname.startsWith('/vendor');

  return (
    <div className="font-inter">
      {/* Public navbar only shows on non-dashboard pages */}
      {!isDashboard && <Navbar />}

      {/* Main content */}
      <AppRoutes />

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1B2B4B',
            color: '#fff',
            borderRadius: '6px',
          },
          success: {
            iconTheme: {
              primary: '#C8972A',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
