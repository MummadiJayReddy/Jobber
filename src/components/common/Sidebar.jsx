import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  Users,
  Building2,
  Plus,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Upload,
  ClipboardList,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Menu items based on user role
  const getMenuItems = () => {
    switch (user?.role) {
      case 'seeker':
        return [
          { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/dashboard/profile', icon: User, label: 'My Profile' },
          { to: '/dashboard/applications', icon: FileText, label: 'Applications' },
        ];
      case 'company':
        return [
          { to: '/company/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/company/jobs', icon: Briefcase, label: 'Jobs' },
          { to: '/company/jobs/new', icon: Plus, label: 'Post Job' },
          { to: '/company/applicants', icon: Users, label: 'Applicants' },
          { to: '/company/vendors', icon: Building2, label: 'Vendors' },
        ];
      case 'vendor':
        return [
          { to: '/vendor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/vendor/submit', icon: Upload, label: 'Submit Candidate' },
          { to: '/vendor/submissions', icon: ClipboardList, label: 'My Submissions' },
          { to: '/vendor/add-vendor', icon: UserPlus, label: 'Add Sub-Vendor' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'seeker':
        return 'Job Seeker';
      case 'company':
        return 'Company';
      case 'vendor':
        return 'Vendor';
      default:
        return '';
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-primary-500 text-white transition-all duration-300 z-40 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-primary-400">
        <NavLink to="/" className="flex items-center gap-2">
          <Briefcase className="w-8 h-8 text-accent-500" />
          {!isCollapsed && (
            <span className="font-playfair text-xl font-bold">JOBBER</span>
          )}
        </NavLink>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-primary-400">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <p className="font-medium truncate">{user?.name || 'User'}</p>
              <p className="text-sm text-primary-200 truncate">{getRoleLabel()}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-card transition-all duration-200 ${
                isActive
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-primary-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-primary-400">
        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-card text-primary-100 hover:bg-white/10 hover:text-white transition-all duration-200 mb-2"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span>Collapse</span>
            </>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-card text-primary-100 hover:bg-red-500/20 hover:text-white transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
