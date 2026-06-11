import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Sidebar from '../../components/common/Sidebar';
import { mockCompanyJobs } from '../../data/mockData';
import { formatDate, formatJobType, formatWorkMode } from '../../utils/formatters';

const JobsList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setJobs(mockCompanyJobs);
      setLoading(false);
    }, 500);
  }, []);

  const handleDelete = (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }
    setJobs(jobs.filter((j) => j.id !== jobId));
    toast.success('Job deleted successfully');
  };

  const columns = [
    {
      key: 'title',
      label: 'Job Title',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value}</p>
          <p className="text-sm text-text-muted">{row.department || ''}</p>
        </div>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      render: (value, row) => (
        <span className="text-text-muted">{row.city || 'N/A'}</span>
      ),
    },
    {
      key: 'job_type',
      label: 'Type',
      render: (value) => (
        <span className="text-sm">{formatJobType(value)}</span>
      ),
    },
    {
      key: 'work_mode',
      label: 'Mode',
      render: (value) => (
        <span className="text-sm">{formatWorkMode(value)}</span>
      ),
    },
    {
      key: 'applicants_count',
      label: 'Applicants',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-primary-500">{value || 0}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <StatusBadge status={value || 'active'} size="sm" />,
    },
    {
      key: 'deadline',
      label: 'Deadline',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-text-muted">{formatDate(value)}</span>
      ),
    },
  ];

  const actions = [
    {
      key: 'view',
      label: 'View',
      icon: <Eye className="w-4 h-4" />,
    },
    {
      key: 'edit',
      label: 'Edit',
      icon: <Edit className="w-4 h-4" />,
    },
    {
      key: 'applicants',
      label: 'View Applicants',
      icon: <Eye className="w-4 h-4" />,
    },
    {
      key: 'delete',
      label: 'Delete',
      icon: <Trash2 className="w-4 h-4" />,
      variant: 'danger',
    },
  ];

  const handleAction = (action, row) => {
    switch (action) {
      case 'view':
        window.location.href = `/jobs/${row.id}`;
        break;
      case 'edit':
        toast.success('Edit functionality coming soon');
        break;
      case 'applicants':
        window.location.href = `/company/applicants?job=${row.id}`;
        break;
      case 'delete':
        handleDelete(row.id);
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-playfair text-2xl font-bold text-primary-500">
                Job Listings
              </h1>
              <p className="text-text-muted mt-1">
                Manage your posted jobs and track applications
              </p>
            </div>
            <Link to="/company/jobs/new" className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Post New Job
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <DataTable
            columns={columns}
            data={jobs}
            actions={actions}
            onAction={handleAction}
            searchable
            searchPlaceholder="Search jobs..."
            loading={loading}
            emptyMessage="No jobs posted yet"
            emptyAction={
              <Link to="/company/jobs/new" className="btn-primary">
                Post Your First Job
              </Link>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default JobsList;
