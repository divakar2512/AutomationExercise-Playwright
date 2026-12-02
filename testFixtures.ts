import { test as base, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

type AppFixtures = {
  account: AccountPage;
  products: ProductsPage;
  cart: CartPage;
  checkout: CheckoutPage;
};

export const test = base.extend<AppFixtures>({
  account: async ({ page }, use) => { await use(new AccountPage(page)); },
  products: async ({ page }, use) => { await use(new ProductsPage(page)); },
  cart: async ({ page }, use) => { await use(new CartPage(page)); },
  checkout: async ({ page }, use) => { await use(new CheckoutPage(page)); }
});

export { expect };
