# Contributing to Data for Humans

This repository contains the public Data for Humans website. Astro builds the static site, and Netlify publishes `main` and creates deploy previews for pull requests. Keep production changes on a branch until the author and reviewer are ready.

## Before editing

- Check the current branch and working tree. Preserve existing edits and keep changes focused on the brief.
- Read [CLAUDE.md](CLAUDE.md) for the current offer, commands, content templates, voice, design and accessibility. The revised [Connectedness manifesto](BRAND-MANIFESTO.md) is authoritative. [Phase 5B creative direction](PHASE-5B-RECOMMENDATIONS.md) records the historical design work.
- Find an existing example of the same page, note, event, work entry or team bio. Follow its file layout and use [the Astro content schemas](src/content.config.ts) for the current fields. For code changes, reuse shared Astro components and CSS tokens where they fit.
- Continue an existing branch and PR when the work belongs there. For a new contribution, branch from up-to-date `main`. Use the name in the brief or a descriptive name such as `post/<slug>`, `event/<slug>`, `bio/<name>` or `copy/<page>-<change>`.

## Content, design and privacy

- Keep approved author copy as supplied. Limit incidental edits to clear typos and formatting. Flag substantive wording changes for the author or owner. Ask when a missing date, byline, asset or fact prevents an accurate change. Never invent names, figures, links, quotes, or outcomes.
- Use American English and plain, concrete language. Keep em dashes, en dashes and spaced hyphens out of prose. The homepage leads with “Do more good with data.” The firm offers three independent ways to engage. Keep Events and the hosting invitation easy to find.
- Preserve the revised manifesto and approved Crowded Closet case study. The authorized portfolio labels are “How volunteer data informed recruitment” and “Crowded Closet, Iowa City, IA.” See [PARTNER-FEEDBACK.md](PARTNER-FEEDBACK.md) for pending reconfirmation and release decisions.
- When editing an existing page, preserve approved evidence, disclosures, and working links and anchors. Use the existing visual system and keep decorative art distinct from analytical exhibits. Preserve keyboard and touch operation, visible focus, reduced-motion behavior, and text alternatives.
- Use supplied or existing public links for a content handoff and verify they resolve. Follow the local asset conventions, use approved images sized for their placement, and add useful alt text to informative images.
- Git history is public. Keep credentials, private contact details, form submissions, original client records, the WordPress export, and unapproved imagery out of commits. The ignored `docs/` folder is for local references and exploratory assets. Unpublished content in a tracked file is still public source.
- The Connection Map names the Data Strategy Assessment methodology and demonstration. Its implementation and playback are frozen. Get written permission for new case copy, credit and exhibits and verify facts against the source before publication.

## Check and submit

- Use Node 24. Run `npm test` for site or content changes. This checks types and schemas, builds the site, checks copy, redirects and links, and runs desktop and mobile browser tests. Preview the affected pages at desktop and phone widths. Check keyboard operation and reduced motion when changing interactions, and check shared pages when changing shared components.
- Review the diff for scope and privacy. Report the checks run and any gaps. Keep dependency, hosting, build and DNS changes confined to tasks that call for them.
- For a publishing handoff, open or update the PR and share the Netlify preview when available. Use a plain title and summarize what changed, where the content came from, what was verified, and any decisions the reviewer should see.
- Chris and Michael review each other's contributions. Request the other contributor's review when opening the PR for a handoff authored by either of them. Leave the merge and branch cleanup to the author. Netlify publishes after merge. The author also handles any LinkedIn post.
- Never push directly to `main` or merge a PR as part of an agent contribution.
