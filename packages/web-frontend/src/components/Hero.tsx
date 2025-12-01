import { motion } from 'framer-motion';
import { MapPin, ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-text"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="hero-icon"
          >
            <MapPin size={48} strokeWidth={1.5} />
          </motion.div>
          
          <h1 className="hero-title">
            Discover what's
            <br />
            <span className="gradient-text">happening nearby</span>
          </h1>
          
          <p className="hero-subtitle">
            Your neighborhood is alive with opportunity.
            <br />
            Explore local deals, businesses, and treasures within walking distance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="scroll-indicator"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={24} />
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
    </section>
  );
}
