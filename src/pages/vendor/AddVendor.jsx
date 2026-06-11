import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import InviteLinkBox from '../../components/ui/InviteLinkBox';
import Sidebar from '../../components/common/Sidebar';

const AddVendor = () => {
  const [loading, setLoading] = useState(false);
  const [inviteLink, setInviteLink] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    setInviteLink(`https://jobber.com/vendor/login?email=${encodeURIComponent(data.email)}`);
    toast.success('Sub-vendor invitation sent successfully!');
    setLoading(false);
    reset();
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-card"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-playfair text-2xl font-bold text-primary-500">
                Add Sub-Vendor
              </h1>
              <p className="text-text-muted mt-1">
                Invite a new sub-vendor to join your network
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="max-w-lg mx-auto">
            {!inviteLink ? (
              <div className="card">
                <div className="mb-6">
                  <p className="text-text-muted">
                    Add sub-vendors to expand your recruitment network. They'll receive an email invitation with login credentials.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <FormInput
                    label="Sub-Vendor Email"
                    name="email"
                    type="email"
                    required
                    register={register}
                    error={errors.email}
                    placeholder="subvendor@example.com"
                  />

                  <FormInput
                    label="Sub-Vendor Name"
                    name="name"
                    required
                    register={register}
                    error={errors.name}
                    placeholder="Recruiting Agency Name"
                  />

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="flex-1 btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 btn-accent flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          Send Invitation
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="card">
                <div className="p-4 bg-green-50 border border-green-200 rounded-card text-green-700 mb-6">
                  Sub-vendor invitation sent successfully!
                </div>

                <InviteLinkBox
                  inviteLink={inviteLink}
                  title="Sub-Vendor Invite Link"
                  description="Share this link with the sub-vendor to complete their registration"
                />

                <div className="mt-6 flex gap-4">
                  <button
                    onClick={() => {
                      setInviteLink(null);
                      reset();
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Add Another
                  </button>
                  <button
                    onClick={() => navigate('/vendor/dashboard')}
                    className="flex-1 btn-primary"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddVendor;
