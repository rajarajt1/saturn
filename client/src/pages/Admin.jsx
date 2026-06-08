import React, { useState, useEffect } from 'react';
import { LogIn, Users, FileText, Phone, Mail, Trash2, ShieldCheck, LogOut, CheckCircle, AlertTriangle } from 'lucide-react';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Dashboard Data
  const [submissions, setSubmissions] = useState({
    contacts: [],
    internships: [],
    careers: []
  });
  const [activeTab, setActiveTab] = useState('contacts'); // 'contacts' | 'internships' | 'careers'
  const [statusMessage, setStatusMessage] = useState('');

  // Check if token exists in localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('saturn_admin_token');
    if (savedToken) {
      setToken(savedToken);
      setIsLoggedIn(true);
      fetchSubmissions(savedToken);
    }
  }, []);

  const fetchSubmissions = async (authToken) => {
    try {
      const response = await fetch('/api/admin/submissions', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmissions(data.data);
      } else {
        // Token might have expired
        handleLogout();
      }
    } catch (err) {
      console.error(err);
      setError('Could not connect to database.');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        localStorage.setItem('saturn_admin_token', data.token);
        setToken(data.token);
        setIsLoggedIn(true);
        fetchSubmissions(data.token);
        setPassword('');
        setUsername('');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      setError('Server Error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this submission?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/submissions/${type}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatusMessage('Item deleted successfully.');
        // Update local state
        setSubmissions({
          ...submissions,
          [type]: submissions[type].filter(item => item._id !== id)
        });
        setTimeout(() => setStatusMessage(''), 3000);
      } else {
        setError(data.error || 'Could not delete item.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection error occurred.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('saturn_admin_token');
    setToken('');
    setIsLoggedIn(false);
    setSubmissions({ contacts: [], internships: [], careers: [] });
  };

  if (!isLoggedIn) {
    return (
      <div className="page-container content-width section-padding flex justify-center items-center">
        <div className="glass-panel form-panel max-width-form admin-login-card">
          <div className="text-center mb-8">
            <div className="admin-lock-icon"><LogIn size={32} /></div>
            <h1 className="form-panel-title mt-4">Admin Console</h1>
            <p className="form-panel-desc">Access secure databases of form inquiries, internship bootcamps, and career openings.</p>
          </div>

          {error && (
            <div className="admin-error-box mb-4">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input
                type="text"
                name="username"
                id="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                placeholder="admin"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? 'Logging In...' : 'Verify Identity'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container content-width section-padding">
      <div className="admin-dashboard-header mb-8">
        <div>
          <span className="badge">SECURED AREA</span>
          <h1 className="page-title mt-2">Saturn Submissions Hub</h1>
        </div>
        <button onClick={handleLogout} className="btn-secondary btn-logout">
          <LogOut size={16} />
          <span>Close Session</span>
        </button>
      </div>

      {statusMessage && (
        <div className="admin-success-toast mb-6">
          <CheckCircle size={16} />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Metrics Banner */}
      <div className="admin-metrics-grid mb-12">
        <div className="glass-panel metric-box-item" onClick={() => setActiveTab('contacts')}>
          <div className="metric-header-item">
            <Mail size={20} className="text-[#06b6d4]" />
            <span className="metric-label">CONTACT INQUIRIES</span>
          </div>
          <p className="metric-number">{submissions.contacts.length}</p>
        </div>

        <div className="glass-panel metric-box-item" onClick={() => setActiveTab('internships')}>
          <div className="metric-header-item">
            <Users size={20} className="text-[#6366f1]" />
            <span className="metric-label">INTERNSHIP APPS</span>
          </div>
          <p className="metric-number">{submissions.internships.length}</p>
        </div>

        <div className="glass-panel metric-box-item" onClick={() => setActiveTab('careers')}>
          <div className="metric-header-item">
            <FileText size={20} className="text-[#c084fc]" />
            <span className="metric-label">DEVELOPER APPS</span>
          </div>
          <p className="metric-number">{submissions.careers.length}</p>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="admin-nav-tabs mb-6">
        <button
          onClick={() => setActiveTab('contacts')}
          className={`admin-tab ${activeTab === 'contacts' ? 'active' : ''}`}
        >
          Contact Inquiries ({submissions.contacts.length})
        </button>
        <button
          onClick={() => setActiveTab('internships')}
          className={`admin-tab ${activeTab === 'internships' ? 'active' : ''}`}
        >
          Internship Applications ({submissions.internships.length})
        </button>
        <button
          onClick={() => setActiveTab('careers')}
          className={`admin-tab ${activeTab === 'careers' ? 'active' : ''}`}
        >
          Developer Applications ({submissions.careers.length})
        </button>
      </div>

      {/* Submissions Panel Tables */}
      <div className="admin-table-container glass-panel">
        {activeTab === 'contacts' && (
          <div className="table-responsive">
            {submissions.contacts.length === 0 ? (
              <p className="no-data-text">No contact inquiries found in database.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Submitted At</th>
                    <th>Sender Info</th>
                    <th>Message Details</th>
                    <th>Services</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.contacts.map((item) => (
                    <tr key={item._id}>
                      <td className="date-cell">{new Date(item.createdAt).toLocaleString()}</td>
                      <td>
                        <p className="bold-name">{item.name}</p>
                        <p className="sub-text">{item.email}</p>
                        {item.company && <p className="company-text">Company: {item.company}</p>}
                      </td>
                      <td className="message-cell">{item.message}</td>
                      <td>
                        <div className="tech-tags">
                          {item.services.map((s, i) => (
                            <span key={i} className="tech-tag-sm">{s}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete('contacts', item._id)}
                          className="btn-delete-row"
                          title="Delete submission"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'internships' && (
          <div className="table-responsive">
            {submissions.internships.length === 0 ? (
              <p className="no-data-text">No internship applications found in database.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Submitted At</th>
                    <th>Applicant</th>
                    <th>Program</th>
                    <th>Resume / GitHub</th>
                    <th>Cover Letter</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.internships.map((item) => (
                    <tr key={item._id}>
                      <td className="date-cell">{new Date(item.createdAt).toLocaleString()}</td>
                      <td>
                        <p className="bold-name">{item.name}</p>
                        <p className="sub-text">{item.email}</p>
                        <p className="sub-text">{item.phone}</p>
                        {item.college && <p className="company-text">College: {item.college}</p>}
                      </td>
                      <td className="program-cell">{item.program}</td>
                      <td>
                        <a href={item.resumeLink} target="_blank" rel="noopener noreferrer" className="resume-external-link">
                          View Link
                        </a>
                      </td>
                      <td className="message-cell">{item.coverLetter || 'N/A'}</td>
                      <td>
                        <button
                          onClick={() => handleDelete('internships', item._id)}
                          className="btn-delete-row"
                          title="Delete submission"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'careers' && (
          <div className="table-responsive">
            {submissions.careers.length === 0 ? (
              <p className="no-data-text">No career applications found in database.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Submitted At</th>
                    <th>Candidate</th>
                    <th>Desired Role & Exp</th>
                    <th>Portfolio & Resume</th>
                    <th>Message Remarks</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.careers.map((item) => (
                    <tr key={item._id}>
                      <td className="date-cell">{new Date(item.createdAt).toLocaleString()}</td>
                      <td>
                        <p className="bold-name">{item.name}</p>
                        <p className="sub-text">{item.email}</p>
                        <p className="sub-text">{item.phone}</p>
                      </td>
                      <td>
                        <p className="role-text-bold">{item.role}</p>
                        <p className="exp-text">{item.experienceYears} Years Experience</p>
                      </td>
                      <td>
                        <div className="link-stack">
                          <a href={item.resumeLink} target="_blank" rel="noopener noreferrer" className="resume-external-link">
                            Resume Link
                          </a>
                          {item.portfolioLink && (
                            <a href={item.portfolioLink} target="_blank" rel="noopener noreferrer" className="portfolio-external-link">
                              Portfolio / GitHub
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="message-cell">{item.message || 'N/A'}</td>
                      <td>
                        <button
                          onClick={() => handleDelete('careers', item._id)}
                          className="btn-delete-row"
                          title="Delete submission"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
