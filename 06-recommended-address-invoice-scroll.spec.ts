import { test, expect } from '../../fixtures/testFixtures.js';
import { testData } from '../../utils/testData.js';

test.describe('Recommended products, checkout address, invoice and scroll', () => {
  test('TC020 Search products and verify cart after login', async ({ page, account, products }) => {
    test.skip(!testData.existingEmail, 'Set TEST_EMAIL and TEST_PASSWORD in .env.');
    await products.openHome();
    await products.openProducts();
    await products.search('Blue Top');
    await products.addFirstProduct();
    await account.openLogin();
    await account.login(testData.existingEmail, testData.password);
    await page.getByRole('link', { name: /^cart$/i }).click();
    await expect(page.locator('#cart_info_table tbody tr').first()).toBeVisible();
  });

  test('TC022 Add to cart from recommended items', async ({ page, account }) => {
    await account.openHome();
    await page.locator('#recommended-item-carousel').scrollIntoViewIfNeeded();
    await expect(page.getByText('recommended items', { exact: false })).toBeVisible();
    await page.locator('#recommended-item-carousel').getByText('Add to cart').first().click();
    await page.locator('#cartModal').getByRole('link', { name: /view cart/i }).click();
    await expect(page.locator('#cart_info_table tbody tr').first()).toBeVisible();
  });

  test('TC023 Verify address details in checkout page', async ({ page, account, products }) => {
    const email = `address_${Date.now()}@example.com`;
    await account.openHome();
    await account.openLogin();
    await account.register('Address Verification User', email);
    await products.openProducts();
    await products.addFirstProduct();
    await page.getByText('Proceed To Checkout').click();
    await expect(page.getByText(/Playwright Automation/i)).toBeVisible();
    await expect(page.getByText(/12 Test Street/i)).toBeVisible();
    await page.getByRole('link', { name: /delete account/i }).click();
    await expect(page.getByText('Account Deleted!')).toBeVisible();
  });

  test('TC024 Download invoice after purchase order', async ({ page, account, products }) => {
    const email = `invoice_${Date.now()}@example.com`;
    await account.openHome();
    await account.openLogin();
    await account.register('Invoice User', email);
    await products.openProducts();
    await products.addFirstProduct();
    await page.getByText('Proceed To Checkout').click();
    await page.getByText('Place Order').click();
    await page.locator('[data-qa="name-on-card"]').fill(testData.card.name);
    await page.locator('[data-qa="card-number"]').fill(testData.card.number);
    await page.locator('[data-qa="cvc"]').fill(testData.card.cvc);
    await page.locator('[data-qa="expiry-month"]').fill(testData.card.month);
    await page.locator('[data-qa="expiry-year"]').fill(testData.card.year);
    await page.locator('[data-qa="pay-button"]').click();
    await expect(page.getByText(/Order Placed!/i)).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.getByText(/Download Invoice/i).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/invoice/i);
  });

  test('TC025 Scroll up using arrow button and scroll down', async ({ page, account }) => {
    await account.openHome();
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.getByText(/Subscription/i).last()).toBeVisible();
    await page.locator('#scrollUp').click();
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(100);
  });

  test('TC026 Scroll up without arrow button and scroll down', async ({ page, account }) => {
    await account.openHome();
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(100);
    await expect(page.getByText(/Full-Fledged practice website for Automation Engineers/i)).toBeVisible();
  });
});
