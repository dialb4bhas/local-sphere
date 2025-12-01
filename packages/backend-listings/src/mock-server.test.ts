import request from 'supertest';
import { app } from './mock-server';

describe('Mock Server API', () => {
  describe('POST /v1/listings', () => {
    it('should create a listing with valid data', async () => {
      const listingData = {
        title: 'Test Bakery',
        description: 'Fresh bread daily',
        price: 25.99,
        lat: 37.7749,
        lon: -122.4194,
        images: ['https://example.com/bakery.jpg']
      };

      const response = await request(app)
        .post('/v1/listings')
        .send(listingData)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe(listingData.title);
      expect(response.body.price).toBe(listingData.price);
      expect(response.body).toHaveProperty('createdAt');
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/v1/listings')
        .send({ title: '' })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /v1/listings', () => {
    it('should return listings for valid bbox', async () => {
      const response = await request(app)
        .get('/v1/listings?bbox=-122.5194,37.7049,-122.3594,37.8349&page=1')
        .expect(200);

      expect(response.body).toHaveProperty('listings');
      expect(response.body).toHaveProperty('page');
      expect(response.body).toHaveProperty('totalPages');
      expect(Array.isArray(response.body.listings)).toBe(true);
    });

    it('should return 400 for invalid bbox', async () => {
      const response = await request(app)
        .get('/v1/listings?bbox=invalid')
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });
});