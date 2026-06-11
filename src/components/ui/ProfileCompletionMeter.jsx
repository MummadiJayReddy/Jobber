import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const ProfileCompletionMeter = ({ profile }) => {
  const [completion, setCompletion] = useState(0);
  const [missingFields, setMissingFields] = useState([]);

  useEffect(() => {
    if (!profile) return;

    const requiredFields = [
      { key: 'full_name', label: 'Full Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone Number' },
      { key: 'city', label: 'City' },
      { key: 'state', label: 'State' },
      { key: 'dob', label: 'Date of Birth' },
      { key: 'gender', label: 'Gender' },
      { key: 'current_role', label: 'Current Role' },
      { key: 'years_of_experience', label: 'Years of Experience' },
      { key: 'skills', label: 'Skills' },
      { key: 'education', label: 'Education' },
      { key: 'resume_url', label: 'Resume' },
    ];

    const missing = requiredFields.filter((field) => {
      const value = profile[field.key];
      if (Array.isArray(value)) {
        return value.length === 0;
      }
      return !value || (typeof value === 'string' && value.trim() === '');
    });

    const completionPercentage = Math.round(
      ((requiredFields.length - missing.length) / requiredFields.length) * 100
    );

    setMissingFields(missing.map((f) => f.label));
    setCompletion(completionPercentage);
  }, [profile]);

  const getProgressColor = () => {
    if (completion < 50) return 'bg-red-500';
    if (completion < 80) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const getStatusMessage = () => {
    if (completion === 100) {
      return 'Your profile is complete!';
    }
    if (completion >= 80) {
      return 'Almost there! Complete remaining fields.';
    }
    if (completion >= 50) {
      return 'Good progress. Keep going!';
    }
    return 'Complete your profile to increase visibility.';
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-playfair text-lg font-semibold text-primary-500">
          Profile Completion
        </h3>
        <span className="font-bold text-2xl text-primary-500">{completion}%</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full ${getProgressColor()} transition-all duration-500 ease-out`}
          style={{ width: `${completion}%` }}
        />
      </div>

      {/* Status Message */}
      <div className="flex items-center gap-2 mb-4">
        {completion === 100 ? (
          <CheckCircle className="w-5 h-5 text-green-500" />
        ) : (
          <AlertCircle className="w-5 h-5 text-amber-500" />
        )}
        <p className="text-sm text-text-muted">{getStatusMessage()}</p>
      </div>

      {/* Missing Fields */}
      {missingFields.length > 0 && (
        <div>
          <p className="text-sm font-medium text-text-primary mb-2">Missing:</p>
          <ul className="space-y-1">
            {missingFields.slice(0, 4).map((field, index) => (
              <li key={index} className="text-sm text-text-muted flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                {field}
              </li>
            ))}
            {missingFields.length > 4 && (
              <li className="text-sm text-text-muted">
                +{missingFields.length - 4} more
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProfileCompletionMeter;
