import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Terms() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <nav className="navbar scrolled">
        <div className="container nav-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="nav-logo text-primary">
            <i className="fa-solid fa-leaf" style={{ color: 'var(--accent-terracotta)' }}></i> ZenForce
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Back to Home</Link>
          </div>
        </div>
      </nav>

      <section className="section" style={{ paddingTop: '160px', minHeight: '80vh' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 className="heading-1 mb-8">Terms of Service</h1>
          <div className="body-large text-secondary" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p>Last updated: May 19, 2026</p>
            <p>Please read these Terms of Service ("Terms") carefully before using the ZenForce website and mobile application.</p>
            
            <h2 className="heading-3 mt-4 text-primary">1. Acceptance of Terms</h2>
            <p>By accessing or using ZenForce, you agree to be bound by these Terms. If you disagree with any part of the terms, then you do not have permission to access the Service.</p>

            <h2 className="heading-3 mt-4 text-primary">2. Medical Disclaimer</h2>
            <p>ZenForce provides fitness and recovery guidance, but we are not medical professionals. The AI-generated yoga flows and muscle heatmaps are for educational and informational purposes only. Always consult a physician before beginning any new exercise program.</p>
          </div>
        </div>
      </section>
    </>
  );
}
