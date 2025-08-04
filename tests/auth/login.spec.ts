import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const validCredentials = {
  username: 'standard_user',
  password: 'secret_sauce'
};

const invalidCredentials = {
  username: 'invalid_user',
  password: 'wrong_password'
};

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await test.step('Enter valid credentials', async () => {
      await loginPage.fillUsername(validCredentials.username);
      await loginPage.fillPassword(validCredentials.password);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Verify successful login', async () => {
      await expect(page).toHaveURL(/.*inventory/);
      await expect(dashboardPage.getTitle()).toBeVisible();
    });
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await test.step('Enter invalid credentials', async () => {
      await loginPage.fillUsername(invalidCredentials.username);
      await loginPage.fillPassword(invalidCredentials.password);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Verify error message is displayed', async () => {
      await expect(loginPage.getErrorMessage()).toBeVisible();
      await expect(loginPage.getErrorMessage()).toContainText('Username and password do not match');
    });
  });

  test('should show error when username is empty', async ({ page }) => {
    await test.step('Leave username empty and enter password', async () => {
      await loginPage.fillPassword(validCredentials.password);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLogin();
    });

    await test.step('Verify error message for empty username', async () => {
      await expect(loginPage.getErrorMessage()).toBeVisible();
      await expect(loginPage.getErrorMessage()).toContainText('Username is required');
    });
  });
});
