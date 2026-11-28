import { expect, test } from '@playwright/test';

test('the portfolio shows two projects at desktop widths and one at phone widths', async ({ page, isMobile }) => {
  await page.goto('/');
  const track = page.getByRole('list', { name: 'Featured projects' });
  const cards = track.locator(':scope > li');
  await expect(cards).toHaveCount(2);
  const bounds = (await track.boundingBox())!;
  const second = (await cards.nth(1).boundingBox())!;
  const secondFits = second.x + second.width <= bounds.x + bounds.width + 1;
  expect(secondFits).toBe(!isMobile);

  const next = page.getByRole('button', { name: 'Next project' });
  if (!isMobile) {
    await expect(next).toBeHidden();
    return;
  }

  const previous = page.getByRole('button', { name: 'Previous project' });
  await expect(previous).toHaveAttribute('aria-disabled', 'true');
  await expect(next).toHaveAttribute('aria-disabled', 'false');
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(next).toBeFocused();
  await expect(previous).toHaveAttribute('aria-disabled', 'false');
  await previous.tap();
  await expect(previous).toHaveAttribute('aria-disabled', 'true');
  await expect(next).toHaveAttribute('aria-disabled', 'false');
});

test('phone readers can reach both projects without JavaScript', async ({ browser, baseURL, isMobile }) => {
  test.skip(!isMobile, 'Both projects already fit side by side at desktop widths');
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const track = page.getByRole('list', { name: 'Featured projects' });
    const first = track.getByRole('link', { name: 'A shared view of homelessness' });
    const second = track.getByRole('link', { name: 'Volunteer records sharpen recruitment' });
    await first.focus();
    await expect(first).toBeInViewport();
    await second.focus();
    await expect(second).toBeInViewport();
  } finally {
    await context.close();
  }
});

test('Home links each engagement path to its corresponding Services section', async ({ page }) => {
  await page.goto('/');
  const paths = [
    ['Explore the possibilities', 'strategy-sessions', 'Data & AI Strategy Sessions'],
    ['Develop a strategy', 'connection-map', 'Data Strategy Assessment'],
    ['Get something done', 'project-consulting', 'Project-based and ongoing consulting'],
  ];
  for (const [label, anchor] of paths) {
    await expect(page.getByRole('link', { name: label })).toHaveAttribute('href', `/services/#${anchor}`);
  }
  await page.goto('/services/');
  for (const [, anchor, heading] of paths) {
    await expect(page.locator(`#${anchor}`).getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
});
