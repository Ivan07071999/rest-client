import { expect, test } from '@playwright/test';

test('home page shows the welcome text', async ({ page }) => {
  await page.goto('/en');

  await expect(page.getByRole('heading', { name: 'Welcome!' })).toBeVisible();
  await expect(page.getByText('Log in or register')).toBeVisible();
});

test('language switch opens the Russian home page', async ({ page }) => {
  await page.goto('/en');
  await page.locator('#lang').selectOption('ru');

  await expect(page).toHaveURL(/\/ru\/?$/);
  await expect(
    page.getByRole('heading', { name: 'Приветствуем!' })
  ).toBeVisible();
});

test('profile redirects guests to sign in', async ({ page }) => {
  await page.goto('/en/profile');

  await expect(page).toHaveURL(/\/en\/signin$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByPlaceholder('Enter your email')).toBeVisible();
  await expect(page.getByPlaceholder('Enter your password')).toBeVisible();
});
