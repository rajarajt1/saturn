import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, MessageSquare, Workflow, FileText, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const AIProducts = () => {
  const products = [
    {
      icon: <MessageSquare size={32} />,
      title: "SaturnAgent (Chatbot System)",
      desc: "Our next-generation AI agent widget designed for enterprise customer success. It connects to your proprietary company wikis and uses RAG (Retrieval-Augmented Generation) to answer customer queries with 99.8% factual accuracy, escalating to human support only when necessary.",
      features: ["Zero-hallucination RAG layer", "Multilingual support (30+ languages)", "Direct CRM & Slack integration", "Visual conversation node editor"],
      status: "Active Beta"
    },
    {
      icon: <Workflow size={32} />,
      title: "SaturnFlow (Workflow Engine)",
      desc: "An automated system pipeline that connects AI nodes to your databases (MongoDB, PostgreSQL, or Salesforce). Clean, convert, translate, or enrich records dynamically using custom LLM instructions based on customizable event triggers.",
      features: ["Custom prompt triggers", "JSON parser output validator", "Automatic rate-limiting handler", "Detailed step-by-step latency monitor"],
      status: "Active Beta"
    },
    {
      icon: <FileText size={32} />,
      title: "SaturnVault (LLM Hub)",
      desc: "A secure, completely offline document querying system. Upload sensitive contracts, health records, or intellectual property files, and query them using locally-hosted models (like Llama 3 or Mistral), ensuring zero external data leakage.",
      features: ["100% offline data security", "Custom vector embedding indexing", "Support for heavy PDFs/DOCX files", "Dual-layered authentication protection"],
      status: "Coming Soon"
    }
  ];

  return (
    <div className="page-container content-width section-padding">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="badge">AI PRODUCTS</span>
        <h1 className="page-title mt-4">Autonomous AI Intelligence</h1>
        <p className="section-desc">
          We build proprietary AI tools and workflows that help global companies automate operations and process unstructured data.
        </p>
      </div>

      {/* Products list */}
      <div className="ai-products-list">
        {products.map((product, index) => (
          <div key={index} className="glass-panel ai-product-large-card mb-12">
            <div className="ai-product-main-grid">
              <div className="ai-product-details">
                <div className="product-status-tag mb-4">
                  <span className={`status-dot ${product.status === 'Active Beta' ? 'active' : 'upcoming'}`}></span>
                  <span>{product.status}</span>
                </div>
                
                <div className="ai-product-header flex items-center gap-4 mb-4">
                  <div className="ai-product-large-icon">{product.icon}</div>
                  <h2 className="ai-product-title">{product.title}</h2>
                </div>

                <p className="ai-product-description mb-6">{product.desc}</p>
                
                <div className="ai-product-actions">
                  <Link to="/contact" className="btn-primary">
                    <span>Request Demo</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="ai-product-features glass-panel">
                <h4 className="features-panel-title">Core Capability Specs</h4>
                <ul className="features-list">
                  {product.features.map((feature, i) => (
                    <li key={i} className="feature-item">
                      <Zap size={14} className="feature-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Consulting CTA */}
      <section className="cta-section text-center">
        <div className="glass-panel cta-panel">
          <h2 className="cta-panel-title">Need Custom LLM or GPT Integrations?</h2>
          <p className="cta-panel-desc">Our AI researchers design customized neural nodes, private datasets tuning, and agent pipelines tailored to specific industry verticals.</p>
          <Link to="/contact" className="btn-primary btn-cta">Consult our AI Lab</Link>
        </div>
      </section>
    </div>
  );
};

export default AIProducts;
