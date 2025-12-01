import { z } from 'zod';

export type Category = 'happy-hour' | 'home-business' | 'kids-preneur' | 'garage-sales' | 'food-trucks' | 'farmers-market' | 'pet-services' | 'tutoring' | 'fitness' | 'handyman' | 'events' | 'lost-found';

const categoryEnum = ['happy-hour', 'home-business', 'kids-preneur', 'garage-sales', 'food-trucks', 'farmers-market', 'pet-services', 'tutoring', 'fitness', 'handyman', 'events', 'lost-found'] as const;

export const CreateListingSchema = z.object({
  category: z.enum(categoryEnum),
  title: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  price: z.number().min(0),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  images: z.array(z.string().url()).max(10).optional()
});

export const ListingSchema = z.object({
  listingId: z.string(),
  category: z.enum(categoryEnum),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  lat: z.number(),
  lon: z.number(),
  h3Cell: z.string(),
  images: z.array(z.string()).optional(),
  createdAt: z.string()
});

export const DeviceRegistrationSchema = z.object({
  deviceId: z.string().min(1),
  userId: z.string().min(1),
  pushToken: z.string().min(1),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  platform: z.enum(['ios', 'android', 'web'])
});

export const DeviceSchema = z.object({
  deviceId: z.string(),
  userId: z.string(),
  pushToken: z.string(),
  lat: z.number(),
  lon: z.number(),
  h3Cell: z.string(),
  platform: z.string(),
  lastSeen: z.string()
});

export const NotificationEventSchema = z.object({
  eventType: z.enum(['listing_created', 'listing_updated']),
  listingId: z.string(),
  lat: z.number(),
  lon: z.number(),
  radiusKm: z.number().default(5),
  title: z.string(),
  body: z.string(),
  data: z.record(z.any()).optional()
});

export const NotificationPayloadSchema = z.object({
  title: z.string(),
  body: z.string(),
  data: z.object({
    listingId: z.string()
  })
});

export type CreateListingRequest = z.infer<typeof CreateListingSchema>;
export type Listing = z.infer<typeof ListingSchema>;
export type DeviceRegistration = z.infer<typeof DeviceRegistrationSchema>;
export type Device = z.infer<typeof DeviceSchema>;
export type NotificationEvent = z.infer<typeof NotificationEventSchema>;
export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>;

export const WaitlistSchema = z.object({
  category: z.enum(categoryEnum),
  name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  createdAt: z.string()
}).refine(data => data.email || data.phone, {
  message: 'Either email or phone must be provided'
});

export type WaitlistEntry = z.infer<typeof WaitlistSchema>;