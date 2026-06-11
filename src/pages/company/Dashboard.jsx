import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, CheckCircle, Plus, ArrowRight } from 'lucide-react';
import StatsCard from '../../components/ui/StatsCard';
import VendorBreakdownTable from '../../components/ui/VendorBreakdownTable';
import StatusBadge from '../../components/common/StatusBadge';
import Sidebar from '../../components/common/Sidebar';
import { mockCompanyJobs, mockApplications, mockVendors, mockActivityFeed } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';

const CompanyDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [activityFeed, setActivityFeed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setRecentJobs(mockCompanyJobs);
      setRecentApplicants(mockApplications);
      setVendors(mockVendors);
      setActivityFeed(mockActivityFeed);

      // Calculate stats
      const statsData = {
        jobs_posted: mockCompanyJobs.length,
        total_applicants: mockApplications.length,
        shortlisted: mockApplications.filter((a) => a.status === 'shortlisted').length,
        vendors: mockVendors.length,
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
            Company Dashboard
          </h1>
          <p className="text-text-muted mt-1">
            Manage your job postings and track applications
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Jobs Posted"
              value={stats?.jobs_posted || 0}
              icon={Briefcase}
              color="primary"
            />
            <StatsCard
              title="Total Applicants"
              value={stats?.total_applicants || 0}
              icon={Users}
              color="accent"
            />
            <StatsCard
              title="Shortlisted"
              value={stats?.shortlisted || 0}
              icon={CheckCircle}
              color="green"
            />
            <StatsCard
              title="Active Vendors"
              value={stats?.vendors || 0}
              icon={Users}
              color="primary"
            />
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Link to="/company/jobs/new" className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Post New Job
            </Link>
            <Link to="/company/applicants" className="btn-secondary flex items-center gap-2">
              View Applicants
            </Link>
            <Link to="/company/vendors" className="btn-secondary flex items-center gap-2">
              Manage Vendors
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Jobs */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair text-xl font-semibold text-primary-500">
                  Recent Jobs
                </h2>
                <Link
                  to="/company/jobs"
                  className="text-sm text-accent-500 hover:text-accent-600 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {recentJobs.length === 0 ? (
                <div className="text-center py-8">
                  <Briefcase className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted mb-4">No jobs posted yet</p>
                  <Link to="/company/jobs/new" className="btn-primary">
                    Post Your First Job
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div
                      key={job.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-card"
                    >
                      <div>
                        <h3 className="font-medium text-text-primary">{job.title}</h3>
                        <p className="text-sm text-text-muted">
                          {job.department || 'Department'} - {job.city || 'Location'}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <StatusBadge status={job.status || 'active'} size="sm" />
                        <span className="text-sm text-text-muted">
                          {job.applicants_count || 0} applicants
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Applicants */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair text-xl font-semibold text-primary-500">
                  Recent Applicants
                </h2>
                <Link
                  to="/company/applicants"
                  className="text-sm text-accent-500 hover:text-accent-600 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {recentApplicants.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted">No applicants yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentApplicants.slice(0, 5).map((applicant) => (
                    <div
                      key={applicant.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-card"
                    >
                      <div>
                        <h3 className="font-medium text-text-primary">
                          {applicant.candidate_name || applicant.seeker?.full_name || 'Candidate'}
                        </h3>
                        <p className="text-sm text-text-muted">
                          {applicant.job?.title || 'Job Title'}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <StatusBadge status={applicant.status} size="sm" />
                        <span className="text-xs text-text-muted">
                          {formatRelativeTime(applicant.applied_at || applicant.created_at)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Vendor Breakdown */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-playfair text-xl font-semibold text-primary-500">
                Vendor Performance
              </h2>
              <Link
                to="/company/vendors"
                className="text-sm text-accent-500 hover:text-accent-600 flex items-center gap-1"
              >
                Manage Vendors <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <VendorBreakdownTable vendors={vendors} />
          </div>

          {/* Activity Feed */}
          <div className="mt-8">
            <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-4">
              Recent Activity
            </h2>
            <div className="card">
              {activityFeed.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-4 border-b last:border-b-0"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    {activity.type === 'application' && <Briefcase className="w-5 h-5 text-primary-500" />}
                    {activity.type === 'status' && <CheckCircle className="w-5 h-5 text-primary-500" />}
                    {activity.type === 'job' && <Plus className="w-5 h-5 text-primary-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-text-primary">{activity.message}</p>
                    <p className="text-xs text-text-muted">
                      {formatRelativeTime(activity.timestamp)}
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

export default CompanyDashboard;
