import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('Contact, navigation and product details', () => {
  test('TC006 Contact Us form submission', async ({ page, account }) => {
    await account.openHome();
    await page.getByRole('link', { name: /contact us/i }).click();
    await expect(page.getByText('Get In Touch')).toBeVisible();
    await page.locator('[data-qa="name"]').fill('Playwright User');
    await page.locator('[data-qa="email"]').fill(`contact_${Date.now()}@example.com`);
    await page.locator('[data-qa="subject"]').fill('Automation test');
    await page.locator('[data-qa="message"]').fill('Testing the Contact Us form.');
    await page.locator('input[name="upload_file"]').setInputFiles({
      name: 'test.txt', mimeType: 'text/plain', buffer: Buffer.from('Playwright upload test')
    });
    page.once('dialog', dialog => dialog.accept());
    await page.locator('[data-qa="submit-button"]').click();
    await expect(page.getByText(/Success! Your details have been submitted successfully/i)).toBeVisible();
  });

  test('TC007 Verify Test Cases page', async ({ page, account }) => {
    await account.openHome();
    await page.getByRole('link', { name: /test cases/i }).click();
    await expect(page).toHaveURL(/test_cases/);
    await expect(page.getByText(/Test Cases/i).first()).toBeVisible();
  });

  test('TC008 Verify all products and product detail page', async ({ page, products }) => {
    await products.openHome();
    await products.openProducts();
    await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
    await page.getByText('View Product').first().click();
    await expect(page.getByText(/Category:/i)).toBeVisible();
    await expect(page.getByText(/Availability:/i)).toBeVisible();
    await expect(page.getByText(/Condition:/i)).toBeVisible();
    await expect(page.getByText(/Brand:/i)).toBeVisible();
  });
});
