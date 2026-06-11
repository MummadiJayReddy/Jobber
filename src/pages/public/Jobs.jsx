import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import JobCard from '../../components/ui/JobCard';
import { mockJobs } from '../../data/mockData';
import { formatJobType, formatWorkMode } from '../../utils/formatters';

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    query: searchParams.get('q') || '',
    location: searchParams.get('location') || '',
    job_type: searchParams.get('job_type') || '',
    work_mode: searchParams.get('work_mode') || '',
  });

  useEffect(() => {
    filterJobs();
  }, [filters]);

  const filterJobs = () => {
    setLoading(true);

    let filtered = [...mockJobs];

    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(query) ||
        job.company?.name?.toLowerCase().includes(query) ||
        job.skills?.some((s) => s.toLowerCase().includes(query))
      );
    }

    if (filters.location) {
      const location = filters.location.toLowerCase();
      filtered = filtered.filter((job) =>
        job.city?.toLowerCase().includes(location) ||
        job.state?.toLowerCase().includes(location)
      );
    }

    if (filters.job_type) {
      filtered = filtered.filter((job) => job.job_type === filters.job_type);
    }

    if (filters.work_mode) {
      filtered = filtered.filter((job) => job.work_mode === filters.work_mode);
    }

    setJobs(filtered);
    setLoading(false);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      location: '',
      job_type: '',
      work_mode: '',
    });
    setSearchParams({});
  };

  const hasActiveFilters =
    filters.query ||
    filters.location ||
    filters.job_type ||
    filters.work_mode;

  const jobTypes = [
    { value: 'full_time', label: 'Full-time' },
    { value: 'part_time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
  ];

  const workModes = [
    { value: 'on_site', label: 'On-site' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Search Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="font-playfair text-3xl font-bold text-primary-500 mb-6">
            Find Your Next Job
          </h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                value={filters.query}
                onChange={(e) => handleFilterChange('query', e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-input focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                placeholder="City, state, or remote"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-input focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-sm text-text-muted">Active filters:</span>
              {filters.query && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-500 text-sm rounded-card">
                  Search: {filters.query}
                  <button onClick={() => handleFilterChange('query', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.location && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-500 text-sm rounded-card">
                  Location: {filters.location}
                  <button onClick={() => handleFilterChange('location', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.job_type && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-500 text-sm rounded-card">
                  Type: {jobTypes.find((t) => t.value === filters.job_type)?.label}
                  <button onClick={() => handleFilterChange('job_type', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.work_mode && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-500 text-sm rounded-card">
                  Mode: {workModes.find((m) => m.value === filters.work_mode)?.label}
                  <button onClick={() => handleFilterChange('work_mode', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-red-500 hover:text-red-600"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="bg-white rounded-card shadow-card p-6 sticky top-24">
              <h3 className="font-semibold text-primary-500 mb-4">Filters</h3>

              {/* Job Type */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Job Type
                </h4>
                <div className="space-y-2">
                  {jobTypes.map((type) => (
                    <label
                      key={type.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="job_type"
                        checked={filters.job_type === type.value}
                        onChange={() => handleFilterChange('job_type', type.value)}
                        className="w-4 h-4 text-primary-500"
                      />
                      <span className="text-sm text-text-muted">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div>
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Work Mode
                </h4>
                <div className="space-y-2">
                  {workModes.map((mode) => (
                    <label
                      key={mode.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="work_mode"
                        checked={filters.work_mode === mode.value}
                        onChange={() => handleFilterChange('work_mode', mode.value)}
                        className="w-4 h-4 text-primary-500"
                      />
                      <span className="text-sm text-text-muted">{mode.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full mt-6 py-2 text-sm text-red-500 hover:bg-red-50 rounded-card transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          {/* Job Results */}
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-card">
                <Search className="w-16 h-16 text-text-muted mx-auto mb-4" />
                <h3 className="text-xl font-medium text-text-primary mb-2">
                  No jobs found
                </h3>
                <p className="text-text-muted mb-4">
                  Try adjusting your search or filters
                </p>
                <button onClick={clearFilters} className="btn-secondary">
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <p className="text-text-muted mb-4">
                  Showing {jobs.length} jobs
                </p>
                <div className="grid gap-6">
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
