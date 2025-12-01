import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { Listing } from '@home-business/shared';
import { motion, AnimatePresence } from 'framer-motion';
import 'maplibre-gl/dist/maplibre-gl.css';
import '../styles/Map.css';

interface MapProps {
  listings: Listing[];
  onBoundsChange: (bounds: { minLon: number; minLat: number; maxLon: number; maxLat: number }) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  'happy-hour': '#FF6B6B',
  'home-business': '#4ECDC4',
  'kids-preneur': '#FFD93D',
  'garage-sales': '#95E1D3',
  'food-trucks': '#FF8C42',
  'tutoring': '#A8E6CF',
  'farmers-market': '#6BCF7F',
  'pet-services': '#C77DFF',
  'fitness': '#FF6B9D',
  'handyman': '#4A90E2',
  'events': '#F72585',
  'lost-found': '#9D4EDD'
};

export function Map({ listings, onBoundsChange }: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markers = useRef<maplibregl.Marker[]>([]);
  const [userLocation, setUserLocation] = useState<{lat: number; lon: number} | null>(null);
  const [locationName, setLocationName] = useState<string>('Loading location...');
  const [locationError, setLocationError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [hoveredListing, setHoveredListing] = useState<string | null>(null);

  const categories = Array.from(new Set(listings.map(l => l.category)));
  const filteredListings = selectedCategory === 'all' 
    ? listings 
    : listings.filter(l => l.category === selectedCategory);

  // Get user's location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lon: longitude });
          reverseGeocode(latitude, longitude);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setLocationError('Location access denied. Using default location.');
          // Fallback to San Francisco
          setUserLocation({ lat: 37.7749, lon: -122.4194 });
          setLocationName('San Francisco, CA (Default)');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    } else {
      setLocationError('Geolocation not supported');
      setUserLocation({ lat: 37.7749, lon: -122.4194 });
      setLocationName('San Francisco, CA (Default)');
    }
  }, []);

  // Reverse geocoding to get location name
  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=14&addressdetails=1`
      );
      const data = await response.json();
      
      if (data.address) {
        const { suburb, city, town, village, county, state, country } = data.address;
        const area = suburb || city || town || village || county;
        const region = state || country;
        setLocationName(area && region ? `${area}, ${region}` : data.display_name.split(',').slice(0, 2).join(', '));
      } else {
        setLocationName('Unknown location');
      }
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      setLocationName('Location unavailable');
    }
  };

  useEffect(() => {
    if (!mapContainer.current || !userLocation || map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          'carto-light': {
            type: 'raster',
            tiles: [
              'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
              'https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
              'https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '© OpenStreetMap © CARTO'
          }
        },
        layers: [
          {
            id: 'carto-light',
            type: 'raster',
            source: 'carto-light'
          }
        ]
      },
      center: [userLocation.lon, userLocation.lat],
      zoom: 14,
      pitch: 0,
      bearing: 0,
      antialias: true
    });

    // Add user location marker with pulsing effect
    const userMarkerEl = document.createElement('div');
    userMarkerEl.className = 'user-location-marker';
    new maplibregl.Marker({ element: userMarkerEl })
      .setLngLat([userLocation.lon, userLocation.lat])
      .addTo(map.current);

    // Add 5km radius circle
    map.current.on('load', () => {
      if (!map.current) return;
      map.current.addSource('radius', {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [userLocation.lon, userLocation.lat]
          },
          properties: {}
        }
      });
      map.current.addLayer({
        id: 'radius-circle',
        type: 'circle',
        source: 'radius',
        paint: {
          'circle-radius': [
            'interpolate',
            ['exponential', 2],
            ['zoom'],
            0,
            0,
            20,
            5000 * 100
          ],
          'circle-color': '#007cbf',
          'circle-opacity': 0.1,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#007cbf',
          'circle-stroke-opacity': 0.3
        }
      });
    });

    map.current.on('moveend', () => {
      if (!map.current) return;
      const bounds = map.current.getBounds();
      onBoundsChange({
        minLon: bounds.getWest(),
        minLat: bounds.getSouth(),
        maxLon: bounds.getEast(),
        maxLat: bounds.getNorth()
      });
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [userLocation]);

  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    // Add new markers with category colors
    filteredListings.forEach(listing => {
      const color = CATEGORY_COLORS[listing.category] || '#3b82f6';
      
      const el = document.createElement('div');
      el.className = 'category-marker';
      el.style.backgroundColor = color;
      el.dataset.listingId = listing.listingId;
      
      el.addEventListener('click', () => {
        setSelectedListing(listing);
        map.current?.flyTo({
          center: [listing.lon, listing.lat],
          zoom: 16,
          duration: 1000
        });
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([listing.lon, listing.lat])
        .addTo(map.current!);

      markers.current.push(marker);
    });
  }, [filteredListings]);

  // Highlight marker on hover
  useEffect(() => {
    const markerElements = document.querySelectorAll('.category-marker');
    markerElements.forEach(el => {
      const htmlEl = el as HTMLElement;
      if (htmlEl.dataset.listingId === hoveredListing) {
        htmlEl.classList.add('hovered');
      } else {
        htmlEl.classList.remove('hovered');
      }
    });
  }, [hoveredListing]);

  return (
    <div className="map-experience">
      {/* Header */}
      <motion.div 
        className="map-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="location-badge">
          <span className="location-icon">📍</span>
          <div>
            <div className="location-name">{locationName}</div>
            <div className="location-subtitle">Your local spotlight • {filteredListings.length} nearby</div>
          </div>
        </div>
      </motion.div>

      <div className="map-content">
        {/* Listings Sidebar */}
        <motion.div 
          className="listings-sidebar"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
              {/* Filters */}
              <div className="filters">
                <div className="filter-label">Filter by category</div>
                <div className="category-filters">
                  <button
                    className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('all')}
                  >
                    All
                  </button>
                  {categories.map(cat => {
                    const displayName = cat ? cat.split('-').map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w.charAt(0).toUpperCase() + w.slice(1))).join(' ') : 'Unknown';
                    return (
                      <button
                        key={cat}
                        className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                          '--chip-color': CATEGORY_COLORS[cat] || '#3b82f6'
                        } as React.CSSProperties}
                      >
                        <span className="chip-dot" style={{ backgroundColor: CATEGORY_COLORS[cat] }} />
                        {displayName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Listings */}
              <div className="listings-list">
                {filteredListings.map(listing => (
                  <motion.div
                    key={listing.listingId}
                    className={`listing-card ${selectedListing?.listingId === listing.listingId ? 'selected' : ''}`}
                    onHoverStart={() => setHoveredListing(listing.listingId)}
                    onHoverEnd={() => setHoveredListing(null)}
                    onClick={() => {
                      setSelectedListing(listing);
                      map.current?.flyTo({
                        center: [listing.lon, listing.lat],
                        zoom: 16,
                        duration: 1000
                      });
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div 
                      className="listing-marker-preview"
                      style={{ backgroundColor: CATEGORY_COLORS[listing.category] }}
                    />
                    <div className="listing-info">
                      <h3 className="listing-title">{listing.title}</h3>
                      <p className="listing-description">{listing.description}</p>
                      <div className="listing-meta">
                        <span className="listing-price">${listing.price}</span>
                        <span className="listing-category">
                          {listing.category ? listing.category.split('-').map((w, i) => <span key={i}>{w.charAt(0).toUpperCase() + w.slice(1)}</span>).reduce((prev, curr) => <>{prev} {curr}</>) : 'Uncategorized'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
        </motion.div>

        {/* Circular Map View - Spotlight */}
        <div className="map-column">
          <motion.div 
            className="spotlight-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="spotlight-icon">💡</span>
            <span>Your Area Spotlight</span>
          </motion.div>
          
          <motion.div 
            className="map-sphere"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div ref={mapContainer} className="map-container" />
          </motion.div>

          <button 
            className="recenter-btn"
            onClick={() => {
              if (map.current && userLocation) {
                map.current.flyTo({
                  center: [userLocation.lon, userLocation.lat],
                  zoom: 14,
                  pitch: 0,
                  duration: 1000
                });
              }
            }}
          >
            🎯 Recenter Map
          </button>
        </div>
      </div>

      {/* Selected Listing Detail Modal */}
      <AnimatePresence>
        {selectedListing && (
          <motion.div
            className="listing-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedListing(null)}
          >
            <motion.div
              className="listing-detail-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedListing(null)}>×</button>
              <div 
                className="modal-header"
                style={{ backgroundColor: CATEGORY_COLORS[selectedListing.category] || '#3b82f6' }}
              >
                <h2>{selectedListing.title}</h2>
                <div className="modal-category">
                  {selectedListing.category ? selectedListing.category.split('-').map((w, i) => <span key={i}>{w.charAt(0).toUpperCase() + w.slice(1)}</span>).reduce((prev, curr) => <>{prev} {curr}</>) : 'Uncategorized'}
                </div>
              </div>
              <div className="modal-body">
                <p className="modal-description">{selectedListing.description}</p>
                <div className="modal-price">${selectedListing.price}</div>
                <button className="contact-btn">Contact Seller</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}