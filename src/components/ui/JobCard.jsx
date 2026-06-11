import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Clock, DollarSign } from 'lucide-react';
import { formatSalaryRange, formatJobType, formatWorkMode } from '../../utils/formatters';

const JobCard = ({ job, showApplyButton = true }) => {
  const {
    id,
    title,
    company,
    location,
    city,
    job_type,
    work_mode,
    salary_min,
    salary_max,
    currency,
    posted_at,
    deadline,
    skills = [],
  } = job;

  return (
    <div className="card hover:shadow-elevated transition-shadow duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-playfair text-lg font-semibold text-primary-500 group-hover:text-accent-500 transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="text-text-muted text-sm mt-1">{company?.name || 'Company'}</p>
        </div>
        {job_type && (
          <span className="px-3 py-1 bg-accent-100 text-accent-600 text-xs font-medium rounded-card">
            {formatJobType(job_type)}
          </span>
        )}
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{city || location || 'Location not specified'}</span>
        </div>
        {work_mode && (
          <div className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" />
            <span>{formatWorkMode(work_mode)}</span>
          </div>
        )}
      </div>

      {/* Skills Tags */}
      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-text-muted text-xs rounded-card"
            >
              {skill}
            </span>
          ))}
          {skills.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-text-muted text-xs rounded-card">
              +{skills.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Salary and Date */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-1 text-sm font-medium text-primary-500">
          <DollarSign className="w-4 h-4" />
          <span>{formatSalaryRange(salary_min, salary_max, currency)}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <Clock className="w-3 h-3" />
          <span>Posted {posted_at || 'recently'}</span>
        </div>
      </div>

      {/* Action Button */}
      {showApplyButton && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Link
            to={`/jobs/${id}`}
            className="btn-primary w-full text-center text-sm"
          >
            View Details
          </Link>
        </div>
      )}
    </div>
  );
};

export default JobCard;
