import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { UserPlus, Trash2, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import InviteLinkBox from '../../components/ui/InviteLinkBox';
import FormInput from '../../components/forms/FormInput';
import Sidebar from '../../components/common/Sidebar';
import { mockVendors } from '../../data/mockData';

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [inviteLink, setInviteLink] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    setTimeout(() => {
      setVendors(mockVendors);
      setLoading(false);
    }, 500);
  }, []);

  const handleAddVendor = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const newVendor = {
      id: 'vendor-' + Date.now(),
      name: data.name,
      email: data.email,
      status: 'active',
      submissions: 0,
      shortlisted: 0,
      rejected: 0,
      created_at: new Date().toISOString(),
    };

    setVendors([...vendors, newVendor]);
    setInviteLink(`https://jobber.com/vendor/login?email=${encodeURIComponent(data.email)}`);
    toast.success('Vendor invitation sent successfully!');
    reset();
  };

  const handleRemoveVendor = (vendorId) => {
    if (!window.confirm('Are you sure you want to remove this vendor?')) {
      return;
    }
    setVendors(vendors.filter((v) => v.id !== vendorId));
    toast.success('Vendor removed successfully');
  };

  const columns = [
    {
      key: 'name',
      label: 'Vendor',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-text-primary">{value || 'N/A'}</p>
          <p className="text-sm text-text-muted">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'submissions',
      label: 'Submissions',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-primary-500">{value || 0}</span>
      ),
    },
    {
      key: 'shortlisted',
      label: 'Shortlisted',
      render: (value) => (
        <span className="text-green-600 font-medium">{value || 0}</span>
      ),
    },
    {
      key: 'rejected',
      label: 'Rejected',
      render: (value) => (
        <span className="text-red-600 font-medium">{value || 0}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <StatusBadge status={value || 'active'} size="sm" />,
    },
    {
      key: 'created_at',
      label: 'Added On',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-text-muted">
          {value ? new Date(value).toLocaleDateString() : 'N/A'}
        </span>
      ),
    },
  ];

  const actions = [
    {
      key: 'email',
      label: 'Send Email',
      icon: <Mail className="w-4 h-4" />,
    },
    {
      key: 'remove',
      label: 'Remove',
      icon: <Trash2 className="w-4 h-4" />,
      variant: 'danger',
    },
  ];

  const handleAction = (action, row) => {
    switch (action) {
      case 'email':
        window.location.href = `mailto:${row.email}`;
        break;
      case 'remove':
        handleRemoveVendor(row.id);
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
                Vendor Management
              </h1>
              <p className="text-text-muted mt-1">
                Manage your recruitment vendor partners
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Add Vendor
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <DataTable
            columns={columns}
            data={vendors}
            actions={actions}
            onAction={handleAction}
            searchable
            searchPlaceholder="Search vendors..."
            loading={loading}
            emptyMessage="No vendors added yet"
            emptyAction={
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary"
              >
                Add Your First Vendor
              </button>
            }
          />
        </div>
      </div>

      {/* Add Vendor Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setInviteLink(null);
          reset();
        }}
        title="Add New Vendor"
        size="md"
      >
        <form onSubmit={handleSubmit(handleAddVendor)} className="space-y-4">
          <FormInput
            label="Vendor Email"
            name="email"
            type="email"
            required
            register={register}
            error={errors.email}
            placeholder="vendor@example.com"
          />

          <FormInput
            label="Vendor Name"
            name="name"
            required
            register={register}
            error={errors.name}
            placeholder="Vendor Agency Name"
          />

          {!inviteLink ? (
            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Send Invitation
            </button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-card text-green-700">
                Vendor invitation sent successfully!
              </div>
              <InviteLinkBox
                inviteLink={inviteLink}
                title="Vendor Invite Link"
                description="Share this link with the vendor to complete their registration"
              />
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setInviteLink(null);
                  reset();
                }}
                className="btn-secondary w-full"
              >
                Close
              </button>
            </div>
          )}
        </form>
      </Modal>
    </div>
  );
};

export default Vendors;
