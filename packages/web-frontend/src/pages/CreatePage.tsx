import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingForm } from '../components/ListingForm';
import { ApiService } from '../services/api';
import { CreateListingRequest } from '@home-business/shared';

export function CreatePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: CreateListingRequest) => {
    setLoading(true);
    setError(null);

    try {
      await ApiService.createListing(data);
      // Navigate back to home with success message
      navigate('/', { state: { message: 'Listing created successfully' } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <header>
        <h1>Create New Listing</h1>
        <button onClick={() => navigate('/')}>Back to Map</button>
      </header>

      <main>
        {error && <p className="error">Error: {error}</p>}
        
        <ListingForm onSubmit={handleSubmit} />
        
        {loading && <p>Creating listing...</p>}
      </main>
    </div>
  );
}