import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('Categories, brands and reviews', () => {
  test('TC018 View category products', async ({ page, account }) => {
    await account.openHome();
    await page.locator('.left-sidebar').getByText('Women').click();
    await page.getByRole('link', { name: /dress/i }).first().click();
    await expect(page.getByText(/Women - Dress Products/i)).toBeVisible();
    await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  });

  test('TC019 View and cart brand products', async ({ page, products }) => {
    await products.openProducts();
    await page.locator('.brands_products').getByRole('link').first().click();
    await expect(page.locator('.features_items')).toBeVisible();
    await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  });

  test('TC021 Add a review on a product', async ({ page, products }) => {
    await products.openProducts();
    await page.getByText('View Product').first().click();
    await expect(page.getByText(/Write Your Review/i)).toBeVisible();
    await page.locator('#name').fill('Playwright Reviewer');
    await page.locator('#email').fill(`review_${Date.now()}@example.com`);
    await page.locator('#review').fill('Product review submitted by Playwright automation.');
    await page.locator('#button-review').click();
    await expect(page.getByText(/Thank you for your review/i)).toBeVisible();
  });
});
