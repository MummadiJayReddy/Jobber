import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  DollarSign,
  Users,
  Building2,
  Calendar,
  ArrowLeft,
  Share2,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/forms/FormInput';
import FormSelect from '../../components/forms/FormSelect';
import { mockJobs } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import {
  formatSalaryRange,
  formatJobType,
  formatWorkMode,
  formatDate,
} from '../../utils/formatters';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const job = mockJobs.find((j) => j.id === id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const handleApply = async (data) => {
    if (!isAuthenticated() || user?.role !== 'seeker') {
      toast.error('Please login as a job seeker to apply');
      navigate('/login');
      return;
    }

    setApplying(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    toast.success('Application submitted successfully!');
    setShowApplyModal(false);
    setHasApplied(true);
    reset();
    setApplying(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job: ${job.title} at ${job.company?.name}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary-500 mb-4">Job Not Found</h2>
          <p className="text-text-muted mb-4">This job may have been removed or the link is incorrect.</p>
          <Link to="/jobs" className="btn-primary">
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  const sourceOptions = [
    { value: 'job_portal', label: 'Job Portal' },
    { value: 'social_media', label: 'Social Media' },
    { value: 'referral', label: 'Referral' },
    { value: 'career_page', label: 'Company Career Page' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-text-muted hover:text-primary-500">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Job Header */}
            <div className="card mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-accent-100 text-accent-600 text-xs font-medium rounded-card">
                      {formatJobType(job.job_type)}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-card">
                      {formatWorkMode(job.work_mode)}
                    </span>
                  </div>
                  <h1 className="font-playfair text-3xl font-bold text-primary-500">
                    {job.title}
                  </h1>
                  <p className="text-text-muted text-lg mt-2">
                    {job.company?.name || 'Company not specified'}
                  </p>
                </div>
                <button onClick={handleShare} className="p-2 hover:bg-gray-100 rounded-card">
                  <Share2 className="w-5 h-5 text-text-muted" />
                </button>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-text-muted" />
                  <span className="text-sm">{job.city || 'Location not specified'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-text-muted" />
                  <span className="text-sm">{formatSalaryRange(job.salary_min, job.salary_max, job.currency)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-text-muted" />
                  <span className="text-sm">{job.openings || 1} Opening(s)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-text-muted" />
                  <span className="text-sm">Deadline: {formatDate(job.deadline)}</span>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-4">
                Job Description
              </h2>
              <div className="prose prose-sm max-w-none text-text-primary whitespace-pre-line">
                {job.description || 'No description provided.'}
              </div>
            </div>

            {/* Requirements */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-4">
                Requirements
              </h2>
              <div className="space-y-4">
                {job.experience_required && (
                  <div>
                    <h3 className="font-medium text-text-primary mb-1">Experience</h3>
                    <p className="text-text-muted">{job.experience_required}</p>
                  </div>
                )}
                {job.education_required && (
                  <div>
                    <h3 className="font-medium text-text-primary mb-1">Education</h3>
                    <p className="text-text-muted">{job.education_required}</p>
                  </div>
                )}
                {job.skills && job.skills.length > 0 && (
                  <div>
                    <h3 className="font-medium text-text-primary mb-2">Skills Required</h3>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-100 text-primary-500 text-sm rounded-card"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Apply Card */}
            <div className="card sticky top-24">
              <div className="text-center mb-4">
                <p className="text-sm text-text-muted mb-2">Posted</p>
                <p className="font-medium text-text-primary">
                  {formatDate(job.posted_at || job.created_at)}
                </p>
              </div>

              {hasApplied ? (
                <button disabled className="w-full btn-secondary opacity-50 cursor-not-allowed">
                  Already Applied
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (!isAuthenticated()) {
                      toast.error('Please login to apply');
                      navigate('/login');
                    } else if (user?.role !== 'seeker') {
                      toast.error('Only job seekers can apply');
                    } else {
                      setShowApplyModal(true);
                    }
                  }}
                  className="w-full btn-accent"
                >
                  Apply Now
                </button>
              )}

              <div className="mt-4 pt-4 border-t text-center">
                <p className="text-sm text-text-muted">
                  Contact: {job.contact_email || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        title="Apply for this Position"
        size="lg"
      >
        <form onSubmit={handleSubmit(handleApply)} className="space-y-4">
          <div>
            <label className="label label-required">Cover Letter</label>
            <textarea
              {...register('cover_letter', { required: 'Cover letter is required' })}
              rows={5}
              className="input-base resize-none"
              placeholder="Tell us why you're perfect for this role..."
            />
            {errors.cover_letter && <p className="error-text">{errors.cover_letter.message}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormInput
              label="Expected Salary"
              name="expected_salary"
              type="number"
              required
              register={register}
              error={errors.expected_salary}
              placeholder="Annual salary expectation"
            />

            <FormInput
              label="Notice Period (days)"
              name="notice_period"
              type="number"
              required
              register={register}
              error={errors.notice_period}
              placeholder="Days before you can join"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormInput
              label="Available From"
              name="available_from"
              type="date"
              required
              register={register}
              error={errors.available_from}
            />

            <FormSelect
              label="How did you hear about us?"
              name="source"
              options={sourceOptions}
              required
              register={register}
              error={errors.source}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => setShowApplyModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={applying}
              className="flex-1 btn-accent flex items-center justify-center gap-2"
            >
              {applying ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
              ) : (
                'Submit Application'
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default JobDetail;
