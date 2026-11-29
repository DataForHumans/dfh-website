# Partner feedback and launch decisions

This register carries Michael's feedback from Phases 6A.3 and 6A.4 into joint review. The owner has authorized the implementations described below. Chris and Michael share approval of the firm's positioning, commercial terms and launch. Client and third-party publication permissions are recorded separately.

## Positioning and website

| Original feedback | Resolution and status | Evidence and remaining approval |
| --- | --- | --- |
| Lead with customer value and make the offer immediately legible | Implemented “Do more good with data.” The consulting descriptor and customer benefit follow it. Services explains who the firm serves. | `src/pages/index.astro`, `src/pages/services/index.astro`. Review in PR #4. |
| Preserve the network and shorten Home | Implemented the short homepage, compact hero, two figures, manual portfolio, and forest-green closing invitation. Phase 6A.4 adds one upward branch at intermediate desktop widths. | `src/styles/site.css`, `src/components/NetworkAccent.astro`. Figure substantiation remains open. A documentary photo can follow after launch. |
| Make sessions, assessment and project work independent starting points | Implemented three paths on Home and Services and retained the separate free 30-minute call. | `src/data/site.ts`, `src/pages/services/index.astro`. Confirm the actual boundaries of the offerings in joint review. |
| Add two focused strategy sessions | Owner approved **$500 flat fee** for two 60-minute conversations. Services explains brainstorming, bounded reflection, debrief and how to inquire. A short summary can be discussed during scoping. | `src/pages/services/index.astro`. Both partners still need to agree on preparation, who participates, between-session effort, the proposed summary and turnaround, and commercial boundaries. |
| Clarify what the four-week offering delivers | Owner approved Data Strategy Assessment as the engagement and The Connection Map as the Listen, Map, Connect, Plan method and exhibit. Coverage, pricing structure, scope, ownership and both public fragments are retained. | `src/data/site.ts`, `src/pages/services/index.astro`, `CLAUDE.md`. The animation is frozen. Review the full site together before release. |
| Broaden the AI capability | Implemented AI strategy and implementation, covering opportunity prioritization, policy, staff training, workflows and tool implementation with privacy and human oversight. The original fragment remains. | `src/data/site.ts`, `src/pages/services/index.astro`. Confirm delivery boundaries in joint review. |
| Make events and the invitation to host more visible | Added Events to main navigation, a permanent Learn with us section on Home, and a distinct host section on Events. The next-event detail appears when scheduled. | `src/pages/index.astro`, `src/pages/events/index.astro`, `src/data/site.ts`. Keep organizer confirmation and the existing publication schedule. |
| Simplify Notes navigation and consider topic tags later | Removed the All/Projects filter strip. Retained article links, category URLs, RSS and publication scheduling. Topical tagging remains a future editorial choice. | `src/components/NotesIndex.astro`, `src/pages/notes/`. Revisit topics when the published corpus supports useful groupings. |
| Keep About and manifesto together and simplify the opening paragraph | The owner-approved “The world is not a collection…” version renders from the authoritative source at `/about/#manifesto`. The rest of the manifesto is intact. | `BRAND-MANIFESTO.md`, `src/pages/about/index.astro`, `tests/supporting-pages.spec.ts`. Review the complete page jointly. |
| Add verified news | About adds KTTC and Post Bulletin coverage of the Any Path Home project alongside the existing Collider firm profile. Publisher titles, dates and URLs were verified. | `src/pages/about/index.astro`. Local `docs/phase-6a4-review/NEWS-COVERAGE.md` distinguishes project coverage, firm coverage, a prior-role interview and directories. |

## Portfolio

| Original feedback | Resolution and status | Evidence and remaining approval |
| --- | --- | --- |
| Simplify Our work and use equal visual frames | The manual carousel and Work page can now render approved exhibits for additional projects using the same layouts. A four-project study rendered the actual layout locally. The deploy preview shows the two publishable projects. | `src/components/WorkCarousel.astro`, `src/components/WorkEvidence.astro`, `src/content.config.ts`, `src/pages/work/index.astro`. Approve each new exhibit and caption before adding it. |
| Correct recruitment wording and show state labels | Owner authorized “How volunteer data informed recruitment” and “Crowded Closet, Iowa City, IA” on Home and Work. Any Path Home remains labeled “Any Path Home, Olmsted County, MN.” The source article, work body, quote, attributions, chart and disclosures remain intact. | `src/data/work.ts`, `src/content/work/crowded-closet.md`. Reconfirm the two labels with Crowded Closet before publication. Chart weighting remains an independent open question. |
| Add a university predictive modeling case | Signed scope and internal planning establish the enrollment forecasting work. Prepared a local scope-backed draft and exhibit request. Actual model outputs, results and publication permission remain open. | Local `docs/phase-6a4-review/case-studies/UNIVERSITY-PREDICTIVE-MODELING.md`. Confirm contributions, progress, aggregate exhibit, case language and written university approval. |
| Add a nonprofit impact assessment case for funders | Recovered a matching worker-ownership survey scope and prepared a separate local draft. Confirm the intended project, executed terms, delivery, findings and rights. | Local `docs/phase-6a4-review/case-studies/NONPROFIT-IMPACT-ASSESSMENT.md`. Obtain the final report, approved aggregate exhibit and client permission. |
| Verify evidence and publication permission | Both drafts and their evidence register are local. The four-project study displays labeled exhibit placeholders. | Local `docs/phase-6a4-review/EVIDENCE-AND-PERMISSIONS.md`. Document sources, measurement limits, written permissions and attribution before publishing either case, including an anonymized version. |

## Open launch decisions from Phase 6A

| Item | Status and required evidence |
| --- | --- |
| 85+ organizations and 30+ years | Open before branded-domain launch. Document the organization count and inclusion criteria, and whose roles and dates support the combined years. |
| Sean's biography and portrait | Open. Obtain Sean's and the partners' approval of the text, credentials, experience and current photo permission. |
| Crowded Closet source-chart weighting | Open. Obtain the original analyst's definition for the 2026 curve and an aggregate reproduction or equivalent method. Preserve approved language and disclosure while this is unresolved. |
| Any Path Home facts and figure | Open with the client. Confirm participating data sources, reporting scope, approval to use the snapshot, privacy and display of the entries/exits undercount. Keep the shared-progress wording. |
| Other team and organizational claims | Confirm present roles, credentials and geographic scope. The Minnesota Council of Nonprofits [associate-member list](https://minnesotanonprofits.org/membership/membership-lists/associate-members-list) corroborates membership. |
| Contact form and booking | Verify an authorized test submission and inbox delivery, appointment availability, and response coverage. |
| Scheduled publishing | Verify the rebuild hook and scheduled note appearance, index linkage and RSS when due. |
| Products and destinations | Confirm Donor Overlap scope, the appropriate Footprint Review destination, Parcelwise early access and the Relayered Design listing. |
| Contributor documentation | Root `AGENTS.md` and `CLAUDE.md` reflect the current offer, confidentiality and publication workflow. Historical design records are labeled. The team still needs to review the active guides with the PR. |
| Domain cutover and rollback | Verify the final DNS and rollback plan after the independent audit and approved remediation. Photography can follow launch. |
| Independent technical audit | Phase 6B remains deferred until joint partner approval. |

The Phase 6A evidence register remains in local `docs/phase-6a-review/`. Phase 6A.4 stops at owner and partner review.
