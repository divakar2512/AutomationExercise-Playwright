import { test, expect } from '../../fixtures/testFixtures.js';
import { testData } from '../../utils/testData.js';
import { uniqueEmail } from '../../utils/helpers.js';

test.describe('Registration and authentication', () => {
  test('TC001 @smoke Register a new user', async ({ page, account }) => {
    const email = await uniqueEmail();
    await account.openHome();
    await account.openLogin();
    await account.register('TC001 User', email);
    await expect(page.getByText(/Logged in as/i)).toBeVisible();
    await page.getByRole('link', { name: /delete account/i }).click();
    await expect(page.getByText('Account Deleted!')).toBeVisible();
  });

  test('TC002 @smoke Login with valid credentials', async ({ page, account }) => {
    test.skip(!testData.existingEmail, 'Set TEST_EMAIL and TEST_PASSWORD in .env for this test.');
    await account.openHome();
    await account.openLogin();
    await account.login(testData.existingEmail, testData.password);
    await expect(page.getByText(/Logged in as/i)).toBeVisible();
  });

  test('TC003 Login with incorrect credentials', async ({ page, account }) => {
    await account.openHome();
    await account.openLogin();
    await account.login(`invalid_${Date.now()}@example.com`, 'WrongPassword123');
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
  });

  test('TC004 Logout user', async ({ page, account }) => {
    test.skip(!testData.existingEmail, 'Set TEST_EMAIL and TEST_PASSWORD in .env for this test.');
    await account.openHome();
    await account.openLogin();
    await account.login(testData.existingEmail, testData.password);
    await expect(page.getByText(/Logged in as/i)).toBeVisible();
    await account.logout();
    await expect(page).toHaveURL(/login/);
  });

  test('TC005 Register with an existing email', async ({ page, account }) => {
    test.skip(!testData.existingEmail, 'Set TEST_EMAIL in .env to an already registered account.');
    await account.openHome();
    await account.openLogin();
    await page.locator('[data-qa="signup-name"]').fill('Existing User');
    await page.locator('[data-qa="signup-email"]').fill(testData.existingEmail);
    await page.locator('[data-qa="signup-button"]').click();
    await expect(page.getByText('Email Address already exist!')).toBeVisible();
  });
});
