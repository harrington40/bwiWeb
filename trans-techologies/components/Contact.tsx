'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaEnvelope, FaPhone, FaSms, FaComments, FaWhatsapp, FaCalendarAlt, FaCheckCircle, FaUserTie, FaTools, FaHandshake, FaUpload, FaTimes } from 'react-icons/fa';

const contactTeam = [
  {
    id: 1,
    name: 'Sarah',
    role: 'Sales Consultant',
    department: 'Sales',
    avatar: 'https://i.pravatar.cc/150?img=5',
    online: true,
    email: 'support@transtechologies.com',
    phone: '+1 (917) 924-4459',
    sms: '+1 (917) 924-4459',
    whatsapp: '+19179244459',
    IconComponent: FaHandshake,
    color: 'from-green-500 to-emerald-600',
    description: 'Product inquiries and quotations'
  },
  {
    id: 2,
    name: 'Marcus',
    role: 'Technical Support Lead',
    department: 'Tech Support',
    avatar: 'https://i.pravatar.cc/150?img=12',
    online: true,
    email: 'support@transtechologies.com',
    phone: '+1 (917) 924-4459',
    sms: '+1 (917) 924-4459',
    whatsapp: '+19179244459',
    IconComponent: FaTools,
    color: 'from-blue-500 to-cyan-600',
    description: 'Technical assistance 24/7'
  },
  {
    id: 3,
    name: 'Emily',
    role: 'Engineering Consultant',
    department: 'Consultation',
    avatar: 'https://i.pravatar.cc/150?img=47',
    online: false,
    email: 'support@transtechologies.com',
    phone: '+1 (917) 924-4459',
    sms: '+1 (917) 924-4459',
    whatsapp: '+19179244459',
    IconComponent: FaUserTie,
    color: 'from-purple-500 to-pink-600',
    description: 'Expert engineering consultation'
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultationType, setConsultationType] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [appointmentVerified, setAppointmentVerified] = useState(false);

  // Anti-spam measures
  const [honeypot, setHoneypot] = useState('');
  const [formLoadTime, setFormLoadTime] = useState<number>(0);
  const [formToken, setFormToken] = useState('');

  // Initialize anti-spam tokens on component mount
  useEffect(() => {
    setFormLoadTime(Date.now());
    setFormToken(Math.random().toString(36).substring(2) + Date.now().toString(36));
  }, []);

  // Max file size: 10MB
  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  const ALLOWED_FILE_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'image/jpeg',
    'image/png',
  ];

  const verifyEmail = async (email: string) => {
    if (!email) return false;
    
    try {
      const response = await fetch('/api/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      setEmailVerified(data.verified);
      setAppointmentVerified(data.hasAppointment);
      return data.verified;
    } catch (error) {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setUploadError('');

    try {
      // Anti-spam validation
      // 1. Check honeypot (bots often fill hidden fields)
      if (honeypot) {
        console.log('🚫 Spam detected: honeypot filled');
        throw new Error('Validation failed. Please try again.');
      }

      // 2. Check form fill time (humans take at least 3 seconds)
      const timeTaken = Date.now() - formLoadTime;
      if (timeTaken < 3000) {
        console.log('🚫 Spam detected: form submitted too quickly');
        throw new Error('Please take your time to fill out the form.');
      }

      // 3. Basic validation
      if (!formData.message || formData.message.length < 10) {
        throw new Error('Please provide a detailed message (minimum 10 characters).');
      }

      // Upload files with security checks
      const fileUrls: string[] = [];
      if (uploadedFiles.length > 0) {
        const formDataFiles = new FormData();
        uploadedFiles.forEach((file) => {
          formDataFiles.append('files', file);
        });
        formDataFiles.append('email', formData.email);
        formDataFiles.append('name', formData.name);
        formDataFiles.append('timestamp', new Date().toISOString());

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formDataFiles,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(uploadResult.error || 'Upload failed');
        }

        if (uploadResult.quarantined && uploadResult.quarantined.length > 0) {
          setUploadError(
            `Warning: ${uploadResult.quarantined.length} file(s) flagged for security review and quarantined. Our team will review them.`
          );
        }

        if (uploadResult.rejected && uploadResult.rejected.length > 0) {
          throw new Error(
            `${uploadResult.rejected.length} file(s) rejected due to security concerns: ${uploadResult.rejected.join(', ')}`
          );
        }

        fileUrls.push(...(uploadResult.urls || []));
      }

      // Submit the message with anti-spam token
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          files: fileUrls,
          formToken,
          timeTaken,
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.${uploadedFiles.length > 0 ? '\n\nYour documents have been securely received and are being processed.' : ''}`);
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
      setUploadedFiles([]);
      setEmailVerified(false);
      setAppointmentVerified(false);
      setHoneypot('');
      // Reset form timing
      setFormLoadTime(Date.now());
      setFormToken(Math.random().toString(36).substring(2) + Date.now().toString(36));
    } catch (error: any) {
      setUploadError(error.message || 'Error sending message. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadError('');

      // Verify email first
      if (!formData.email) {
        setUploadError('Please enter your email address first');
        e.target.value = '';
        return;
      }

      // Check if email is verified and user has appointment
      const isVerified = await verifyEmail(formData.email);
      if (!isVerified) {
        setUploadError('Email not verified. Please contact us first before uploading documents.');
        e.target.value = '';
        return;
      }

      if (!appointmentVerified) {
        setUploadError('You must schedule a consultation before uploading documents.');
        e.target.value = '';
        return;
      }

      const filesArray = Array.from(e.target.files);
      const validFiles: File[] = [];
      const errors: string[] = [];

      for (const file of filesArray) {
        // Check file size
        if (file.size > MAX_FILE_SIZE) {
          errors.push(`${file.name}: File size exceeds 10MB limit`);
          continue;
        }

        // Check file type
        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
          errors.push(`${file.name}: File type not allowed`);
          continue;
        }

        validFiles.push(file);
      }

      if (errors.length > 0) {
        setUploadError(errors.join('\n'));
      }

      if (validFiles.length > 0) {
        setUploadedFiles([...uploadedFiles, ...validFiles]);
      }

      e.target.value = '';
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleScheduleConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Consultation scheduled for ${selectedDate} at ${selectedTime}. We'll send you a confirmation email.`);
    setSelectedDate('');
    setSelectedTime('');
    setConsultationType('');
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fadeIn">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Connect with our team through your preferred channel
            </p>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Team Available Now
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactTeam.map((member) => {
            const Icon = member.IconComponent;
            return (
              <div
                key={member.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-br ${member.color} p-6 text-white relative overflow-hidden`}>
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="relative">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-full border-4 border-white/30 shadow-lg"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${member.online ? 'bg-green-500' : 'bg-gray-400'} border-2 border-white rounded-full ${member.online ? 'animate-pulse' : ''}`}></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <p className="text-white/90 text-sm">{member.role}</p>
                    </div>
                    <div className="opacity-60">
                      <Icon className="text-3xl" />
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                  
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-primary/10 hover:border-primary border-2 border-transparent transition-all group/link"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover/link:bg-primary group-hover/link:text-white transition-colors">
                      <FaEnvelope />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 font-semibold">Email</p>
                      <p className="text-sm text-gray-800 truncate">{member.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${member.phone}`}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-primary/10 hover:border-primary border-2 border-transparent transition-all group/link"
                  >
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover/link:bg-primary group-hover/link:text-white transition-colors">
                      <FaPhone />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 font-semibold">Phone</p>
                      <p className="text-sm text-gray-800">{member.phone}</p>
                    </div>
                  </a>

                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <a
                      href={`sms:${member.sms}`}
                      className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-yellow-50 hover:shadow-md transition-all group/sms"
                    >
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center group-hover/sms:bg-yellow-500 group-hover/sms:text-white transition-colors">
                        <FaSms />
                      </div>
                      <span className="text-xs font-semibold text-gray-700">SMS</span>
                    </a>

                    <a
                      href="#"
                      className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:shadow-md transition-all group/chat"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover/chat:bg-blue-500 group-hover/chat:text-white transition-colors">
                        <FaComments />
                      </div>
                      <span className="text-xs font-semibold text-gray-700">Chat</span>
                    </a>

                    <a
                      href={`https://wa.me/${member.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-green-50 hover:shadow-md transition-all group/wa"
                    >
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover/wa:bg-green-500 group-hover/wa:text-white transition-colors">
                        <FaWhatsapp />
                      </div>
                      <span className="text-xs font-semibold text-gray-700">WhatsApp</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                    <div className={`w-2 h-2 ${member.online ? 'bg-green-500' : 'bg-gray-400'} rounded-full ${member.online ? 'animate-pulse' : ''}`}></div>
                    {member.online ? 'Available Now' : 'Offline - Will respond soon'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white">
                <FaCalendarAlt className="text-xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Schedule Consultation</h3>
                <p className="text-gray-600 text-sm">Book a free 30-minute session</p>
              </div>
            </div>

            <form onSubmit={handleScheduleConsultation} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Consultation Type *
                </label>
                <select
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="">Select consultation type</option>
                  <option value="technical">Technical Consultation</option>
                  <option value="sales">Sales & Pricing</option>
                  <option value="project">Project Planning</option>
                  <option value="support">Support & Troubleshooting</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={minDate}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Select time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-green-600 text-xl mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800 mb-1">Available Slots</p>
                    <p className="text-sm text-green-700">
                      Our experts are available Monday-Friday, 9AM-5PM EST. Weekend appointments available by request.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <FaCalendarAlt />
                <span>Book Consultation</span>
              </button>
            </form>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-white">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Send us a Message</h3>
                <p className="text-gray-600 text-sm">We&apos;ll respond within 4 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => {
                        handleChange(e);
                        setEmailVerified(false);
                        setAppointmentVerified(false);
                      }}
                      placeholder="john@example.com"
                      required
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => verifyEmail(formData.email)}
                      disabled={!formData.email}
                      className="px-4 py-3 bg-primary text-white rounded-xl hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm font-semibold"
                    >
                      Verify
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Service Interest
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="">Select a service</option>
                  <option value="embedded">Embedded Development</option>
                  <option value="software">Software Engineering</option>
                  <option value="fullstack">Full-Spectrum Solution</option>
                  <option value="iot">IoT Solutions</option>
                  <option value="consulting">Consulting</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project..."
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-vertical"
                ></textarea>
              </div>

              {/* Honeypot field - hidden from users but visible to bots */}
              <div className="hidden" aria-hidden="true">
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Attach Files (Optional - Requires Email Verification)
                </label>

                {/* Security Status */}
                {formData.email && (
                  <div className="mb-3 p-3 bg-gray-50 rounded-lg space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Email Status:</span>
                      <span className={`font-semibold ${emailVerified ? 'text-green-600' : 'text-orange-600'}`}>
                        {emailVerified ? '✓ Verified' : '○ Not Verified'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Appointment Status:</span>
                      <span className={`font-semibold ${appointmentVerified ? 'text-green-600' : 'text-orange-600'}`}>
                        {appointmentVerified ? '✓ Scheduled' : '○ Not Scheduled'}
                      </span>
                    </div>
                    {emailVerified && appointmentVerified && (
                      <div className="text-xs text-green-600 font-semibold mt-2">
                        ✓ You can now upload documents
                      </div>
                    )}
                  </div>
                )}

                {uploadError && (
                  <div className="mb-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm whitespace-pre-line">
                    {uploadError}
                  </div>
                )}

                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors">
                  <input
                    type="file"
                    id="file-upload"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                    disabled={!emailVerified || !appointmentVerified}
                  />
                  <label
                    htmlFor="file-upload"
                    className={`cursor-pointer flex flex-col items-center ${(!emailVerified || !appointmentVerified) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <FaUpload className={`text-4xl mb-2 ${emailVerified && appointmentVerified ? 'text-primary' : 'text-gray-400'}`} />
                    <span className="text-sm text-gray-600 font-semibold">
                      {emailVerified && appointmentVerified ? 'Click to upload or drag and drop' : 'Email verification and appointment required'}
                    </span>
                    <span className="text-xs text-gray-400 mt-2">
                      PDF, DOC, TXT, or Images • Max 10MB per file
                    </span>
                    <div className="mt-3 space-y-1">
                      <div className="flex items-center justify-center gap-2 text-xs text-green-600">
                        <span>✓</span>
                        <span>Virus Scanning</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-xs text-green-600">
                        <span>✓</span>
                        <span>Secure Encryption</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-xs text-green-600">
                        <span>✓</span>
                        <span>Quarantine Protection</span>
                      </div>
                    </div>
                  </label>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                      >
                        <div className="flex items-center space-x-2">
                          <FaUpload className="text-primary" />
                          <span className="text-sm text-gray-700">{file.name}</span>
                          <span className="text-xs text-gray-500">
                            ({(file.size / 1024).toFixed(2)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FaTimes />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{uploading ? 'Sending...' : 'Send Message'}</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
