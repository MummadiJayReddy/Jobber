import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import FormSelect from '../../components/forms/FormSelect';
import TagInput from '../../components/forms/TagInput';
import FileUpload from '../../components/forms/FileUpload';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { profile, updateProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [skills, setSkills] = useState(profile?.skills || []);
  const [resume, setResume] = useState(null);
  const [photo, setPhoto] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: profile || {},
  });

  const onSubmit = async (data) => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    updateProfile({
      ...data,
      skills,
    });
    toast.success('Profile updated successfully!');
    setSaving(false);
  };

  const handleResumeUpload = (file) => {
    if (!file) return;
    setResume(file);
    toast.success('Resume uploaded successfully!');
  };

  const handlePhotoUpload = (file) => {
    if (!file) return;
    setPhoto(file);
    toast.success('Photo uploaded successfully!');
  };

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer_not_to_say', label: 'Prefer not to say' },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-64">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <h1 className="font-playfair text-2xl font-bold text-primary-500">
            My Profile
          </h1>
          <p className="text-text-muted mt-1">
            Keep your profile updated to attract the right opportunities
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="card">
                  <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormInput
                      label="Full Name"
                      name="full_name"
                      required
                      register={register}
                      error={errors.full_name}
                      defaultValue={profile?.full_name}
                    />

                    <FormInput
                      label="Email"
                      name="email"
                      type="email"
                      required
                      register={register}
                      error={errors.email}
                      defaultValue={profile?.email}
                      disabled
                    />

                    <FormInput
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      required
                      register={register}
                      error={errors.phone}
                      defaultValue={profile?.phone}
                    />

                    <FormSelect
                      label="Gender"
                      name="gender"
                      options={genderOptions}
                      register={register}
                      error={errors.gender}
                      defaultValue={profile?.gender}
                    />

                    <FormInput
                      label="City"
                      name="city"
                      required
                      register={register}
                      error={errors.city}
                      defaultValue={profile?.city}
                    />

                    <FormInput
                      label="State"
                      name="state"
                      required
                      register={register}
                      error={errors.state}
                      defaultValue={profile?.state}
                    />

                    <FormInput
                      label="Date of Birth"
                      name="dob"
                      type="date"
                      register={register}
                      error={errors.dob}
                      defaultValue={profile?.dob}
                    />
                  </div>
                </div>

                {/* Professional Information */}
                <div className="card">
                  <h2 className="font-playfair text-xl font-semibold text-primary-500 mb-6">
                    Professional Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormInput
                      label="Current Role"
                      name="current_role"
                      required
                      register={register}
                      error={errors.current_role}
                      defaultValue={profile?.current_role}
                    />

                    <FormInput
                      label="Years of Experience"
                      name="years_of_experience"
                      type="number"
                      required
                      register={register}
                      error={errors.years_of_experience}
                      defaultValue={profile?.years_of_experience}
                    />

                    <FormInput
                      label="LinkedIn URL"
                      name="linkedin_url"
                      register={register}
                      error={errors.linkedin_url}
                      defaultValue={profile?.linkedin_url}
                    />

                    <FormInput
                      label="Portfolio URL"
                      name="portfolio_url"
                      register={register}
                      error={errors.portfolio_url}
                      defaultValue={profile?.portfolio_url}
                    />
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

                {/* Save Button */}
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center gap-2"
                >
                  {saving ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  Save Changes
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Photo */}
              <div className="card">
                <h3 className="font-semibold text-primary-500 mb-4">Profile Photo</h3>
                <div className="text-center">
                  {photo ? (
                    <img
                      src={URL.createObjectURL(photo)}
                      alt="Profile"
                      className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                      <User className="w-16 h-16 text-primary-300" />
                    </div>
                  )}
                  <FileUpload
                    label=""
                    name="photo"
                    accept=".jpg,.jpeg,.png"
                    maxSize={2}
                    onChange={handlePhotoUpload}
                  />
                </div>
              </div>

              {/* Resume */}
              <div className="card">
                <h3 className="font-semibold text-primary-500 mb-4">Resume</h3>
                {(profile?.resume_url || resume) && (
                  <div className="p-4 bg-gray-50 rounded-card mb-4">
                    <p className="text-sm text-text-primary truncate">
                      {resume ? resume.name : 'Resume uploaded'}
                    </p>
                  </div>
                )}
                <FileUpload
                  label=""
                  name="resume"
                  accept=".pdf"
                  maxSize={5}
                  onChange={handleResumeUpload}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
