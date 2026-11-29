/** Site-wide constants. Change a link here and it changes everywhere. */

export const SITE_NAME = 'Data for Humans';
export const CONNECTION_MAP = {
  anchor: 'connection-map',
  name: 'The Connection Map',
} as const;

export const ENGAGEMENTS = {
  sessions: {
    anchor: 'strategy-sessions',
    label: 'Explore the possibilities',
    name: 'Data & AI Strategy Sessions',
    summary: 'Two focused conversations to explore your challenges, identify opportunities, and find a practical place to begin.',
    brief: 'Two sessions, $500 flat fee',
  },
  assessment: {
    anchor: CONNECTION_MAP.anchor,
    label: 'Develop a strategy',
    name: 'Data Strategy Assessment',
    summary: 'In four weeks, see where your systems create extra work and get a plan for what to fix first.',
    brief: 'Four weeks, fixed fee and scope',
  },
  projects: {
    anchor: 'project-consulting',
    label: 'Get something done',
    name: 'Project-based and ongoing consulting',
    summary: 'Bring us a specific project to research, analyze, build, or improve, or ask about ongoing support.',
    brief: 'A defined project or ongoing support',
  },
} as const;

export const SERVICE_DESCRIPTION = 'Data, research, and AI consulting for mission-driven organizations';

export const BOOKING_URL = 'https://calendar.app.google/ohQmbuZoB2KJomYH7';

export const EMAILS = ['chris@data-for-humans.com', 'michael@data-for-humans.com'];

/** Company LinkedIn page, the only social link (spec). */
export const LINKEDIN_URL = 'https://www.linkedin.com/company/data-for-humans/';

/**
 * Outside sites we link to. Set `live: false` while a site is down or not yet
 * launched: its name still shows, as plain text, so we never ship a dead link.
 * The link checker in CI catches a live site that goes down.
 */
export const RELAYERED = { name: 'Relayered Design', url: 'https://relayered.design/', live: false };

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/notes/', label: 'Notes' },
  { href: '/events/', label: 'Events' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

/** Products that live on their own sites. Shown on /services/ and in the footer. */
export const PRODUCTS = {
  donorOverlap: { name: 'Donor Overlap', url: 'https://donoroverlap.com/', domain: 'donoroverlap.com', live: true },
  // Temporary destination until the permanent Footprint Review domain is ready.
  footprintReview: {
    name: 'Footprint Review',
    url: 'https://footprint-review-site.twilight-silence-2539.workers.dev/',
    live: true,
  },
};

export const FOOTER_LINE =
  'Based in Minnesota, working nationally. Member, Minnesota Council of Nonprofits.';

/** Display labels for note types. */
export const NOTE_TYPES = {
  project: { label: 'Project', plural: 'Projects' },
  article: { label: 'Article', plural: 'Articles' },
  news: { label: 'News', plural: 'News' },
} as const;

export type NoteType = keyof typeof NOTE_TYPES;

/** Service names by slug, for the closing link on notes. Anchors on /services/. */
export const SERVICE_NAMES: Record<string, string> = {
  [CONNECTION_MAP.anchor]: ENGAGEMENTS.assessment.name,
  'collective-impact-dashboards': 'Collective impact dashboards',
  'records-integration': 'Records and integration',
  'research-evaluation': 'Research and evaluation',
  'ai-policy-training': 'AI strategy and implementation',
  'data-leadership': 'Part-time data leadership',
};
