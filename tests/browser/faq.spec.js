import { test, expect } from '@playwright/test';

test('home FAQ stays short and the full FAQ supports search, no results and clearing', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.home-faq details')).toHaveCount(4);
  await page
    .getByRole('link', { name: 'Lihat semua 17 pertanyaan', exact: true })
    .click();
  await expect(page).toHaveURL('/layanan#faq');
  const questions = page.locator('#faq details');
  const search = page.getByRole('searchbox', { name: 'Cari pertanyaan' });
  await expect(questions).toHaveCount(17);
  await search.fill('PEMBAYARAN ONLINE');
  await expect(questions).toHaveCount(1);
  await questions.locator('summary').click();
  await expect(questions.locator('p')).toBeVisible();
  await search.fill('tidak-ada-jawaban-ini');
  await expect(questions).toHaveCount(0);
  await expect(page.locator('.faq-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Hapus', exact: true }).click();
  await expect(questions).toHaveCount(17);
  await expect(search).toHaveValue('');
});
