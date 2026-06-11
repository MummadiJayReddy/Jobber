import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, CheckCircle, XCircle, Clock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import Sidebar from '../../components/common/Sidebar';
import { mockApplications, mockJobs } from '../../data/mockData';
import { formatRelativeTime, formatDate } from '../../utils/formatters';

const Applicants = () => {
  const [searchParams] = useSearchParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [filterJob, setFilterJob] = useState(searchParams.get('job') || '');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterSource, setFilterSource] = useState('');

  useEffect(() => {
    setTimeout(() => {
      let data = [...mockApplications];

      if (filterJob) {
        data = data.filter((a) => a.job_id === filterJob);
      }
      if (filterStatus) {
        data = data.filter((a) => a.status === filterStatus);
      }
      if (filterSource) {
        data = data.filter((a) => a.source === filterSource);
      }

      setApplicants(data);
      setLoading(false);
    }, 500);
  }, [filterJob, filterStatus, filterSource]);

  const handleStatusUpdate = (applicationId, newStatus) => {
    setApplicants(applicants.map((a) =>
      a.id === applicationId ? { ...a, status: newStatus } : a
    ));
    toast.success(`Application ${newStatus}`);
  };

  const handleViewDetails = (applicant) => {
    setSelectedApplicant(applicant);
    setShowDetails(true);
  };

  const columns = [
    {
      key: 'candidate_name',
      label: 'Candidate',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">
            {value || row.seeker?.full_name || 'N/A'}
          </p>
          <p className="text-sm text-text-muted">
            {row.candidate_email || row.seeker?.email || ''}
          </p>
        </div>
      ),
    },
    {
      key: 'job',
      label: 'Job',
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">
            {row.job?.title || 'N/A'}
          </p>
          <p className="text-sm text-text-muted">
            {row.job?.department || ''}
          </p>
        </div>
      ),
    },
    {
      key: 'source',
      label: 'Source',
      render: (value, row) => (
        <span className={`px-2 py-1 rounded-card text-xs ${
          value === 'vendor' || row.vendor_name
            ? 'bg-accent-100 text-accent-600'
            : 'bg-blue-100 text-blue-600'
        }`}>
          {value === 'vendor' || row.vendor_name ? 'Vendor' : 'Direct'}
        </span>
      ),
    },
    {
      key: 'vendor_name',
      label: 'Vendor',
      render: (value) => (
        <span className="text-sm text-text-muted">{value || '-'}</span>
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
  ];

  const actions = [
    {
      key: 'view',
      label: 'View Details',
      icon: <Eye className="w-4 h-4" />,
    },
    {
      key: 'shortlist',
      label: 'Shortlist',
      icon: <CheckCircle className="w-4 h-4" />,
    },
    {
      key: 'reject',
      label: 'Reject',
      icon: <XCircle className="w-4 h-4" />,
      variant: 'danger',
    },
    {
      key: 'review',
      label: 'Under Review',
      icon: <Clock className="w-4 h-4" />,
    },
  ];

  const handleAction = (action, row) => {
    switch (action) {
      case 'view':
        handleViewDetails(row);
        break;
      case 'shortlist':
        handleStatusUpdate(row.id, 'shortlisted');
        break;
      case 'reject':
        handleStatusUpdate(row.id, 'rejected');
        break;
      case 'review':
        handleStatusUpdate(row.id, 'under_review');
        break;
      default:
        break;
    }
  };

  const uniqueJobs = mockJobs.slice(0, 4);

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <h1 className="font-playfair text-2xl font-bold text-primary-500">
            Applicants
          </h1>
          <p className="text-text-muted mt-1">
            Review and manage candidate applications
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <select
              value={filterJob}
              onChange={(e) => setFilterJob(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-card focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Jobs</option>
              {uniqueJobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-card focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="under_review">Under Review</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={filterSource}
              onChange={(e) => setFilterSource(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-card focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Sources</option>
              <option value="user_applied">Direct Applications</option>
              <option value="vendor">Vendor Submissions</option>
            </select>

            {(filterJob || filterStatus || filterSource) && (
              <button
                onClick={() => {
                  setFilterJob('');
                  setFilterStatus('');
                  setFilterSource('');
                }}
                className="text-sm text-red-500 hover:text-red-600"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Applicants Table */}
          <DataTable
            columns={columns}
            data={applicants}
            actions={actions}
            onAction={handleAction}
            searchable
            searchPlaceholder="Search applicants..."
            loading={loading}
            emptyMessage="No applicants found"
          />
        </div>
      </div>

      {/* Applicant Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Applicant Details"
        size="lg"
      >
        {selectedApplicant && (
          <div className="space-y-6">
            {/* Candidate Info */}
            <div>
              <h3 className="font-semibold text-primary-500 mb-2">Candidate</h3>
              <p className="text-text-primary">
                {selectedApplicant.candidate_name || selectedApplicant.seeker?.full_name}
              </p>
              <p className="text-sm text-text-muted">
                {selectedApplicant.candidate_email || selectedApplicant.seeker?.email}
              </p>
              <p className="text-sm text-text-muted">
                {selectedApplicant.candidate_phone || selectedApplicant.seeker?.phone}
              </p>
            </div>

            {/* Applied For */}
            <div>
              <h3 className="font-semibold text-primary-500 mb-2">Applied For</h3>
              <p className="text-text-primary">{selectedApplicant.job?.title}</p>
              <p className="text-sm text-text-muted">
                {selectedApplicant.job?.company?.name}
              </p>
            </div>

            {/* Application Details */}
            <div>
              <h3 className="font-semibold text-primary-500 mb-2">Application Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-text-muted">Expected Salary</p>
                  <p className="text-text-primary">
                    {selectedApplicant.expected_salary
                      ? `$${Number(selectedApplicant.expected_salary).toLocaleString()}`
                      : 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Notice Period</p>
                  <p className="text-text-primary">
                    {selectedApplicant.notice_period
                      ? `${selectedApplicant.notice_period} days`
                      : 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Available From</p>
                  <p className="text-text-primary">
                    {selectedApplicant.available_from || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Source</p>
                  <StatusBadge
                    status={selectedApplicant.source === 'vendor' ? 'active' : 'pending'}
                    size="sm"
                  />
                </div>
              </div>
            </div>

            {/* Cover Letter */}
            {selectedApplicant.cover_letter && (
              <div>
                <h3 className="font-semibold text-primary-500 mb-2">Cover Letter</h3>
                <p className="text-text-muted text-sm whitespace-pre-line">
                  {selectedApplicant.cover_letter}
                </p>
              </div>
            )}

            {/* Status Update Buttons */}
            <div className="flex gap-2 pt-4 border-t">
              <button
                onClick={() => {
                  handleStatusUpdate(selectedApplicant.id, 'shortlisted');
                  setShowDetails(false);
                }}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Shortlist
              </button>
              <button
                onClick={() => {
                  handleStatusUpdate(selectedApplicant.id, 'rejected');
                  setShowDetails(false);
                }}
                className="flex-1 btn-secondary text-red-500 border-red-500 hover:bg-red-50 flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />
                Reject
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Applicants;
