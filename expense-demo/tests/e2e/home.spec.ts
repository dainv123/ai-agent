import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Chi tiêu gia đình' })).toBeVisible();
});

test('add expense flow', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Tên khoản chi').fill('Ăn trưa');
  await page.getByPlaceholder('Số tiền').fill('45000');
  await page.getByRole('button', { name: 'Thêm' }).click();
  await expect(page.getByText('Ăn trưa')).toBeVisible();
});
