import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('Search, subscription and cart', () => {
  test('TC009 Search for a product', async ({ page, products }) => {
    await products.openHome();
    await products.openProducts();
    await products.search('Blue Top');
    expect(await page.locator('.features_items .product-image-wrapper').count()).toBeGreaterThan(0);
  });

  test('TC010 Verify subscription on home page', async ({ page, account }) => {
    await account.openHome();
    await page.locator('#susbscribe_email').fill(`sub_${Date.now()}@example.com`);
    await page.locator('#subscribe').click();
    await expect(page.getByText(/You have been successfully subscribed!/i)).toBeVisible();
  });

  test('TC011 Verify subscription on cart page', async ({ page, account }) => {
    await account.openHome();
    await page.getByRole('link', { name: /^cart$/i }).click();
    await page.locator('#susbscribe_email').fill(`cart_sub_${Date.now()}@example.com`);
    await page.locator('#subscribe').click();
    await expect(page.getByText(/You have been successfully subscribed!/i)).toBeVisible();
  });

  test('TC012 Add multiple products to cart', async ({ page, products }) => {
    await products.openHome();
    await products.openProducts();
    const cards = page.locator('.product-image-wrapper');
    for (let i = 0; i < 2; i++) {
      const card = cards.nth(i);
      await card.scrollIntoViewIfNeeded();
      await card.getByText('Add to cart').first().click();
      const modal = page.locator('#cartModal');
      await expect(modal).toBeVisible();
      if (i === 0) await modal.getByRole('button', { name: /continue shopping/i }).click();
      else await modal.getByRole('link', { name: /view cart/i }).click();
    }
    await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(2);
  });

  test('TC013 Verify product quantity in cart', async ({ page, products }) => {
    await products.openHome();
    await products.openProducts();
    await page.getByText('View Product').first().click();
    const quantity = page.locator('#quantity');
    await quantity.fill('4');
    await page.getByRole('button', { name: /add to cart/i }).click();
    await page.locator('#cartModal').getByRole('link', { name: /view cart/i }).click();
    await expect(page.locator('.cart_quantity button')).toHaveText('4');
  });

  test('TC017 Remove products from cart', async ({ page, products, cart }) => {
    await products.openHome();
    await products.openProducts();
    await products.addFirstProduct();
    await cart.removeFirst();
    await expect(page.getByText(/Cart is empty/i)).toBeVisible();
  });
});
