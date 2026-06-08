import React, { useState } from 'react';
import { Award, Calendar, BookOpen, Rocket, CheckCircle } from 'lucide-react';

const Internships = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Full-stack development',
    college: '',
    resumeLink: '',
    coverLetter: ''
  });
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const programs = [
    {
      title: "Full-Stack Development",
      duration: "3 - 6 Months",
      skills: ["HTML5/CSS3", "JavaScript ES6+", "React.js", "Node.js", "Express.js", "MongoDB", "Git & REST APIs"],
      desc: "Master the MERN stack. Students work directly with senior engineers to implement client portals, configure API routes, and deploy systems."
    },
    {
      title: "AI/ML Training & Integration",
      duration: "3 Months",
      skills: ["Python", "TensorFlow", "Pandas & Numpy", "LLM APIs", "RAG Systems", "Prompt Engineering"],
      desc: "Learn how to build AI-assisted products. Interns implement vector search systems, design prompt flows, and work with generative models."
    },
    {
      title: "UI/UX Design Bootcamp",
      duration: "3 Months",
      skills: ["User Research", "Figma Design Systems", "Wireframing", "Micro-Animations", "Auditing"],
      desc: "Craft premium digital experiences. Learn color theory, typographic layout hierarchies, and transition prototyping for web and mobile interfaces."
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
      const response = await fetch('/api/internships', {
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
          phone: '',
          program: 'Full-stack development',
          college: '',
          resumeLink: '',
          coverLetter: ''
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setLoading(false);
      // Auto-hide toast after 5 seconds
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="page-container content-width section-padding">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="badge">ACADEMY & TRAINING</span>
        <h1 className="page-title mt-4">Nurturing Elite Developers</h1>
        <p className="section-desc">
          Work on live client architectures, receive daily peer code reviews, and earn an industry-ready certificate.
        </p>
      </div>

      {/* Programs List */}
      <div className="programs-grid mb-20">
        {programs.map((prog, index) => (
          <div key={index} className="glass-panel prog-card">
            <h2 className="prog-title">{prog.title}</h2>
            <div className="prog-meta">
              <Calendar size={14} className="meta-icon" />
              <span>{prog.duration}</span>
            </div>
            <p className="prog-desc">{prog.desc}</p>
            <div className="prog-skills-box">
              <h4 className="skills-label">SKILLS COVERED:</h4>
              <div className="tech-tags">
                {prog.skills.map((skill, i) => (
                  <span key={i} className="tech-tag-sm">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certificate Details Banner */}
      <section className="glass-panel cert-panel mb-20">
        <div className="cert-inner-grid">
          <div className="cert-icon-wrapper">
            <Award size={64} className="cert-icon" />
          </div>
          <div>
            <h3 className="cert-title">Earn Your Saturn Engineering Certificate</h3>
            <p className="cert-text">
              Upon successful completion of the program, interns receive an official certificate of experience, listing the live projects completed, technology modules mastered, and a reference recommendation letter from their mentor.
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="internship-form-section">
        <div className="glass-panel form-panel max-width-form">
          <div className="text-center mb-8">
            <h2 className="form-panel-title">Apply for Internship</h2>
            <p className="form-panel-desc">Submit your application details below. Our technical mentors will reach out for a code evaluation call.</p>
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
                <label className="form-label" htmlFor="program">Select Program *</label>
                <select
                  name="program"
                  id="program"
                  required
                  value={formData.program}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Full-stack development">Full-Stack Development (MERN)</option>
                  <option value="AI/ML training">AI/ML Training & Integration</option>
                  <option value="UI/UX bootcamp">UI/UX Design Bootcamp</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="college">College or Current Organization</label>
              <input
                type="text"
                name="college"
                id="college"
                value={formData.college}
                onChange={handleChange}
                className="form-input"
                placeholder="College Name / Self-taught"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="resumeLink">Resume Link (Google Drive / GitHub Profile) *</label>
              <input
                type="url"
                name="resumeLink"
                id="resumeLink"
                required
                value={formData.resumeLink}
                onChange={handleChange}
                className="form-input"
                placeholder="https://github.com/yourprofile or https://drive.google.com/..."
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="coverLetter">Why do you want to join Saturn? (Brief)</label>
              <textarea
                name="coverLetter"
                id="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tell us about your programming journey and what you want to build..."
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? 'Submitting Application...' : 'Submit Internship Application'}
            </button>
          </form>
        </div>
      </section>

      {/* Notifications Toast */}
      {status === 'success' && (
        <div className="toast success">
          <CheckCircle size={18} />
          <span>Application submitted successfully! Check your email for further steps.</span>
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

export default Internships;
