import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import FormSelect from '../../components/forms/FormSelect';
import TagInput from '../../components/forms/TagInput';
import Sidebar from '../../components/common/Sidebar';

const PostJob = () => {
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState([]);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const jobTypeOptions = [
    { value: 'full_time', label: 'Full-time' },
    { value: 'part_time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
  ];

  const workModeOptions = [
    { value: 'on_site', label: 'On-site' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
  ];

  const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR' },
    { value: 'GBP', label: 'GBP' },
    { value: 'INR', label: 'INR' },
  ];

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const jobData = {
      ...data,
      salary_min: Number(data.salary_min) || null,
      salary_max: Number(data.salary_max) || null,
      openings: Number(data.openings) || 1,
      skills,
    };

    console.log('Job posted:', jobData);
    toast.success('Job posted successfully!');
    setLoading(false);
    navigate('/company/jobs');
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
                Post New Job
              </h1>
              <p className="text-text-muted mt-1">
                Fill in the details to create a new job listing
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl">
            {/* Basic Information */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Basic Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <FormInput
                  label="Job Title"
                  name="title"
                  required
                  register={register}
                  error={errors.title}
                  placeholder="e.g., Senior Software Engineer"
                />

                <FormInput
                  label="Department"
                  name="department"
                  register={register}
                  error={errors.department}
                  placeholder="e.g., Engineering"
                />

                <FormSelect
                  label="Job Type"
                  name="job_type"
                  options={jobTypeOptions}
                  required
                  register={register}
                  error={errors.job_type}
                />

                <FormSelect
                  label="Work Mode"
                  name="work_mode"
                  options={workModeOptions}
                  required
                  register={register}
                  error={errors.work_mode}
                />

                <FormInput
                  label="City"
                  name="city"
                  required
                  register={register}
                  error={errors.city}
                  placeholder="e.g., San Francisco"
                />

                <FormInput
                  label="Number of Openings"
                  name="openings"
                  type="number"
                  register={register}
                  error={errors.openings}
                  placeholder="1"
                />
              </div>
            </div>

            {/* Salary Information */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Salary Information
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <FormInput
                  label="Salary Min"
                  name="salary_min"
                  type="number"
                  register={register}
                  error={errors.salary_min}
                  placeholder="e.g., 80000"
                />

                <FormInput
                  label="Salary Max"
                  name="salary_max"
                  type="number"
                  register={register}
                  error={errors.salary_max}
                  placeholder="e.g., 120000"
                />

                <FormSelect
                  label="Currency"
                  name="currency"
                  options={currencyOptions}
                  register={register}
                  error={errors.currency}
                />
              </div>
            </div>

            {/* Requirements */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Requirements
              </h2>
              <div className="space-y-4">
                <TagInput
                  label="Skills Required"
                  name="skills"
                  value={skills}
                  onChange={setSkills}
                  required
                  placeholder="e.g., JavaScript, React, Node.js"
                />

                <FormInput
                  label="Experience Required"
                  name="experience_required"
                  register={register}
                  error={errors.experience_required}
                  placeholder="e.g., 3-5 years"
                />

                <FormInput
                  label="Education Required"
                  name="education_required"
                  register={register}
                  error={errors.education_required}
                  placeholder="e.g., Bachelor's Degree in Computer Science"
                />
              </div>
            </div>

            {/* Job Details */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Job Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="label label-required">Job Description</label>
                  <textarea
                    {...register('description', { required: 'Description is required' })}
                    rows={8}
                    className="input-base resize-none"
                    placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                  />
                  {errors.description && (
                    <p className="error-text">{errors.description.message}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <FormInput
                    label="Application Deadline"
                    name="deadline"
                    type="date"
                    required
                    register={register}
                    error={errors.deadline}
                  />

                  <FormInput
                    label="Contact Email"
                    name="contact_email"
                    type="email"
                    register={register}
                    error={errors.contact_email}
                    placeholder="hr@company.com"
                  />
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => reset()}
                className="btn-secondary"
              >
                Clear Form
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Post Job
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
