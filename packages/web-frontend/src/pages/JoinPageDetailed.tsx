// FUTURE USE: Detailed multi-step onboarding for when we need to limit/qualify signups
// This can be activated later by swapping routes in App.tsx

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories } from '../utils/categoryConfig';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';

export function JoinPageDetailed() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    businessName: '',
    description: '',
    website: '',
    address: '',
    name: '',
    email: '',
    phone: ''
  });

  const categoryList = Object.values(categories);
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Detailed form submitted:', formData);
    nextStep();
  };

  return (
    <div className="join-page">
      <div className="join-container">
        <div className="join-progress">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`progress-dot ${step >= s ? 'active' : ''}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="join-step">
              <h2 className="join-title">What do you offer?</h2>
              <p className="join-subtitle">Select the category that best describes your business</p>
              <div className="category-select-grid">
                {categoryList.map((cat) => (
                  <div key={cat.id} className={`category-select-card ${formData.category === cat.id ? 'selected' : ''}`} onClick={() => setFormData({ ...formData, category: cat.id })}>
                    <span className="category-select-icon">{cat.icon}</span>
                    <span className="category-select-name">{cat.name}</span>
                  </div>
                ))}
              </div>
              <button className="join-button" onClick={nextStep} disabled={!formData.category}>
                Continue <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="join-step">
              <h2 className="join-title">Tell us about your business</h2>
              <form className="join-form" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                <div className="form-group">
                  <label>Business Name *</label>
                  <input type="text" value={formData.businessName} onChange={(e) => setFormData({ ...formData, businessName: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Description *</label>
                  <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                </div>
                <div className="join-buttons">
                  <button type="button" className="join-button-secondary" onClick={prevStep}><ArrowLeft size={20} /> Back</button>
                  <button type="submit" className="join-button">Continue <ArrowRight size={20} /></button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="join-step">
              <h2 className="join-title">Where are you located?</h2>
              <form className="join-form" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                <div className="form-group">
                  <label>Address *</label>
                  <input type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
                </div>
                <div className="join-buttons">
                  <button type="button" className="join-button-secondary" onClick={prevStep}><ArrowLeft size={20} /> Back</button>
                  <button type="submit" className="join-button">Continue <ArrowRight size={20} /></button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="join-step">
              <h2 className="join-title">How can we reach you?</h2>
              <form className="join-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div className="join-buttons">
                  <button type="button" className="join-button-secondary" onClick={prevStep}><ArrowLeft size={20} /> Back</button>
                  <button type="submit" className="join-button">Submit <Check size={20} /></button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="join-success">
              <div className="success-icon"><Check size={64} /></div>
              <h2 className="join-title">You are on the list!</h2>
              <p className="join-subtitle">We will notify you when LocalSphere launches.</p>
              <button className="join-button" onClick={() => window.location.href = '/'}>Back to Home</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
