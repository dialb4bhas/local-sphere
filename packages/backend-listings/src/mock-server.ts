import express from 'express';

export const app = express();
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Validation helpers
const isValidBbox = (bbox: string): boolean => {
  const coords = bbox.split(',').map(Number);
  return coords.length === 4 && coords.every(coord => !isNaN(coord));
};

const validateListing = (data: any) => {
  const errors = [];
  if (!data.title || data.title.trim().length === 0) errors.push('Title is required');
  if (!data.description || data.description.trim().length === 0) errors.push('Description is required');
  if (typeof data.price !== 'number' || data.price < 0) errors.push('Price must be a positive number');
  if (typeof data.lat !== 'number' || data.lat < -90 || data.lat > 90) errors.push('Invalid latitude');
  if (typeof data.lon !== 'number' || data.lon < -180 || data.lon > 180) errors.push('Invalid longitude');
  return errors;
};

// Mock data
const mockListings = [
  {
    id: 'listing-1',
    title: 'Local Bakery',
    description: 'Fresh bread and pastries daily',
    price: 25.99,
    lat: 37.7749,
    lon: -122.4194,
    images: ['https://example.com/bakery1.jpg'],
    createdAt: new Date().toISOString()
  }
];

// Routes
app.post('/v1/listings', (req, res) => {
  const errors = validateListing(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', message: errors.join(', ') });
  }

  const listing = {
    id:Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
    ...req.body,
    createdAt: new Date().toISOString()
  };

  mockListings.push(listing);
  res.status(201).json(listing);
});

app.get('/v1/listings', (req, res) => {
  const { bbox, page = '1' } = req.query;
  
  if (!bbox || typeof bbox !== 'string' || !isValidBbox(bbox)) {
    return res.status(400).json({ error: 'Invalid bbox', message: 'bbox must be in format: minLon,minLat,maxLon,maxLat' });
  }

  const pageNum = parseInt(page as string, 10);
  if (isNaN(pageNum) || pageNum < 1) {
    return res.status(400).json({ error: 'Invalid page', message: 'page must be a positive integer' });
  }

  res.json({
    listings: mockListings,
    page: pageNum,
    totalPages: 1,
    total: mockListings.length
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`Mock listings server running on port ${port}`);
  });
}