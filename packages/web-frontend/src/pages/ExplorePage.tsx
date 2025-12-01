import { useState } from 'react';
import { Map } from '../components/Map';
import { ApiService } from '../services/api';
import { Listing } from '@home-business/shared';

export function ExplorePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBoundsChange = async (bounds: { minLon: number; minLat: number; maxLon: number; maxLat: number }) => {
    setLoading(true);
    setError(null);
    
    try {
      const bbox = `${bounds.minLon},${bounds.minLat},${bounds.maxLon},${bounds.maxLat}`;
      const response = await ApiService.getListings(bbox);
      setListings(response.listings);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load listings');
      console.error('Error loading listings:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="explore-page">
      <Map listings={listings} onBoundsChange={handleBoundsChange} />
      
      {loading && (
        <div className="explore-loading">
          <p>🔍 Finding businesses near you...</p>
        </div>
      )}
      {error && (
        <div className="explore-error">
          <p>Error: {error}</p>
        </div>
      )}
    </div>
  );
}
