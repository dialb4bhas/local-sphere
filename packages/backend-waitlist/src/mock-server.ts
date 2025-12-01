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

app.post('/v1/waitlist', (req, res) => {
  const { category, name, email, phone } = req.body;

  if (!category) {
    return res.status(400).json({ error: 'Category is required' });
  }

  if (!email && !phone) {
    return res.status(400).json({ error: 'Either email or phone is required' });
  }

  console.log('Waitlist signup:', { category, name, email, phone });

  res.status(201).json({
    success: true,
    entryId: `${category}-${Date.now()}`
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3003;
  app.listen(port, () => {
    console.log(`Mock waitlist server running on port ${port}`);
  });
}
