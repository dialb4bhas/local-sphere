import request from 'supertest';
import { app } from './mock-server';

describe('Devices Mock Server API', () => {
  describe('POST /v1/devices', () => {
    it('should register device with valid data', async () => {
      const deviceData = {
        deviceId: 'device-123-abc',
        userId: 'user-456-def',
        pushToken: 'fcm-token-xyz',
        lat: 37.7749,
        lon: -122.4194,
        platform: 'ios'
      };

      const response = await request(app)
        .post('/v1/devices')
        .send(deviceData)
        .expect(200);

      expect(response.body.deviceId).toBe(deviceData.deviceId);
      expect(response.body.userId).toBe(deviceData.userId);
      expect(response.body).toHaveProperty('updatedAt');
    });

    it('should return 400 for invalid platform', async () => {
      const deviceData = {
        deviceId: 'device-123',
        userId: 'user-456',
        pushToken: 'token',
        lat: 37.7749,
        lon: -122.4194,
        platform: 'invalid'
      };

      const response = await request(app)
        .post('/v1/devices')
        .send(deviceData)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });
});