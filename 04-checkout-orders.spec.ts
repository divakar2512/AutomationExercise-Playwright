import { test, expect } from '../../fixtures/testFixtures.js';
import { testData } from '../../utils/testData.js';
import { uniqueEmail } from '../../utils/helpers.js';

test.describe('Checkout and orders', () => {
  test('TC014 Place order by registering during checkout', async ({ page, account, products, checkout }) => {
    const email = await uniqueEmail();
    await account.openHome();
    await products.openProducts();
    await products.addFirstProduct();
    await page.getByText('Proceed To Checkout').click();
    await page.getByRole('link', { name: /register \/ login/i }).click();
    await account.register('Checkout New User', email);
    await page.getByRole('link', { name: /^cart$/i }).click();
    await checkout.placeOrder();
  });

  test('TC015 Place order after registration', async ({ page, account, products, checkout }) => {
    const email = await uniqueEmail();
    await account.openHome();
    await account.openLogin();
    await account.register('Registered Buyer', email);
    await products.openProducts();
    await products.addFirstProduct();
    await checkout.placeOrder();
  });

  test('TC016 Place order after login', async ({ page, account, products, checkout }) => {
    test.skip(!testData.existingEmail, 'Set TEST_EMAIL and TEST_PASSWORD in .env.');
    await account.openHome();
    await account.openLogin();
    await account.login(testData.existingEmail, testData.password);
    await products.openProducts();
    await products.addFirstProduct();
    await checkout.placeOrder();
  });
});
