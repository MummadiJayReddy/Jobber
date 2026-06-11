import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import { useAuth } from '../../context/AuthContext';

const SeekerLogin = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { seekerLogin } = useAuth();

  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await seekerLogin(data);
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
              Welcome Back
            </h1>
            <p className="text-text-muted mt-2">
              Sign in to access your job seeker dashboard
            </p>
          </div>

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
                placeholder="john@example.com"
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
                  to="/forgot-password"
                  className="text-sm text-accent-500 hover:text-accent-600"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2"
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

            <div className="mt-6 text-center">
              <p className="text-text-muted">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="text-accent-500 hover:text-accent-600 font-medium"
                >
                  Create Account
                </Link>
              </p>
            </div>

            <div className="mt-4 pt-4 border-t text-center text-sm text-text-muted">
              <p>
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
      <div className="hidden lg:block lg:w-1/2 gradient-hero">
        <div className="h-full flex items-center justify-center p-12">
          <div className="max-w-lg text-center text-white">
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Find Your Dream Career
            </h2>
            <p className="text-primary-100 text-lg leading-relaxed">
              Connect with top employers, discover opportunities that match your skills,
              and take the next step in your professional journey with JOBBER.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="font-playfair text-3xl font-bold">100K+</p>
                <p className="text-primary-200 text-sm">Active Jobs</p>
              </div>
              <div>
                <p className="font-playfair text-3xl font-bold">5K+</p>
                <p className="text-primary-200 text-sm">Companies</p>
              </div>
              <div>
                <p className="font-playfair text-3xl font-bold">250K+</p>
                <p className="text-primary-200 text-sm">Candidates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeekerLogin;
