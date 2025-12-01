import { getH3Index, getH3Ring } from './h3-utils';

describe('Shared Utils', () => {
  it('should compute H3 index for coordinates', () => {
    const cell = getH3Index(37.7749, -122.4194, 9);
    expect(typeof cell).toBe('string');
    expect(cell.length).toBeGreaterThan(0);
  });

  it('should compute H3 ring for radius', () => {
    const cells = getH3Ring(37.7749, -122.4194, 1.0, 9);
    expect(Array.isArray(cells)).toBe(true);
    expect(cells.length).toBeGreaterThan(0);
  });
});