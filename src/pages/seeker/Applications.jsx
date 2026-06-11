import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Sidebar from '../../components/common/Sidebar';
import { mockApplications } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setApplications(mockApplications);
      setLoading(false);
    }, 500);
  }, []);

  const handleWithdraw = (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) {
      return;
    }
    setApplications(applications.filter((a) => a.id !== applicationId));
  };

  const filteredApplications = applications.filter((app) => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const columns = [
    {
      key: 'job',
      label: 'Job',
      sortable: true,
      render: (value, row) => (
        <div>
          <Link
            to={`/jobs/${row.job_id || row.job?.id}`}
            className="font-medium text-primary-500 hover:text-primary-600"
          >
            {row.job?.title || 'Job Title'}
          </Link>
          <p className="text-sm text-text-muted">
            {row.job?.company?.name || 'Company'}
          </p>
        </div>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      render: (value, row) => (
        <span className="text-text-muted">{row.job?.city || 'N/A'}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value} />,
    },
    {
      key: 'applied_at',
      label: 'Applied',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-text-muted">
          {formatRelativeTime(value)}
        </span>
      ),
    },
    {
      key: 'expected_salary',
      label: 'Expected Salary',
      render: (value) => (
        <span className="text-text-muted">
          {value ? `$${Number(value).toLocaleString()}` : 'N/A'}
        </span>
      ),
    },
  ];

  const actions = [
    {
      key: 'view',
      label: 'View Job',
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      key: 'withdraw',
      label: 'Withdraw',
      icon: <Briefcase className="w-4 h-4" />,
      variant: 'danger',
    },
  ];

  const handleAction = (action, row) => {
    switch (action) {
      case 'view':
        window.open(`/jobs/${row.job_id || row.job?.id}`, '_blank');
        break;
      case 'withdraw':
        handleWithdraw(row.id);
        break;
      default:
        break;
    }
  };

  const statusCounts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
    under_review: applications.filter((a) => a.status === 'under_review').length,
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <h1 className="font-playfair text-2xl font-bold text-primary-500">
            My Applications
          </h1>
          <p className="text-text-muted mt-1">
            Track and manage your job applications
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Status Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { key: 'all', label: 'All' },
              { key: 'pending', label: 'Pending' },
              { key: 'under_review', label: 'Under Review' },
              { key: 'shortlisted', label: 'Shortlisted' },
              { key: 'rejected', label: 'Rejected' },
            ].map((status) => (
              <button
                key={status.key}
                onClick={() => setFilter(status.key)}
                className={`px-4 py-2 rounded-card text-sm font-medium transition-colors ${
                  filter === status.key
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-text-muted hover:bg-gray-100'
                }`}
              >
                {status.label} ({statusCounts[status.key]})
              </button>
            ))}
          </div>

          {/* Applications Table */}
          <DataTable
            columns={columns}
            data={filteredApplications}
            actions={actions}
            onAction={handleAction}
            searchable
            searchPlaceholder="Search applications..."
            loading={loading}
            emptyMessage="No applications found"
            emptyAction={
              <Link to="/jobs" className="btn-primary">
                Browse Jobs
              </Link>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default Applications;
