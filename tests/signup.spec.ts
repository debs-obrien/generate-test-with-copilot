import { test, expect } from '@playwright/test';


function randomAlpha(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

test.use({ headless: false });

test('signup', async ({ page }) => {
  // Go to homepage
  await page.goto('https://app.claimyx.com/');

  // If already logged in, log out
  const profileButton = page.locator('button:has-text("Account")');
  if (await profileButton.isVisible({ timeout: 2000 }).catch(() => false)) {
    await profileButton.click();
    const logoutButton = page.getByRole('menuitem', { name: 'Logout' });
    await expect(logoutButton).toBeVisible();
    await logoutButton.click();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  }

  // Go to login modal
  await page.getByRole('button', { name: 'Sign In' }).click();
  // Go to signup
  await page.getByRole('link', { name: 'Sign Up' }).click();

  // Fill random values in signup form

  const firstName = 'User' + randomAlpha();
  const lastName = 'Auto' + randomAlpha();
  const email = `signup${randomAlpha()}test@example.com`;
  const password = 'TestPass' + Math.floor(Math.random() * 10000) + '!';

  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  await page.getByRole('textbox', { name: 'you@example.com' }).fill(email);
  await page.locator('input[type="password"]').nth(0).fill(password);
  await page.locator('input[type="password"]').nth(1).fill(password);

  // Submit signup
  await page.getByRole('button', { name: 'Create account' }).click();

  // Expect to reach verification page
  await expect(page.getByText('Verify your account')).toBeVisible();
});
