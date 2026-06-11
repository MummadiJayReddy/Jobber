import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import FormSelect from '../../components/forms/FormSelect';
import TagInput from '../../components/forms/TagInput';
import FileUpload from '../../components/forms/FileUpload';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState([]);
  const [resume, setResume] = useState(null);
  const [photo, setPhoto] = useState(null);
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
  } = useForm({
    mode: 'onChange',
  });

  const password = watch('password');

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer_not_to_say', label: 'Prefer not to say' },
  ];

  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) {
      fieldsToValidate = ['full_name', 'email', 'password', 'confirm_password'];
    } else if (step === 2) {
      fieldsToValidate = ['phone', 'city', 'state', 'dob', 'gender'];
    } else if (step === 3) {
      fieldsToValidate = ['current_role', 'years_of_experience'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Call the mock register function
    await registerUser({
      full_name: data.full_name,
      email: data.email,
      password: data.password,
    });

    toast.success('Account created successfully!');
    navigate('/dashboard');
    setLoading(false);
  };

  const totalSteps = 4;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <div className="max-w-xl w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <Briefcase className="w-10 h-10 text-accent-500" />
            <span className="font-playfair text-3xl font-bold text-primary-500">
              JOBBER
            </span>
          </Link>
          <h1 className="font-playfair text-2xl font-bold text-primary-500 mt-6">
            Create Your Account
          </h1>
          <p className="text-text-muted mt-2">
            Join thousands of professionals finding their dream jobs
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                  s <= step
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 text-text-muted'
                }`}
              >
                {s}
              </div>
              {s < totalSteps && (
                <div
                  className={`w-12 h-1 mx-2 ${
                    s < step ? 'bg-primary-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Account Info */}
            {step === 1 && (
              <div>
                <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                  Account Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="label label-required">Full Name</label>
                    <input
                      {...register('full_name', { required: 'Full name is required' })}
                      className="input-base"
                      placeholder="John Doe"
                    />
                    {errors.full_name && <p className="error-text">{errors.full_name.message}</p>}
                  </div>

                  <div>
                    <label className="label label-required">Email Address</label>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Invalid email address',
                        },
                      })}
                      type="email"
                      className="input-base"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="error-text">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="label label-required">Password</label>
                    <input
                      {...register('password', {
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Minimum 8 characters' },
                      })}
                      type="password"
                      className="input-base"
                      placeholder="Min 8 characters"
                    />
                    {errors.password && <p className="error-text">{errors.password.message}</p>}
                  </div>

                  <div>
                    <label className="label label-required">Confirm Password</label>
                    <input
                      {...register('confirm_password', {
                        required: 'Please confirm password',
                        validate: (value) => value === password || 'Passwords do not match',
                      })}
                      type="password"
                      className="input-base"
                      placeholder="Re-enter password"
                    />
                    {errors.confirm_password && <p className="error-text">{errors.confirm_password.message}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Personal Info */}
            {step === 2 && (
              <div>
                <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="label label-required">Phone Number</label>
                    <input
                      {...register('phone', { required: 'Phone is required' })}
                      type="tel"
                      className="input-base"
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && <p className="error-text">{errors.phone.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label label-required">City</label>
                      <input
                        {...register('city', { required: 'City is required' })}
                        className="input-base"
                        placeholder="San Francisco"
                      />
                      {errors.city && <p className="error-text">{errors.city.message}</p>}
                    </div>

                    <div>
                      <label className="label label-required">State</label>
                      <input
                        {...register('state', { required: 'State is required' })}
                        className="input-base"
                        placeholder="California"
                      />
                      {errors.state && <p className="error-text">{errors.state.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label label-required">Date of Birth</label>
                      <input
                        {...register('dob', { required: 'DOB is required' })}
                        type="date"
                        className="input-base"
                      />
                      {errors.dob && <p className="error-text">{errors.dob.message}</p>}
                    </div>

                    <FormSelect
                      label="Gender"
                      name="gender"
                      options={genderOptions}
                      required
                      register={register}
                      error={errors.gender}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Professional Info */}
            {step === 3 && (
              <div>
                <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                  Professional Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="label label-required">Current Role</label>
                    <input
                      {...register('current_role', { required: 'Current role is required' })}
                      className="input-base"
                      placeholder="Software Engineer"
                    />
                    {errors.current_role && <p className="error-text">{errors.current_role.message}</p>}
                  </div>

                  <div>
                    <label className="label label-required">Years of Experience</label>
                    <input
                      {...register('years_of_experience', { required: 'Experience is required' })}
                      type="number"
                      className="input-base"
                      placeholder="5"
                    />
                    {errors.years_of_experience && <p className="error-text">{errors.years_of_experience.message}</p>}
                  </div>

                  <TagInput
                    label="Skills"
                    name="skills"
                    value={skills}
                    onChange={setSkills}
                    placeholder="e.g., JavaScript, React, Node.js"
                    helperText="Add skills that highlight your expertise"
                  />

                  <div>
                    <label className="label">LinkedIn Profile URL</label>
                    <input
                      {...register('linkedin_url')}
                      className="input-base"
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>

                  <div>
                    <label className="label">Portfolio URL</label>
                    <input
                      {...register('portfolio_url')}
                      className="input-base"
                      placeholder="https://yourportfolio.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Documents */}
            {step === 4 && (
              <div>
                <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                  Upload Documents
                </h2>
                <div className="space-y-4">
                  <FileUpload
                    label="Resume"
                    name="resume"
                    value={resume}
                    onChange={setResume}
                    accept=".pdf"
                    maxSize={5}
                    helperText="Upload your resume in PDF format (max 5MB)"
                  />

                  <FileUpload
                    label="Profile Photo"
                    name="photo"
                    value={photo}
                    onChange={setPhoto}
                    accept=".jpg,.jpeg,.png"
                    maxSize={2}
                    helperText="Upload a professional photo (max 2MB)"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 btn-secondary"
                >
                  Back
                </button>
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 btn-primary"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 btn-accent flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    'Create Account'
                  )}
                </button>
              )}
            </div>
          </form>

          {/* Login Link */}
          <p className="text-center mt-6 text-text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-500 hover:text-accent-600 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
