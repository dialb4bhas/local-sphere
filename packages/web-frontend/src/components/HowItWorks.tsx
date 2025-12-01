import { motion } from 'framer-motion';
import { MapPin, Search, Heart } from 'lucide-react';
import { ScrollSection } from './ScrollSection';

const steps = [
  {
    icon: MapPin,
    title: 'Share Location',
    description: 'Allow us to show you what is happening in your neighborhood'
  },
  {
    icon: Search,
    title: 'Discover',
    description: 'Browse deals, businesses, and treasures within walking distance'
  },
  {
    icon: Heart,
    title: 'Support Local',
    description: 'Connect with your community and support local entrepreneurs'
  }
];

export function HowItWorks() {
  return (
    <ScrollSection className="how-it-works">
      <h2 className="section-title">How it works</h2>
      
      <div className="steps-container">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="step-card"
          >
            <motion.div
              className="step-icon"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <step.icon size={40} strokeWidth={1.5} />
            </motion.div>
            
            <div className="step-number">{index + 1}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </ScrollSection>
  );
}
