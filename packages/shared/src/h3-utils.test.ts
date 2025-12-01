import { getH3Index, getH3Ring, getH3Distance } from './h3-utils';

describe('H3 Utils', () => {
  describe('getH3Index', () => {
    it('should return H3 cell for coordinates', () => {
      const cell = getH3Index(37.7749, -122.4194, 9);
      expect(typeof cell).toBe('string');
      expect(cell.length).toBeGreaterThan(0);
    });

    it('should return same cell for same coordinates', () => {
      const cell1 = getH3Index(37.7749, -122.4194, 9);
      const cell2 = getH3Index(37.7749, -122.4194, 9);
      expect(cell1).toBe(cell2);
    });
  });

  describe('getH3Ring', () => {
    it('should return array of H3 cells within radius', () => {
      const cells = getH3Ring(37.7749, -122.4194, 1.0, 9);
      expect(Array.isArray(cells)).toBe(true);
      expect(cells.length).toBeGreaterThan(1);
      expect(cells.every(cell => typeof cell === 'string')).toBe(true);
    });

    it('should include center cell in ring', () => {
      const centerCell = getH3Index(37.7749, -122.4194, 9);
      const cells = getH3Ring(37.7749, -122.4194, 1.0, 9);
      expect(cells).toContain(centerCell);
    });

    it('should return more cells for larger radius', () => {
      const smallRing = getH3Ring(37.7749, -122.4194, 0.5, 9);
      const largeRing = getH3Ring(37.7749, -122.4194, 2.0, 9);
      expect(largeRing.length).toBeGreaterThan(smallRing.length);
    });
  });

  describe('getH3Distance', () => {
    it('should return 0 for same cell', () => {
      const cell = getH3Index(37.7749, -122.4194, 9);
      const distance = getH3Distance(cell, cell);
      expect(distance).toBe(0);
    });

    it('should return positive distance for different cells', () => {
      const cell1 = getH3Index(37.7749, -122.4194, 9);
      const cell2 = getH3Index(37.7849, -122.4094, 9);
      const distance = getH3Distance(cell1, cell2);
      expect(distance).toBeGreaterThan(0);
    });
  });
});