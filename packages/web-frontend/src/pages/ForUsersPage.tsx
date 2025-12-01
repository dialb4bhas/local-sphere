import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Bell, MapPin, Clock, Heart, Sparkles, TrendingUp } from 'lucide-react';
import { getLaunchCategories, getComingSoonCategories } from '../utils/categoryConfig';

export function ForUsersPage() {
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
            <span className="gradient-text">just got interesting</span>
          </h1>
          <p className="pitch-hero-subtitle">
            Stop scrolling. Start discovering.
            <br />
            Everything you need is within walking distance.
          </p>
        </motion.div>
      </section>

      {/* Daily Life Impact */}
      <ScrollSection className="pitch-affordability">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Transform your daily routine</h2>
          <p className="pitch-story-text">
            Imagine waking up to notifications about what is happening around you.
            <br />
            <strong>Not ads. Not spam. Just real opportunities in your neighborhood.</strong>
          </p>
          <div className="daily-scenarios">
            <div className="scenario-card">
              <div className="scenario-time">8:00 AM</div>
              <div className="scenario-icon">☕</div>
              <h4>Morning Coffee</h4>
              <p>New bakery opened 2 blocks away. Fresh croissants. 20% off this week.</p>
            </div>
            <div className="scenario-card">
              <div className="scenario-time">12:30 PM</div>
              <div className="scenario-icon">🌮</div>
              <h4>Lunch Break</h4>
              <p>Food truck just parked nearby. Tacos. 5-minute walk. No line yet.</p>
            </div>
            <div className="scenario-card">
              <div className="scenario-time">5:00 PM</div>
              <div className="scenario-icon">🍹</div>
              <h4>After Work</h4>
              <p>Happy hour at the pub around the corner. 2-for-1 until 7pm.</p>
            </div>
            <div className="scenario-card">
              <div className="scenario-time">Weekend</div>
              <div className="scenario-icon">🏷️</div>
              <h4>Treasure Hunt</h4>
              <p>3 garage sales on your street. That vintage lamp you have been looking for.</p>
            </div>
          </div>
          <p className="pitch-story-highlight">
            LocalSphere turns every day into an adventure—
            <br />
            <span className="gradient-text">right in your own backyard.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Why Visit Often */}
      <ScrollSection className="pitch-hidden-gems">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Why check LocalSphere daily</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <Bell size={40} />
              <h4>Real-time Opportunities</h4>
              <p>Flash sales, last-minute deals, pop-up events. Miss it and it is gone.</p>
            </div>
            <div className="benefit-card">
              <MapPin size={40} />
              <h4>Hyper-Convenient</h4>
              <p>Everything is within walking distance. No traffic. No parking. No stress.</p>
            </div>
            <div className="benefit-card">
              <Clock size={40} />
              <h4>Save Time</h4>
              <p>Stop driving across town. The best options are right next door.</p>
            </div>
            <div className="benefit-card">
              <Heart size={40} />
              <h4>Support Neighbors</h4>
              <p>Your money stays in your community. Build real relationships.</p>
            </div>
          </div>
          <p className="pitch-story-highlight">
            Make it a habit. Check LocalSphere like you check the weather—
            <br />
            <span className="gradient-text">because your neighborhood is always changing.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Notifications Value */}
      <ScrollSection className="pitch-level-field">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Never miss what matters</h2>
          <p className="pitch-story-text">
            Enable notifications and LocalSphere becomes your neighborhood assistant.
            <br />
            <strong>Only relevant. Only nearby. Only when it matters.</strong>
          </p>
          <div className="notification-examples">
            <div className="notification-card">
              <div className="notification-badge">🔔</div>
              <div className="notification-content">
                <div className="notification-title">New bakery opened nearby</div>
                <div className="notification-body">Maria's Bakery • 3 blocks away • Opening special: 20% off</div>
                <div className="notification-time">2 minutes ago</div>
              </div>
            </div>
            <div className="notification-card">
              <div className="notification-badge">🔔</div>
              <div className="notification-content">
                <div className="notification-title">Happy hour starting now</div>
                <div className="notification-body">The Local Pub • 500m away • 2-for-1 cocktails until 7pm</div>
                <div className="notification-time">Just now</div>
              </div>
            </div>
            <div className="notification-card">
              <div className="notification-badge">🔔</div>
              <div className="notification-content">
                <div className="notification-title">Garage sale this Saturday</div>
                <div className="notification-body">Your neighbor • Next street • Furniture, books, vintage items</div>
                <div className="notification-time">1 hour ago</div>
              </div>
            </div>
          </div>
          <p className="pitch-story-highlight">
            Smart notifications that respect your time—
            <br />
            <span className="gradient-text">not spam, just serendipity.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Inspiration to Start */}
      <ScrollSection className="pitch-affordability">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pitch-story"
        >
          <h2 className="section-title">Discover your entrepreneurial side</h2>
          <p className="pitch-story-text">
            Seeing neighbors succeed inspires action.
            <br />
            <strong>You have skills. Your neighborhood needs them.</strong>
          </p>
          <div className="inspiration-journey">
            <div className="journey-step">
              <div className="journey-number">1</div>
              <h4>See What is Possible</h4>
              <p>Your neighbor is making $500/week dog walking. Another is teaching guitar lessons. A kid is selling lemonade.</p>
            </div>
            <div className="journey-arrow">→</div>
            <div className="journey-step">
              <div className="journey-number">2</div>
              <h4>Realize Your Value</h4>
              <p>You can bake. You can tutor. You can fix things. You can teach yoga. You have something to offer.</p>
            </div>
            <div className="journey-arrow">→</div>
            <div className="journey-step">
              <div className="journey-number">3</div>
              <h4>Start Small</h4>
              <p>No website needed. No business plan. Just post on LocalSphere. Your neighbors are waiting.</p>
            </div>
          </div>
          <div className="inspiration-examples">
            <div className="inspiration-card">
              <Sparkles size={32} />
              <h4>From Consumer to Creator</h4>
              <p>Sarah discovered local tutors on LocalSphere. Now she tutors math to 5 neighborhood kids. $200/week.</p>
            </div>
            <div className="inspiration-card">
              <TrendingUp size={32} />
              <h4>Side Hustle to Main Gig</h4>
              <p>Mike started walking dogs on weekends. 6 months later, he quit his job. 20 regular clients. All neighbors.</p>
            </div>
          </div>
          <p className="pitch-story-highlight">
            LocalSphere is not just a marketplace—
            <br />
            <span className="gradient-text">it is a launchpad for your dreams.</span>
          </p>
        </motion.div>
      </ScrollSection>

      {/* Available Now */}
      <ScrollSection className="pitch-categories">
        <h2 className="section-title">Available Now</h2>
        <p className="pitch-description">
          Start exploring these categories today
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
        <h2 className="section-title">Coming Soon</h2>
        <p className="pitch-description">
          More ways to discover your neighborhood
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

      {/* Community Impact */}
      <ScrollSection className="pitch-solution">
        <h2 className="section-title">Build a better neighborhood</h2>
        <p className="pitch-description">
          Every transaction strengthens your community.
          <br />
          <strong>Know your neighbors. Support local. Build connections.</strong>
        </p>
        <div className="community-stats">
          <div className="community-stat">
            <div className="community-number">3x</div>
            <div className="community-label">More likely to know neighbors</div>
          </div>
          <div className="community-stat">
            <div className="community-number">$67</div>
            <div className="community-label">Average saved per week</div>
          </div>
          <div className="community-stat">
            <div className="community-number">15min</div>
            <div className="community-label">Average walk to services</div>
          </div>
        </div>
      </ScrollSection>

      {/* CTA */}
      <ScrollSection className="pitch-cta">
        <Bell size={64} className="pitch-cta-icon" />
        <h2 className="pitch-cta-title">Start discovering today</h2>
        <p className="pitch-cta-subtitle">
          Join thousands exploring their neighborhoods
        </p>
        <button className="cta-button" onClick={() => window.location.href = '/join'}>
          Get Notified at Launch
        </button>
      </ScrollSection>
    </div>
  );
}
