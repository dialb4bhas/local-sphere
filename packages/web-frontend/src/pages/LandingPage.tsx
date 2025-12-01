import { Hero } from '../components/Hero';
import { CategoryCard } from '../components/CategoryCard';
import { HowItWorks } from '../components/HowItWorks';
import { ScrollSection } from '../components/ScrollSection';
import { getLaunchCategories, getComingSoonCategories } from '../utils/categoryConfig';

export function LandingPage() {
  const launchCategories = getLaunchCategories();
  const comingSoonCategories = getComingSoonCategories();

  return (
    <div className="landing-page">
      <Hero />

      <ScrollSection className="categories-section">
        <h2 className="section-title">Available Now</h2>
        <div className="categories-grid">
          {launchCategories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </ScrollSection>

      <ScrollSection className="categories-section" style={{ paddingTop: '2rem' }}>
        <h2 className="section-title">Coming Soon</h2>
        <div className="categories-grid">
          {comingSoonCategories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} comingSoon />
          ))}
        </div>
      </ScrollSection>

      <HowItWorks />

      <ScrollSection className="cta-section">
        <h2 className="cta-title">Ready to explore?</h2>
        <p className="cta-subtitle">
          Join thousands discovering what's happening in their neighborhood
        </p>
        <button className="cta-button" onClick={() => window.location.href = '/explore'}>
          Get Started
        </button>
      </ScrollSection>
    </div>
  );
}
