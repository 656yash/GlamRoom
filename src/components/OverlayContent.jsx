import React, { useEffect, useState } from 'react';

const OverlayContent = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const html = document.documentElement;
      const progress = html.scrollTop / (html.scrollHeight - window.innerHeight);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overlay-container">
      <header className="header">
        <h1 className="logo">Glam Room</h1>
        <nav className="nav-links">
          <a href="#cut">Cut</a>
          <a href="#color">Color</a>
          <a href="#book">Book</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section 
        className="section hero" 
        style={{ opacity: 1 - scrollProgress * 3 }}
      >
        <div className="giant-text-container">
          <h2 className="giant-text">BEYOND</h2>
          <h2 className="giant-text accent">BEAUTY</h2>
        </div>
      </section>

      {/* Mid Section - Features Grid */}
      <section 
        className="section features"
        style={{ 
          opacity: scrollProgress > 0.3 && scrollProgress < 0.7 ? 1 : 0,
          transform: `translateY(${(0.5 - scrollProgress) * 100}px)`
        }}
      >
        <div className="grid-card">
          <div className="grid-cell solid-orange">CUT</div>
          <div className="grid-cell">COLOR</div>
          <div className="grid-cell">CRAFT</div>
          <div className="grid-cell solid-blue">CARE</div>
        </div>
      </section>

      {/* Final Section */}
      <section 
        className="section cta-section"
        style={{ 
          opacity: scrollProgress > 0.8 ? 1 : 0,
          transform: `translateY(${(1 - scrollProgress) * 50}px)`
        }}
      >
        <div className="cta-card">
          <h2 className="title">Transform Your Look,<br/>Elevate Your Confidence</h2>
          <p className="subtitle">Experience premium hair styling, beauty treatments, makeup services, and spa therapies tailored just for you.</p>
          <div className="button-group">
            <button className="cta-button">Book Appointment</button>
            <button className="cta-button secondary">View Services</button>
          </div>
          <p className="trust-text">5,000+ Happy Clients | Professional Stylists | Premium Products</p>
        </div>
      </section>
    </div>
  );
};

export default OverlayContent;
