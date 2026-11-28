# Partner feedback and launch decisions

Phase 6A.3 implements the joint direction following Michael's review of Phase 6A. Chris and Michael share approval of the firm's positioning, commercial terms and launch. Preview changes are ready for partner review. This register carries open items forward so approved work can proceed in stages.

## Phase 6A.3 decisions

| Feedback | Review status and proposed resolution | Approval and evidence |
| --- | --- | --- |
| Lead with customer value and make the offer immediately legible | Implemented “Do more good with data.” The service descriptor follows it, then the approved customer benefit and the existing booking and Work actions. Home uses “mission-driven organizations.” Services gives audience examples once. | Joint partner review of Home and Services. `src/pages/index.astro`, `src/pages/services/index.astro`. |
| Preserve the network and shorten the homepage | Implemented a compact hero, two credibility figures, a short engagement overview and a forest-green closing invitation. The standalone philosophical section is removed. The network stays visible across the hero and figures. Documentary photography can be revisited after launch. | Joint partner review of the rendered layouts. `src/styles/site.css`, `src/components/NetworkAccent.astro`. |
| Clarify how clients can start | Implemented three independent paths on Home and Services. A client can explore through sessions, commission a four-week assessment, or bring a direct project or ongoing need. The free 30-minute introductory call remains available separately. | Joint partner review of audience, actual delivery scope and client-facing wording. `src/data/site.ts`, `src/pages/services/index.astro`. |
| Add two focused strategy sessions | The approved-in-principle format is in preview. It describes a 60-minute brainstorm, bounded staff reflection and a 60-minute debrief, with no obligation to continue. The short written summary remains a matter for scoping. | Chris and Michael must confirm final name, whether to publish a price, fee, preparation and inputs, participating consultants, between-session work, written summary scope and turnaround, and engagement terms before production approval. `src/pages/services/index.astro#h-strategy-sessions`. |
| Explain what the four-week offer delivers | Preview uses “Data Strategy Assessment” as the offer name and “The Connection Map” for the process and illustrative exhibit. Listen, Map, Connect and Plan, fixed fee and scope, interview and system limits, deliverables, and client ownership are retained. | Joint naming and scope confirmation. Keep `/services/#connection-map` and its legacy `#data-roadmap` alias. Review the headings on Services and preserve the approved animation. |
| Broaden the AI capability label | Preview uses “AI strategy and implementation” and describes practical opportunities, policy, training, and implementation support with privacy and human judgment. The existing `#ai-policy-training` anchor is kept. | Both partners should confirm this breadth, the boundary of implementation support and whether the stated audience matches current capability. `src/pages/services/index.astro`. |
| Simplify Our work and make visual frames equal | Implemented “Our work” and equal-size frames using the original exhibits. On phones, use the manual controls or swipe. At desktop widths the two approved projects fit side by side, with controls available when the portfolio exceeds the visible space. | Accept the carousel and exhibit legibility in partner review. A new project needs verified evidence and publication permission before it can be featured. `src/components/WorkCarousel.astro`. |
| Clarify geographic and recruitment labels | Any Path Home now reads “Olmsted County, MN.” The proposed “How volunteer data informed recruitment” and “Iowa City, IA” for Crowded Closet are pending. The current approved language is used in the review. | Obtain explicit client and joint partner approval before changing the protected wording. `src/content/work/any-path-home.md`, `src/content/work/crowded-closet.md`, `src/pages/index.astro`. |
| Keep the event and workshop invitation | The next-event card remains on Home, and Events retains “Get in touch about hosting a talk or workshop.” The compact Home card links to Events. | Confirm future events with their organizers. `src/pages/index.astro`, `src/pages/events/index.astro`. |
| Preserve Connectedness and clarify its role | The customer promise leads on Home. “Connecting data to mission” can support other communications. Connectedness, the methodology and the distinctive network remain the foundation. The full manifesto remains on About. | Joint confirmation that About and the manifesto should continue as one page. `BRAND-MANIFESTO.md`, `src/pages/about/index.astro`. |

## Partner review after positioning approval

| Feedback | Status and proposed resolution | Approval and evidence |
| --- | --- | --- |
| University predictive modeling case study | Deferred. Collect the client problem, method, approved result, and an artifact that can be shown without sensitive data. | Confirm with the client and both partners before publishing. The unpublished university entry in `src/content/work/` does not establish this case or its outcomes. |
| Nonprofit impact assessment case study | Deferred. Identify the engagement, the evidence and its limitations, and a permissioned exhibit. | Client approval and joint partner review. No approved case or asset is identified in this phase. |
| Evidence and publication permissions for new cases | Open. Record the source and interpretation of each claim. Obtain explicit permission for client names, metrics, quotations and visuals. | Joint partner and client approval. Follow the Work template in `CLAUDE.md` and keep private evidence outside Git. |
| Simplify Notes navigation and consider topic tags | Deferred. Review with the current and scheduled notes corpus. Consider topical tags when there are enough entries to support useful groups. | Joint partner review. `src/components/NotesIndex.astro`, `src/content.config.ts`. |
| Edit the manifesto opening | Proposed change from “We see the world not as a collection...” to “The world is not a collection...” is pending. | Joint partner approval is required before editing `BRAND-MANIFESTO.md`. |
| Add verified news coverage | Open. Verify the publisher, title, date, link and what each piece covers before adding it. | Joint editorial review. Current example is the Collider coverage cited on About and in the scheduled note. |

## Carried forward from Phase 6A

| Item | Status and required evidence |
| --- | --- |
| 85+ organizations and 30+ years | Open before branded-domain launch. The current labels are provisional. Substantiate the organization count and what it includes, and document which roles and dates support the combined years. |
| Sean's biography and portrait | Open before launch. Ask Sean and the partners to approve the text, credentials, experience and current photo permission. |
| Crowded Closet source-chart weighting | Open. Ask the client or analyst whether the 2026 series counts volunteers, sums hours, or uses another weighting. Obtain the reproducible aggregate method and client sign-off before any change. Preserve the approved article, summaries, findings, caption and testimonial. |
| Any Path Home facts and figure | Open with the client. Confirm participating data sources, reporting scope, snapshot permission, privacy and the entries/exits undercount disclosure. Keep the approved shared-progress wording. |
| Other team and organizational claims | Open. Confirm present roles, credentials, Minnesota and national positioning, current membership, and claims in the evidence register. |
| Contact form and booking | Open. Verify an authorized test submission and inbox delivery, appointment availability, and coverage for the one-business-day reply promise. |
| Scheduled publishing | Open. Verify the rebuild hook and scheduled note appearance, index linkage and feed when due. |
| Products and destinations | Open. Confirm the Donor Overlap match scope, permanent or temporary Footprint Review destination, Parcelwise early access and the Relayered Design listing. |
| Contributor documentation | The local root `AGENTS.md` and updated `CLAUDE.md` remain separate working-tree edits. Review and reconcile them with current commercial language and historical design records in a focused docs follow-up. |
| Domain cutover and rollback | Open. Verify the final DNS and rollback plan after the approved independent audit and remediation. |
| Independent technical audit | Deferred to Phase 6B after joint partner approval of revised positioning and content. |

The Phase 6A review and evidence register live in local `docs/phase-6a-review/`. The commercial preview is for partner approval before any production release.
