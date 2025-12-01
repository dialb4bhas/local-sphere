import { latLngToCell, gridDisk, gridDistance } from 'h3-js';

export function getH3Index(lat: number, lng: number, resolution = 9): string {
  return latLngToCell(lat, lng, resolution);
}

export function getH3Ring(lat: number, lng: number, radiusKm: number, resolution = 9): string[] {
  const centerCell = getH3Index(lat, lng, resolution);
  // Approximate k based on radius (rough estimation)
  const k = Math.ceil(radiusKm / 0.5); // ~0.5km per H3 cell at resolution 9
  return gridDisk(centerCell, k);
}

export function getH3Distance(cell1: string, cell2: string): number {
  return gridDistance(cell1, cell2);
}