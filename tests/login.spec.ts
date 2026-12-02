import { test, expect } from '../src/fixtures/testFixtures';
import { PASSWORD, validUsers, lockedOutUser, invalidLoginCases } from '../src/data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  // Data-driven: the same flow exercised for every valid demo account.
  for (const user of validUsers) {
    test(`logs in as ${user.description}`, async ({ loginPage, inventoryPage }) => {
      await loginPage.login(user.username, PASSWORD);
      await inventoryPage.expectLoaded();
    });
  }

  test('shows an error for the locked-out user', async ({ loginPage }) => {
    await loginPage.login(lockedOutUser.username, PASSWORD);
    await loginPage.expectError(lockedOutUser.error);
  });

  for (const testCase of invalidLoginCases) {
    test(`rejects login with ${testCase.description}`, async ({ loginPage }) => {
      await loginPage.login(testCase.username, testCase.password);
      await loginPage.expectError(testCase.error);
      await expect(loginPage.page).toHaveURL('/');
    });
  }
});
