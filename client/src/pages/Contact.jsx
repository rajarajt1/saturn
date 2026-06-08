import React, { useState } from 'react';
import { Mail, MapPin, MessageSquare, Calendar, Phone, CheckCircle, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    services: []
  });
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const availableServices = [
    "Web Development",
    "Mobile Apps",
    "AI Integration",
    "SaaS Products",
    "UI/UX Design",
    "Cloud & DevOps"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleServiceChange = (serviceName) => {
    const { services } = formData;
    if (services.includes(serviceName)) {
      setFormData({
        ...formData,
        services: services.filter(s => s !== serviceName)
      });
    } else {
      setFormData({
        ...formData,
        services: [...services, serviceName]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          message: '',
          services: []
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="page-container content-width section-padding">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="badge">CONTACT US</span>
        <h1 className="page-title mt-4">Let's Build the Future</h1>
        <p className="section-desc">
          Have an idea for a Web, Mobile or AI platform? Get in touch with our product team to schedule a technical discovery call.
        </p>
      </div>

      <div className="contact-grid">
        {/* Info Col */}
        <div className="contact-info-col">
          <h2 className="section-title mb-6">Contact Channels</h2>
          
          <div className="contact-card-info glass-panel mb-6">
            <div className="info-icon-wrapper"><Mail size={20} /></div>
            <div>
              <p className="info-label">Email Support</p>
              <a href="mailto:hello@saturn.tech" className="info-link">hello@saturn.tech</a>
            </div>
          </div>

          <div className="contact-card-info glass-panel mb-6">
            <div className="info-icon-wrapper"><MapPin size={20} /></div>
            <div>
              <p className="info-label">Chennai Office</p>
              <p className="info-text">12, Space Tech Park, OMR, Chennai, TN, India - 600096</p>
            </div>
          </div>

          <div className="contact-card-info glass-panel mb-6">
            <div className="info-icon-wrapper"><MessageSquare size={20} /></div>
            <div>
              <p className="info-label">Direct Chat</p>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-2">
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Simulated Booking Panel */}
          <div className="meeting-booking-panel glass-panel mt-8">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="text-[#06b6d4]" size={24} />
              <h3 className="meeting-title">Book a 30-min Call</h3>
            </div>
            <p className="meeting-desc">Select a slot to discuss project scopes, mockups, and database migrations with our leads.</p>
            <div className="slots-grid mt-4">
              <div className="slot-item">Tomorrow 3:00 PM (IST)</div>
              <div className="slot-item">Tomorrow 5:00 PM (IST)</div>
              <div className="slot-item">Wednesday 10:00 AM (IST)</div>
            </div>
            <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-secondary w-full justify-center mt-4">
              <span>View Full Calendar</span>
            </a>
          </div>
        </div>

        {/* Form Col */}
        <div className="contact-form-col">
          <div className="glass-panel form-panel">
            <h2 className="form-panel-title mb-6">Send an Inquiry</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="johndoe@email.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="company">Company / Startup Name</label>
                <input
                  type="text"
                  name="company"
                  id="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Fintech Inc."
                />
              </div>

              <div className="form-group">
                <label className="form-label">Services of Interest</label>
                <div className="services-checkboxes-grid">
                  {availableServices.map((service, i) => {
                    const isChecked = formData.services.includes(service);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleServiceChange(service)}
                        className={`service-checkbox-btn ${isChecked ? 'active' : ''}`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Project Requirements / Brief *</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Describe your goals, targets, required integrations, and timeline..."
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                {loading ? 'Sending Inquiry...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Notifications Toast */}
      {status === 'success' && (
        <div className="toast success">
          <CheckCircle size={18} />
          <span>Inquiry sent successfully! Our engineering team will contact you shortly.</span>
        </div>
      )}
      {status === 'error' && (
        <div className="toast error">
          <span>Submission failed. Please check your inputs or try again later.</span>
        </div>
      )}
    </div>
  );
};

export default Contact;
