import { test, expect } from '@playwright/test';

test.describe('Create Listing Flow', () => {
  test('should create listing and show on map', async ({ page }) => {
    // Start mock server or use mocked API
    await page.goto('/');
    
    // Navigate to create page
    await page.click('text=Create Listing');
    await expect(page).toHaveURL('/create');
    
    // Fill out form
    await page.fill('[data-testid="title-input"]', 'E2E Test Bakery');
    await page.fill('[data-testid="description-input"]', 'Fresh bread for testing');
    await page.fill('[data-testid="price-input"]', '29.99');
    
    // Submit form
    await page.click('[data-testid="submit-button"]');
    
    // Should redirect to map
    await expect(page).toHaveURL('/');
    
    // Should show success message
    await expect(page.locator('text=Listing created successfully')).toBeVisible();
    
    // Should show marker on map (this will fail until implemented)
    await expect(page.locator('[data-testid="map-marker"]')).toBeVisible();
  });
});