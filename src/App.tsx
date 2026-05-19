import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  out: { opacity: 0, y: -20, transition: { duration: 0.4, ease: 'easeIn' } }
};

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} style={{ width: '100%' }}><Home /></motion.div>} />
        <Route path="/privacy" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} style={{ width: '100%' }}><Privacy /></motion.div>} />
        <Route path="/terms" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} style={{ width: '100%' }}><Terms /></motion.div>} />
        <Route path="/contact" element={<motion.div initial="initial" animate="in" exit="out" variants={pageVariants} style={{ width: '100%' }}><Contact /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
