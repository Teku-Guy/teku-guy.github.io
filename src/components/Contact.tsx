import { useState, type FormEvent, type ChangeEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import { validateEmail, capitalizeFirstLetter } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/constants';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Contact() {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const validateField = (name: string, value: string): string => {
    if (!value.trim()) {
      return `${capitalizeFirstLetter(name)} is required.`;
    }
    
    if (name === 'email' && !validateEmail(value)) {
      return 'Please enter a valid email address.';
    }
    
    return '';
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => new Set(prev).add(name));
    
    const error = validateField(name, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    try {
      // Validate all fields
      const newErrors: FormErrors = {};
      Object.entries(formState).forEach(([key, value]) => {
        const error = validateField(key, value);
        if (error) newErrors[key] = error;
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setTouched(new Set(Object.keys(formState)));
        return;
      }

      // Submit form (opens email client)
      const mailtoLink = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(`Name: ${formState.name}\n\n${formState.message}`)}`;
      window.location.href = mailtoLink;
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: 'An error occurred while submitting the form. Please try again.' });
    }
  };

  return (
    <section 
      id="contact" 
      className="px-6 md:px-20 py-20 md:py-32 bg-gradient-to-b from-transparent to-black/20 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">
            Got an App Idea or Unfinished Project?
          </h2>
          <p className="text-2xl text-text-secondary">
            Let's Get in Touch!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left Column - Info */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Let's Work Together?</h3>
            <div className="h-1 w-20 bg-gradient-to-r from-accent-primary to-accent-secondary mb-6 rounded-full" />
            
            <div className="space-y-4 text-text-secondary text-lg">
              <p>Decided to work with me? Or have any questions?</p>
              <p>Shoot me an email and I'll be happy to work it out!</p>
              <p>I'm always looking to work on new projects or tasks.</p>
              <p>
                Feel free to fill out the form or email directly to{' '}
                <a 
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-text-primary hover:text-text-secondary underline transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-surface border border-border rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name:
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your name"
                  className={`
                    w-full px-4 py-3 
                    bg-white/5 border rounded-lg 
                    focus:outline-none focus:border-accent-primary
                    transition-all text-text-primary placeholder:text-text-muted
                    ${touched.has('name') && errors.name ? 'border-red-500' : 'border-border'}
                  `}
                />
                {touched.has('name') && errors.name && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email:
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your.email@example.com"
                  className={`
                    w-full px-4 py-3 
                    bg-white/5 border rounded-lg 
                    focus:outline-none focus:border-accent-primary
                    transition-all text-text-primary placeholder:text-text-muted
                    ${touched.has('email') && errors.email ? 'border-red-500' : 'border-border'}
                  `}
                />
                {touched.has('email') && errors.email && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject:
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="New Project Idea"
                  className={`
                    w-full px-4 py-3 
                    bg-white/5 border rounded-lg 
                    focus:outline-none focus:border-accent-primary
                    transition-all text-text-primary placeholder:text-text-muted
                    ${touched.has('subject') && errors.subject ? 'border-red-500' : 'border-border'}
                  `}
                />
                {touched.has('subject') && errors.subject && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message:
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  placeholder="Details and contact info"
                  className={`
                    w-full px-4 py-3 
                    bg-white/5 border rounded-lg 
                    focus:outline-none focus:border-accent-primary
                    transition-all text-text-primary placeholder:text-text-muted
                    resize-none
                    ${touched.has('message') && errors.message ? 'border-red-500' : 'border-border'}
                  `}
                />
                {touched.has('message') && errors.message && (
                  <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent-primary hover:bg-accent-primary/80 text-white rounded-lg transition-all font-medium"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}