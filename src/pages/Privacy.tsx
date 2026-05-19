import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Privacy() {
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
          <h1 className="heading-1 mb-8">Privacy Policy</h1>
          <div className="body-large text-secondary" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p>Last updated: May 19, 2026</p>
            <p>At ZenForce, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our mobile application.</p>
            
            <h2 className="heading-3 mt-4 text-primary">1. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect includes:</p>
            <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><strong>Personal Data:</strong> Demographics and personally identifiable information that you voluntarily give to us when registering for the app.</li>
              <li><strong>Health Data:</strong> With your explicit permission, we access HealthKit (iOS) and Health Connect (Android) to calibrate your recovery scores.</li>
              <li><strong>Workout Data:</strong> Your logged sets, reps, and weights are stored locally on your device and securely synced to our encrypted cloud servers.</li>
            </ul>

            <h2 className="heading-3 mt-4 text-primary">2. Use of Your Information</h2>
            <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we use information collected to:</p>
            <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>Generate AI-driven yoga recovery flows.</li>
              <li>Create and manage your account.</li>
              <li>Compile anonymous statistical data for internal use.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
