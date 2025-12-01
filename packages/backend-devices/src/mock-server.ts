import express, { Express } from 'express';

export const app: Express = express();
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

const validateDevice = (data: any) => {
  const errors = [];
  if (!data.deviceId || typeof data.deviceId !== 'string') errors.push('deviceId is required');
  if (!data.userId || typeof data.userId !== 'string') errors.push('userId is required');
  if (!data.pushToken || typeof data.pushToken !== 'string') errors.push('pushToken is required');
  if (typeof data.lat !== 'number' || data.lat < -90 || data.lat > 90) errors.push('Invalid latitude');
  if (typeof data.lon !== 'number' || data.lon < -180 || data.lon > 180) errors.push('Invalid longitude');
  if (!['ios', 'android', 'web'].includes(data.platform)) errors.push('platform must be ios, android, or web');
  return errors;
};

app.post('/v1/devices', (req, res) => {
  const errors = validateDevice(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', message: errors.join(', ') });
  }

  const device = {
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  res.json(device);
});

if (require.main === module) {
  const port = process.env.PORT || 3002;
  app.listen(port, () => {
    console.log(`Mock devices server running on port ${port}`);
  });
}