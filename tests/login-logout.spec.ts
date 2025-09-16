import { test, expect } from '@playwright/test';

test.use({ headless: false });

test('login', async ({ page }) => {
  // Go to homepage
  await page.goto('https://app.claimyx.com/');

  // Click the Sign In button in the header
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Fill in email and password
  await page.getByRole('textbox', { name: 'you@example.com' }).fill('porat.eliya@claimyx.com');
  await page.locator('input[type="password"]').fill('Pop908090!');


  // Click Log in
  await page.getByRole('button', { name: 'Log in' }).click();



  // Wait for dashboard to load
  await page.waitForTimeout(5000);

  // Always close disclaimer dialog before continuing
  // Use case-insensitive partial match for 'got it thanks' button
  const gotItButton = page.locator('button', { hasText: /got it(,)? thanks/i });
  if (await gotItButton.isVisible({ timeout: 4000 }).catch(() => false)) {
    await gotItButton.click();
    // Wait a moment for dialog to close
    await page.waitForTimeout(500);
  }

  // Wait for profile/account button visible
  const profileButton = page.locator('button:has-text("Account")');
  await expect(profileButton).toBeVisible();

  // Click profile button in sidebar once
  await profileButton.click();

  // Ensure Logout button is visible before clicking
  const logoutButton = page.getByRole('menuitem', { name: 'Logout' });
  await expect(logoutButton).toBeVisible();
  await logoutButton.click();

  // Wait for login page to be visible again
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

  // Wait 5 seconds
  await page.waitForTimeout(5000);
});