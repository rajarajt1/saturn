import React, { useState } from 'react';
import { ExternalLink, Terminal, Shield, Eye, Code } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      title: "FinSphere Web Dashboard",
      category: "Dashboards",
      desc: "A high-frequency investment analytics dashboard showing asset values, predictive market curves, and secure account connections.",
      tech: ["React.js", "Vite", "Node.js", "MongoDB", "Socket.io", "Chart.js"],
      metrics: "Processes 2,000 requests/sec with under 50ms latency."
    },
    {
      title: "MedVibe Mobile Platform",
      category: "Mobile Apps",
      desc: "Cross-platform application built for medical centers, allowing doctors to view patient charts, upload diagnoses, and chat securely.",
      tech: ["React Native", "Redux", "Node.js", "MongoDB", "Express", "Firebase"],
      metrics: "Serves 15,000 daily active healthcare providers."
    },
    {
      title: "LexiBot AI Legal Assistant",
      category: "AI Tools",
      desc: "A custom LLM integration helping corporate teams parse legal documents, highlight clause discrepancies, and summarize legal jargon.",
      tech: ["Python", "Pinecone", "OpenAI GPT-4 API", "LangChain", "React.js"],
      metrics: "Reduces contract analysis time by 75%."
    },
    {
      title: "ScribeFlow SaaS App",
      category: "SaaS",
      desc: "An enterprise document translation pipeline that processes PDF templates and outputs localized text preserving original layout structure.",
      tech: ["Next.js", "Express.js", "Docker", "AWS S3", "PostgreSQL"],
      metrics: "Translated over 1.2M multi-format documents."
    },
    {
      title: "AeroSim Concept Hub",
      category: "Concept Projects",
      desc: "A 3D simulation widget rendering aero-dynamic flow fields in the browser using custom vector math and shader computations.",
      tech: ["HTML5 Canvas", "Three.js", "WebAssembly", "JavaScript"],
      metrics: "Runs stable 60 FPS directly inside mobile browsers."
    },
    {
      title: "SaturnAgent Bot Widget",
      category: "AI Tools",
      desc: "Our production chatbot widget, showing live capability of RAG indexing to respond to product queries instantly.",
      tech: ["React.js", "TailwindCSS", "Express", "MongoDB", "LangChain"],
      metrics: "Handles 90% of basic user support tickets automatically."
    }
  ];

  const categories = ['All', 'AI Tools', 'Dashboards', 'SaaS', 'Mobile Apps', 'Concept Projects'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="page-container content-width section-padding">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="badge">PORTFOLIO</span>
        <h1 className="page-title mt-4">Selected Case Studies</h1>
        <p className="section-desc">
          Explore our portfolio of production-ready web interfaces, custom databases, and artificial intelligence widgets.
        </p>
      </div>

      {/* Category filter tabs */}
      <div className="portfolio-filter-tabs mb-12">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setFilter(cat)}
            className={`filter-tab ${filter === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="portfolio-grid">
        {filteredProjects.map((project, index) => (
          <div key={index} className="glass-panel glass-panel-hover portfolio-card">
            <div className="portfolio-category-badge">{project.category}</div>
            
            <h3 className="portfolio-card-title mt-2">{project.title}</h3>
            
            <p className="portfolio-card-desc mt-2">{project.desc}</p>
            
            <div className="portfolio-tech-list mt-4">
              <span className="tech-label">STACK:</span>
              <div className="tech-tags-wrapper">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag-sm">{t}</span>
                ))}
              </div>
            </div>

            <div className="portfolio-metrics-box mt-4">
              <span className="metrics-label">PERFORMANCE METRIC:</span>
              <p className="metrics-value">{project.metrics}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
