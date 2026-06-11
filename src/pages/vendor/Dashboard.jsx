import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, ClipboardList, Users, CheckCircle, TrendingUp, Plus } from 'lucide-react';
import StatsCard from '../../components/ui/StatsCard';
import StatusBadge from '../../components/common/StatusBadge';
import Sidebar from '../../components/common/Sidebar';
import { mockVendorSubmissions, mockJobs, mockVendors } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';

const VendorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [jobOpenings, setJobOpenings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      // Calculate stats from submissions
      const statsData = {
        total_submissions: mockVendorSubmissions.length,
        pending: mockVendorSubmissions.filter((s) => s.status === 'pending').length,
        shortlisted: mockVendorSubmissions.filter((s) => s.status === 'shortlisted').length,
        rejected: mockVendorSubmissions.filter((s) => s.status === 'rejected').length,
        success_rate: Math.round(
          (mockVendorSubmissions.filter((s) => s.status === 'shortlisted').length /
            mockVendorSubmissions.length) *
            100
        ) || 0,
      };
      setStats(statsData);
      setSubmissions(mockVendorSubmissions);
      setJobOpenings(mockJobs);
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
            Vendor Dashboard
          </h1>
          <p className="text-text-muted mt-1">
            Submit candidates and track your placements
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Total Submissions"
              value={stats?.total_submissions || 0}
              icon={Upload}
              color="primary"
            />
            <StatsCard
              title="Pending"
              value={stats?.pending || 0}
              icon={ClipboardList}
              color="accent"
            />
            <StatsCard
              title="Shortlisted"
              value={stats?.shortlisted || 0}
              icon={CheckCircle}
              color="green"
            />
            <StatsCard
              title="Success Rate"
              value={`${stats?.success_rate || 0}%`}
              icon={TrendingUp}
              color="primary"
            />
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Link to="/vendor/submit" className="btn-accent flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Submit Candidate
            </Link>
            <Link to="/vendor/submissions" className="btn-secondary flex items-center gap-2">
              View Submissions
            </Link>
            <Link to="/vendor/add-vendor" className="btn-secondary flex items-center gap-2">
              <Users className="w-4 h-4" />
              Add Sub-Vendor
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Submissions */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair text-xl font-semibold text-primary-500">
                  Recent Submissions
                </h2>
                <Link
                  to="/vendor/submissions"
                  className="text-sm text-accent-500 hover:text-accent-600"
                >
                  View All
                </Link>
              </div>

              {submissions.length === 0 ? (
                <div className="text-center py-8">
                  <Upload className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted mb-4">No submissions yet</p>
                  <Link to="/vendor/submit" className="btn-primary">
                    Submit Your First Candidate
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-card"
                    >
                      <div>
                        <h3 className="font-medium text-text-primary">
                          {sub.candidate_name}
                        </h3>
                        <p className="text-sm text-text-muted">
                          {sub.job?.title || 'Job Title'}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <StatusBadge status={sub.status} size="sm" />
                        <span className="text-xs text-text-muted">
                          {formatRelativeTime(sub.created_at)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Available Job Openings */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair text-xl font-semibold text-primary-500">
                  Available Job Openings
                </h2>
                <span className="text-sm text-text-muted">
                  {jobOpenings.length} openings
                </span>
              </div>

              {jobOpenings.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-text-muted">No open positions available</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {jobOpenings.slice(0, 5).map((job) => (
                    <div
                      key={job.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-card"
                    >
                      <div>
                        <h3 className="font-medium text-text-primary">
                          {job.title}
                        </h3>
                        <p className="text-sm text-text-muted">
                          {job.department} - {job.city}
                        </p>
                      </div>
                      <Link
                        to={`/vendor/submit?job=${job.id}`}
                        className="btn-primary text-sm"
                      >
                        Submit
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sub-Vendors */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-playfair text-xl font-semibold text-primary-500">
                My Sub-Vendors
              </h2>
              <Link
                to="/vendor/add-vendor"
                className="text-sm text-accent-500 hover:text-accent-600 flex items-center gap-1"
              >
                Add Sub-Vendor <Plus className="w-4 h-4" />
              </Link>
            </div>
            <div className="card">
              {mockVendors.slice(0, 2).map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex items-center justify-between p-4 border-b last:border-b-0"
                >
                  <div>
                    <p className="font-medium text-text-primary">{vendor.name}</p>
                    <p className="text-sm text-text-muted">{vendor.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary-500">
                      {vendor.submissions} submissions
                    </p>
                    <p className="text-xs text-green-600">
                      {vendor.shortlisted} shortlisted
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
