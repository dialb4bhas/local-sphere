/**
 * Rate limiter implementation.
 *
 * TODO: Replace in-memory Map with a persistent store (DynamoDB or Redis) for production use.
 * In a Lambda environment, the in-memory store is ephemeral and will be reset on every cold start,
 * making rate limiting ineffective across multiple invocations.
 */
export class RateLimiter {
  private readonly maxNotificationsPerDay = 3;
  private readonly ttlHours = 24;

  constructor(private store: Map<string, { count: number; timestamp: number }>) {}

  async canSendNotification(deviceId: string): Promise<boolean> {
    const record = this.store.get(deviceId);
    const now = Date.now();
    
    if (!record) {
      return true;
    }

    // Check if record is expired (24 hours)
    const isExpired = now - record.timestamp > this.ttlHours * 60 * 60 * 1000;
    if (isExpired) {
      this.store.delete(deviceId);
      return true;
    }

    return record.count < this.maxNotificationsPerDay;
  }

  async recordNotification(deviceId: string): Promise<void> {
    const now = Date.now();
    const record = this.store.get(deviceId);

    if (!record || now - record.timestamp > this.ttlHours * 60 * 60 * 1000) {
      // New record or expired
      this.store.set(deviceId, { count: 1, timestamp: now });
    } else {
      // Increment existing record
      this.store.set(deviceId, { count: record.count + 1, timestamp: record.timestamp });
    }
  }
}