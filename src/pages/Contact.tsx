import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Contact() {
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
          <h1 className="heading-1 mb-8">Contact Support</h1>
          <div className="body-large text-secondary" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p>Need help with your ZenForce account, or have a question about the AI Recovery flows? We're here to help.</p>
            
            <div className="card mt-8" style={{ padding: '32px' }}>
              <h3 className="heading-3 mb-4 text-primary">Get in Touch</h3>
              <p className="mb-4">Email us directly at:</p>
              <a href="mailto:support@zenforce.app" className="text-terracotta" style={{ fontSize: '1.25rem', fontWeight: 600 }}>support@zenforce.app</a>
              
              <p className="mt-8 mb-2">Or follow us on our social channels for updates and fitness tips:</p>
              <div style={{ display: 'flex', gap: '16px', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
                <i className="fa-brands fa-twitter hover-lift" style={{ cursor: 'pointer' }}></i>
                <i className="fa-brands fa-instagram hover-lift" style={{ cursor: 'pointer' }}></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
