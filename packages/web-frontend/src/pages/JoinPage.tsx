import { useState } from 'react';
import { motion } from 'framer-motion';
import { categories } from '../utils/categoryConfig';
import { Check, Sparkles } from 'lucide-react';

export function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    category: '',
    name: '',
    email: '',
    phone: ''
  });

  const categoryList = Object.values(categories);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3003/v1/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="join-immersive">
        <div className="join-immersive-bg">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="join-immersive-content"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="success-icon-large"
          >
            <Check size={80} strokeWidth={3} />
          </motion.div>
          <h1 className="join-immersive-title">
            Welcome to the
            <br />
            <span className="gradient-text">future of local</span>
          </h1>
          <p className="join-immersive-subtitle">
            You are now on the waitlist. We will notify you the moment
            <br />
            LocalSphere launches in your neighborhood.
          </p>
          <button className="cta-button" onClick={() => window.location.href = '/'}>
            Explore the Vision
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="join-immersive">
      <div className="join-immersive-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="join-immersive-content"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="join-icon"
        >
          <Sparkles size={48} />
        </motion.div>

        <h1 className="join-immersive-title">
          Join the
          <br />
          <span className="gradient-text">local revolution</span>
        </h1>
        <p className="join-immersive-subtitle">
          Be among the first to discover what is happening
          <br />
          within walking distance of your home.
        </p>

        <form onSubmit={handleSubmit} className="join-immersive-form">
          {error && <div className="error-banner">{error}</div>}

          <div className="form-section-immersive">
            <label className="form-label-immersive">What do you offer?</label>
            <div className="category-grid-immersive">
              {categoryList.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className={`category-card-immersive ${formData.category === cat.id ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, category: cat.id })}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="category-icon-immersive">{cat.icon}</span>
                  <span className="category-name-immersive">{cat.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="form-row-immersive">
            <div className="form-field-immersive">
              <input
                type="text"
                className="input-immersive"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Name (optional)"
              />
            </div>
          </div>

          <div className="form-row-immersive">
            <div className="form-field-immersive">
              <input
                type="email"
                className="input-immersive"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email"
                required={!formData.phone}
              />
            </div>
            <div className="form-divider-immersive">or</div>
            <div className="form-field-immersive">
              <input
                type="tel"
                className="input-immersive"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Phone"
                required={!formData.email}
              />
            </div>
          </div>

          <motion.button
            type="submit"
            className="cta-button"
            disabled={!formData.category || (!formData.email && !formData.phone) || loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? 'Joining...' : 'Join Waitlist'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
