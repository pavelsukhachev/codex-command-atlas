import { test, expect } from '@playwright/test';

test('search narrows results and finds Approval modes', async ({ page }) => {
  await page.goto('/');
  const grid = page.getByTestId('results-grid');
  const initialCards = await grid.getByRole('article').count();
  await page.getByTestId('search-input').fill('approval');
  await expect(grid.getByRole('article').first()).toBeVisible({ timeout: 5000 });
  const afterCards = await grid.getByRole('article').count();
  expect(afterCards).toBeLessThanOrEqual(initialCards);
  await expect(page.getByRole('heading', { name: /Approval modes/i })).toBeVisible();
});

test('tag filter + search combine', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Modes' }).click();
  await page.getByTestId('search-input').fill('model');
  await expect(page.getByRole('heading', { name: /Switch model/i })).toBeVisible();
});
