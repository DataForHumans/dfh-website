/**
 * Home and Work headlines for featured projects. `exhibit` names a built-in
 * exhibit component; leave it out to use the entry's frontmatter `exhibit` image.
 */
export const workFeatures: Record<string, { headline: string; summary: string; exhibit?: 'dashboard' | 'volunteer-age' }> = {
  'any-path-home': {
    headline: 'A shared view of homelessness',
    summary: 'The public dashboard helps Any Path Home, its partners, and the wider community see their shared progress toward a future in which homelessness is rare and brief. It keeps individual records private.',
    exhibit: 'dashboard',
  },
  'crowded-closet': {
    headline: 'How volunteer data informed recruitment',
    summary: 'The analysis helped the shop focus recruiting on older volunteers, who provided much of its steady service.',
    exhibit: 'volunteer-age',
  },
  'university-recruitment': {
    headline: 'Forecasting the next steps in university recruitment',
    summary: 'An enrollment team wants to see where prospective students move forward and where they stall. We are building forecasts to help it plan recruitment.',
  },
  'funder-impact-report': {
    headline: 'Turning a worker-ownership survey into evidence for funders',
    summary: 'A nonprofit supporting worker ownership needed to turn survey and financial records into a clear account for funders.',
  },
};
