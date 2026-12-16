import { test, expect } from '@playwright/test';

for (const width of [320, 375, 1440, 1920]) {
  test(`footer reaches the document bottom at ${width}px without a blank strip`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    const layout = await page.locator('.footer').evaluate((footer) => ({
      bottom: footer.getBoundingClientRect().bottom,
      viewportHeight: window.innerHeight,
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(Math.abs(layout.bottom - layout.viewportHeight)).toBeLessThanOrEqual(
      1,
    );
    expect(layout.pageWidth).toBeLessThanOrEqual(layout.viewportWidth);
    await expect(page.locator('.footer-wordmark')).toBeVisible();
  });
}
