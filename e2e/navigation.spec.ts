import { test, expect } from '@playwright/test';

test('keyboard: / focuses search, arrows select, Esc clears', async ({ page }) => {
  await page.goto('/');
  // '/' focuses search
  await page.keyboard.press('/');
  await expect(page.getByTestId('search-input')).toBeFocused();
  await page.keyboard.type('approval');
  await expect(page.getByRole('heading', { name: /Approval modes/i })).toBeVisible();
  // ArrowDown selects a card
  await page.keyboard.press('ArrowDown');
  const firstCard = page.getByTestId('results-grid').getByRole('article').first();
  await expect(firstCard).toHaveClass(/selected/);
  // Esc clears search
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('search-input')).toHaveValue('');
});

