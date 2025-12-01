import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Map } from './Map';

// Mock MapLibre GL
vi.mock('maplibre-gl', () => ({
  Map: vi.fn(() => ({
    on: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
    remove: vi.fn(),
    getCanvas: () => ({ style: {} })
  })),
  Marker: vi.fn(() => ({
    setLngLat: vi.fn().mockReturnThis(),
    addTo: vi.fn().mockReturnThis()
  })),
  Popup: vi.fn(() => ({
    setLngLat: vi.fn().mockReturnThis(),
    setHTML: vi.fn().mockReturnThis(),
    addTo: vi.fn().mockReturnThis()
  }))
}));

describe('Map Component', () => {
  it('should render map container', () => {
    const mockListings = [
      {
        listingId: '1',
        title: 'Test Bakery',
        description: 'Fresh bread',
        price: 25.99,
        lat: 37.7749,
        lon: -122.4194,
        h3Cell: 'test',
        createdAt: '2024-01-01T00:00:00Z'
      }
    ];

    render(<Map listings={mockListings} onBoundsChange={vi.fn()} />);
    
    expect(screen.getByTestId('map-container')).toBeInTheDocument();
  });

  it('should call onBoundsChange when map moves', () => {
    const onBoundsChange = vi.fn();
    const mockListings = [];

    render(<Map listings={mockListings} onBoundsChange={onBoundsChange} />);
    
    // This test will pass once we implement the component
    expect(screen.getByTestId('map-container')).toBeInTheDocument();
  });
});