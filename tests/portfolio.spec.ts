import { expect, test } from '@playwright/test';

test('the portfolio shows one project at a time with reader controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const track = page.getByRole('list', { name: 'Featured projects' });
  const cards = track.locator(':scope > li');
  await expect(cards).toHaveCount(4);
  const bounds = (await track.boundingBox())!;
  const second = (await cards.nth(1).boundingBox())!;
  expect(second.x).toBeGreaterThanOrEqual(bounds.x + bounds.width - 1);

  const toggle = page.getByRole('button', { name: /automatic rotation/ });
  const next = page.getByRole('button', { name: 'Next project' });
  const previous = page.getByRole('button', { name: 'Previous project' });
  // Reduced motion starts paused.
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toContainText('Play');
  await expect(cards.nth(1)).toHaveAttribute('inert', '');

  await next.focus();
  await page.keyboard.press('Enter');
  await expect(cards.nth(1)).not.toHaveAttribute('inert', '');
  await expect(cards.nth(0)).toHaveAttribute('inert', '');
  await expect(next).toBeFocused();
  // Wraps around in both directions.
  await previous.click();
  await previous.click();
  await expect(cards.nth(3)).not.toHaveAttribute('inert', '');
  await next.click();
  await expect(cards.nth(0)).not.toHaveAttribute('inert', '');
});

test('the portfolio rotates on its own until the reader pauses it', async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const cards = page.getByRole('list', { name: 'Featured projects' }).locator(':scope > li');
  const toggle = page.getByRole('button', { name: /automatic rotation/ });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.mouse.move(0, 0);
  await page.clock.runFor(8500);
  await expect(cards.nth(1)).not.toHaveAttribute('inert', '');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.move(0, 0);
  await page.clock.runFor(20000);
  await expect(cards.nth(1)).not.toHaveAttribute('inert', '');
});

test('readers can reach both projects without JavaScript', async ({ browser, baseURL, isMobile }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, ...(isMobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : {}) });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const track = page.getByRole('list', { name: 'Featured projects' });
    const first = track.getByRole('link', { name: 'A shared view of homelessness' });
    const second = track.getByRole('link', { name: 'How volunteer data informed recruitment' });
    await first.focus();
    await expect(first).toBeInViewport();
    await second.focus();
    await expect(second).toBeInViewport();
  } finally {
    await context.close();
  }
});

test('Home and Work use the authorized Crowded Closet labels', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Next project' }).click();
  const card = page.getByRole('list', { name: 'Featured projects' }).locator(':scope > li').nth(1);
  await expect(card.getByRole('link', { name: 'How volunteer data informed recruitment' })).toHaveAttribute('href', '/work/#crowded-closet');
  await expect(card.getByText('Crowded Closet, Iowa City, IA', { exact: true })).toBeAttached();
  await page.goto('/work/#crowded-closet');
  const project = page.locator('#crowded-closet');
  await expect(project.getByRole('heading', { name: 'How volunteer data informed recruitment' })).toBeVisible();
  await expect(project.getByText('Crowded Closet, Iowa City, IA', { exact: true })).toBeVisible();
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
  for (const [label, anchor, name] of paths) {
    const section = page.locator(`#${anchor}`);
    await expect(section.getByRole('heading', { level: 2, name: label, exact: true })).toBeVisible();
    await expect(section.getByText(name, { exact: true })).toBeVisible();
  }
});
