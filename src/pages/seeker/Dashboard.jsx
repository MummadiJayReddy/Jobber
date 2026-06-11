import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import StatsCard from '../../components/ui/StatsCard';
import ProfileCompletionMeter from '../../components/ui/ProfileCompletionMeter';
import JobCard from '../../components/ui/JobCard';
import StatusBadge from '../../components/common/StatusBadge';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { mockJobs, mockApplications } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';

const SeekerDashboard = () => {
  const { profile } = useAuth();
  const [applications, setApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      // Use mock applications for this user
      setApplications(mockApplications.slice(0, 3));

      // Get recommended jobs
      setRecommendedJobs(mockJobs.slice(0, 3));

      // Calculate stats
      const statsData = {
        total: mockApplications.length,
        pending: mockApplications.filter((a) => a.status === 'pending').length,
        shortlisted: mockApplications.filter((a) => a.status === 'shortlisted').length,
        rejected: mockApplications.filter((a) => a.status === 'rejected').length,
        underReview: mockApplications.filter((a) => a.status === 'under_review').length,
      };
      setStats(statsData);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center bg-background">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <h1 className="font-playfair text-2xl font-bold text-primary-500">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'Job Seeker'}!
          </h1>
          <p className="text-text-muted mt-1">
            Track your job applications and discover new opportunities
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Total Applications"
              value={stats?.total || 0}
              icon={Briefcase}
              color="primary"
            />
            <StatsCard
              title="Pending"
              value={stats?.pending || 0}
              icon={Clock}
              color="accent"
            />
            <StatsCard
              title="Shortlisted"
              value={stats?.shortlisted || 0}
              icon={CheckCircle}
              color="green"
            />
            <StatsCard
              title="Under Review"
              value={stats?.underReview || 0}
              icon={Eye}
              color="primary"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Recent Applications */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-playfair text-xl font-semibold text-primary-500">
                    Recent Applications
                  </h2>
                  <Link
                    to="/dashboard/applications"
                    className="text-sm text-accent-500 hover:text-accent-600"
                  >
                    View All
                  </Link>
                </div>

                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <Briefcase className="w-12 h-12 text-text-muted mx-auto mb-4" />
                    <p className="text-text-muted mb-4">No applications yet</p>
                    <Link to="/jobs" className="btn-primary">
                      Browse Jobs
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-card"
                      >
                        <div>
                          <h3 className="font-medium text-text-primary">
                            {app.job?.title || 'Job Title'}
                          </h3>
                          <p className="text-sm text-text-muted">
                            {app.job?.company?.name || 'Company'} - {app.job?.city || 'Location'}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <StatusBadge status={app.status} size="sm" />
                          <span className="text-xs text-text-muted">
                            {formatRelativeTime(app.applied_at || app.created_at)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recommended Jobs */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-playfair text-xl font-semibold text-primary-500">
                    Recommended Jobs
                  </h2>
                  <Link
                    to="/jobs"
                    className="text-sm text-accent-500 hover:text-accent-600"
                  >
                    View All
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {recommendedJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Completion */}
              <ProfileCompletionMeter profile={profile} />

              {/* Quick Actions */}
              <div className="card">
                <h3 className="font-playfair text-lg font-semibold text-primary-500 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Link
                    to="/dashboard/profile"
                    className="block p-3 bg-gray-50 rounded-card hover:bg-gray-100 transition-colors"
                  >
                    <p className="font-medium text-text-primary">Update Profile</p>
                    <p className="text-sm text-text-muted">Keep your info current</p>
                  </Link>
                  <Link
                    to="/jobs"
                    className="block p-3 bg-gray-50 rounded-card hover:bg-gray-100 transition-colors"
                  >
                    <p className="font-medium text-text-primary">Search Jobs</p>
                    <p className="text-sm text-text-muted">Find new opportunities</p>
                  </Link>
                  <Link
                    to="/dashboard/applications"
                    className="block p-3 bg-gray-50 rounded-card hover:bg-gray-100 transition-colors"
                  >
                    <p className="font-medium text-text-primary">Track Applications</p>
                    <p className="text-sm text-text-muted">View your progress</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeekerDashboard;
