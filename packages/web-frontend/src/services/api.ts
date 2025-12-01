import { CreateListingRequest, Listing } from '@home-business/shared';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export class ApiService {
  static async createListing(data: CreateListingRequest): Promise<Listing> {
    const response = await fetch(`${API_BASE_URL}/v1/listings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Failed to create listing: ${response.statusText}`);
    }

    return response.json();
  }

  static async getListings(bbox: string, page = 1): Promise<{
    listings: Listing[];
    page: number;
    totalPages: number;
    total: number;
  }> {
    const url = new URL(`${API_BASE_URL}/v1/listings`);
    url.searchParams.set('bbox', bbox);
    url.searchParams.set('page', page.toString());

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`Failed to fetch listings: ${response.statusText}`);
    }

    return response.json();
  }
}