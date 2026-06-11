import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Building2,
  Users,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Star,
} from 'lucide-react';
import JobCard from '../../components/ui/JobCard';
import Navbar from '../../components/common/Navbar';
import { mockJobs, testimonials } from '../../data/mockData';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Filter featured jobs from mock data
    setFeaturedJobs(mockJobs.slice(0, 6));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (location) params.append('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  const stats = [
    { label: 'Active Jobs', value: '10,000+', icon: Briefcase },
    { label: 'Companies', value: '5,000+', icon: Building2 },
    { label: 'Job Seekers', value: '100,000+', icon: Users },
    { label: 'Successful Hires', value: '25,000+', icon: CheckCircle },
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Sign up and build your professional profile showcasing your skills and experience.',
    },
    {
      number: '02',
      title: 'Search & Apply',
      description: 'Browse thousands of jobs and apply to positions that match your career goals.',
    },
    {
      number: '03',
      title: 'Get Hired',
      description: 'Connect with top employers and land your dream job with our streamlined process.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Find Your Dream Job Today
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto mb-10">
            Connect with top employers and discover career opportunities that match your skills and ambitions.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 p-4 bg-white rounded-card shadow-elevated">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-input focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  placeholder="City, state, or remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-input focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <button type="submit" className="btn-accent px-8 py-3">
                Search Jobs
              </button>
            </div>
          </form>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link
              to="/jobs?job_type=full_time"
              className="px-4 py-2 bg-white/10 text-white text-sm rounded-card hover:bg-white/20 transition-colors"
            >
              Full-time
            </Link>
            <Link
              to="/jobs?work_mode=remote"
              className="px-4 py-2 bg-white/10 text-white text-sm rounded-card hover:bg-white/20 transition-colors"
            >
              Remote
            </Link>
            <Link
              to="/jobs?job_type=contract"
              className="px-4 py-2 bg-white/10 text-white text-sm rounded-card hover:bg-white/20 transition-colors"
            >
              Contract
            </Link>
            <Link
              to="/jobs"
              className="px-4 py-2 bg-white/10 text-white text-sm rounded-card hover:bg-white/20 transition-colors"
            >
              All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-10 h-10 text-accent-500 mx-auto mb-3" />
                <p className="font-playfair text-3xl font-bold text-primary-500">
                  {stat.value}
                </p>
                <p className="text-text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-primary-500">
                Featured Jobs
              </h2>
              <p className="text-text-muted mt-2">
                Discover top opportunities from leading companies
              </p>
            </div>
            <Link
              to="/jobs"
              className="hidden md:flex items-center gap-2 text-accent-500 hover:text-accent-600 font-medium"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <Link
            to="/jobs"
            className="md:hidden btn-secondary w-full mt-6 text-center"
          >
            View All Jobs
          </Link>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500">
              How It Works
            </h2>
            <p className="text-text-muted mt-2">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-white p-8 rounded-card shadow-card text-center"
              >
                <span className="font-playfair text-5xl font-bold text-accent-200">
                  {step.number}
                </span>
                <h3 className="font-playfair text-xl font-semibold text-primary-500 mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="text-text-muted">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 text-accent-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500">
              What Our Users Say
            </h2>
            <p className="text-text-muted mt-2">
              Success stories from job seekers and employers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-accent-500 fill-accent-500"
                    />
                  ))}
                </div>
                <p className="text-text-primary mb-4">{testimonial.content}</p>
                <div className="pt-4 border-t">
                  <p className="font-medium text-primary-500">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-muted">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-100 mb-8">
            Join thousands of professionals who found their perfect job through JOBBER
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="btn-accent">
              Create Free Account
            </Link>
            <Link to="/jobs" className="btn-secondary">
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-8 h-8 text-accent-500" />
                <span className="font-playfair text-xl font-bold">JOBBER</span>
              </div>
              <p className="text-primary-200 text-sm">
                Connecting talent with opportunity. Your dream career starts here.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Job Seekers</h4>
              <ul className="space-y-2 text-sm text-primary-200">
                <li><Link to="/jobs" className="hover:text-white">Browse Jobs</Link></li>
                <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Employers</h4>
              <ul className="space-y-2 text-sm text-primary-200">
                <li><Link to="/company/login" className="hover:text-white">Company Login</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Sales</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-primary-200">
                <li><Link to="/contact" className="hover:text-white">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-primary-700 text-sm text-primary-300 text-center">
            <p>&copy; {new Date().getFullYear()} JOBBER. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
