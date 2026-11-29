# Data for Humans website

The public site for Data for Humans (data-for-humans.com). It is a static Astro site. Read [AGENTS.md](AGENTS.md) for the branch, review, publishing and privacy workflow. This guide covers the site's implementation and editorial conventions.

## Commands

Use Node 24 (`nvm use`, which reads `.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run check` | `astro check`: types and content schemas |
| `npm run check:copy` | Voice rules on the built site: dashes, banned words, question headings, bold lead-ins |
| `npm run check:redirects` | No built page or asset is caught by `_redirects`, and every redirect target exists |
| `npm run check:links` | Every internal link and anchor, and external links (linkinator) |
| `npm run test:a11y` | Playwright accessibility and behavior tests at desktop and mobile sizes, including axe, contact form validation and Connection Map playback |
| `npm test` | Type and schema checks, production build, copy, redirect and link checks, then Playwright. CI runs the same checks on every PR |

`check:copy`, `check:redirects`, `check:links` and `test:a11y` read `dist/`, so build first. The first time, run `npx playwright install chromium`.

The build fails if a note, event or work entry has bad frontmatter, an unknown author or speaker, or an image without alt text. Read the error, fix the file, and build again.

## Stack rules

- Astro with static output, plain CSS, Markdown content collections.
- Netlify Forms for the contact form, and Netlify's built-in analytics.
- No CMS, no client-side framework, no tracking or third-party scripts, no web fonts from a CDN. Fonts are self-hosted in `public/fonts/`.
- Colors and type come only from `src/styles/tokens.css`.

## Voice rules (apply to every word on the site)

“Do more good with data.” is the homepage promise. The revised [Connectedness manifesto](BRAND-MANIFESTO.md) is authoritative and appears on About at `/about/#manifesto` under the label “Our vision.” Our work brings together information and knowledge so organizations can better understand and support the people they serve.

- Write for a program manager or executive director. Start with the reader's goal and use the client's language for the problem. Lead with what changed for the client. Name the method or deliverable when it helps the reader understand what we offer. Give clients credit for their decisions and explain what they can own, use or maintain.
- Treat people represented in records with dignity. Explain what staff know from doing the work, what records can support, and how privacy is protected. Keep sources and limits close to the evidence. Label ongoing work and illustrative examples clearly. Use supported figures and specific details.
- Use American English, sentence-case headings, clear action labels, and paragraphs of at most three sentences. Use “we” for the firm and first names for people after first mention. Use “communities” in broad references and “tailored” for the scope of an engagement. Use Data for Humans as the closing signature. Use the serial (Oxford) comma in lists of three or more.
- Use hyphens in compound words. Keep em dashes, en dashes and spaced hyphens out of prose. Write out ranges such as “12:00 to 1:00 pm” and “items 1 to 5.”
- Write fit and deliverables in plain prose. Avoid bold lead-ins, “Good fit if” and “What you get” blocks, rhetorical question headings, formulaic groups of three, “not X, it's Y” turns, and the words “unlock,” “empower,” “leverage,” “seamless” and “journey.”
- Preserve the revised manifesto verbatim. The authorized Crowded Closet portfolio headline is “How volunteer data informed recruitment” and the geographic label is “Crowded Closet, Iowa City, IA.” Keep the [work entry body](src/content/work/crowded-closet.md), [project note](src/content/notes/crowded-closet-volunteer-records.md), finding, testimonial, attribution, chart and disclosures intact. Track client reconfirmation in [PARTNER-FEEDBACK.md](PARTNER-FEEDBACK.md). Ask the author or owner to review substantive claims and biography changes.

## Design rules

Use the typography, spacing and rules of an editorial report. Follow the shared components in the current implementation. The [Phase 5B design record](PHASE-5B-RECOMMENDATIONS.md) documents the origin of the visual identity.

- Use cream and ink for reading, sage for supporting bands, and deep forest green (`--sage-deep`) with cream text for the footer and other established dark surfaces. Use generous spacing, thin rules, ruled figures and ledger rows. Keep the offer, evidence and primary actions easy to find.
- Use DM Serif Display for headings, DM Sans for body at 18px with 1.6 line height, and DM Sans at a slightly smaller size in sage (`--text-meta`, the `entry__meta` style) for metadata, eyebrows and dates. Avoid monospace type on the site. Use the shared tokens and editorial layout classes. On cream use `--ink`, `--sage-text` or `--ochre-text` for small text. Reserve `--ochre` for accents and fills, with ink text on ochre buttons. Check contrast before using `--sage` for large text.
- Use [NetworkAccent](src/components/NetworkAccent.astro) for signature artwork. Compose with branching paths, negative space, intentional cropping and one solid ochre focal node. The homepage artwork spans the cream hero and sage figures band. Keep decorative artwork inert and out of the reading and focus order.
- Preserve rectangular color team portraits and their established crops. Use owner-approved documentary photos for new editorial photography. Confirm permission and check visible records or screens for private information. Keep exploratory photos and prototypes in local `docs/`.
- Keep analytical graphics readable at phone widths. Preserve the Any Path Home dashboard's source context and the Crowded Closet chart's illustrative disclosure. Keep labels, data relationships and approved interpretations intact when revising a layout.

## Accessibility (WCAG 2.1 AA)

- Keep the skip link, visible focus, semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` and a logical heading order. Use native controls with meaningful names. Keep form labels and associated error text. Use the shared 44px touch target for navigation and controls.
- Provide descriptive alt text for informative images. Use `alt=""` for purely decorative images and hide decorative SVG from assistive technology. Give exhibits a readable text equivalent and use labels or line styles alongside color to convey meaning.
- Check contrast and focus on every affected surface. Check keyboard order and activation, narrow layouts and zoom, and `prefers-reduced-motion` for changes that affect them. Essential exhibit content must be readable when animation or JavaScript is unavailable.
- CI runs axe and interaction tests with Playwright on desktop and mobile. Pair automated checks with a rendered review of the affected pages and interaction states.

## Site map

| Route | Page | Built from |
| --- | --- | --- |
| `/` | Home | `src/pages/index.astro`, featured work, engagement paths, event and hosting links, and the next event when scheduled |
| `/services/` | Services | `src/pages/services/index.astro`. The three paths start at `#strategy-sessions`, `#connection-map` and `#project-consulting`. Capabilities keep their individual fragments, and products are at `#products` |
| `/work/` | Our work | `work` collection, in `order` |
| `/notes/` | Notes | `notes` collection, newest first, with RSS |
| `/notes/project/`, `/notes/article/`, `/notes/news/` | Notes of one type | Built when that type has a published note. The article’s type label links to the matching page |
| `/notes/<slug>/` | One note | `notes` collection |
| `/notes/rss.xml` | RSS feed for notes | `src/pages/notes/rss.xml.ts` |
| `/events/` | Talks and events | Primary navigation destination. Upcoming events, the hosting invitation at `#host-a-talk`, and past events |
| `/about/` | About and team | `src/pages/about/index.astro` plus `team.yaml` |
| `/contact/` | Contact | Netlify form plus booking link |
| `/contact/thanks/` | Form thank-you page | Not in the sitemap |
| `/404` | Not found | Links to Services, Notes and Contact |

Note slugs and type pages share `/notes/<x>/`, so a note can't be named `project.md`, `article.md` or `news.md`. The build stops with an error if one is.

Site-wide links (booking URL, emails, LinkedIn, products, Relayered Design, nav) live in `src/data/site.ts`. Outside sites have a `live` flag: while it is `false`, the name shows as plain text instead of a link, so the site never ships a dead link. Flip it to `true` once the site loads, and `npm run check:links` will confirm it.

## Content model

```
src/
  content.config.ts      schemas for every collection (source of truth for fields)
  data/team.yaml         people: id, name, knownAs, credentials, role, order, bio, photo, photoAlt, linkedin
  content/notes/*.md     notes: projects, articles and news
  content/events/*.md    talks and events
  content/work/*.md      Our Work entries
  assets/                images, referenced by relative path from frontmatter
archive/                 retired WordPress posts as Markdown. Not built.
```

People are referenced by their `id` in `team.yaml` (for example `chris-roberts`, `michael-soto`). Bylines and speaker lines use `knownAs` ("Chris Roberts") when it is set, and `name` otherwise. Service slugs are listed in `SERVICE_SLUGS` in `src/content.config.ts`. Dates are written `YYYY-MM-DD` and display exactly as written.

### Add a note

1. Create `src/content/notes/<slug>.md`. The file name becomes the URL: `/notes/<slug>/`. Use short, lowercase, hyphenated slugs.
2. Frontmatter:

   ```yaml
   ---
   title: "What a thrift shop's volunteer records revealed"
   date: 2026-12-02
   author: michael-soto          # an id from src/data/team.yaml
   type: project                 # project | article | news
   tags: [volunteers, case-study]
   summary: One or two sentences for cards and the meta description.
   service: records-integration  # optional: a slug from SERVICE_SLUGS, for the closing link
   image: ../../assets/notes/crowded-closet.jpg   # optional
   imageAlt: "Describe what the image shows"      # required if image is set
   url: https://example.org/article/              # optional: an outside page the note is about
   ---
   ```

3. Write the body in Markdown. Use `##` for section headings, never `#`, because the title is the page's only `h1`.
4. Follow the voice rules. Check for dashes before you commit.
5. Follow the review workflow in [AGENTS.md](AGENTS.md). The author handles the company LinkedIn post the week the note goes live.
6. To schedule a note, give it a future `date` and merge it whenever it's ready. The live site leaves out any note dated after the day it was built, along with its RSS item, sitemap entry and any links to it (the About page's "Our note", an event's recap link). The daily rebuild publishes it on the morning of its date (Minnesota time). Deploy previews, branch deploys and `npm run dev` show scheduled notes so they can be reviewed; for a local production build with them, run `SHOW_SCHEDULED=true npm run build`.

### Add an event

1. Create `src/content/events/<yyyy-mm-dd>-<short-name>.md`.
2. Frontmatter:

   ```yaml
   ---
   title: Nonprofit AI Policy Session
   date: 2026-12-15
   time: "12:00 to 1:00 pm CT"
   venue: Rochester Area Foundation, 12 Elton Hills Dr NW, Rochester
   host: the Rochester Nonprofit Consortium  # written as it reads after "Hosted by"
   speakers: [chris-roberts, michael-soto]   # ids from team.yaml
   url: https://example.org/event-page/      # optional: the host's event page
   recap:                                    # optional: slug of a note written afterward
   ---
   ```

3. The body is optional, one short paragraph at most.
4. `/events/` lists upcoming events first, then the hosting invitation and past events. Home always shows the Events and hosting links and displays the next event when scheduled. An event moves to past on the first build after its day. See `.github/workflows/daily-rebuild.yml` and `LAUNCH.md`.
5. After the event, write a recap note if you like and set `recap:` to its slug.

### Add a work entry

1. Create `src/content/work/<slug>.md`.
2. Frontmatter:

   ```yaml
   ---
   title: Any Path Home, Olmsted County, MN
   client: Any Path Home          # or leave out and set anonymized: true
   anonymized: false
   sector: Homelessness
   service: Collective impact
   order: 1                       # position on /work/, lowest first
   public: true                   # false excludes the entry from the built site; git source stays public
   featured: true                 # show this public entry in "Our work" on the home page
   link: https://anypathhome.org/ # optional
   linkLabel: View the live dashboard on anypathhome.org   # required if link is set
   quote: "..."                   # optional, only a real, approved quote
   quoteSource: Crowded Closet volunteer team               # required if quote is set
   logo: ../../assets/work/any-path-home.png                # optional
   logoAlt: Any Path Home                                   # required if logo is set
   exhibit: ../../assets/work/approved-exhibit.png           # optional, approved source only
   exhibitAlt: A brief description of the figure and its meaning
   exhibitCaption: Document the source, scope, and any important limitations.
   ---
   ```

3. Use short level-three headings for the challenge, the work and the outcome. Label ongoing work as such and describe what is underway. Featured entries without a bespoke home summary use the last paragraph, so make it stand on its own.
4. Anonymized entries carry no client name or identifying details, in the frontmatter or in the body.
5. Obtain written approval for case wording, client name, logo, quote and exhibit where required. Verify the actual employer or contracting firm before crediting work. Keep unapproved drafts and evidence in ignored local storage. Anonymization alone does not grant publication permission.

## Engagements and the Connection Map

- Data & AI Strategy Sessions have an approved $500 flat fee for two 60-minute sessions. Preparation, participation, commercial boundaries and the proposed written summary are subject to partner review. Keep the free 30-minute introductory call distinct.
- Data Strategy Assessment is the four-week fixed-fee and fixed-scope engagement. The Connection Map names its Listen, Map, Connect and Plan methodology and animated demonstration. Use `/services/#connection-map` for new assessment links. The earlier `#data-roadmap` fragment remains an alias.
- Clients can start with the sessions, the assessment, or direct project-based and ongoing consulting. AI strategy and implementation keeps the `#ai-policy-training` anchor and covers opportunity prioritization, policy, enablement and practical implementation with privacy and staff oversight.

`src/components/ConnectionMapSample.astro` embeds the fictional Community Food Network example and its complete text alternative. `src/data/connection-map.ts` defines the scenario, stage boundaries, numbered opportunities and their illustrative ranking. The scene in `src/scripts/connection-map-scene.ts` uses one SVG canvas and carries the same objects directly from staff contributions to the systems map, then carries the matrix and ranked rows into the client-owned report, whose layers emerge just before the movement settles. Blue-gray circles represent staff. Sage boxes and outlined circles show processes and systems. Ochre lines and numbered markers identify proposed connections. Decorative network art belongs outside the canvas.

The implementation is creatively frozen. `docs/connection-map-animation-v4.html` records prototype history. The current code and `tests/connection-map.spec.ts` govern the 37.5-second sequence, responsive compositions and controls. Keep the primary Play, Pause and Replay actions in one control. The progress slider seeks without changing the playing or paused state, and a restart icon is available during playback. Autoplay runs once and yields to manual stage selection. Offscreen and hidden documents suspend the frame clock. Reduced motion gets completed stages, and the transcript works without JavaScript. The example’s priorities are hypothetical and carry no measured results.

## Redirects

`public/_redirects` maps every old WordPress URL to its new home: 301s for pages, posts and attachment pages, and 410 Gone for the old `/wp-content/uploads/` files. If you rename or remove a page or note, add a 301 for its old URL. Never put new files under `/wp-content/`. Apart from the look-alike domain rules at the top, which forward other hosts to data-for-humans.com, no rule is forced (no `!`), so a real file always wins, and `npm run check:redirects` fails if any built page or asset matches a rule.

When the rewritten "Rethinking data transformation" article goes up, point `/2024/01/16/rethinking-data-transformation-a-call-for-agile-data-practices/` at the new note instead of `/notes/`.
