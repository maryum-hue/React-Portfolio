import React from 'react';
import Navbar from '../components/Navbar';
import Main from '../components/Main';
import SkillCircle from '../components/SkillsCircle';
import ProjectsCard from '../components/Project';
import ClientPage from '../components/Clients';
import ScrollBar from '../components/ScrollProgress';
import ParticlesBackground from '../components/ParticlesBackground';
import '../styles/Layout.css'; // Create this file
// Add this import
import ScrollToTop from '../components/ScrollToTop';
import ContactSection from '../components/Contact';

// Add this component at the end of your return statement, before closing </div>

function MainPage() {
  return (
    <div className="main-page">
      {/* Scroll Progress Bar */}
      <ScrollBar />
      
      {/* Navbar */}
      <Navbar />
      
      {/* Background Particles - Only on hero section */}
      <div id="home" className="hero-section">
        <ParticlesBackground />
        <Main />
      </div>
      
      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="section-header">
          <h2 className="section-title">
     
            Skills & Technologies
          </h2>
          <div className="title-line"></div>
        </div>
           <ParticlesBackground />
        <SkillCircle />
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="section-header">
          <h2 className="section-title">
          
            Featured Projects
          </h2>
          <div className="title-line"></div>
        </div>
           <ParticlesBackground />
        <ProjectsCard />
      </section>
      
      {/* Clients/Testimonials Section */}
      <section id="clients" className="section clients-section">
        <div className="section-header">
          <h2 className="section-title">
         
            Client Testimonials
          </h2>
          <div className="title-line"></div>
        </div>
        <ClientPage />
      </section>
            <section id="contact" className="section clients-section">
        <div className="section-header">
          <h2 className="section-title">
         
            For Contact
          </h2>
          <div className="title-line"></div>
        </div>
        <ContactSection />
      </section>
      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <div className="footer-logo-dot"></div>
            <span>Maryum</span>
          </div>
          <p className="footer-tagline">
            Building beautiful, responsive web experiences
          </p>
          <div className="social-links">
            <a href="https://github.com/maryum-hue" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="mailto:example@email.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Maryum. All rights reserved.
          </p>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
}

export default MainPage;