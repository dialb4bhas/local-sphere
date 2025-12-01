import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Map } from '../components/Map';
import { ApiService } from '../services/api';
import { Listing } from '@home-business/shared';

export function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoad, setInitialLoad] = useState(true);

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
      setInitialLoad(false);
    }
  };

  return (
    <div className="home-page" style={{ background: '#000', minHeight: '100vh' }}>
      <main style={{ padding: 0 }}>
        <Map listings={listings} onBoundsChange={handleBoundsChange} />
        
        {loading && initialLoad && (
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'rgba(255,255,255,0.8)' }}>
            <p>🔍 Finding businesses near you...</p>
          </div>
        )}
        {error && (
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#ff6b6b' }}>
            <p>Error: {error}</p>
          </div>
        )}
      </main>
    </div>
  );
}