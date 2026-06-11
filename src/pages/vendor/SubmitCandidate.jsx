import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import TagInput from '../../components/forms/TagInput';
import FileUpload from '../../components/forms/FileUpload';
import Sidebar from '../../components/common/Sidebar';
import { mockJobs } from '../../data/mockData';

const SubmitCandidate = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resume, setResume] = useState(null);
  const [selectedJob, setSelectedJob] = useState(searchParams.get('job') || '');

  useEffect(() => {
    setTimeout(() => {
      setJobs(mockJobs);
    }, 300);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const formData = new FormData(e.target);
    const data = {
      job_id: formData.get('job_id'),
      candidate_name: formData.get('candidate_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      current_ctc: Number(formData.get('current_ctc')),
      expected_ctc: Number(formData.get('expected_ctc')),
      notice_period: formData.get('notice_period'),
      years_of_experience: Number(formData.get('years_of_experience')),
      current_company: formData.get('current_company'),
      skills,
      notes: formData.get('notes'),
      resume,
    };

    console.log('Candidate submitted:', data);
    toast.success('Candidate submitted successfully!');
    setLoading(false);
    navigate('/vendor/submissions');
  };

  const selectedJobData = jobs.find((j) => j.id === selectedJob);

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
                Submit Candidate
              </h1>
              <p className="text-text-muted mt-1">
                Fill in the candidate details to submit for an open position
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="max-w-4xl">
            {/* Job Selection */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Select Position
              </h2>
              <div>
                <label className="label label-required">Job Opening</label>
                <select
                  name="job_id"
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  required
                  className="input-base"
                >
                  <option value="">Select a job opening</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} - {job.department} ({job.city})
                    </option>
                  ))}
                </select>
              </div>

              {selectedJobData && (
                <div className="mt-4 p-4 bg-gray-50 rounded-card">
                  <h3 className="font-medium text-text-primary">{selectedJobData.title}</h3>
                  <p className="text-sm text-text-muted">
                    {selectedJobData.company?.name} - {selectedJobData.city}
                  </p>
                  <p className="text-sm text-text-muted mt-2">
                    Salary: ${selectedJobData.salary_min?.toLocaleString()} - ${selectedJobData.salary_max?.toLocaleString()}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedJobData.skills?.slice(0, 4).map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-primary-100 text-primary-500 text-xs rounded-card">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Candidate Information */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Candidate Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label label-required">Full Name</label>
                  <input
                    name="candidate_name"
                    type="text"
                    required
                    className="input-base"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="label label-required">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="input-base"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="label label-required">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    className="input-base"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="label">Current Company</label>
                  <input
                    name="current_company"
                    type="text"
                    className="input-base"
                    placeholder="e.g., TechCorp Inc."
                  />
                </div>
              </div>
            </div>

            {/* Compensation & Experience */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Compensation & Experience
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="label label-required">Current CTC (Annual)</label>
                  <input
                    name="current_ctc"
                    type="number"
                    required
                    className="input-base"
                    placeholder="e.g., 80000"
                  />
                </div>

                <div>
                  <label className="label label-required">Expected CTC (Annual)</label>
                  <input
                    name="expected_ctc"
                    type="number"
                    required
                    className="input-base"
                    placeholder="e.g., 100000"
                  />
                </div>

                <div>
                  <label className="label label-required">Notice Period (days)</label>
                  <input
                    name="notice_period"
                    type="number"
                    required
                    className="input-base"
                    placeholder="e.g., 30"
                  />
                </div>

                <div>
                  <label className="label label-required">Years of Experience</label>
                  <input
                    name="years_of_experience"
                    type="number"
                    required
                    className="input-base"
                    placeholder="e.g., 5"
                  />
                </div>
              </div>

              <TagInput
                label="Skills"
                name="skills"
                value={skills}
                onChange={setSkills}
                required
                placeholder="e.g., JavaScript, React, Node.js"
              />
            </div>

            {/* Documents & Notes */}
            <div className="card mb-6">
              <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                Documents & Notes
              </h2>
              <div className="space-y-4">
                <FileUpload
                  label="Resume"
                  name="resume"
                  value={resume}
                  onChange={setResume}
                  accept=".pdf"
                  maxSize={5}
                  required
                  helperText="Upload candidate's resume (PDF, max 5MB)"
                />

                <div>
                  <label className="label">Additional Notes</label>
                  <textarea
                    name="notes"
                    rows={4}
                    className="input-base resize-none"
                    placeholder="Any additional information about the candidate..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !selectedJob}
                className="btn-accent flex items-center gap-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Submit Candidate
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

export default SubmitCandidate;
