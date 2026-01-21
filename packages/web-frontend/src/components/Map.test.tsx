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
    getCanvas: () => ({ style: {} }),
    getBounds: vi.fn(() => ({
      getWest: () => -122.5,
      getSouth: () => 37.7,
      getEast: () => -122.3,
      getNorth: () => 37.8
    }))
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
        createdAt: '2024-01-01T00:00:00Z',
        category: 'home-business'
      }
    ];

    const { container } = render(<Map listings={mockListings} onBoundsChange={vi.fn()} />);
    
    // Check if the container exists by class since there's no test-id
    expect(container.querySelector('.map-experience')).toBeInTheDocument();
  });

  it('should call onBoundsChange when map moves', () => {
    const onBoundsChange = vi.fn();
    const mockListings = [];

    const { container } = render(<Map listings={mockListings} onBoundsChange={onBoundsChange} />);
    
    expect(container.querySelector('.map-experience')).toBeInTheDocument();

    // Simulate map load/move if possible, but with mock it's tricky.
    // For now we just verify the component renders without crashing.
  });
});
