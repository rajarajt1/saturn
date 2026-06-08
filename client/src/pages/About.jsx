import React from 'react';
import { Target, Eye, Globe2, Code2, Paintbrush, LineChart } from 'lucide-react';

const About = () => {
  const founders = [
    {
      icon: <Code2 size={32} className="founder-icon" />,
      name: "RajaRajaChozhan",
      role: "Founder & Chief of Technology",
      bio: "Former systems architect at Silicon Valley scale-ups. RajaRajaChozhan drives Saturn's technical blueprinting, AI agent research, and node microservices architecture."
    },
    {
      icon: <Paintbrush size={32} className="founder-icon" />,
      name: "Harish K",
      role: "Co-Founder & Head of Product Design",
      bio: "Award-winning designer focusing on cognitive interfaces and premium web experiences. Harish leads user research and design systems definition."
    },
    {
      icon: <LineChart size={32} className="founder-icon" />,
      name: "Pragadeesh",
      role: "Co-Founder & VP of Global Growth",
      bio: "SaaS business scaling expert. Pragadeesh connects Saturn's engineering ecosystem to international clients across North America, EMEA, and Southeast Asia."
    }
  ];

  return (
    <div className="page-container content-width section-padding">
      {/* Intro Header */}
      <div className="text-center mb-16">
        <span className="badge">WHO WE ARE</span>
        <h1 className="page-title mt-4">Creating Software That Defines Tomorrow</h1>
        <p className="section-desc">
          Saturn is an elite product development studio and technology ecosystem operating from Chennai with global reach.
        </p>
      </div>

      {/* Story & Trajectory */}
      <section className="about-story-section mb-20">
        <div className="glass-panel story-panel">
          <div className="story-grid-inner">
            <div className="story-image-box">
              <Globe2 size={120} className="globe-illustration animate-float" />
            </div>
            <div className="story-text-box">
              <h2 className="story-title-text">Our Story: From Chennai to the Globe</h2>
              <p className="story-p">
                Saturn was born out of a simple observation: while Chennai is home to some of the world's most talented engineers, the traditional technology outsourcing model often limits their exposure to repetitive, low-impact tasks.
              </p>
              <p className="story-p mt-4">
                We founded Saturn in 2024 to disrupt this paradigm. We decided to build a next-generation technology studio that builds premium web applications, mobile platforms, and advanced AI products for high-growth global startups and enterprises.
              </p>
              <p className="story-p mt-4">
                To power this mission, we built a highly selective internship and bootcamp training ecosystem. By training elite local graduates on live production architectures under direct mentor guidance, we create a self-sustaining engineering flywheel that produces world-class products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission-grid mb-20">
        <div className="glass-panel vm-card">
          <div className="vm-icon-box"><Target size={28} /></div>
          <h2 className="vm-title">Our Mission</h2>
          <p className="vm-desc">
            To build secure, fast, and intelligent software systems that solve real business problems, while elevating Chennai's local engineering ecosystem to match international standards of quality.
          </p>
        </div>

        <div className="glass-panel vm-card">
          <div className="vm-icon-box"><Eye size={28} /></div>
          <h2 className="vm-title">Our Vision</h2>
          <p className="vm-desc">
            To be recognized globally as the premier tech partner for modern AI integration and high-performance product engineering, trusted by startups and enterprises alike.
          </p>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section">
        <div className="text-center mb-12">
          <h2 className="section-title">Leadership & Founders</h2>
          <p className="section-desc">The architects behind Saturn's engineering standards, design aesthetics, and client execution.</p>
        </div>

        <div className="founders-grid">
          {founders.map((founder, index) => (
            <div key={index} className="glass-panel glass-panel-hover founder-card">
              <div className="founder-icon-wrapper">{founder.icon}</div>
              <h3 className="founder-name">{founder.name}</h3>
              <p className="founder-role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
