import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CategoryConfig } from '../utils/categoryConfig';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: CategoryConfig;
  index: number;
  comingSoon?: boolean;
}

export function CategoryCard({ category, index, comingSoon = false }: CategoryCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={comingSoon ? {} : { scale: 1.05, y: -10 }}
      className="category-card"
      onClick={() => !comingSoon && navigate(`/${category.id}`)}
      style={{ 
        background: category.gradient,
        cursor: comingSoon ? 'default' : 'pointer',
        opacity: comingSoon ? 0.6 : 1,
        position: 'relative'
      }}
    >
      {comingSoon && (
        <div style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          background: 'rgba(0,0,0,0.7)',
          padding: '0.5rem 1rem',
          borderRadius: '20px',
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          Coming Soon
        </div>
      )}
      <motion.div
        className="category-icon"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <span style={{ fontSize: '4rem' }}>{category.icon}</span>
      </motion.div>

      <h3 className="category-name">{category.name}</h3>
      <p className="category-description">{category.description}</p>
      <p className="category-tagline">{category.tagline}</p>

      <motion.div
        className="category-arrow"
        whileHover={{ x: 5 }}
      >
        <ArrowRight size={24} />
      </motion.div>
    </motion.div>
  );
}
