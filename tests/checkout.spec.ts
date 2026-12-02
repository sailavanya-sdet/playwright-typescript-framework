import { test } from '../src/fixtures/testFixtures';
import { PASSWORD } from '../src/data/users';

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', PASSWORD);
    await inventoryPage.expectLoaded();
  });

  test('adds items to the cart and completes checkout', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');
    await inventoryPage.expectCartCount(2);

    await inventoryPage.openCart();
    await cartPage.expectItemInCart('Sauce Labs Backpack');
    await cartPage.checkout('Sai', 'Lavanya', '75001');
    await cartPage.expectOrderComplete();
  });

  test('sorts products by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await test.expect(inventoryPage.firstItemName()).resolves.toBe('Sauce Labs Onesie');
  });
});
