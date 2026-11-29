import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('Events is a primary destination and Home links directly to the hosting invitation', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Events' })).toHaveAttribute('href', '/events/');
  await expect(nav.getByRole('link', { name: 'Notes' })).toHaveAttribute('href', '/notes/');
  const events = page.getByRole('region', { name: 'Learn with us' });
  await expect(events.getByRole('link', { name: 'View upcoming events' })).toHaveAttribute('href', '/events/#h-upcoming');
  await events.getByRole('link', { name: 'Invite us to speak' }).click();
  await expect(page).toHaveURL(/\/events\/#host-a-talk$/);
  await expect(nav.getByRole('link', { name: 'Events' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('heading', { name: 'Upcoming events' })).toBeVisible();
  const host = page.getByRole('complementary', { name: 'Host a talk or workshop' });
  await expect(host).toBeVisible();
  expect((await host.boundingBox())!.y).toBeLessThan((await page.getByRole('heading', { name: 'Upcoming events' }).boundingBox())!.y);
  await expect(page.getByRole('heading', { name: 'Past events' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Get in touch about hosting a talk or workshop' })).toHaveAttribute('href', '/contact/');
});

test('Notes keeps the category route and RSS without a filter strip', async ({ page }) => {
  await page.goto('/notes/');
  await expect(page.getByRole('navigation', { name: 'Filter notes by type' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'RSS feed' })).toHaveAttribute('href', '/notes/rss.xml');
  await page.goto('/notes/project/');
  await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'All notes' })).toHaveAttribute('href', '/notes/');
});

test('About renders the complete approved manifesto as Our vision at its existing anchor', async ({ page }) => {
  const [title, ...paragraphs] = readFileSync('BRAND-MANIFESTO.md', 'utf8').trim().split('\n\n');
  expect(paragraphs[1]).toBe('The world is not a collection of isolated people, problems, or pieces of information, but a fabric of relationships. Between people and their communities. Between organizations and the missions they share. Between data points, perspectives, and lived experiences.');
  await page.goto('/about/#manifesto');
  const manifesto = page.locator('#manifesto');
  await expect(manifesto.getByRole('heading', { level: 1 })).toHaveText('Our vision');
  await expect(manifesto.getByRole('heading', { level: 2 })).toHaveText(title.slice(2));
  await expect(manifesto.locator('.manifesto__text p')).toHaveText(paragraphs.map(p => p.replace(/\*\*/g, '')));
});
