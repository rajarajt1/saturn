import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Smartphone, Cpu, Palette, LineChart, Layers, HelpCircle, Cloud, ArrowRight } from 'lucide-react';

const Services = () => {
  const serviceItems = [
    {
      icon: <Terminal size={28} />,
      title: "Web Development",
      desc: "We build fast, secure, and SEO-optimized web systems. From Single Page Applications (SPAs) using React to server-side rendered architectures, our code is optimized for Largest Contentful Paint (LCP) and visual stability.",
      process: "Blueprint Design -> Prototyping -> Component Development -> API Integration -> Deployment",
      techs: ["React", "Node.js", "Express", "Vite", "TypeScript", "Next.js"]
    },
    {
      icon: <Smartphone size={28} />,
      title: "Mobile App Development",
      desc: "High-fidelity, responsive mobile applications developed for iOS and Android. We prioritize smooth gestures, clean storage synchronization, offline support, and native performance.",
      process: "UX Wireframing -> Native Prototype -> Architecture Setup -> Feature Iteration -> App Store Launch",
      techs: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Redux Toolkit"]
    },
    {
      icon: <Cpu size={28} />,
      title: "AI Solutions & Automation",
      desc: "Integrating generative intelligence and ML workflows. We design custom GPT/LLM nodes, vector search querying engines, customer support chatbot layers, and predictive models.",
      process: "Data Wrangling -> Model Training/Fine-tuning -> API Integration -> Prompt Engineering -> Testing",
      techs: ["Python", "TensorFlow", "PyTorch", "LangChain", "OpenAI API", "Pinecone"]
    },
    {
      icon: <Layers size={28} />,
      title: "SaaS Product Development",
      desc: "Creating cloud-native, multi-tenant software systems. We focus on role-based authentication, subscription billing, API rate-limiting, and reliable horizontal scaling databases.",
      process: "Database Schema -> Auth Setup -> Core Features -> Billing Sync -> Load Testing -> Release",
      techs: ["Node.js", "MongoDB", "PostgreSQL", "Stripe API", "Docker", "JWT"]
    },
    {
      icon: <Palette size={28} />,
      title: "UI/UX Design",
      desc: "Our design team creates sleek, futuristic dark-mode and light-mode layout systems using modern typography, interactive prototypes, and precise alignment variables.",
      process: "User Research -> Wireframes -> Design Systems -> Interactive Prototypes -> Usability Auditing",
      techs: ["Figma", "Adobe CC", "HTML5/CSS3", "SVG Animation", "Chrome DevTools"]
    },
    {
      icon: <LineChart size={28} />,
      title: "Digital Marketing",
      desc: "Technical SEO, search console indexing, and multi-channel campaign architectures designed to drive inbound pipeline and student recruitment.",
      process: "SEO Audit -> Keyword Strategy -> Content Generation -> PPC Architecture -> Analytics Reporting",
      techs: ["Google Analytics", "Google Search Console", "Meta Ads", "Ahrefs", "Tag Manager"]
    },
    {
      icon: <HelpCircle size={28} />,
      title: "Product Consulting",
      desc: "Helping startups blueprint their technology choices. We analyze database selection (SQL vs NoSQL), infrastructure costs, API structures, and development roadmaps.",
      process: "Discovery Workshop -> Architecture Design Document -> Project Valuation -> Tech Selection",
      techs: ["System Design", "AWS Calculator", "Miro", "Jira", "Technical Writing"]
    },
    {
      icon: <Cloud size={28} />,
      title: "Cloud & DevOps",
      desc: "Automating server deployments, configuring CI/CD pipelines, and maintaining cloud security. We specialize in Dockerized services, container monitoring, and server protection.",
      process: "Infrastructure Auditing -> Dockerization -> Pipeline Creation -> Monitoring Alerts -> Production Run",
      techs: ["AWS", "GitHub Actions", "Docker", "Nginx", "Linux Shell", "PM2"]
    }
  ];

  return (
    <div className="page-container content-width section-padding">
      {/* Page Header */}
      <div className="text-center mb-16">
        <span className="badge">SERVICES</span>
        <h1 className="page-title mt-4">Enterprise-Grade Solutions</h1>
        <p className="section-desc">
          We leverage modern tech stacks and deep system architecture expertise to deliver custom software products.
        </p>
      </div>

      {/* Services List Detail */}
      <div className="services-detail-list">
        {serviceItems.map((item, index) => (
          <div key={index} className="glass-panel service-detail-card mb-12">
            <div className="service-detail-header">
              <div className="service-detail-icon">{item.icon}</div>
              <h2 className="service-detail-title">{item.title}</h2>
            </div>
            
            <p className="service-detail-desc">{item.desc}</p>
            
            <div className="service-detail-meta">
              <div className="meta-box">
                <span className="meta-label">ENGINEERING PROCESS:</span>
                <span className="meta-value">{item.process}</span>
              </div>
              <div className="meta-box">
                <span className="meta-label">TECHNOLOGY STACK:</span>
                <div className="tech-tags">
                  {item.techs.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="service-detail-action">
              <Link to="/contact" className="btn-primary">
                <span>Inquire About {item.title}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
