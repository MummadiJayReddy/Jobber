import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Briefcase, Lock, UserPlus } from 'lucide-react';
import FormInput from '../../components/forms/FormInput';
import { useAuth } from '../../context/AuthContext';

const VendorLogin = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { vendorLogin } = useAuth();

  const from = location.state?.from?.pathname || '/vendor/dashboard';
  const prefilledEmail = searchParams.get('email') || '';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (prefilledEmail) {
      setValue('email', prefilledEmail);
    }
  }, [prefilledEmail, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await vendorLogin(data);
      navigate(from, { replace: true });
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2">
              <Briefcase className="w-10 h-10 text-accent-500" />
              <span className="font-playfair text-3xl font-bold text-primary-500">
                JOBBER
              </span>
            </Link>
            <h1 className="font-playfair text-2xl font-bold text-primary-500 mt-6">
              Vendor Portal
            </h1>
            <p className="text-text-muted mt-2">
              Sign in to submit candidates and manage your placements
            </p>
          </div>

          {/* Info box for invite */}
          {prefilledEmail && (
            <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-card">
              <p className="text-sm text-primary-600">
                <UserPlus className="w-4 h-4 inline mr-2" />
                You've been invited to join as a vendor. Please sign in with your credentials.
              </p>
            </div>
          )}

          {/* Login Form */}
          <div className="card">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <FormInput
                label="Email Address"
                name="email"
                type="email"
                required
                register={register}
                error={errors.email}
                placeholder="vendor@example.com"
                disabled={!!prefilledEmail}
              />

              <FormInput
                label="Password"
                name="password"
                type="password"
                required
                register={register}
                error={errors.password}
                placeholder="Enter your password"
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register('remember')}
                    className="w-4 h-4 text-primary-500 rounded"
                  />
                  <span className="text-sm text-text-muted">Remember me</span>
                </label>
                <Link
                  to="/vendor/forgot-password"
                  className="text-sm text-accent-500 hover:text-accent-600"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-accent w-full flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t text-center text-sm text-text-muted">
              <p>
                Looking for a job?{' '}
                <Link
                  to="/login"
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  Job Seeker Login
                </Link>
              </p>
              <p className="mt-2">
                Are you an employer?{' '}
                <Link
                  to="/company/login"
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  Company Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:block lg:w-1/2 bg-primary-600">
        <div className="h-full flex items-center justify-center p-12">
          <div className="max-w-lg text-center text-white">
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Grow Your Recruitment Business
            </h2>
            <p className="text-primary-100 text-lg leading-relaxed">
              Partner with leading companies to submit qualified candidates and
              build successful placements through JOBBER's vendor network.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="font-playfair text-3xl font-bold">1K+</p>
                <p className="text-primary-200 text-sm">Partner Companies</p>
              </div>
              <div>
                <p className="font-playfair text-3xl font-bold">50K+</p>
                <p className="text-primary-200 text-sm">Submissions</p>
              </div>
              <div>
                <p className="font-playfair text-3xl font-bold">80%</p>
                <p className="text-primary-200 text-sm">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorLogin;
