import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/karya',
  '/layanan',
  '/tentang',
  '/kontak',
  '/tidak-ditemukan',
];
const screens = [
  [320, 568],
  [360, 640],
  [375, 812],
  [390, 844],
  [412, 915],
  [568, 320],
];

for (const [width, height] of screens) {
  test(`mobile pages and open FAQs stay inside ${width}×${height}, with a reachable footer and menu`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    try {
      for (const route of routes) {
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        const questions = page.locator('main details');
        if (await questions.count()) {
          await questions.first().locator('summary').tap();
          await expect(questions.first().locator('p')).toBeVisible();
          await questions.last().locator('summary').tap();
          await expect(questions.last().locator('p')).toBeVisible();
        }
        const outside = await page
          .locator(
            'main a, main button, main input, main textarea, main summary, main h1, main h2, main h3, main p, .footer a, .footer button',
          )
          .evaluateAll((elements) =>
            elements.flatMap((element) => {
              if (
                element.closest(
                  '.project-preview, .responsive-preview-stage, dialog',
                )
              )
                return [];
              const rect = element.getBoundingClientRect();
              if (!rect.width || !rect.height) return [];
              return rect.left < -1 || rect.right > innerWidth + 1
                ? [element.textContent.trim().slice(0, 80)]
                : [];
            }),
          );
        expect(outside, route).toEqual([]);
        await page.evaluate(() =>
          window.scrollTo(0, document.documentElement.scrollHeight),
        );
        const bottom = await page
          .locator('.footer')
          .evaluate((footer) => footer.getBoundingClientRect().bottom);
        expect(Math.abs(bottom - height), route).toBeLessThanOrEqual(1);
        await expect(page.locator('.footer-wordmark')).toBeVisible();
        await page
          .getByRole('button', { name: 'Kembali ke atas', exact: true })
          .tap();
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
        await page.getByRole('button', { name: /^Menu/ }).tap();
        const menu = page.locator('#mobile-menu');
        await expect(menu).toBeVisible();
        const contact = menu.locator('a[href="/kontak"]');
        await contact.scrollIntoViewIfNeeded();
        await contact.tap();
        await expect(page).toHaveURL('/kontak');
        await expect(menu).not.toBeVisible();
      }
    } finally {
      await context.close();
    }
  });
}

test('all project dialogs fit a small phone in desktop and mobile preview modes', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 568 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  try {
    await page.goto('/karya');
    const cards = page.locator('.project-open');
    for (let index = 0; index < (await cards.count()); index++) {
      await cards.nth(index).tap();
      const dialog = page.locator('.project-dialog');
      await expect(dialog).toBeVisible();
      for (const mode of ['Mobile', 'Desktop']) {
        await dialog.getByRole('button', { name: mode, exact: true }).tap();
        const fits = await dialog.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.left >= 0 &&
            rect.right <= innerWidth &&
            element.scrollWidth <= element.clientWidth
          );
        });
        expect(fits, `Project ${index}, ${mode}`).toBe(true);
      }
      await dialog.getByRole('button', { name: /^Tutup/ }).tap();
      await expect(dialog).toHaveCount(0);
    }
  } finally {
    await context.close();
  }
});
