import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Link } from 'react-router-dom';

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [darkNav, setDarkNav] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    // Aesthetic Loading Reveal
    let timer: number | undefined;
    if (loading) {
      timer = setTimeout(() => {
        setLoading(false);
      }, 2500) as unknown as number;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const darkSection = document.getElementById('how-it-works');
      if (darkSection) {
        const rect = darkSection.getBoundingClientRect();
        setDarkNav(rect.top <= 100 && rect.bottom >= 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%', borderRadius: '0 0 50% 50%' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="text-dark"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'var(--bg-dark)',
              color: 'var(--text-light)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <motion.i 
                  className="fa-solid fa-leaf" 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ color: 'var(--accent-sage)', fontSize: '3rem' }}
                />
                <h1 style={{ fontSize: '3.5rem', margin: 0, fontFamily: 'var(--font-serif)', letterSpacing: '-0.5px', color: 'var(--text-light)' }}>ZenForce</h1>
              </div>
              <motion.div 
                style={{ height: '2px', backgroundColor: 'var(--accent-sage)', width: '0%', borderRadius: '2px' }}
                animate={{ width: '200px' }}
                transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${darkNav ? 'dark text-light' : 'text-primary'}`}>
        <div className="container nav-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="nav-logo" style={{ color: 'inherit' }}>
            <i className="fa-solid fa-leaf" style={{ color: darkNav ? 'var(--accent-sage)' : 'var(--accent-terracotta)' }}></i> ZenForce
          </Link>
          <div className="nav-links" style={{ display: 'flex', gap: '32px' }}>
            <a href="#philosophy" className="nav-link">Philosophy</a>
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#features" className="nav-link">Features</a>
            <button className={`btn ${darkNav ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '8px 24px', fontSize: '0.85rem' }}>Get the App</button>
          </div>
        </div>
      </nav>

      <section className="section h-screen flex-center" style={{ overflow: 'hidden' }}>
        <motion.div className="container text-center" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ maxWidth: '900px', margin: '0 auto' }}>
            <motion.p variants={fadeInUp} className="italic-accent mb-4" style={{ fontSize: '1.25rem' }}>Balance your strength. Master your recovery.</motion.p>
            <motion.h1 variants={fadeInUp} className="display-1 mb-8">
              Train with <span className="text-terracotta">intensity</span>.<br />
              Recover with <span style={{ color: 'var(--accent-sage)' }}>intention</span>.
            </motion.h1>
            <motion.p variants={fadeInUp} className="body-large mb-8" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 48px' }}>
              ZenForce unifies heavy gym lifting and mindful yoga into a single, intelligent system. Stop guessing your recovery time.
            </motion.p>
            
            <motion.div variants={fadeInUp} style={{ marginBottom: '48px', display: 'flex', justifyContent: 'center' }}>
              <img 
                src="/hero-illustration.png" 
                alt="ZenForce Aesthetic Illustration" 
                style={{ 
                  maxHeight: '300px', 
                  borderRadius: '24px', 
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.1) brightness(0.95)'
                }} 
              />
            </motion.div>

            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <button className="btn btn-primary"><i className="fa-brands fa-apple"></i> App Store</button>
              <button className="btn btn-outline"><i className="fa-solid fa-play"></i> Watch Trailer</button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <section id="philosophy" className="section bg-secondary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid-2">
            <div>
              <motion.h2 variants={fadeInUp} className="heading-1 mb-4">The Missing Link in Fitness.</motion.h2>
              <motion.p variants={fadeInUp} className="body-large mb-8 text-secondary">
                For decades, athletes have separated strength training and flexibility into different worlds. You lift heavy in the gym, get incredibly stiff, and then blindly search for a yoga video hoping it targets the right muscles.
              </motion.p>
              <motion.p variants={fadeInUp} className="body-regular italic-accent">"We built ZenForce to bridge this gap automatically."</motion.p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <motion.div variants={fadeInUp} className="card hover-lift">
                <h3 className="heading-3 mb-2"><i className="fa-solid fa-xmark text-terracotta mr-2"></i> The Problem</h3>
                <p className="text-secondary">Using two separate apps means your yoga instructor doesn't know you just did 5 sets of heavy deadlifts. Your recovery is fragmented.</p>
              </motion.div>
              <motion.div variants={fadeInUp} className="card hover-lift" style={{ borderLeft: '4px solid var(--accent-sage)' }}>
                <h3 className="heading-3 mb-2"><i className="fa-solid fa-check mr-2" style={{ color: 'var(--accent-sage)' }}></i> The ZenForce Solution</h3>
                <p className="text-secondary">One unified data model. Every set and rep you log feeds directly into our muscle engine to generate the perfect recovery flow.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="how-it-works" className="section bg-dark text-dark text-light">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <p className="italic-accent mb-2">Step by step</p>
            <h2 className="heading-1">How ZenForce Works</h2>
          </motion.div>
          <div className="grid-2" style={{ gap: '64px', alignItems: 'start' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.div variants={fadeInUp} className="mb-12">
                <div style={{ fontSize: '4rem', color: 'var(--accent-terracotta)', opacity: 0.5, lineHeight: 1, marginBottom: '16px', fontFamily: 'var(--font-serif)' }}>01.</div>
                <h3 className="heading-2 mb-4">Log the Intensity</h3>
                <p className="body-large muted">Hit the gym and log your sets, reps, and weight. ZenForce works 100% offline, so you never lose data in a basement gym. Track your PRs and push your limits.</p>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div style={{ fontSize: '4rem', color: 'var(--accent-sage)', opacity: 0.5, lineHeight: 1, marginBottom: '16px', fontFamily: 'var(--font-serif)' }}>02.</div>
                <h3 className="heading-2 mb-4">Analyze the Fatigue</h3>
                <p className="body-large muted">Our proprietary muscle-mapping engine analyzes your workout volume. It generates a real-time heatmap showing exactly which of your 20+ muscle groups are exhausted.</p>
              </motion.div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.div variants={fadeInUp} className="mb-12">
                <div style={{ fontSize: '4rem', color: 'var(--accent-sage)', opacity: 0.5, lineHeight: 1, marginBottom: '16px', fontFamily: 'var(--font-serif)' }}>03.</div>
                <h3 className="heading-2 mb-4">AI Recovery Generation</h3>
                <p className="body-large muted">Click one button. ZenForce's AI instantly selects from a library of 500+ yoga poses to build a custom flow specifically targeting your sore muscles. No thinking required.</p>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div style={{ fontSize: '4rem', color: 'var(--accent-gold)', opacity: 0.5, lineHeight: 1, marginBottom: '16px', fontFamily: 'var(--font-serif)' }}>04.</div>
                <h3 className="heading-2 mb-4">Track Dual Progress</h3>
                <p className="body-large muted">Monitor your strength gains and your flexibility improvements on a single, unified dashboard. Because true fitness requires both.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading-1">Everything you need.</h2>
          </div>
          <motion.div className="grid-3" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="card hover-lift text-center">
              <i className="fa-solid fa-wifi mb-4" style={{ fontSize: '2rem', color: 'var(--accent-terracotta)' }}></i>
              <h4 className="heading-3 mb-2">Offline First</h4>
              <p className="text-secondary">Your data saves locally instantly and syncs to the cloud when you reconnect. Zero loading spinners.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="card hover-lift text-center">
              <i className="fa-solid fa-heart-pulse mb-4" style={{ fontSize: '2rem', color: 'var(--accent-sage)' }}></i>
              <h4 className="heading-3 mb-2">Health Sync</h4>
              <p className="text-secondary">Integrates with Apple Health to read HRV and sleep data, calibrating your daily readiness score.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="card hover-lift text-center">
              <i className="fa-solid fa-video mb-4" style={{ fontSize: '2rem', color: 'var(--accent-gold)' }}></i>
              <h4 className="heading-3 mb-2">Pose Library</h4>
              <p className="text-secondary">High-quality video demonstrations for over 500 yoga poses, ensuring perfect form every time.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-dark pt-12 pb-8" style={{ padding: '100px 0 40px' }}>
        <div className="container">
          <div className="grid-3" style={{ marginBottom: '64px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '64px' }}>
            <div style={{ paddingRight: '40px' }}>
              <h2 className="heading-3 mb-4 text-light"><i className="fa-solid fa-leaf" style={{ color: 'var(--accent-sage)' }}></i> ZenForce</h2>
              <p className="body-small text-light" style={{ opacity: 0.7, maxWidth: '300px' }}>
                Unifying intense gym strength training with mindful yoga recovery. Track your sets, map your fatigue, and recover intelligently.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '64px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 className="text-light" style={{ fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.8rem', opacity: 0.5 }}>Product</h4>
                <a href="#philosophy" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>Philosophy</a>
                <a href="#how-it-works" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>How it Works</a>
                <a href="#features" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>Features</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 className="text-light" style={{ fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.8rem', opacity: 0.5 }}>Legal</h4>
                <Link to="/privacy" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>Privacy Policy</Link>
                <Link to="/terms" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>Terms of Service</Link>
                <Link to="/contact" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.8, fontSize: '0.9rem' }}>Contact Support</Link>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p className="body-small" style={{ color: 'var(--text-light-muted)' }}>&copy; 2026 Antigravity Team. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.6 }}><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.6 }}><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="hover-lift" style={{ color: 'var(--text-light)', opacity: 0.6 }}><i className="fa-brands fa-linkedin"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
