import { Link } from 'react-router-dom';
import { Briefcase, Target, Heart, Shield, Users, Award, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'We continuously evolve our platform to meet the changing needs of the job market.',
    },
    {
      icon: Heart,
      title: 'Empathy',
      description: 'We understand the challenges of job searching and hiring, and design our solutions accordingly.',
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'We maintain the highest standards of data security and transparency in all our operations.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster connections between job seekers, employers, and recruitment professionals.',
    },
  ];

  const team = [
    {
      name: 'David Miller',
      role: 'CEO & Founder',
      bio: 'Former HR executive with 15+ years experience in talent acquisition.',
    },
    {
      name: 'Jennifer Walsh',
      role: 'CTO',
      bio: 'Tech veteran who has led engineering teams at Fortune 500 companies.',
    },
    {
      name: 'Robert Chen',
      role: 'Head of Product',
      bio: 'Product leader passionate about creating user-centric experiences.',
    },
    {
      name: 'Amanda Torres',
      role: 'Head of Customer Success',
      bio: 'Dedicated to ensuring every user finds value in our platform.',
    },
  ];

  const milestones = [
    { year: '2018', event: 'JOBBER founded with a mission to transform recruitment' },
    { year: '2019', event: 'Launched vendor portal for recruitment agencies' },
    { year: '2020', event: 'Reached 10,000 active job listings' },
    { year: '2021', event: 'Expanded to serve enterprise clients' },
    { year: '2022', event: 'Surpassed 100,000 successful job placements' },
    { year: '2023', event: 'Introduced AI-powered job matching technology' },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            About JOBBER
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            We're on a mission to connect talented professionals with their dream careers
            and help companies find the perfect candidates.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              JOBBER was created to solve the inefficiencies we saw in traditional recruitment.
              We believe that finding the right job or the right candidate shouldn't be a
              frustrating, lengthy process. Our platform brings together job seekers, employers,
              and recruitment vendors in a seamless ecosystem that benefits everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500 mb-4">
              Our Values
            </h2>
            <p className="text-text-muted">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card text-center">
                <div className="w-14 h-14 bg-accent-100 rounded-card flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-accent-500" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary-500 mb-2">
                  {value.title}
                </h3>
                <p className="text-text-muted text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500 mb-4">
              Meet Our Team
            </h2>
            <p className="text-text-muted">
              The people behind JOBBER's success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-3xl font-bold text-primary-500">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary-500">
                  {member.name}
                </h3>
                <p className="text-accent-500 text-sm mb-3">{member.role}</p>
                <p className="text-text-muted text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-primary-500 mb-4">
              Our Journey
            </h2>
            <p className="text-text-muted">
              Key milestones in JOBBER's growth
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200" />

            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent-500 rounded-full transform -translate-x-1/2" />
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  }`}
                >
                  <span className="text-accent-500 font-bold text-lg">
                    {milestone.year}
                  </span>
                  <p className="text-text-primary mt-1">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 px-4 bg-primary-500">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <p className="font-playfair text-4xl font-bold">100K+</p>
              <p className="text-primary-200 mt-1">Jobs Posted</p>
            </div>
            <div>
              <p className="font-playfair text-4xl font-bold">50K+</p>
              <p className="text-primary-200 mt-1">Companies</p>
            </div>
            <div>
              <p className="font-playfair text-4xl font-bold">250K+</p>
              <p className="text-primary-200 mt-1">Candidates</p>
            </div>
            <div>
              <p className="font-playfair text-4xl font-bold">95%</p>
              <p className="text-primary-200 mt-1">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl font-bold text-primary-500 mb-4">
            Join Our Community
          </h2>
          <p className="text-text-muted mb-8">
            Whether you're looking for your next career opportunity or seeking top talent,
            JOBBER is here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="btn-primary">
              Get Started <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
