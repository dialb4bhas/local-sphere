import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { getLaunchCategories, getComingSoonCategories } from '../utils/categoryConfig';
import { TrendingUp, Users, Zap, DollarSign } from 'lucide-react';

export function PitchPage() {

  return (
    <div className="pitch-page">
      {/* Hero */}
      <section className="pitch-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pitch-hero-content"
        >
          <h1 className="pitch-hero-title">
            Your neighborhood
            <br />
            <span className="gradient-text">is a goldmine</span>
          </h1>
          <p className="pitch-hero-subtitle">
            Most people never discover what is happening within walking distance.
            <br />
            We are changing that.
          </p>
        </motion.div>
      </section>

      {/* Problem */}
      <ScrollSection className="pitch-problem">
        <h2 className="section-title">The local discovery problem</h2>
        <div className="problem-grid">
          {[
            { stat: '85%', text: 'do not know what businesses exist within 1km' },
            { stat: '67%', text: 'prefer supporting local businesses' },
            { stat: '$2.3T', text: 'local services market in US alone' },
            { stat: '0', text: 'platforms focused on hyper-local discovery' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="problem-card"
            >
              <div className="problem-stat">{item.stat}</div>
              <p className="problem-text">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </ScrollSection>

      {/* Affordability Barrier */}
      <ScrollSection className="pitch-affordability">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">The digital divide is real</h2>
          <p className="pitch-story-text">
            Small businesses cannot afford $5,000 websites or $2,000/month Google Ads.
            <br />
            <strong>They are invisible online, even though they are right next door.</strong>
          </p>
          <div className="pitch-story-stats">
            <div className="story-stat">
              <div className="story-number">$5K+</div>
              <div className="story-label">Average website cost</div>
            </div>
            <div className="story-stat">
              <div className="story-number">$2K/mo</div>
              <div className="story-label">Google Ads budget</div>
            </div>
            <div className="story-stat">
              <div className="story-number">78%</div>
              <div className="story-label">Cannot afford digital marketing</div>
            </div>
          </div>
          <p className="pitch-story-highlight">
            LocalSphere gives every local business a digital presence—
            <br />
            <span className="gradient-text">for the price of a coffee per month.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Hidden Gems */}
      <ScrollSection className="pitch-hidden-gems">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Discover hidden gems</h2>
          <p className="pitch-story-text">
            The best bakery in your neighborhood? You have never heard of it.
            <br />
            The dog walker everyone loves? You drive 5 miles to a chain instead.
            <br />
            <strong>Amazing services exist within walking distance—you just do not know about them.</strong>
          </p>
          <div className="pitch-examples">
            <div className="example-card">
              <div className="example-icon">🍰</div>
              <h4>Maria's Bakery</h4>
              <p>3 blocks away. You have been driving to Starbucks.</p>
            </div>
            <div className="example-card">
              <div className="example-icon">🐕</div>
              <h4>Local Dog Walker</h4>
              <p>Your neighbor. Charges half of what you pay now.</p>
            </div>
            <div className="example-card">
              <div className="example-icon">🔧</div>
              <h4>Handyman Next Door</h4>
              <p>Available today. No 2-week wait.</p>
            </div>
          </div>
          <p className="pitch-story-highlight">
            LocalSphere surfaces these hidden gems—
            <br />
            <span className="gradient-text">right when you need them, right where you are.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Level Playing Field */}
      <ScrollSection className="pitch-level-field">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Level the playing field</h2>
          <p className="pitch-story-text">
            New businesses cannot compete with established brands.
            <br />
            Big chains dominate search results. Small businesses get buried.
            <br />
            <strong>Proximity should matter more than marketing budget.</strong>
          </p>
          <div className="pitch-comparison">
            <div className="comparison-side">
              <h4 className="comparison-title old">The Old Way</h4>
              <ul className="comparison-list">
                <li>❌ Big brands dominate search</li>
                <li>❌ Pay-to-play advertising</li>
                <li>❌ Newcomers invisible</li>
                <li>❌ Distance does not matter</li>
              </ul>
            </div>
            <div className="comparison-divider">→</div>
            <div className="comparison-side">
              <h4 className="comparison-title new">LocalSphere</h4>
              <ul className="comparison-list">
                <li>✅ Proximity is the algorithm</li>
                <li>✅ Equal visibility for all</li>
                <li>✅ New businesses shine</li>
                <li>✅ Walking distance wins</li>
              </ul>
            </div>
          </div>
          <p className="pitch-story-highlight">
            On LocalSphere, the bakery that opened yesterday
            <br />
            <span className="gradient-text">has the same reach as the chain that has been here for 20 years.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Solution */}
      <ScrollSection className="pitch-solution">
        <h2 className="section-title">One map. Infinite possibilities.</h2>
        <p className="pitch-description">
          LocalSphere connects people with everything happening in their immediate neighborhood.
          <br />
          <strong>No algorithms. No ads. Just proximity.</strong>
        </p>
        <div className="solution-stats">
          {[
            { icon: <Zap />, number: '5km', label: 'Maximum radius' },
            { icon: <Users />, number: '12+', label: 'Use cases' },
            { icon: <TrendingUp />, number: '<1min', label: 'To discover' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="solution-stat"
            >
              <div className="solution-icon">{stat.icon}</div>
              <div className="solution-number">{stat.number}</div>
              <div className="solution-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </ScrollSection>

      {/* Available Now */}
      <ScrollSection className="pitch-categories">
        <h2 className="section-title">Available at Launch</h2>
        <p className="pitch-description">
          Start reaching customers in these categories immediately
        </p>
        <div className="pitch-examples">
          {getLaunchCategories().map(cat => (
            <div key={cat.id} className="example-card" style={{ background: cat.gradient }}>
              <div className="example-icon">{cat.icon}</div>
              <h4>{cat.name}</h4>
              <p>{cat.description}</p>
            </div>
          ))}
        </div>
      </ScrollSection>

      {/* Coming Soon */}
      <ScrollSection className="pitch-categories">
        <h2 className="section-title">Expanding Soon</h2>
        <p className="pitch-description">
          More categories to grow your business
        </p>
        <div className="pitch-examples">
          {getComingSoonCategories().map(cat => (
            <div key={cat.id} className="example-card" style={{ background: cat.gradient, opacity: 0.7, position: 'relative' }}>
              <div style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                background: 'rgba(0,0,0,0.7)',
                padding: '0.25rem 0.75rem',
                borderRadius: '12px',
                fontSize: '0.65rem',
                fontWeight: 600,
                textTransform: 'uppercase'
              }}>Soon</div>
              <div className="example-icon">{cat.icon}</div>
              <h4>{cat.name}</h4>
              <p>{cat.description}</p>
            </div>
          ))}
        </div>
      </ScrollSection>

      {/* Revenue */}
      <ScrollSection className="pitch-revenue">
        <h2 className="section-title">Built to scale profitably</h2>
        <div className="pricing-grid">
          {[
            {
              tier: 'Free',
              price: '$0',
              features: ['Basic listing', '5km radius', 'Standard support']
            },
            {
              tier: 'Pro',
              price: '$29/mo',
              features: ['Featured placement', 'Analytics', 'Push notifications', 'Priority support'],
              highlight: true
            },
            {
              tier: 'Enterprise',
              price: 'Custom',
              features: ['Multiple locations', 'API access', 'White-label', 'Dedicated support']
            }
          ].map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`pricing-card ${plan.highlight ? 'pricing-highlight' : ''}`}
            >
              <h3 className="pricing-tier">{plan.tier}</h3>
              <div className="pricing-price">{plan.price}</div>
              <ul className="pricing-features">
                {plan.features.map((feature, j) => (
                  <li key={j}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </ScrollSection>

      {/* CTA */}
      <ScrollSection className="pitch-cta">
        <DollarSign size={64} className="pitch-cta-icon" />
        <h2 className="pitch-cta-title">Join the waitlist</h2>
        <p className="pitch-cta-subtitle">
          Be among the first to connect with your neighborhood
        </p>
        <button className="cta-button" onClick={() => window.location.href = '/join'}>
          Get Early Access
        </button>
      </ScrollSection>
    </div>
  );
}
