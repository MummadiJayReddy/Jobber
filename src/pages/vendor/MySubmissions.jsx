import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Eye } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import Sidebar from '../../components/common/Sidebar';
import { mockVendorSubmissions } from '../../data/mockData';
import { formatRelativeTime, formatDate } from '../../utils/formatters';

const MySubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      let data = [...mockVendorSubmissions];
      if (filterStatus) {
        data = data.filter((s) => s.status === filterStatus);
      }
      setSubmissions(data);
      setLoading(false);
    }, 500);
  }, [filterStatus]);

  const handleViewDetails = (submission) => {
    setSelectedSubmission(submission);
    setShowDetails(true);
  };

  const columns = [
    {
      key: 'candidate_name',
      label: 'Candidate',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value}</p>
          <p className="text-sm text-text-muted">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'job',
      label: 'Position',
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
      key: 'current_company',
      label: 'Company',
      render: (value) => (
        <span className="text-text-muted">{value || 'N/A'}</span>
      ),
    },
    {
      key: 'years_of_experience',
      label: 'Experience',
      render: (value) => (
        <span className="text-text-muted">{value || 0} years</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value} />,
    },
    {
      key: 'created_at',
      label: 'Submitted',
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
  ];

  const handleAction = (action, row) => {
    switch (action) {
      case 'view':
        handleViewDetails(row);
        break;
      default:
        break;
    }
  };

  const statusCounts = {
    all: mockVendorSubmissions.length,
    pending: mockVendorSubmissions.filter((s) => s.status === 'pending').length,
    shortlisted: mockVendorSubmissions.filter((s) => s.status === 'shortlisted').length,
    rejected: mockVendorSubmissions.filter((s) => s.status === 'rejected').length,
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
                My Submissions
              </h1>
              <p className="text-text-muted mt-1">
                Track your candidate submissions and their status
              </p>
            </div>
            <Link to="/vendor/submit" className="btn-accent flex items-center gap-2">
              <Upload className="w-4 h-4" />
              New Submission
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Status Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { key: '', label: 'All' },
              { key: 'pending', label: 'Pending' },
              { key: 'shortlisted', label: 'Shortlisted' },
              { key: 'rejected', label: 'Rejected' },
            ].map((status) => (
              <button
                key={status.key}
                onClick={() => setFilterStatus(status.key)}
                className={`px-4 py-2 rounded-card text-sm font-medium transition-colors ${
                  filterStatus === status.key
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-text-muted hover:bg-gray-100'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>

          {/* Submissions Table */}
          <DataTable
            columns={columns}
            data={submissions}
            actions={actions}
            onAction={handleAction}
            searchable
            searchPlaceholder="Search submissions..."
            loading={loading}
            emptyMessage="No submissions found"
            emptyAction={
              <Link to="/vendor/submit" className="btn-primary">
                Submit Your First Candidate
              </Link>
            }
          />
        </div>
      </div>

      {/* Submission Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Submission Details"
        size="lg"
      >
        {selectedSubmission && (
          <div className="space-y-6">
            {/* Candidate Info */}
            <div>
              <h3 className="font-semibold text-primary-500 mb-2">Candidate</h3>
              <p className="text-text-primary">{selectedSubmission.candidate_name}</p>
              <p className="text-sm text-text-muted">{selectedSubmission.email}</p>
              <p className="text-sm text-text-muted">{selectedSubmission.phone}</p>
            </div>

            {/* Job Info */}
            <div>
              <h3 className="font-semibold text-primary-500 mb-2">Position</h3>
              <p className="text-text-primary">{selectedSubmission.job?.title || 'N/A'}</p>
              <p className="text-sm text-text-muted">
                {selectedSubmission.job?.department || ''} - {selectedSubmission.job?.city || ''}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-primary-500 mb-2">Compensation</h3>
                <p className="text-sm text-text-muted">Current CTC</p>
                <p className="text-text-primary">
                  ${Number(selectedSubmission.current_ctc || 0).toLocaleString()}
                </p>
                <p className="text-sm text-text-muted mt-2">Expected CTC</p>
                <p className="text-text-primary">
                  ${Number(selectedSubmission.expected_ctc || 0).toLocaleString()}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-primary-500 mb-2">Other Details</h3>
                <p className="text-sm text-text-muted">Notice Period</p>
                <p className="text-text-primary">{selectedSubmission.notice_period} days</p>
                <p className="text-sm text-text-muted mt-2">Experience</p>
                <p className="text-text-primary">{selectedSubmission.years_of_experience} years</p>
              </div>
            </div>

            {/* Skills */}
            {selectedSubmission.skills?.length > 0 && (
              <div>
                <h3 className="font-semibold text-primary-500 mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSubmission.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary-100 text-primary-500 text-sm rounded-card"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Status */}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">Current Status</p>
                  <StatusBadge status={selectedSubmission.status} />
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-muted">Submitted</p>
                  <p className="text-text-primary">
                    {formatDate(selectedSubmission.created_at)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MySubmissions;
