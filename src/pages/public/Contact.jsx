import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import FormInput from '../../components/forms/FormInput';
import axiosInstance from '../../api/axiosInstance';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await axiosInstance.post('/contact', data);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      reset();
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'support@jobber.com',
      href: 'mailto:support@jobber.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '123 Business Ave, Suite 100\nSan Francisco, CA 94102',
      href: null,
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon - Fri: 9AM - 6PM PST',
      href: null,
    },
  ];

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Header */}
      <section className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-primary-100">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card">
              <h2 className="font-playfair text-2xl font-semibold text-primary-500 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <FormInput
                  label="Your Name"
                  name="name"
                  required
                  register={register}
                  error={errors.name}
                  placeholder="John Doe"
                />

                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  register={register}
                  error={errors.email}
                  placeholder="john@example.com"
                />

                <FormInput
                  label="Subject"
                  name="subject"
                  required
                  register={register}
                  error={errors.subject}
                  placeholder="How can we help?"
                />

                <div className="mb-4">
                  <label htmlFor="message" className="label label-required">
                    Message
                  </label>
                  <textarea
                    id="message"
                    {...register('message', { required: 'Message is required' })}
                    rows={6}
                    className="input-base resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                  {errors.message && <p className="error-text">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-playfair text-2xl font-semibold text-primary-500 mb-6">
                Get in Touch
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="card flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-card flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text-primary">{info.title}</h3>
                      {info.href ? (
                        <a href={info.href} className="text-text-muted hover:text-primary-500 whitespace-pre-line">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-text-muted whitespace-pre-line">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ Link */}
              <div className="card mt-6 bg-primary-50 border border-primary-200">
                <h3 className="font-medium text-primary-500 mb-2">Frequently Asked Questions</h3>
                <p className="text-text-muted text-sm mb-4">
                  Find quick answers to common questions about JOBBER.
                </p>
                <a href="#faq" className="text-accent-500 hover:text-accent-600 font-medium text-sm">
                  View FAQs &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="h-80 bg-gray-200">
        <div className="w-full h-full flex items-center justify-center">
          <p className="text-text-muted">Map placeholder - integration with Google Maps or similar</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
