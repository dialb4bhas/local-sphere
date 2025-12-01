import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Map } from './Map';
import { ApiService } from '../services/api';
import { Listing, Category } from '@home-business/shared';
import { getCategoryConfig } from '../utils/categoryConfig';

interface CategoryPageProps {
  category: Category;
}

export function CategoryPage({ category }: CategoryPageProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const config = getCategoryConfig(category);

  const handleBoundsChange = async (bounds: { minLon: number; minLat: number; maxLon: number; maxLat: number }) => {
    setLoading(true);
    setError(null);
    
    try {
      const bbox = `${bounds.minLon},${bounds.minLat},${bounds.maxLon},${bounds.maxLat}`;
      const response = await ApiService.getListings(bbox);
      // Filter by category
      const filtered = response.listings.filter((l: Listing) => l.category === category);
      setListings(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-page">
      <header className="category-header" style={{ background: config.gradient }}>
        <Link to="/" className="back-button">
          <ArrowLeft size={24} />
        </Link>
        <div className="category-header-content">
          <span className="category-header-icon">{config.icon}</span>
          <h1>{config.name}</h1>
          <p>{config.tagline}</p>
        </div>
      </header>

      <main className="category-main">
        <Map listings={listings} onBoundsChange={handleBoundsChange} />
        
        {loading && <p className="loading-text">Finding {config.name.toLowerCase()}...</p>}
        {error && <p className="error-text">Error: {error}</p>}
        
        <div className="listings-list">
          <h2>{config.name} Near You ({listings.length})</h2>
          {!loading && listings.length === 0 && (
            <div className="empty-state">
              <p>No {config.name.toLowerCase()} found in your area yet.</p>
              <p>Check back soon or explore other categories!</p>
            </div>
          )}
          {listings.map((listing) => (
            <div key={listing.listingId} className="listing-card" style={{ borderLeft: `4px solid ${config.color}` }}>
              <h3>{listing.title}</h3>
              <p>{listing.description}</p>
              <p className="listing-price">${listing.price}</p>
              <p className="listing-distance">📍 Nearby</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
