import { useState } from 'react';
import { siteConfig } from '../data/siteData';
import './ContactForm.css';

const careTypes = [
  'Personal Care',
  'Companion Care',
  'Medication Assistance',
  'Dementia Care',
  "Alzheimer's Care",
  'Hospice Support',
  'Rehabilitation Support',
  'Post-Surgery Care',
  'Respite Care',
  'Transportation',
  'Mobility Assistance',
  'Vital Signs Monitoring',
  'Fall Prevention',
  'Chronic Disease Support',
  'Not Sure / Multiple Services',
];

const contactMethods = ['Phone Call', 'Email', 'Either'];

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  careType: '',
  contactMethod: '',
  message: '',
  consent: false,
};

function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.phone.trim() && !form.email.trim()) {
      errs.phone = 'Phone or email is required.';
      errs.email = 'Phone or email is required.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.careType) errs.careType = 'Please select a type of care.';
    if (!form.contactMethod) errs.contactMethod = 'Please select a preferred contact method.';
    if (!form.consent) errs.consent = 'You must agree to be contacted.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="contact-form__success" role="status">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--color-success)" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
        <h3>Thank You!</h3>
        <p>Your message has been received. We'll get back to you within 24 hours to discuss your care needs.</p>
        <button
          className="btn btn-secondary"
          onClick={() => setSubmitted(false)}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="form-group">
        <label htmlFor="fullName">Full Name <span aria-hidden="true">*</span></label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Your full name"
          aria-required="true"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
        />
        {errors.fullName && <span className="form-error" id="fullName-error" role="alert">{errors.fullName}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="(555) 123-4567"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && <span className="form-error" id="phone-error" role="alert">{errors.phone}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span className="form-error" id="email-error" role="alert">{errors.email}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="careType">Type of Care Needed <span aria-hidden="true">*</span></label>
          <select
            id="careType"
            name="careType"
            value={form.careType}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.careType}
            aria-describedby={errors.careType ? 'careType-error' : undefined}
          >
            <option value="">Select a service...</option>
            {careTypes.map((ct) => (
              <option key={ct} value={ct}>{ct}</option>
            ))}
          </select>
          {errors.careType && <span className="form-error" id="careType-error" role="alert">{errors.careType}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="contactMethod">Preferred Contact Method <span aria-hidden="true">*</span></label>
          <select
            id="contactMethod"
            name="contactMethod"
            value={form.contactMethod}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.contactMethod}
            aria-describedby={errors.contactMethod ? 'contactMethod-error' : undefined}
          >
            <option value="">Select method...</option>
            {contactMethods.map((cm) => (
              <option key={cm} value={cm}>{cm}</option>
            ))}
          </select>
          {errors.contactMethod && <span className="form-error" id="contactMethod-error" role="alert">{errors.contactMethod}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your needs, schedule preferences, or any questions..."
          rows={4}
        />
      </div>

      <div className="form-group form-group--checkbox">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={form.consent}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? 'consent-error' : undefined}
        />
        <label htmlFor="consent">
          I consent to being contacted by {siteConfig.businessName} regarding my care inquiry. My information will be kept private and never shared.
        </label>
        {errors.consent && <span className="form-error" id="consent-error" role="alert">{errors.consent}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn--lg contact-form__submit" disabled={submitting}>
        {submitting ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
}

export default ContactForm;
