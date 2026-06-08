import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, CheckCircle } from 'lucide-react';

const Careers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Full-stack Developer',
    experienceYears: '0',
    resumeLink: '',
    portfolioLink: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const jobs = [
    {
      title: "Senior Full-Stack Developer",
      type: "Full-Time",
      location: "Chennai (OMR) / Hybrid",
      salary: "Competitive",
      desc: "Lead MERN stack architectures. Manage API design, Mongoose integration schemas, state routing optimization, and mentor incoming junior engineering talent."
    },
    {
      title: "AI Integration Engineer",
      type: "Full-Time",
      location: "Chennai / Hybrid",
      salary: "Competitive",
      desc: "Implement systems connecting LangChain nodes, OpenAI models, vector databases, and offline LLM nodes. Oversee clean API parsing and token optimization."
    },
    {
      title: "UI/UX Front-End Designer",
      type: "Full-Time",
      location: "Chennai / Remote option",
      salary: "Competitive",
      desc: "Collaborate with product leads to wireframe interfaces, coordinate design tokens, write optimized vanilla CSS layouts, and audit Core Web Vitals (LCP/INP)."
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          experienceYears: Number(formData.experienceYears)
        })
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          role: 'Full-stack Developer',
          experienceYears: '0',
          resumeLink: '',
          portfolioLink: '',
          message: ''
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
        <span className="badge">CAREERS</span>
        <h1 className="page-title mt-4">Join Saturn's Flight</h1>
        <p className="section-desc">
          Build premium, investor-ready web and AI applications while scaling your career alongside high-growth startups globally.
        </p>
      </div>

      {/* Jobs Openings */}
      <div className="jobs-list mb-20">
        <h2 className="section-title mb-8">Active Openings</h2>
        <div className="jobs-grid-wrapper">
          {jobs.map((job, index) => (
            <div key={index} className="glass-panel job-card mb-6">
              <div className="job-card-header">
                <h3 className="job-title-text">{job.title}</h3>
                <div className="job-tags">
                  <span className="job-tag-item"><Briefcase size={12} /> {job.type}</span>
                  <span className="job-tag-item"><MapPin size={12} /> {job.location}</span>
                </div>
              </div>
              <p className="job-desc-text mt-4">{job.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Application Form */}
      <section className="careers-form-section">
        <div className="glass-panel form-panel max-width-form">
          <div className="text-center mb-8">
            <h2 className="form-panel-title">Submit Career Application</h2>
            <p className="form-panel-desc">Submit your credentials below. Our talent acquisition lead will follow up for initial technical reviews.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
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
                  placeholder="Jane Doe"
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
                  placeholder="janedoe@email.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="role">Desired Role *</label>
                <select
                  name="role"
                  id="role"
                  required
                  value={formData.role}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Full-stack Developer">Full-Stack Developer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="AI Integration Engineer">AI Integration Engineer</option>
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="experienceYears">Years of Experience *</label>
                <input
                  type="number"
                  name="experienceYears"
                  id="experienceYears"
                  required
                  min="0"
                  max="30"
                  value={formData.experienceYears}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. 3"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="portfolioLink">Portfolio / GitHub Link</label>
                <input
                  type="url"
                  name="portfolioLink"
                  id="portfolioLink"
                  value={formData.portfolioLink}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="https://github.com/..."
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="resumeLink">Resume PDF Link *</label>
              <input
                type="url"
                name="resumeLink"
                id="resumeLink"
                required
                value={formData.resumeLink}
                onChange={handleChange}
                className="form-input"
                placeholder="https://drive.google.com/your-resume.pdf"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">Cover Note / Remarks</label>
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tell us about complex architectures you've built, or challenges you've solved..."
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? 'Submitting Application...' : 'Submit Career Application'}
            </button>
          </form>
        </div>
      </section>

      {/* Notifications Toast */}
      {status === 'success' && (
        <div className="toast success">
          <CheckCircle size={18} />
          <span>Application submitted successfully! Our tech panel will evaluate your profile.</span>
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

export default Careers;
