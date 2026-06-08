import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Smartphone, Cpu, Palette, LineChart, Layers, GraduationCap, CheckCircle2 } from 'lucide-react';

// 3D Canvas Components
import SaturnHeroCanvas from '../components/SaturnHeroCanvas';
import BlackholeCanvas from '../components/BlackholeCanvas';

const Home = () => {
  const services = [
    { icon: <Terminal size={24} />, title: "Web Development", desc: "Custom web applications built with high-performance architectures, focusing on scalability and robust UX." },
    { icon: <Smartphone size={24} />, title: "Mobile App Development", desc: "Native and cross-platform mobile apps running on iOS & Android, featuring offline capabilities." },
    { icon: <Cpu size={24} />, title: "AI Solutions & Products", desc: "Deep learning workflows, custom NLP models, chatbot nodes, and autonomous agent systems." },
    { icon: <Palette size={24} />, title: "UI/UX Design", desc: "Immersive product prototypes and interfaces designed for user retention and modern aesthetics." },
    { icon: <LineChart size={24} />, title: "Digital Marketing", desc: "SEO optimization, analytical attribution, and hyper-targeted advertising campaigns for global reach." },
    { icon: <Layers size={24} />, title: "SaaS Product Development", desc: "End-to-end cloud-native microservices systems ready for high concurrent user loads." },
    { icon: <GraduationCap size={24} />, title: "Internship & Training", desc: "Bridging the academia gap through live projects, mentor-led engineering bootcamps, and certification." }
  ];

  const highlights = [
    { title: "AI-First Approach", desc: "We integrate generative and analytical intelligence directly into our system architectures, preparing your business for tomorrow." },
    { title: "End-to-End Product Lifecycle", desc: "From technical blueprinting and product design to cloud orchestration and production launch, we own the engineering." },
    { title: "Startup-Friendly Execution", desc: "Agile, rapid-iteration cycles designed to deliver robust Minimum Viable Products (MVPs) to market within tight timelines." },
    { title: "Globally Scalable Talent", desc: "Created in Chennai but operating worldwide, our team matches Silicon Valley standards of code quality and speed." }
  ];

  const products = [
    { title: "SaturnAgent", status: "Active Beta", desc: "Autonomous business intelligence agents capable of automating customer operations and resolving workflows." },
    { title: "SaturnFlow", status: "Active Beta", desc: "No-code AI-enhanced workflow orchestration engine for enterprise database syncs and data cleaning." },
    { title: "SaturnVault", status: "Coming Soon", desc: "Privacy-centric self-hosted knowledge retriever for secure document querying using private LLMs." }
  ];

  // IntersectionObserver for scroll-reveal animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-element');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="page-container">
      {/* SpaceX-Inspired Hero Section */}
      <section 
        className="spacex-hero" 
        style={{ background: 'linear-gradient(to right, rgba(5, 7, 15, 0.95) 20%, rgba(5, 7, 15, 0.3) 60%, rgba(5, 7, 15, 0.95) 100%)' }}
      >
        {/* Real-time 3D Saturn Scene */}
        <SaturnHeroCanvas />

        <div className="spacex-hero-content content-width">
          <div className="spacex-hero-text reveal-element">
            <span className="spacex-tag">MISSION : BUILDING THE FUTURE OF WEB & AI</span>
            <h1 className="spacex-title">SATURN</h1>
            <h6 className="spacex-title">TECHNOLOGY</h6>
              
            <p className="spacex-subtitle">
              We engineer high-performance web, mobile, and AI solutions for global clients, powered by the next wave of elite engineering talent trained in Chennai, India.
            </p>
            <div className="spacex-ctas">
              <Link to="/contact" className="btn-primary">
                <span>Get Started</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn-secondary">
                <span>View Services</span>
              </Link>
            </div>
          </div>
          
          {/* Bottom HUD Stats Bar */}
          <div className="spacex-stats-bar reveal-element reveal-delay-2">
            <div className="spacex-stat-item">
              <span className="stat-label">HEADQUARTERS</span>
              <span className="stat-value">CHENNAI, INDIA</span>
            </div>
            <div className="spacex-stat-item">
              <span className="stat-label">AI ENGINE</span>
              <span className="stat-value">99.8% ACCURACY</span>
            </div>
            <div className="spacex-stat-item">
              <span className="stat-label">CLIENT ENGAGEMENT</span>
              <span className="stat-value">GLOBAL AMBITIONS</span>
            </div>
            <div className="spacex-stat-item">
              <span className="stat-label">DELIVERY ENGINE</span>
              <span className="stat-value">PRODUCTION READY</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview-section reveal-element">
        <div className="content-width">
          <div className="glass-panel about-panel">
            <div className="about-panel-grid">
              <div>
                <h3 className="section-subtitle">THE SATURN ECOSYSTEM</h3>
                <h2 className="section-title">Bridging Advanced Engineering & Real-World Training</h2>
              </div>
              <div className="about-panel-desc">
                <p>
                  Saturn represents a unique hybrid: a high-end product engineering studio that builds sophisticated software for startups and enterprises, coupled with a training ecosystem that converts young programmers into elite builders.
                </p>
                <p className="mt-4">
                  Based in Chennai, India, we work with clients in the USA, UK, Europe, and UAE, delivering codebases built to the highest architectural standards.
                </p>
                <Link to="/about" className="learn-more-link mt-6">
                  <span>Explore our story</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="content-width section-padding">
        <div className="text-center mb-12 reveal-element">
          <h2 className="section-title">Our Capabilities</h2>
          <p className="section-desc">From concept to production-grade deployment, we build software that scales.</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`glass-panel glass-panel-hover service-card reveal-element reveal-delay-${(index % 4) + 1}`}
            >
              <div className="card-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="service-icon-box">{service.icon}</div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Saturn */}
      <section className="why-choose-section reveal-element">
        <div className="content-width">
          <div className="why-grid">
            <div>
              <h2 className="section-title">Why Global Brands Work with Saturn</h2>
              <p className="section-desc-left">We provide the technical agility of a startup with the operational rigor of a mature consultancy.</p>
              
              {/* Interactive 3D Blackhole accretion disk */}
              <div className="why-image-wrapper">
                <BlackholeCanvas />
              </div>
            </div>
            
            <div className="highlights-list">
              {highlights.map((item, index) => (
                <div key={index} className={`highlight-item reveal-element reveal-delay-${(index % 4) + 1}`}>
                  <div className="highlight-check">
                    <CheckCircle2 size={20} className="check-icon" />
                  </div>
                  <div>
                    <h3 className="highlight-title">{item.title}</h3>
                    <p className="highlight-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products & Innovation */}
      <section className="content-width section-padding">
        <div className="text-center mb-12 reveal-element">
          <h2 className="section-title">AI Products & Innovation</h2>
          <p className="section-desc">Our internal research lab designs SaaS tools that drive business automation.</p>
        </div>
        
        <div className="products-grid">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`glass-panel glass-panel-hover product-card reveal-element reveal-delay-${index + 1}`}
            >
              <div className="card-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="product-status-tag">
                <span className={`status-dot ${product.status === 'Active Beta' ? 'active' : 'upcoming'}`}></span>
                <span>{product.status}</span>
              </div>
              <h3 className="product-card-title">{product.title}</h3>
              <p className="product-card-desc">{product.desc}</p>
              <Link to="/ai-products" className="product-card-link">
                <span>View Details</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Internship & Training Highlight */}
      <section className="internship-highlight-section reveal-element">
        <div className="content-width">
          <div className="glass-panel training-highlight-panel">
            <div className="highlight-text">
              <span className="badge">UPCOMING BOOTCAMPS</span>
              <h2 className="highlight-title-large">Looking to break into Web Development or AI/ML?</h2>
              <p className="highlight-subtitle">
                Apply for our Chennai-based physical & virtual internship programs. Work on production-level projects under direct mentorship of lead architects.
              </p>
              <div className="highlight-actions">
                <Link to="/internships" className="btn-primary">Apply Now</Link>
                <Link to="/careers" className="btn-secondary">Developer Careers</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="cta-section content-width text-center reveal-element">
        <div className="glass-panel cta-panel">
          <h2 className="cta-panel-title">Let's Build Your Next Digital Product</h2>
          <p className="cta-panel-desc">Partner with Saturn to transform your product ideas into secure, scalable, and responsive software systems.</p>
          <Link to="/contact" className="btn-primary btn-cta">Schedule Consultation</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
