# Melbourne Photobooth Hire — Decision Records

## 1. Purpose and Scope

This document (`docs/DECISIONS.md`) is the authoritative record for **important** architectural, technical, and implementation decisions made during the Melbourne Photobooth Hire project.

It records decisions that materially affect the project. It does not record every implementation detail, routine code choice, or temporary local preference.

A recorded decision here explains:

- what was decided;
- why it was decided (rationale and trade-offs);
- what alternatives were considered;
- what the consequences are;
- which documents it relates to;
- whether it is still active.

This document preserves the fixed **₱15,000** project scope: simplicity, maintainability, scope control, and avoidance of unnecessary infrastructure or overengineering.

## 2. Documented Choice vs Recorded Decision vs Implemented Behavior

These three things are distinct and must not be confused:

- **Documented choice:** a direction stated in an owning document (for example, a technology marked as selected in `docs/TECH-STACK.md`, or a requirement marked as Must in `docs/REQUIREMENTS.md`). A documented choice exists as soon as its owning document states it.
- **Recorded decision:** an entry in this document following the format in Section 7 with an explicit lifecycle status (Section 6). A documented choice only becomes a recorded decision when an entry is created here. Most documented choices never need an entry here.
- **Implemented behavior:** what the repository actually does. The repository governs actual behavior. A decision can be accepted before it is implemented, and implementation can diverge from documentation — in which case the discrepancy must be identified and resolved explicitly per `AGENTS.md` and `docs/DEVELOPMENT.md`.

Consequences:

- A technology can be selected in `docs/TECH-STACK.md` without having an entry in this document.
- An accepted decision here does not prove the behavior is implemented; verification comes from the repository and `docs/TESTING.md`.
- Generated code, suggestions, or implementation sketches are never decisions until they pass through the lifecycle in Section 5.

## 3. Ownership and Authority

Authority by concern:

| Concern | Authoritative source |
| --- | --- |
| How work is performed, agent behavior, scope control | `AGENTS.md` |
| Product and business context | `docs/PROJECT.md` |
| What the system must do | `docs/REQUIREMENTS.md` |
| Selected technologies and exclusions | `docs/TECH-STACK.md` |
| Architecture, layers, data flows, boundaries | `docs/ARCHITECTURE.md` |
| Behavior and experience | `docs/UI-UX.md` |
| Visual language and reusable styling | `docs/DESIGN-SYSTEM.md` |
| Data concepts, relationships, boundaries | `docs/DATA-MODEL.md` |
| Endpoint behavior and integration boundaries | `docs/API.md` |
| Security requirements and constraints | `docs/SECURITY.md` |
| Verification strategy | `docs/TESTING.md` |
| Development workflow | `docs/DEVELOPMENT.md` |
| Development phases/order | `docs/ROADMAP.md` |
| Production procedures | `docs/DEPLOYMENT.md` |
| Important decision records | This document (`docs/DECISIONS.md`) |

Rules:

- This document does **not** override `docs/REQUIREMENTS.md` on required behavior, `docs/PROJECT.md` on business context, or `docs/SECURITY.md` on security expectations. Conflicts are resolved against the hierarchy in `docs/DEVELOPMENT.md`, not by asserting a decision here.
- A recorded decision explains or applies requirements, architecture, and security — it never weakens or bypasses them (see Section 11).
- Business requirements state what is needed; implementation facts state what exists; recorded decisions state what was chosen among meaningful options and why. These roles are not interchangeable.
- Changes to an owning document's content belong in that document; this document records the decision behind the change and links to it.

## 4. When a Decision Must Be Recorded

Record a decision when it materially affects one or more of the following:

- architecture (layers, data flows, rendering strategy, backend boundaries, island usage);
- technology selection or exclusion (adopting, replacing, or rejecting a technology within the scope of `docs/TECH-STACK.md`);
- major data or API boundaries (content concepts, persistence choices, endpoint responsibilities, integration responsibilities);
- security architecture (authentication, authorization, verification, or secret-handling approach);
- important development conventions with project-wide effect (only where the choice is not already governed by an owning document);
- testing or tooling strategy with project-wide effect (only where the choice is not already governed by `docs/TESTING.md`);
- deployment or infrastructure direction (platform responsibilities; procedures themselves belong in `docs/DEPLOYMENT.md`);
- meaningful trade-offs (cost, complexity, maintainability, performance, or scope implications within the fixed-price constraint);
- choices likely to be revisited later (conditional features, deferred commitments, provisional approaches).

When in doubt, record the decision if a future reader or agent would otherwise ask "why is it this way?" and find no answer in the owning documents.

## 5. When a Decision Must NOT Be Recorded

Do **not** record:

- trivial implementation details (local variable naming, minor code organization, single-use styling);
- temporary local choices (debugging approaches, local exploration steps);
- ordinary component implementation that follows an existing pattern in `docs/DESIGN-SYSTEM.md` or the codebase;
- routine content entry (adding a confirmed service description, gallery image, or FAQ through the established CMS workflow);
- decisions already completely governed by an authoritative requirement, unless there is a meaningful technical trade-off that needs explanation.

The test: if the choice introduces no new trade-off, changes no boundary, and would not plausibly be questioned later, it does not belong here.

## 6. Decision Lifecycle

Each record carries exactly one of the following statuses. No additional lifecycle statuses are defined.

- **Proposed:** identified and under evaluation. Not approved. Must not be implemented as if accepted.
- **Accepted:** approved and currently active. Implementation should conform to it.
- **Superseded:** replaced by a newer accepted record. Retained for history; no longer active. The replacing record must reference it.
- **Rejected:** evaluated and explicitly not adopted. Retained so the same option is not re-proposed without new evidence.
- **Revisit Required:** accepted or proposed but flagged for re-evaluation because of a known trigger (for example, pending client confirmation, pending verification, or a conditional requirement that may activate).

Transitions:

- Proposed → Accepted, Proposed → Rejected, Proposed → Revisit Required.
- Accepted → Superseded (only by recording the replacing decision), Accepted → Revisit Required.
- Revisit Required → Accepted, Revisit Required → Superseded, Revisit Required → Rejected.
- Rejected and Superseded records are never edited into different outcomes; a change is a new record (see Section 18).

## 7. Decision Record Format

Use this lightweight, consistent structure. Omit fields that genuinely do not apply, but do not rename fields.

- **ID:** per Section 8.
- **Title:** short, descriptive name of the choice.
- **Status:** one lifecycle status from Section 6.
- **Date:** date the status was last set (project-local date; no time or timezone machinery).
- **Context:** what problem, requirement, or constraint made the decision necessary. Cite requirement IDs and owning-document sections where applicable.
- **Decision:** what was chosen, stated plainly.
- **Alternatives considered:** what else was evaluated and why each was not chosen. Keep this proportional; one or two sentences per alternative is usually enough.
- **Rationale:** why this choice best serves the requirements within the fixed-price constraint.
- **Consequences:** what follows from the choice (scope, maintenance, follow-up work, constraints on future choices).
- **Related documents:** owning documents and sections affected (for example, architecture, security, data-model, or testing sections).
- **Supersedes / Superseded by:** ID links where applicable; empty for first-generation decisions.
- **Open questions or follow-up:** unresolved items, confirmation needs, or revisit triggers. Unresolved items stay open questions — they are never written as if decided (see Section 20).

## 8. Decision IDs and Numbering

ID convention: sequential identifiers of the form `DEC-001`, `DEC-002`, and so on, in the order records are added to the register in Section 21.

This convention itself is an **implementation decision of this document**, not a pre-existing project standard. No IDs existed before this document, and no IDs are assigned by this document beyond defining the convention. The first real decision recorded in the future will be `DEC-001`.

Rules:

- IDs are never reused or renumbered.
- A superseding decision gets a new ID; the old record keeps its ID and is marked Superseded.
- References elsewhere use the ID plus title (for example, the ID followed by its title) so renames remain traceable.

## 9. Proposal and Approval Rules

1. **Identification:** a proposal is created when investigation shows a material choice (Section 4) with no governing requirement or an ambiguous one. The proposal starts as **Proposed** with Context, Alternatives considered, and Open questions filled in.
2. **Evidence:** gather only what the decision needs — the repository implementation where relevant, the owning documentation sections, explicit client confirmation where business facts are involved, and technical verification or test results where behavior is claimed. Do not manufacture evidence.
3. **Conflict resolution:** if the proposal conflicts with `docs/REQUIREMENTS.md`, `docs/SECURITY.md`, `docs/PROJECT.md`, or the documented architecture, name the conflict and resolve it against the source-of-truth hierarchy before approval. A decision here cannot resolve a conflict by overriding the higher authority (see Section 11).
4. **Client confirmation:** required before accepting any decision that fixes business facts (pricing, policies, service descriptions, contact details, legal content, review destination, gallery imagery, FAQs, or any Shot&Prints carryover). Without it, the record stays **Proposed** or **Revisit Required**.
5. **Deferral:** defer (leave **Proposed** or mark **Revisit Required**) when confirmation is missing, evidence is insufficient, or the conditional requirement that would activate the choice is not confirmed. Deferral is an explicit status, not silence.
6. **Approval:** a proposal becomes **Accepted** only when its rationale, consequences, related documents, and open questions are complete enough for a future implementer to act on it without guessing.

## 10. AI-Assisted Decision Making

AI agents (per `AGENTS.md` and `docs/DEVELOPMENT.md`) must:

- inspect existing documentation and the repository implementation before proposing or applying any decision;
- distinguish facts (what documents or code state), proposals (what is suggested), assumptions (what is unconfirmed), and decisions (what is accepted and recorded here);
- never treat generated code, suggestions, or draft text as an approved decision;
- never silently change, weaken, or bypass an **Accepted** decision during implementation;
- identify requirements, security, or architecture conflicts before implementing, and stop or escalate where the ambiguity is material;
- record important decisions here when Section 4 applies, using the format in Section 7;
- report unresolved decisions as unresolved (Proposed or Revisit Required) rather than inventing outcomes.

AI-generated implementation remains untrusted until reviewed and verified regardless of any decision record.

## 11. Decision Hierarchy

A decision recorded here **cannot** authorize any of the following:

- violating a confirmed requirement in `docs/REQUIREMENTS.md`;
- weakening a security requirement or constraint in `docs/SECURITY.md`;
- inventing a business fact that requires client confirmation (see `docs/REQUIREMENTS.md` confirmation checklist);
- overriding a higher-authority document without explicit resolution through the source-of-truth hierarchy.

If a desired outcome appears to require one of the above, the path is: resolve the underlying requirement, security, or confirmation issue in its owning document first, then record the consequent decision here. The decision record references that resolution; it does not substitute for it.

Priority order follows `AGENTS.md`: user requirements first, then security and data integrity, then documented architecture, then existing behavior, then maintainability, simplicity, performance, and convenience.

## 12. Technology Decisions

`docs/TECH-STACK.md` owns what is selected, conditional, or not selected. This document does not re-decide the stack.

- A decision here may explain the reasoning behind adopting, retaining, replacing, or rejecting a technology **within** the authority of `docs/TECH-STACK.md`, and must link to the affected stack sections.
- No new technology choices are created by this document. Any future adoption beyond the selected stack requires a confirmed requirement plus an accepted record here, followed by an update to `docs/TECH-STACK.md`.
- Technologies listed as not selected in `docs/TECH-STACK.md` remain not selected until such a record exists. This document does not enumerate, compare, or introduce alternative providers, frameworks, or infrastructure.
- Conditional items (for example, features marked conditional in `docs/TECH-STACK.md`) stay conditional until their activating requirement is confirmed. A record here can document that activation; it cannot activate them by assertion.

## 13. Architecture Decisions

`docs/ARCHITECTURE.md` owns layers, data flows, and boundaries. This document records the reasoning behind material architectural choices and changes.

- Architectural changes (rendering approach, island usage, server-boundary responsibilities, Supabase usage shape, CMS structure, media handling) are recorded here and linked to the affected `docs/ARCHITECTURE.md` sections.
- This document defines no schemas, endpoints, components, or implementation detail; those belong in the owning documents and the repository.
- If a proposed change needs an architectural ruling not present in `docs/ARCHITECTURE.md`, identify it explicitly, keep the record **Proposed** until resolved, and update the owning architecture section only after acceptance.

## 14. Security Decisions

`docs/SECURITY.md` governs security expectations. Security-related decisions here must remain consistent with it.

- Records may document the chosen approach to authentication, authorization, validation boundaries, verification handling, secret management, or storage access — always linked to the relevant `docs/SECURITY.md` sections.
- No record here weakens, bypasses, or reinterprets a security rule. Detail such as policies, flows, keys, or handling values is not invented here; unconfirmed detail stays **Confirmation Required** in the owning document.
- If a security trade-off is unavoidable, the record states the constraint, the chosen mitigation, and the residual follow-up as an open question — it does not silently accept the risk.

## 15. Data and API Decisions

Meaningful changes to data concepts, persistence, endpoint boundaries, or integration responsibilities are recorded here and reflected in their owning documents.

- Data concepts and boundaries belong in `docs/DATA-MODEL.md`; endpoint behavior and integration responsibility boundaries belong in `docs/API.md`. This document records why a boundary changed, not the wire or schema detail.
- Conditional persistence (storing inquiry records) and any future stored relationships require explicit confirmation first; the record documents the activation and its failure-handling consequences, linked to the owning data and API sections.
- No tables, fields, payloads, methods, or contracts are invented here. Exact modules, fields, and validation rules stay **Confirmation Required** in their owning documents until confirmed.

## 16. Testing and Development Decisions

Tooling and convention choices that are not yet established (for example, test tooling, browser verification tooling, coverage expectations, local commands, or source-control conventions) are **Implementation Decision Required** in `docs/TESTING.md` and `docs/DEVELOPMENT.md`.

- When such a choice is made and has project-wide effect, record it here with rationale and consequences, then reflect it in the owning document.
- Until recorded and reflected, such choices remain undecided: do not invent tooling, commands, thresholds, or conventions in implementation, tests, or reports.
- Unit or component testing scope follows `docs/TESTING.md` (meaningful logic only); adopting broader coverage is itself a decision requiring justification against the fixed-price constraint.

## 17. Deployment Decisions

Deployment and infrastructure direction (platform responsibilities, environment-handling principles, production verification expectations) may be recorded here at the decision level.

Detailed deployment procedures — setup steps, configuration actions, domain wiring, release actions, and verification runs — belong in `docs/DEPLOYMENT.md`, not here. This document is not a deployment manual.

## 18. Superseding and Reversing Decisions

An accepted decision is never silently rewritten to make the old outcome disappear.

1. Keep the original record intact, changing only its Status (to **Superseded**) and its Superseded-by reference.
2. Create a new record with a new ID carrying the revised outcome, its own rationale, and a Supersedes reference to the old ID.
3. Explain why the change occurred: what new requirement, evidence, confirmation, or constraint caused it.
4. Update the owning documents to reflect the current outcome; history lives here, current truth lives there.

Rejection follows the same discipline: a **Rejected** record stays rejected; re-proposing it requires new evidence and a new record referencing the old one.

## 19. Decision Evidence

Prefer evidence over assertion. Useful evidence includes:

- the existing repository implementation (what the code actually does);
- the owning project documentation sections (requirements, architecture, security, data, API, testing, development);
- explicit client confirmation for business facts;
- technical verification (build, type, or behavior checks actually performed);
- testing results with stated context and outcomes;
- documented constraints (fixed price, scope boundaries, confirmation status).

Reports and records distinguish verified outcomes from assumptions. Anything unconfirmed stays labeled **Confirmation Required** or **Implementation Decision Required** as appropriate; Shot&Prints material stays **Reference-Only** (see Section 24).

## 20. Unresolved Decisions

Choices not ready to be made are documented as unresolved — never as accepted by implication.

- Create or keep a record with Status **Proposed** or **Revisit Required**, with Open questions describing exactly what is missing (confirmation, evidence, or a conditional trigger).
- State the revisit trigger: what event or confirmation would allow the decision to proceed.
- Implementation depending on the unresolved choice must either wait or proceed only on the smallest explicitly reported assumption per `AGENTS.md` and `docs/DEVELOPMENT.md` — the assumption does not change the record's status.

## 21. Current Decision Register

Sixty-two decision records exist (DEC-001 through DEC-062). Existing selections, requirements, and architectural directions stated in `docs/TECH-STACK.md`, `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, and the other owning documents remain **documented choices**, not decision records, and are not retroactively treated as entries here. The repository remains the source of what is actually implemented.

| ID      | Title                                                    | Status     | Date       |
| ------- | -------------------------------------------------------- | ---------- | ---------- |
| DEC-001 | Phase 1 Astro skeleton and tooling baseline              | Accepted   | 2026-09-12 |
| DEC-002 | Typecheck, format enforcement, and root CONTEXT glossary | Accepted   | 2026-09-12 |
| DEC-003 | Centralized mock-content seam and styling split          | Superseded | 2026-09-12 |
| DEC-004 | Inquiry form island with hand-rolled Zod resolver        | Accepted   | 2026-09-12 |
| DEC-005 | Provisional mock content and pending-state rendering     | Accepted   | 2026-09-12 |
| DEC-006 | Provisional premium visual redesign                      | Accepted   | 2026-09-12 |
| DEC-007 | Provisional "event noir" homepage redesign + sample rule | Accepted   | 2026-09-12 |
| DEC-008 | Hero background-image redesign with overlay             | Accepted   | 2026-09-12 |
| DEC-009 | Hero refinement: overlay fix, icons, typography, motion  | Accepted   | 2026-09-12 |
| DEC-010 | Booths section premium refinement: content, card, grid  | Accepted   | 2026-09-12 |
| DEC-011 | Booth card icons and shortened copy                     | Accepted   | 2026-09-12 |
| DEC-012 | Site-wide frontend enhancement: deepened "event noir"   | Accepted   | 2026-09-16 |
| DEC-013 | SSR-safe island styling via token-backed CSS             | Accepted   | 2026-09-16 |
| DEC-014 | Homepage refinement: lightbox, marquee, icons, CTA       | Accepted   | 2026-09-16 |
| DEC-015 | Homepage pass 2: no light panels, premium cards, motion  | Accepted   | 2026-09-16 |
| DEC-016 | SEO technical foundation: domain, canonicals, sitemap    | Accepted   | 2026-09-16 |
| DEC-017 | CMS frontend: Astro admin routes with local mock store    | Accepted   | 2026-09-22 |
| DEC-018 | CMS split: page CMS vs item modules + highlights + uploads | Accepted   | 2026-09-23 |
| DEC-019 | Modules list-and-detail UX + seed/schema save-blocker fixes | Accepted   | 2026-09-24 |
| DEC-020 | Required service badges with Most Popular highlight | Accepted   | 2026-09-24 |
| DEC-021 | Dedicated SEO module with per-page metadata | Accepted   | 2026-09-24 |
| DEC-022 | SweetAlert2 as the standard admin alert system | Accepted   | 2026-09-24 |
| DEC-023 | Event Types module as the contact-form dropdown source | Accepted   | 2026-09-24 |
| DEC-024 | Supabase backend foundation on free-tier limits + hybrid output | Accepted   | 2026-09-24 |
| DEC-025 | Middleware admin guard with server-rendered admin pages | Accepted   | 2026-09-24 |
| DEC-026 | Inquiry endpoint: store-first receipt, gated integrations | Accepted   | 2026-09-24 |
| DEC-027 | Publish-on-demand via guarded Deploy Hook trigger | Superseded | 2026-09-24 |
| DEC-028 | Server-rendered public pages with edge SWR, no rebuilds | Accepted   | 2026-09-24 |
| DEC-029 | Single-backend simplification: generated types, no local mode | Accepted   | 2026-09-24 |
| DEC-030 | Content-completeness: eyebrow fix, settings, chips, legal blobs | Accepted   | 2026-09-24 |
| DEC-031 | Inquiry endpoint: strict Gmail delivery, visible failures | Accepted | 2026-09-25 |
| DEC-032 | Social profiles rendered in footer, contact and sameAs | Accepted | 2026-09-25 |
| DEC-033 | Supabase Realtime sync for public content | Accepted | 2026-09-25 |
| DEC-034 | Testimonials move from the home blob to a Modules collection | Accepted | 2026-09-25 |
| DEC-035 | Customer review submission with admin moderation | Accepted | 2026-09-28 |
| DEC-036 | Contextual enquiry: Service/Package selection from CMS | Accepted | 2026-09-28 |
| DEC-037 | Derived homepage hero stat values | Accepted | 2026-09-28 |
| DEC-038 | 10 MB upload cap and CMS logo & favicon settings | Accepted | 2026-09-28 |
| DEC-039 | Package image removal (unrendered CMS field) | Accepted | 2026-09-29 |
| DEC-040 | Warm coral brand palette replaces "event noir" | Accepted | 2026-09-29 |
| DEC-041 | Shared multi-delete for the admin item modules | Accepted | 2026-09-29 |
| DEC-042 | Gallery admin listing is highlight-first | Accepted | 2026-09-29 |
| DEC-043 | Gallery public read returns all items; homepage filters highlight | Accepted | 2026-09-29 |
| DEC-044 | Hero stats: mobile two-up layout, label-first editor card, header photo reveal | Accepted | 2026-09-29 |
| DEC-045 | Shared CMS icon library (hero stats, steps, services) | Accepted   | 2026-09-29 |
| DEC-046 | Performance pass: LCP discovery, lazy live-sync, upload-time image optimization | Accepted | 2026-09-30 |
| DEC-047 | Media backfill and 1600px upload cap | Accepted | 2026-09-30 |
| DEC-048 | Inline public stylesheets (remove render-blocking CSS) | Accepted | 2026-09-30 |
| DEC-049 | Unused JavaScript: interaction-gated live-sync, no Motion, lazy zod, logo dimensions | Accepted | 2026-09-30 |
| DEC-050 | Remove react-dom from the homepage initial load | Accepted | 2026-09-30 |
| DEC-051 | Deep-ink CTA label on coral (AA contrast) and list semantics fix | Accepted | 2026-10-01 |
| DEC-052 | Phase 0 SEO remediation: www canonical host, confirmed facts, GA4 path | Accepted | 2026-10-05 |
| DEC-053 | Breadcrumb navigation with BreadcrumbList schema; footer heading semantics | Accepted | 2026-10-06 |
| DEC-054 | Internal-linking pass: card secondary links, services → gallery | Accepted | 2026-10-06 |
| DEC-055 | Dedicated 360 Video Booth page (B1): route, CMS key, hub rewiring | Accepted | 2026-10-06 |
| DEC-056 | Per-FAQ contextual link pair (single, internal-only) | Accepted | 2026-10-06 |
| DEC-057 | Footer service-pages sub-list driven by the detail-page registry | Accepted | 2026-10-06 |
| DEC-058 | Premium + Roaming booth pages by generalizing the booth pattern | Accepted | 2026-10-06 |
| DEC-059 | OG image equals hero image per page; shared sitemap registry; heading/H1/404 hygiene | Accepted | 2026-10-09 |
| DEC-060 | Wedding + Corporate occasion pages on the booth content shape | Accepted | 2026-10-09 |
| DEC-061 | Persisted OG image dimensions; per-page OG/keyword variants in seeders | Accepted | 2026-10-09 |
| DEC-062 | "Must Try" roving photographer: enquiry radio + package/add-on copy | Accepted | 2026-11-27 |

### DEC-001 — Phase 1 Astro skeleton and tooling baseline

- **ID:** DEC-001
- **Title:** Phase 1 Astro skeleton and tooling baseline
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** ROADMAP Phase 1 requires a reproducible skeleton (pages resolve, navigation, 404, production build) with no unconfirmed business content. No package manager, config, or source layout existed (docs-only greenfield). REQ-PUB-001 requires Melbourne Photobooth Hire branding throughout; `site`/sitemap canonicals require a client-confirmed domain per DEPLOYMENT.md.
- **Decision:** Scaffold minimal Astro 7 + strict TypeScript via npm with `dev`/`build`/`preview` scripts; Prettier as formatter; hand-written `BaseLayout` plus structure-only routes (`/`, `/services`, `/packages`, `/gallery`, `/about`, `/faq`, `/contact`, `/privacy`, `/terms`, `/404`) each with unique title/description and one H1; `public/robots.txt` allowing public and disallowing `/admin`; `.gitignore` covering `node_modules/`, `dist/`, `.astro/`, `.env*`. Defer `site`/sitemap integration, React islands, Styled Components, and Supabase wiring to their roadmap phases.
- **Alternatives considered:** `npm create astro` interactive template — rejected to keep the diff minimal and reviewable with zero business content. Adding sitemap/`site` now — rejected because the production domain is provisional/pending confirmation and must not be baked into canonicals.
- **Rationale:** Smallest increment meeting the Phase 1 exit gate within the ₱15,000 scope; keeps SEO shells correct without inventing canonicals, content, or config.
- **Consequences:** `npm install`/`npm run build` reproduce the skeleton; Phase 2 builds UI on these routes; `site`/sitemap/React/CMS work remains explicitly pending.
- **Related documents:** `docs/ROADMAP.md` (Phase 1), `docs/ARCHITECTURE.md` (Astro-first), `docs/TECH-STACK.md` (Astro/TS), `docs/DEPLOYMENT.md` (domain confirmation).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Confirm production domain before adding `site`/sitemap/canonicals; confirm package validation and form/CMS scope in Phase 2/3 planning.

### DEC-002 — Typecheck, format enforcement, and root CONTEXT glossary

- **ID:** DEC-002
- **Title:** Typecheck, format enforcement, and root CONTEXT glossary
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** Phase 1 exit needs evidenced hygiene beyond `astro build` (DEVELOPMENT.md Section 19). No check/format commands or shared domain glossary existed.
- **Decision:** Add `@astrojs/check` with `npm run check`; add `.prettierrc` (prettier-plugin-astro) with `format`/`format:write` scripts and `.prettierignore` for `dist/`, `.astro/`, `node_modules/`, `package-lock.json`, `docs/`, root `*.md`, and `.agents/`. Create root `CONTEXT.md` as the canonical glossary (inquiry/request, service, package, gallery item, FAQ, published content, site settings, admin, CMS, server endpoint, Turnstile evidence, review CTA, testimonial). Decision records stay in this file per project convention, not the skill-default `docs/adr/`.
- **Alternatives considered:** ESLint suite — rejected as disproportionate tooling for the current scope; can be revisited with evidence of need. `docs/adr/` directory — rejected to avoid a second decision-record system.
- **Rationale:** Smallest tooling that evidences the Phase 1 gate; glossary prevents terminology drift (e.g. booking vs inquiry) in code and discussion.
- **Consequences:** `npm run check` and `npm run format` are part of every verification pass; CONTEXT.md terms are binding for new code.
- **Related documents:** `docs/DEVELOPMENT.md` (Sections 19–20), `docs/TESTING.md` (Section 4.1), `CONTEXT.md`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** None.

### DEC-003 — Centralized mock-content seam and styling split

- **ID:** DEC-003
- **Title:** Centralized mock-content seam and styling split
- **Status:** Superseded
- **Date:** 2026-09-12
- **Context:** ROADMAP Sections 4–5 require a centralized mock layer swapped per-surface for Supabase content in Phase 3. TECH-STACK selects Styled Components "across Astro and React UI", but styled-components cannot style `.astro` files directly. First build also exposed a styled-components default-import SSR interop failure (`styled.button is not a function`).
- **Decision:** `src/lib/content/` owns one small interface (`ContentSource.load()` / `getContent()` accepting an injectable source) with a mock adapter of clearly-marked placeholder data only (empty gallery/FAQs to exercise empty states; `reviewUrl: null` so the review CTA stays absent until confirmed). Styling splits: CSS custom properties in `src/styles/tokens.css` (+ `global.css`) for Astro components, typed styled-components `theme` for React islands only. Island convention: named `styled` import (SSR-safe), minimal serialized props, `client:media` hydration for the mobile nav island.
- **Alternatives considered:** Per-page fixtures — rejected (flag-day rewrites, violates ROADMAP centralization). styled-components everywhere incl. Astro — impossible; rejected. `client:load` for mobile nav — rejected (ships JS to desktop users who never need it).
- **Rationale:** One seam = one swap point for Phase 3; split styling honors both the selected stack and Astro's rendering model; `client:media` keeps desktop pages at zero island JS.
- **Consequences:** Pages/components consume `getContent()` only; Phase 3 adds a Supabase adapter without touching callers; provisional palette label must be lifted on client brand confirmation.
- **Related documents:** `docs/ROADMAP.md` (Sections 4–5), `docs/ARCHITECTURE.md` (Sections 6–8), `docs/DESIGN-SYSTEM.md` (Sections 5–10), `docs/DATA-MODEL.md` (Section 5).
- **Supersedes / Superseded by:** Superseded by DEC-005
- **Open questions or follow-up:** Client confirmation of brand colors/fonts, CMS modules/fields, and review URL before Phase 3 wiring.

### DEC-004 — Inquiry form island with hand-rolled Zod resolver

- **ID:** DEC-004
- **Title:** Inquiry form island with hand-rolled Zod resolver
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** ROADMAP Phase 2 requires client-side validation feedback (RHF + Zod usability layer) with no claim about server enforcement. The field set and required-vs-optional designations are Confirmation Required (REQ-INQ-008 through REQ-INQ-010). `@hookform/resolvers` could not be installed: its peer chain demands Zod v3 while Astro 7 pins Zod v4.
- **Decision:** Build `InquiryForm` island on `react-hook-form` + `zod` with a ~15-line in-repo Zod→RHF resolver (`src/lib/validation/inquiry.ts`, the single source of validation truth shared with the Phase 4 endpoint). Provisional field set = documented REQ-INQ-008 candidates (name/email/eventDate required; rest optional); provisional option lists = REQ-INQ-009/010 candidates; all marked provisional in code. Valid data resolves to an honest informational state (no fake send, no fake spinner); submitting-state + duplicate-prevention wiring lands with the real Phase 4 send. Packages/gallery/FAQ/homepage now render through `getContent()`; About stays a pending state (no confirmed model).
- **Alternatives considered:** `@hookform/resolvers` — rejected (unresolvable Zod v3/v4 peer conflict; the mapping is trivial). Minimal name/email/message field set — rejected (full candidate set exercises the real layout/validation surface sooner). Fake submitting delay — rejected (dishonest feedback).
- **Rationale:** Fewest dependencies, no version fight; capability built without publishing unconfirmed business facts; honest states throughout.
- **Consequences:** Phase 4 reuses `inquirySchema` server-side and wires the send; client confirmation of fields/options required before production.
- **Related documents:** `docs/REQUIREMENTS.md` (Sections 9, 23), `docs/ARCHITECTURE.md` (Section 9), `docs/UI-UX.md` (Sections 13–14), `docs/ROADMAP.md` (Phase 2).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client confirmation of final field set, required-vs-optional, and option lists.

### DEC-005 — Provisional mock content and pending-state rendering

- **ID:** DEC-005
- **Title:** Provisional mock content and pending-state rendering
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** DEC-003 described the mock adapter as holding empty gallery/FAQs, but implementation grew provisional reference-based services, packages, add-ons, FAQs, and testimonials through the seam, while `about.astro` bypassed the seam with hardcoded business claims and the homepage rendered mock testimonials as if real (REQ-REV-007 prohibits fake reviews). Grill rounds Q1–Q8 locked project context with all business facts staying provisional and conditionals staying off.
- **Decision:** Retain the DEC-003 seam and styling split unchanged. Revise the mock-content rule: populated provisional services/packages/add-ons/FAQs exercise layout only and must not be treated as confirmed facts; gallery and testimonials stay empty (REQ-GAL-001/005, REQ-REV-007) with the homepage omitting the Reviews section when empty; `reviewUrl: null` keeps the review CTA absent; About renders through `getContent()` with a pending state directing visitors to enquire. No CMS modules, persistence, sitemap/`site`/canonicals, or integrations are activated.
- **Alternatives considered:** Keeping mock testimonials rendered — rejected (fake-review violation). Deleting provisional services/packages/FAQs too — rejected (destroys the Phase 2 layout exercise; testimonials are the special case). Silently editing DEC-003 — rejected (violates the supersession rule).
- **Rationale:** Preserves Phase 2 layout velocity without publishing unconfirmed business facts; honest empty/pending states throughout within the ₱15,000 scope.
- **Consequences:** About, homepage, and mock changes land with this record; Phase 3 adds a Supabase adapter without touching callers; client confirmation still required for all business facts before production.
- **Related documents:** `docs/REQUIREMENTS.md` (Sections 3, 5–8, 12, 23), `docs/ARCHITECTURE.md` (Sections 6–7), `docs/UI-UX.md` (Sections 7, 11, 21), `docs/DATA-MODEL.md` (Section 5), `docs/ROADMAP.md` (Phase 2).
- **Supersedes / Superseded by:** Supersedes DEC-003
- **Open questions or follow-up:** Client confirmation of services, packages, FAQs, testimonials, About story, review URL, and CMS scope before production/Phase 3.

### DEC-006 — Provisional premium visual redesign

- **ID:** DEC-006
- **Title:** Provisional premium visual redesign
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** The Phase 2 site used the provisional warm-cream/terracotta palette with system fonts. The client requested a modern, elegant, premium redesign of all UI (tokens, header, footer, buttons, cards, hero, pages, form). DESIGN-SYSTEM Sections 5–6, 38 keep final colors and fonts **Confirmation Required**; the redesign therefore proposes new provisional values, never confirmed brand facts. Motion is a selected technology in `docs/TECH-STACK.md` but was not installed.
- **Decision:** Adopt a provisional **ink + ivory + champagne** "editorial spotlight" direction: warm near-black `#1A1511` bands/CTA, ivory `#F7F2E9` page background, champagne `#9E7B33`/`#E3C98A` accents; **Cormorant Garamond** display serif + **Inter** body/UI, self-hosted via `@fontsource/cormorant-garamond` + `@fontsource/inter`; install `motion` (selected stack) for a single hero entrance and below-the-fold reveals (reduced-motion respected, content readable without JS via a `html.js` guard). Add documented design-system tokens: `elevation-0/1/2`, `motion-quick/settled` + one default easing, `radius-pill`. New presentational components `Hero`, `PageHeader`, `Card`; restyle all existing components and the 10 pages. Existing behavior (semantics, ARIA, inquiry validation, nav breakpoints) is preserved; business copy is unchanged.
- **Alternatives considered:** Keeping the warm-cream/terracotta palette — rejected (reads as the generic AI default per frontend-design review). Dark photography-led site-wide — rejected (hurts readability of text-light pages). Google Fonts `<link>` loading — rejected in favor of self-hosting (no third-party request, no CLS). CSS-only motion — superseded by the client's explicit choice of the Motion package.
- **Rationale:** Gives the marketing site a premium, photography-led identity within the ₱15,000 scope while keeping all brand values explicitly provisional and all business facts unchanged.
- **Consequences:** Tokens, theme, components, and pages now render the new direction; the `motion` and `@fontsource/*` dependencies are added; final colors/fonts still require client confirmation before production; DESIGN-SYSTEM.md is not edited (it intentionally leaves values unconfirmed).
- **Related documents:** `docs/TECH-STACK.md` (Sections 4–6), `docs/DESIGN-SYSTEM.md` (Sections 5–12, 29, 38), `docs/UI-UX.md` (Sections 6–10, 13–14), `docs/ROADMAP.md` (Phase 2).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client confirmation of the provisional palette/font pairing and any supplied brand guidelines before production; review URL and photography remain outstanding.

### DEC-007 — Provisional "event noir" homepage redesign and sample-content rule

- **ID:** DEC-007
- **Title:** Provisional "event noir" homepage redesign and sample-content rule
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** The client asked to make the homepage look modern, premium and elegant, explicitly authorising invented content and photography from online sources for design purposes, with real content to be managed through the CMS later. DEC-006's "editorial spotlight" read as a generic AI default (warm cream + high-contrast serif + clay/champagne accent) per the frontend-design review, which flags that pattern as a templated tell. REQ-GAL-008 (no stock presented as real events), REQ-REV-007 (no fake reviews presented as real), and REQ-SVC-004/REQ-PKG-006 (no unconfirmed claims published) constrain how sample content may be rendered.
- **Decision:** Adopt a provisional **"event noir"** homepage identity that refines DEC-006's provisional values (final brand values remain **Confirmation Required**): the homepage renders on a full-bleed dark espresso canvas (`body.page-home`), with ivory "print" panels for the showcase and review sections; switch the display face to **Fraunces** (self-hosted via `@fontsource/fraunces`, replacing Cormorant Garamond) paired with the existing Inter; keep the champagne-gold accent as the single "thread" (eyebrows, badges, step numerals, hairline borders, dark-tone CTAs). Layout is photography-led and left-aligned: split hero (copy + framed portrait + capability stats), three image service cards, a sample showcase strip, priced package cards with a featured "Most Popular" treatment, numbered how-it-works steps (a genuine sequence), sample reviews, FAQ teaser, event-type chips, and a photo-scrim closing CTA. **Sample-content rule:** all invented material (Pexels stock imagery with "(sample imagery)" alt markers, capability stats derived from provisional product content, invented review quotes) is SAMPLE-only, lives in `src/lib/content/mock.ts` through the existing `getContent()` seam, is rendered with explicit "Sample" markers (never as Google reviews or real client events), and must never be treated as production content. Hotlinked Pexels URLs are centralised in `mock.ts` so a future vendor-local swap is one file.
- **Alternatives considered:** Keeping the DEC-006 ivory-first palette — rejected (read as the generic cream+serif+clay default the client had already rejected). A second serif accent word in the headline — rejected (frontend-design guidance forbids accenting a single word). Persisting sample content to the real `/gallery` — rejected (would pollute the honest empty state); a separate homepage showcase strip keeps the boundary clean. Vendoring images into `public/images/` — offered but declined by the client in favour of hotlinking.
- **Rationale:** Delivers the requested modern/premium/elegant result within the ₱15,000 scope while keeping the compliance boundaries intact: no fake reviews presented as real, no stock presented as real events, no unconfirmed claims published, and a single swap point for confirmed CMS content later.
- **Consequences:** tokens/theme gain `--color-surface-dark`, `--color-scrim`; Header/MobileNav move to dark; Hero, Card (image/price/dark/featured variants), SectionHeading (tone) extended backward-compatibly; homepage rebuilt with sample content. Cormorant Garamond dependency removed. Any preview deployment containing this homepage is internal-only; production remains blocked on real content, confirmed brand values, and the confirmed domain.
- **Related documents:** `docs/UI-UX.md` (Sections 7, 21), `docs/DESIGN-SYSTEM.md` (Sections 5–6, 38), `docs/REQUIREMENTS.md` (REQ-GAL-008, REQ-REV-007, REQ-SVC-004, REQ-PKG-006), `docs/ROADMAP.md` (Phase 2).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client confirmation of the event-noir palette and Fraunces pairing; client-approved photography replacing sample imagery; approved testimonials replacing sample quotes; CMS confirmation before Phase 3 wiring.

### DEC-008 — Hero background-image redesign with overlay

- **ID:** DEC-008
- **Title:** Hero background-image redesign with overlay
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** The client asked to enhance the homepage hero to feel modern, elegant and premium, with the image used as a background under an overlay. The DEC-007 hero used a side portrait panel on a flat ink canvas. A hero background image carries a text-legibility risk, so the overlay treatment and a legibility-safe image choice are the core decisions.
- **Decision:** Convert the hero to a **full-bleed background image** with a two-layer overlay. The section breaks out of the page container via the standard `margin-inline: calc(50% - 50vw)` technique (no layout change); `background-size: cover`, `min-height: min(40rem, 92svh)` reserve space (CLS stability); a base `--color-scrim` wash plus a directional gradient (90deg on desktop, 180deg on mobile) keep the Fraunces headline, lede and CTAs readable anywhere on the photo while letting the photograph show through on the right. New verified SAMPLE hero background image: Pexels `30562607` (outdoor evening event, elegant tables under warm string lights, w=1920). The image is preloaded in the document head via a new homepage-only `preloadImage` prop on `BaseLayout` (LCP). Alt text is exposed via an `.sr-only` span (backgrounds cannot carry alt), preserving the "(sample imagery)" marker. The old portrait `heroImage` field was replaced by `heroBackgroundImage` in the content seam; the stats row and Reveal mount stagger are retained; fallback is plain `--color-ink` when no image is present.
- **Alternatives considered:** Reusing the CTA band's string-lights shot (29851245) — rejected (would duplicate the closing section; a distinct wide shot was sourced instead). Reusing the first-dance portrait as background — rejected (portrait crop and busy centre would fight the copy). A contained rounded panel instead of full-bleed — offered, client chose full-bleed.
- **Rationale:** The background + overlay delivers the requested immersive, premium treatment while keeping text legibility, accessibility (sr-only alt), and performance (preload, reserved space) intact, all within the provisional event-noir system and the sample-content rule.
- **Consequences:** Hero component props changed from `imageSrc/imageAlt` to `backgroundSrc/backgroundAlt`; `BaseLayout` gained an optional `preloadImage` prop (default unchanged); `--color-scrim-strong` token added; portrait field removed from the seam. Any preview containing the sample hero is internal-only; production remains blocked on real content and confirmed brand values.
- **Related documents:** `docs/DECISIONS.md` (DEC-007), `docs/UI-UX.md` (Section 7), `docs/DESIGN-SYSTEM.md` (Sections 5, 9–10), `docs/REQUIREMENTS.md` (REQ-GAL-008, REQ-ACC-010).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client-approved photography replacing the sample hero image; confirmed brand values before production.

### DEC-009 — Hero refinement: overlay fix, icons, typography, motion

- **ID:** DEC-009
- **Title:** Hero refinement: overlay fix, icons, typography, motion
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** DEC-008's hero overlay was a purely horizontal gradient, leaving the bottom-right of the photo (bright string-lights area) at only ~0.68 effective darkness — the bottom of the image was clearly visible without adequate overlay. Typography at `--text-display` (3.25rem, weight 400) was thin for Fraunces at display size. The hero entrance used 5 separate `client:load` Reveal islands — functional but scattered (a generic default per the frontend-design skill, which recommends a single orchestrated moment). Icons in the hero were absent; the stat row communicated purely through text.
- **Decision:** Four coordinated refinements to the existing DEC-008 hero:
  1. **Overlay fix:** restructure as `.hero-bg` image layer + two-axis gradient on `::after` (horizontal `90deg` copy scrim + vertical `180deg` bottom fade at 0.9). Mobile single `180deg` to 0.98 at bottom. Base scrim `--color-scrim` unchanged.
  2. **Icons:** extend `HeroStat` with optional `icon` field (`"camera" | "clock" | "qrcode"`); render Lucide-style inline SVGs inside each `<dt>` (24×24, stroke 1.8, round caps, gold `--color-accent-on-dark`, `aria-hidden`); `Hero.astro` defines a frontmatter `heroIconSvg()` helper — no new dependency.
  3. **Typography:** `--text-display` scaled to `clamp(2.75rem, 6vw, 4.25rem)` desktop / `clamp(2.25rem, 11vw, 2.75rem)` mobile; headline weight `400 → 500`, `line-height 1.05`, `letter-spacing -0.015em`; lede `clamp(1.1875rem, 1.6vw, 1.375rem)` with `--color-on-ink-secondary` for clear hierarchy under the H1.
  4. **Animation:** `.hero-bg` slow settle (`scale(1.06 → 1)` over 2.2s, compositor-only transform); copy entrance consolidated to 3 beats (eyebrow+h1 delay .05, lede+CTAs .18, stats .38) — fewer hydrate roots, one orchestrated load moment.
  5. **Scroll indicator:** optional `<a class="hero-scroll">` with gold `ChevronDown` SVG, sr-only label, 44px target, bottom-center; homepage passes `scrollHref="#services-heading"`.
- **Alternatives considered:** 5-line per-element stagger — retained from DEC-008 but rejected here as scattered; 3-beat grouping is more deliberate. Single React `HeroEntrance` island with internal stagger — offered but rejected as disproportionate refactor for the ₱15,000 scope. Adding a leading icon to the primary CTA — rejected (the frontend-design skill flags trailing `→` and arrow chrome as template tells; keeping CTAs clean). Ken-burns parallax on scroll — rejected (adds JS complexity for marginal visual gain).
- **Rationale:** Each refinement addresses a specific, reported issue (overlay bleed, thin typography, scattered motion, missing iconography) within the smallest maintainable change — no new dependencies, no new files, no architectural shift. The overlay fix is a direct correction of DEC-008's gradient; the other three are proportional refinements within the established event-noir system.
- **Consequences:** Hero.astro restructured (`.hero-bg` div, multi-background `::after`, scroll anchor, icon helper); `HeroStat` type extended (backward-compatible `icon?`); tokens.css `--text-display` scaled (hero-only usage confirmed); mock.ts stats carry icon keys; index.astro passes scroll props. All provisional; browser pass still needed to verify the actual photo/contrast.
- **Related documents:** `docs/DECISIONS.md` (DEC-008), `docs/UI-UX.md` (Section 7), `docs/DESIGN-SYSTEM.md` (Sections 5, 10, 29).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client-approved photography replacing the sample hero image; confirmed brand values before production; browser visual verification of the overlay gradient and icon contrast.

### DEC-010 — Booths section premium refinement: content, card, grid

- **ID:** DEC-010
- **Title:** Booths section premium refinement: content, card, grid
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** The client asked to make the "THE BOOTHS" homepage section modern, elegant and premium, with organized/aligned layout, appropriate spacing, improved color/typography hierarchy, and production-ready content. The existing booths section used a plain 3-card grid with `auto-fit minmax(16rem,1fr)` (causing 2+1 orphan at tablet widths), flat dark cards (padded image, plain text badge, no scannable structure), and a SectionHeading lede at `--text-h3` (1.25rem) that matched the card title size — creating a flat typography staircase.
- **Decision:** Four coordinated refinements:
  1. **Content** — `Service` type gains optional `tagline?: string` and `highlights?: string[]` (backward-compatible). All three services rewritten with polished, customer-focused copy aligned to the documented reference direction in `PROJECT.md §7` (no new business claims). Each gets a short italic tagline in Fraunces accent, a refined summary, and 2–3 scannable highlights (gold dot markers).
  2. **Card component** — shared `Card.astro` upgraded: edge-to-edge image (negative margins + `overflow:hidden` card) with slow hover zoom `scale(1.04)`; badge → gold pill chip (uppercase caption, hairline border); tagline support (Fraunces italic); highlights list support (`.card-highlights`); dark surface border refined to gold-tinted hairline `rgba(230,206,138,0.16)` → `0.45` on hover. All props optional — backward-compatible.
  3. **Grid** — booths section uses scoped `.booths-grid`: `1fr` mobile → `repeat(3, minmax(0,1fr))` at `≥1024px` — no orphan, always aligned. The shared `.card-grid` (used by packages/services page) is left unchanged.
  4. **Typography** — `SectionHeading` lede reduced from `--text-h3` (1.25rem) to `--text-body` (1rem) site-wide, creating a clean staircase: eyebrow 0.875 → title 1.5 → lede 1.0 → card title 1.25.
- **Alternatives considered:** Adding tagline/highlights fields to the Service type was the cleanest way to deliver structured content without inventing new business facts (all derived from `PROJECT.md §7` reference direction). A shared `.card-grid` refinement (global 3-col) was considered but rejected as disproportionate scope creep for a section-scoped request. Keeping SectionHeading lede at `--text-h3` would have left the hierarchy flat.
- **Rationale:** Each refinement addresses a specific, reported issue within the smallest maintainable change — no new dependencies, no new files, no architectural shift. The Card changes affect packages and the Services page consistently (both inherit the same premium treatment), which is the correct behavior for a shared component.
- **Consequences:** `types.ts` Service extended (backward-compatible); `mock.ts` services rewritten with new fields; `Card.astro` polished (shared across homepage/packages/services); `SectionHeading.astro` lede scaled down (affects all sections consistently); `index.astro` booths section uses scoped grid + staggered reveals. All content remains provisional/SAMPLE.
- **Related documents:** `docs/DECISIONS.md` (DEC-007), `docs/UI-UX.md` (Section 8), `docs/DESIGN-SYSTEM.md` (Sections 8, 17, 34), `docs/REQUIREMENTS.md` (REQ-SVC-001 through REQ-SVC-006), `docs/PROJECT.md` (Section 7).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client confirmation of the service content before production; browser visual verification of the card image edge-to-edge treatment, badge pill contrast, and grid alignment at 375/768/1024/1440.

### DEC-011 — Booth card icons and shortened copy

- **ID:** DEC-011
- **Title:** Booth card icons and shortened copy
- **Status:** Accepted
- **Date:** 2026-09-12
- **Context:** After DEC-010's booths-section refinement, the client asked to shorten the booth card copy and add appropriate icons. The three service summaries were 2–3 sentences (~40–55 words), which made the cards content-heavy; the cards had no iconography identifying the booth type.
- **Decision:** Two coordinated refinements, applied to the shared card and both the homepage booths section and the Services page:
  1. **Shortened copy** — `Service.summary` values reduced to a single concise line (~17–22 words each), staying within the documented reference direction in `PROJECT.md §7` (no new business claims). Taglines and 3 highlights per card are retained unchanged.
  2. **Card icons** — `Service` gains optional `icon?: "camera" | "users" | "video"` (backward-compatible). `Card.astro` gains an optional `icon` prop and an inline-SVG helper (Lucide-style, stroke 1.8, round caps, `aria-hidden`), rendering a gold icon chip (2.25rem rounded square) at the top-left of the card body with the badge pill aligned right in a `.card-head` row. Mapping: Premium → Camera, Roaming → Users, 360 Video → Video.
- **Alternatives considered:** Per-highlight semantic icons — offered but rejected (adds content-model complexity for marginal value; the header chip is cleaner). Leaving the Services page bare — rejected for consistency; it now receives `icon`/`tagline`/`highlights` too.
- **Rationale:** Shorter, scannable copy plus a per-booth icon chip delivers the requested result within the smallest maintainable change — no new dependencies, no new files, no architectural shift. The icon chip also gives each booth a distinct visual identity consistent with the hero stats icons.
- **Consequences:** `types.ts` Service extended; `mock.ts` summaries shortened and icons added; `Card.astro` gained icon chip + `.card-head` row (backward-compatible); `index.astro` and `services.astro` pass the new fields. All content remains provisional/SAMPLE.
- **Related documents:** `docs/DECISIONS.md` (DEC-007, DEC-010), `docs/UI-UX.md` (Section 8), `docs/DESIGN-SYSTEM.md` (Sections 17, 34), `docs/REQUIREMENTS.md` (REQ-SVC-001 through REQ-SVC-006), `docs/PROJECT.md` (Section 7).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client confirmation of the service content before production; browser visual verification of the icon chip contrast and the aligned icon/badge row at 375/768/1024/1440.

### DEC-012 — Site-wide frontend enhancement: deepened "event noir"

- **ID:** DEC-012
- **Title:** Site-wide frontend enhancement: deepened "event noir"
- **Status:** Accepted
- **Date:** 2026-09-16
- **Context:** The client asked to enhance the UI, UX and layout of every public page into a modern, premium feel, frontend-only (no backend, API or database), with complete-feeling content until the CMS is wired. The client explicitly chose to **deepen the incumbent "event noir" world** (keep the espresso/champagne/ivory palette and Fraunces/Inter pairing) rather than replace it, and to render the placeholder content at full production fidelity by **removing the "Sample" / "(sample imagery)" markers**. All brand values remain **Confirmation Required** (`docs/DESIGN-SYSTEM.md` Sections 5–6, 38), and the removed markers touch REQ-GAL-008, REQ-REV-007 and REQ-SVC-004/REQ-PKG-006, which the client overrode for this internal design stage.
- **Decision:** A proportional enhancement pass across tokens, primitives, chrome, content and all ten pages, keeping the documented event-noir identity and required behaviors intact:
  1. **Tokens** — deepen the palette (`--color-ink-deep`, raises), separate the text `--color-accent` from `--color-accent-strong` for AA contrast, add on-ink/on-paper roles, hairline/border-strong tokens, a fluid type scale (`--text-title`, `--text-lead`, tracking/leading tokens), two spacing steps, a 68ch measure, `--content-wide`, `--section-padding`, and a third elevation step. Legacy token names retained.
  2. **Global** — darkroom film-grain layer, themed scrollbars/selection/caret, `.on-dark` / `.on-paper` colour contexts, `.prose`, `.bleed`, refined section rhythm and card/chip primitives.
  3. **Primitives** — `Button` gains `size` and an optional trailing arrow with state polish; `Card` gains media/overlay treatment, check-list inclusions and a refined featured state; `SectionHeading` gains size/align and the champagne rule; `PageHeader` becomes a full-bleed dark band with an optional image.
  4. **Chrome** — sticky header with scroll state, monogram, animated nav underline; a richer footer (Explore / Legal / CTA columns, copyright); mobile nav becomes a full-width dropdown panel.
  5. **New components** — `Accordion` (native `<details>`, works without JS) and `CtaBand` (reusable full-bleed closing CTA).
  6. **Content** — `SiteContent` gains `about`; gallery and testimonials are populated; `sampleTestimonials` is removed; homepage/pages rebuilt with editorial layouts. Contact details, ABN, address and socials remain deliberately unset (no invented business facts).
  7. **Forms** — `InquiryForm` restyled to the new tokens with a responsive two-column field grid; the honest Phase-2 "checked" state is retained (no fake send).
- **Alternatives considered:** Replacing the visual world (cinematic-dark or light-editorial directions) — offered, client chose to deepen the incumbent. Keeping "Sample" markers — offered, client chose full-fidelity placeholder rendering. Adding a lightbox island or category filters — rejected (no categories are defined, REQ-GAL-007; lightbox remains optional per `docs/DESIGN-SYSTEM.md` Section 20). Marquee/looping motion — rejected (design-system Section 29 forbids looping effects). New dependencies — none added.
- **Rationale:** Delivers the requested modern/premium result within the ₱15,000 scope by deepening the existing system rather than restarting it; keeps required semantics, accessibility, reduced-motion and empty-state behavior; leaves one `getContent()` swap point for CMS content. The marker removal is an explicit client instruction recorded here so it is not mistaken for a compliance decision.
- **Consequences:** Tokens, theme mirrors, all components, all pages and the content seam change together; `about` and populated `gallery`/`testimonials` are now CMS-editable content areas (candidate area "general website content" per REQ-CON-002, exact fields still Confirmation Required). **Because the markers were removed, any deployment containing this content is internal-only and must not be public until real, client-approved imagery, testimonials and legal copy replace the placeholders.** No backend, persistence, sitemap/`site`/canonicals or integrations are activated.
- **Related documents:** `docs/DECISIONS.md` (DEC-006 through DEC-011), `docs/DESIGN-SYSTEM.md` (Sections 5–12, 20, 29, 38), `docs/UI-UX.md` (Sections 7–14, 19, 21), `docs/REQUIREMENTS.md` (REQ-GAL-001/005/007/008, REQ-REV-007, REQ-SVC-004, REQ-NAV-006), `docs/DATA-MODEL.md` (Sections 5–6).
- **Supersedes / Superseded by:** Refines DEC-006 through DEC-011; does not supersede them.
- **Open questions or follow-up:** Client confirmation of palette/fonts, service/package/about copy, gallery imagery, testimonials and legal content before production; restore or replace the sample markers if this build is ever published publicly; CMS confirmation before Phase 3 wiring; browser verification of the full pass at 375/768/1024/1440 (not performed by tooling in this environment).

### DEC-013 — SSR-safe island styling via token-backed CSS

- **ID:** DEC-013
- **Title:** SSR-safe island styling via token-backed CSS
- **Status:** Accepted
- **Date:** 2026-09-16
- **Context:** The inquiry-form and mobile-navigation islands were styled exclusively with styled-components. The shipped HTML for `/contact` contained the generated class names (`sc-*`) but no matching CSS: there were no `data-styled` style tags and no `.sc-*` selectors in the HTML or in `dist/_astro/*.css`. The rules were injected only when each island hydrated on the client, and because both islands use `client:visible`/`client:media`, the form (and the nav trigger) rendered as **unstyled HTML** until hydration; with `prefers-reduced-motion` the `.reveal` guard exposed the unstyled form immediately. DEC-003 established styled-components for islands and already noted an SSR interop failure; this is the same class of problem surfacing as an unstyled first paint.
- **Decision:** Move island styling from styled-components to plain, token-backed CSS. `src/components/islands/InquiryForm.tsx` and `src/components/islands/MobileNav.tsx` now use stable class names (`iq-*`, `mn-*`) styled by `src/styles/inquiry-form.css` (imported by `contact.astro`) and `src/styles/mobile-nav.css` (imported by `BaseLayout.astro`). All values reference `styles/tokens.css`; two translucent washes use `color-mix()` with solid fallbacks. The form card is no longer wrapped in the `Reveal` island, so the primary form renders and is styled without depending on JavaScript. React Hook Form, Zod, Motion, Lucide React, and all validation/state behavior are unchanged. styled-components remains a selected technology and `src/lib/theme.ts` is retained for future use (for example CMS UI), but no current island depends on it.
- **Alternatives considered:** Configuring styled-components SSR (SWC plugin plus style serialization) — rejected as a new build dependency and added complexity for two small islands when the project already maintains a token-based CSS system; switching to `client:load` to shrink the unstyled window — rejected because it fixes neither server rendering nor the no-JS case. Adding leading field icons or other decorative chrome — rejected per `docs/DESIGN-SYSTEM.md` Section 16 (clarity over decorative styling).
- **Rationale:** Token-backed CSS is server-rendered with no new dependency, removes the flash of unstyled form, keeps one styling source of truth (the design tokens), and fits the Astro-first, minimal-JavaScript architecture.
- **Consequences:** Island CSS now ships in render-blocking head stylesheets (`contact.*.css`, `BaseLayout.*.css`); `docs/TECH-STACK.md` Section 6 wording is clarified; styled-components is currently unused by application code but retained; the form is styled with or without JavaScript (interactive validation still requires it).
- **Related documents:** `docs/DECISIONS.md` (DEC-003), `docs/TECH-STACK.md` (Section 6), `docs/DESIGN-SYSTEM.md` (Sections 15–16, 33, 35), `docs/UI-UX.md` (Sections 13–14), `docs/ARCHITECTURE.md` (Sections 3.2, 6).
- **Supersedes / Superseded by:** Clarifies DEC-003's island-styling convention; does not supersede DEC-003 (already Superseded by DEC-005).
- **Open questions or follow-up:** None. CMS island styling (Phase 3) should follow the same token-backed CSS approach unless a future decision records otherwise.

Future records are appended here in ID order with status and date kept current.

### DEC-014 — Homepage refinement: gallery lightbox, reviews marquee, step icons, floating Messenger CTA

- **ID:** DEC-014
- **Title:** Homepage refinement: gallery lightbox, reviews marquee, step icons, floating Messenger CTA
- **Status:** Accepted
- **Date:** 2026-09-16
- **Context:** The client requested a homepage enhancement pass: (1) every gallery image clickable into a full-size viewer; (2) the popular package highlighted more strongly; (3) icons in the "How it works" steps; (4) the Reviews section rebuilt as a clean, modern, equal-height card row with an infinite horizontal scroll, each card carrying name, event, star rating and a quote mark; (5) a floating bottom-right Messenger button; and (6) elegant, premium animation and transition work across the page (explicitly marked important). Four of these collide with documented positions: `docs/DESIGN-SYSTEM.md` Section 29 and DEC-012 both **rejected** looping motion ("no auto-playing, looping, or attention-seeking effects"), DEC-012 rejected a lightbox island as out of scope (lightbox remains "optional" per DESIGN-SYSTEM Section 20), REQ-REV-007 / `docs/DATA-MODEL.md` Section 5.6 forbid displaying unverified reviews or ratings, and no Messenger integration or URL exists anywhere in the docs. `docs/REQUIREMENTS.md` gallery requirements (REQ-GAL-001/003/005/008) and the empty-state rule are unaffected.
- **Decision:** Implement all six items, with the client confirming the overrides and the missing data:
  1. **Gallery lightbox.** `src/components/islands/GalleryLightbox.tsx` (React + Motion + Lucide) is a progressive-enhancement island: every gallery image is a server-rendered `<a data-lightbox href>` (`src/components/GalleryTrigger.astro`) that opens the full image on its own, and the island upgrades the click into an accessible dialog — focus moves in and returns to the invoking image, Escape closes, ArrowLeft/ArrowRight and Home/End navigate, focus is trapped, body scroll is locked, and a live counter plus caption are exposed. Applied to the homepage showcase and the `/gallery` grid. Styles live in `src/styles/gallery-lightbox.css` (token-backed, DEC-013 convention).
  2. **Featured package.** `src/components/Card.astro` gives `card--featured` a champagne ring, a top hairline, an interior spotlight, a solid champagne badge with a star, and a desktop lift that separates it from the row.
  3. **Step icons.** `ProcessStep` gains an optional presentational `icon` field; the homepage renders authored inline SVGs for MessageSquare / Palette / Sparkles, plus a hover draw of the champagne rule.
  4. **Reviews marquee.** `src/components/ReviewsMarquee.astro` replaces the static review grid with an equal-height, CSS-driven `translate3d` marquee (two copies, edge mask, hover/focus pause, and a CSS-only Pause/Play control so WCAG 2.2.2 has a pause mechanism without JavaScript). Under `prefers-reduced-motion` the row becomes a normal horizontally scrollable, snap-aligned list with the clone removed. This **supersedes DEC-012's rejection of marquee/looping motion for this surface only**; DESIGN-SYSTEM Section 29 still governs elsewhere.
  5. **Ratings.** `Testimonial` gains an optional `rating`, provisioned as placeholder content. Stars render only when `rating` is present; the requirement to never display unverified ratings (REQ-REV-007) is unchanged and still binds production content.
  6. **Messenger CTA.** `src/components/FloatingMessenger.astro` (site-wide via `BaseLayout`) is an external icon-only link labelled for screen readers and `rel="noopener noreferrer"`; `MobileNav` now sets `html[data-menu-open]` so the button yields while the mobile panel is open. The destination is a **placeholder** `https://m.me/` that must be replaced with the client's Facebook Page username before production.
  7. **Motion.** `Reveal` gains a `variant` (`rise` / `blur` / `mask` / `scale`) so sections stop sharing one identical entrance; the no-JS and reduced-motion guards in `global.css` were extended to `filter` and `clip-path` because Motion server-renders initial styles inline.
- **Alternatives considered:** Implementing the marquee without recording the override — rejected (would leave the docs contradicting the code); a decorative fixed five-star row — rejected (implies a rating without data); skipping the star icons entirely — offered and declined by the client; linking the floating button to `/contact` — offered and declined in favour of the Messenger placeholder; a JS pause toggle for the marquee — rejected in favour of a CSS-only checkbox so the section needs no island; a shared icon component — rejected for now (the inline helper matches the existing `Hero.astro` / `Card.astro` convention and the change stays small). No new dependencies.
- **Rationale:** The client owns the visual direction and explicitly authorised the motion and the placeholder content for this internal design stage, in the same way DEC-012 removed the "Sample" markers. Recording the decisions keeps `docs/DECISIONS.md` authoritative and prevents the marquee, lightbox and placeholder Messenger URL from being mistaken for confirmed production behavior. Progressively enhanced links and the server-rendered grid mean the gallery, reviews content and CTA all remain usable without JavaScript, preserving the Astro-first architecture.
- **Consequences:** Homepage and `/gallery` now ship one small React island (`client:idle`) each; `BaseLayout` imports `gallery-lightbox.css` and renders the floating CTA on every page; `Testimonial`/`ProcessStep` gained optional fields; the Reviews section is no longer a static grid. All imagery, quotes, ratings and the Messenger URL remain **Confirmation Required** placeholder content and the build stays internal-only until replaced. `docs/DESIGN-SYSTEM.md` Section 29's looping-motion prohibition is now a documented exception for the reviews marquee rather than an absolute rule.
- **Related documents:** `docs/DECISIONS.md` (DEC-012, DEC-013), `docs/DESIGN-SYSTEM.md` (Sections 12, 17, 20, 28–29, 32), `docs/UI-UX.md` (Section 10, 19), `docs/REQUIREMENTS.md` (REQ-GAL-001/003/005/008, REQ-REV-007, REQ-ACC-009/010/011), `docs/DATA-MODEL.md` (Section 5.6), `docs/ARCHITECTURE.md` (Section 8).
- **Supersedes / Superseded by:** Supersedes DEC-012's rejection of marquee/looping motion for the reviews surface only; does not supersede DEC-012 as a whole. Superseded by: none.
- **Open questions or follow-up:** Client confirmation of the Facebook Page username for the Messenger URL; approved testimonials with verified ratings; replacement of all placeholder imagery and quotes before production; visual browser verification at 375 / 768 / 1024 / 1440 (not performed in this environment).

### DEC-015 — Homepage pass 2: no light panels, premium cards, motion

- **ID:** DEC-015
- **Title:** Homepage pass 2: no light panels, premium cards, motion
- **Status:** Accepted
- **Date:** 2026-09-16
- **Context:** A second homepage enhancement round asked for: an icon in "The Experience" section; removal of the light `.panel-print` containers from the gallery and reviews sections; a more premium, elegant review card; removal of the marquee Pause/Play button; a smooth open/close transition on the accordion; and icons on the "Perfect for" event chips. Two of these override DEC-014: the Pause/Play control (added there to satisfy WCAG 2.2.2) is removed, and the light-print panel treatment is dropped from the homepage.
- **Decision:**
  1. **Experience icons.** The homepage intro's three promise items each gain a champagne icon chip (clock, QR code, team), matching the `step-icon` / `service-icon` treatment. The eyebrow itself carries no icon.
  2. **No light panels.** The `.panel-print` wrapper is removed from the showcase and reviews sections; both are now `on-dark` on the homepage canvas, and the now-unused `.panel-print` rules were deleted from `src/styles/global.css`.
  3. **Premium review cards.** `.rm-card` is restyled with a dark espresso-glass gradient, a champagne top hairline, gold stars and quote mark, a ringed initials avatar, and a larger Fraunces quote with a hover lift. A `light` variant is retained for reuse via the new `tone` prop on `ReviewsMarquee`.
  4. **Pause/Play removed.** The marquee checkbox/label control and its CSS are removed. Auto-scroll still pauses on hover and on keyboard focus, and becomes a static `scroll-snap` list under `prefers-reduced-motion`. To keep a keyboard-reachable pause, the marquee region is now focusable (`tabindex="0"`, `role="group"`, labelled). Residual WCAG 2.2.2 consideration: with the visible control gone the pause mechanism is hover, keyboard focus, and reduced-motion; a visible control can be restored later if required.
  5. **Smooth accordion.** `Accordion.astro` keeps native `<details>` (works without JS) and adds a small progressive-enhancement script that animates the answer height open/closed (340ms, no-bounce easing). Answer content is wrapped in `.accordion__answer-inner` so padding does not leak while collapsed. Reduced-motion users keep the instant native toggle.
  6. **Event-type icons.** The "Perfect for" chips gain presentational icons from an `index.astro` map keyed by label, with a sparkles fallback. The content seam is unchanged: `eventTypes` remains a plain string list.
- **Alternatives considered:** Keeping the light panels — declined by the client. Keeping a visible Pause/Play control — declined by the client (keyboard-focus pause is the mitigation). A CSS-only `::details-content` height transition — rejected for cross-browser variance in favour of the small script plus native fallback. Changing `eventTypes` to objects for icons — rejected to keep the CMS seam a simple string list.
- **Rationale:** Follows the client's direction while preserving the documented accessibility fallbacks (hover/focus pause, reduced-motion, native details) and the single content seam.
- **Consequences:** The homepage renders entirely on the dark "event noir" canvas; `.panel-print` is no longer part of the system; `ReviewsMarquee` gains a `tone` prop; `Accordion` ships a small inline script. Images, quotes, ratings, and the Messenger URL remain **Confirmation Required** placeholder content.
- **Related documents:** `docs/DECISIONS.md` (DEC-007, DEC-012, DEC-013, DEC-014), `docs/DESIGN-SYSTEM.md` (Sections 17, 29, 33), `docs/UI-UX.md` (Sections 7, 12), `docs/REQUIREMENTS.md` (REQ-REV-007, REQ-GAL-008, REQ-ACC-009/010/011).
- **Supersedes / Superseded by:** Supersedes DEC-014's Pause/Play control decision (the control is removed); retains DEC-014's other decisions.
- **Open questions or follow-up:** Client confirmation of testimonials and verified ratings; visual browser verification of the dark review cards, the accordion motion, and the icon chips at 375 / 768 / 1024 / 1440; decide whether a visible marquee pause control is required for WCAG 2.2.2.

### DEC-016 — SEO technical foundation: domain, canonicals, sitemap, structured data

- **ID:** DEC-016
- **Title:** SEO technical foundation: domain, canonicals, sitemap, structured data
- **Status:** Accepted
- **Date:** 2026-09-16
- **Context:** REQ-SEO-008/009/010/011 require canonical URLs, an XML sitemap, robots.txt and Schema.org JSON-LD; REQ-SEO-003/004/018 require unique metadata and Search Console readiness; REQ-SEO-012 (Should) requires Open Graph/social metadata. DEC-001 deliberately deferred `site`, the sitemap integration and canonicals until the production domain was confirmed, so the repository had unique titles/descriptions and a `robots.txt` but no canonicals, no sitemap, no JSON-LD, and no Open Graph URL/locale/image. The client confirmed the production domain `melbournephotoboothhire.com.au` and asked for the SEO foundation to be completed and for deployment via Vercel + Namecheap.
- **Decision:**
  1. **Domain.** `astro.config.mjs` sets `site: "https://melbournephotoboothhire.com.au"` as the single source for canonical, Open Graph and sitemap URLs. `trailingSlash: "never"` keeps canonicals, internal links and the sitemap consistent with Vercel's default no-trailing-slash behaviour (the sitemap integration reads the same setting).
  2. **Sitemap.** Add the selected `@astrojs/sitemap` integration; the build emits `/sitemap-index.xml` + `/sitemap-0.xml` (404 excluded), and `public/robots.txt` points to the index and disallows `/admin/` and `/api/`.
  3. **Metadata.** `BaseLayout` now emits a normalised self-referencing canonical, `robots` (`index, follow, max-image-preview:large`; the 404 page uses `noindex, follow`), `og:url`, `og:locale` (`en_AU`), `og:image`/`twitter:image` (defaulting to the current hero image placeholder, overridable per page), `twitter:card`, `twitter:title`/`twitter:description`, and a `google-site-verification` meta driven by an optional `PUBLIC_GOOGLE_SITE_VERIFICATION` environment value. Page titles/descriptions were rewritten keyword-first while staying factual.
  4. **Structured data.** New `src/components/StructuredData.astro` renders JSON-LD (with `<` escaped). `BaseLayout` emits a site graph of `Organization` + `WebSite` + `WebPage` (brand, production URL, Melbourne `areaServed`, page title/description) and accepts additional per-page nodes for later confirmed content.
  5. **Gated schema.** `LocalBusiness`/NAP enrichment, `FAQPage` (REQ-FAQ-005 forbids placeholder Q&A) and `Review`/`AggregateRating` (REQ-REV-007 forbids unverified ratings) are deliberately **not** emitted; they are added only when the client confirms those facts.
- **Alternatives considered:** Waiting until Phase 6 deployment to add `site`/sitemap/canonicals — rejected; the domain is confirmed and the client asked for the SEO foundation now. HTML meta-tag-only Search Console verification — rejected in favour of a config-only env value plus the domain-property DNS option documented in `docs/DEPLOYMENT.md`. Baking placeholder business data (address, phone, price, socials) into structured data — rejected (invented facts per `AGENTS.md`; `docs/DEPLOYMENT.md` Section 14). Adding `@astrojs/sitemap` is not a new technology decision; it is a selected stack item (`docs/TECH-STACK.md` Section 18).
- **Rationale:** Completes the must-have technical SEO surface (canonical, sitemap, robots, structured data, social metadata, Search Console readiness) inside the existing Astro-first architecture, with no new runtime dependency beyond the already-selected sitemap integration, and keeps unconfirmed business facts out of structured data.
- **Consequences:** Canonical, sitemap and Open Graph URLs now depend on the confirmed domain; `npm run build` emits the sitemap files; social platforms and Search Console read the production domain. All page-level content, imagery and the default social image remain **Confirmation Required** placeholders, so schema enrichment and any public launch still depend on client-approved content (DEC-012).
- **Related documents:** `docs/REQUIREMENTS.md` (Section 13), `docs/ARCHITECTURE.md` (Section 18), `docs/TECH-STACK.md` (Section 18), `docs/DEPLOYMENT.md` (Sections 5, 12–15), `docs/DECISIONS.md` (DEC-001).
- **Supersedes / Superseded by:** Clarifies DEC-001's deferral of `site`/sitemap/canonicals; does not supersede DEC-001.
- **Open questions or follow-up:** Client confirmation of NAP/contact details, social profiles and the Google Business Profile review URL (enables `LocalBusiness`, `sameAs` and the review CTA); confirmed FAQ/testimonial content (enables `FAQPage`/`Review`); client-approved imagery to replace the placeholder social image; Search Console verification performed at deployment.

### DEC-017 — CMS frontend: Astro admin routes with local mock store

- **ID:** DEC-017
- **Title:** CMS frontend: Astro admin routes with local mock store
- **Status:** Accepted
- **Date:** 2026-09-22
- **Context:** The task requires a frontend-only CMS that mirrors the public website content, with no backend, database, auth, or Supabase. Docs leave the admin UI composition, exact modules, and routing open (REQ-CMS-012, REQ-CON-002), while deciding `/admin/` route exclusion, token-backed CSS (DEC-013), RHF + Zod forms, and the `ContentSource` public seam (DEC-003). Per-page SEO fields are task-required but modeled nowhere in the docs.
- **Decision:**
  1. **Routes.** Astro multi-route admin under `/admin/` (dashboard at `/admin`, one route per section). Real URLs suit the documented one-content-area-at-a-time UX and future server-side auth. Admin routes are excluded from the sitemap via a filter in `astro.config.mjs`, disallowed in `public/robots.txt`, and carry `noindex, nofollow`.
  2. **Data layer.** New `src/lib/cms/` module: page-organized `CmsContent` model reusing public entity types, per-section Zod schemas, and a `CmsRepository` interface (`load`/`saveSection`/`resetSection`) with a localStorage-backed mock. Seed values mirror rendered public content verbatim; the public site is untouched and does not read this model yet. Per-page `seoTitle`/`seoDescription`/`ogImage` live in the CMS model only.
  3. **Editing UX.** React Hook Form + the shared `zodResolver` per section, repeatable editors with add/duplicate/remove/up-down reorder, dirty tracking with a leave guard, per-section save/discard/reset, and localStorage persistence. A standalone sign-in page at `/admin/login` is routed and styled for the future auth flow; with no backend it never fakes a signed-in state, explaining that sign-in is not connected and linking to the dashboard. `/admin` remains directly reachable until real auth gates it server-side in Phase 3.
  4. **Scope.** Dashboard (inquiry summary cards, latest inquiries, content-freshness table), Home, Services, Packages, Gallery, About, FAQ, Contact, Site Settings, and a read-only Inquiries list at `/admin/inquiries` backed by a mock `AdminInquirySource` shaped like the future backend API. Testimonials live under Home (their only render surface). Privacy/terms stay code-managed. Nav labels and enquiry-form internals stay code.
- **Alternatives considered:** Single React SPA shell at `/admin` — rejected; contradicts the Astro-first direction and complicates future route-level auth for no proportional gain. Wiring public pages to the CMS store now — rejected; the task forbids changing public-page content and wiring is the documented Phase 4 job. Extending the public `ContentSource` seam with writes — rejected; the seam is the public read boundary and callers must never change.
- **Rationale:** Smallest architecture satisfying the frontend-only CMS scope inside existing conventions, with the repository interface shaped like the future backend API so Phase 3/4 replaces the store without touching editors.
- **Consequences:** `src/pages/admin/*`, `src/components/admin/*`, `src/lib/cms/*` and `src/styles/admin.css` are new; `astro.config.mjs` gains the sitemap filter. Saves persist per-browser only. Provisional content is flagged on the dashboard, not in the model.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-CMS-001..013, REQ-CON-001..005), `docs/ROADMAP.md` (Phases 2-4), `docs/ARCHITECTURE.md` (Astro-first, ContentSource seam), `docs/UI-UX.md` (admin flows), `docs/DESIGN-SYSTEM.md` (Section 26 admin system), `docs/DATA-MODEL.md` (CMS modules Confirmation Required).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Supabase adapter replacing the mock repository and inquiry source (Phase 3), including server-side auth gating `/admin` behind the existing `/admin/login` flow; wiring confirmed content into public rendering per surface (Phase 4); client confirmation of prices, testimonials, imagery, review/Messenger links and socials.

### DEC-018 — CMS split: page CMS vs item modules, highlights, uploads, echo

- **ID:** DEC-018
- **Title:** CMS split: page-level CMS vs dedicated item modules with highlights, file uploads and a public echo
- **Status:** Accepted
- **Date:** 2026-09-23
- **Context:** The frontend-only CMS stored reusable Services/Packages/Gallery/FAQ items inside page sections, images were remote URL strings, inquiries were read-only, and saved admin state never reached public pages. The task requires dedicated modules with CRUD + Highlight On/Off, real file uploads, package badges (Basic/Most Popular/Best Value/custom), inquiry detail/response/delete, and homepage sections driven by highlighted module items — still with no backend.
- **Decision:**
  1. **Data split.** `CmsContent.pages` holds page-level copy only; `CmsContent.modules` holds the four item collections with `highlight` flags, package `badgeType`/`customBadge`, and file-backed `CmsImage` values. All current content is seeded into modules (every item highlight ON, badge strings mapped) so the seeded render matches the public site. The public seam builds `SiteContent` from the modules (`cmsSource`), so modules are the source of truth at build as well as in the admin.
  2. **Uploads without a backend.** New `src/lib/cms/images.ts`: IndexedDB blob store (PNG/JPEG/WebP, 2 MB cap), preview via object URLs, replace/remove, and garbage collection against the previous saved section. Zero new dependencies.
  3. **Public echo.** A single `CmsEcho` island on the five module-consuming public pages applies saved admin state after first paint (highlight visibility, badge text + Most-Popular featured treatment, uploaded image sources). SSR renders the build-time snapshot, so crawlable content is preserved; the echo is idempotent when nothing was saved. Homepage sections render highlighted module items (services, packages, gallery showcase, first-4 FAQs).
  4. **Inquiries.** Clickable rows open a detail view (full record), Respond to Email uses the Gmail compose deep link with the sender prefilled, Delete runs a confirmation step and updates the list in place; deletions persist per browser.
  5. **Navigation.** Sidebar groups exactly as specified: Website CMS (Homepage, Services Page, Packages, Gallery, About, FAQ, Contact) and Modules (Services, Packages, Gallery, FAQs); module routes live under `/admin/modules/*`.
- **Alternatives considered:** Server-rendered wiring of admin state into public pages — rejected; no backend exists and the site builds statically, so per-browser echo is the truthful minimum. Blob URLs in localStorage instead of IndexedDB — rejected; quota too small for real image files. A second homepage copy of module items — rejected; the requirement forbids it and the echo reads the modules directly.
- **Rationale:** Smallest architecture that satisfies the module/highlight/upload/badge/inquiry requirements inside the established conventions, with every interface (repository, image store, inquiry source) shaped like its future backend API.
- **Consequences:** Admin state (edits, uploads, deletions) persists per browser only; uploaded and edited content appears on public pages in the editing browser until the Phase 3 backend. Seed badge labels normalize to canonical display text ("Most Popular", "Best Value").
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-CMS, REQ-CON), `docs/ROADMAP.md` (Phases 2-4), `docs/ARCHITECTURE.md` (Astro-first), `docs/DATA-MODEL.md`, DEC-017 (superseded in part).
- **Supersedes / Superseded by:** Partially supersedes DEC-017 (standalone-CMS data model, read-only inquiries, URL-based images).
- **Open questions or follow-up:** Supabase adapter (Phase 3) for content, images, inquiries and auth; client confirmation of all provisional content.

### DEC-019 — Modules list-and-detail UX plus seed/schema save-blocker fixes

- **ID:** DEC-019
- **Title:** Consistent list/detail/add/edit UX for the four item modules, with two pre-existing save blockers fixed
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** The four item modules (Services, Packages, Gallery, FAQs) used an all-items-expanded bulk editor with one shared save bar. The task requires a consistent list-and-detail pattern per module: list with Add button at top, clickable rows opening a read-only detail with Edit/Delete, per-item create/edit forms with real file uploads, and confirmed deletes, while preserving Highlight flags, package badges (Most Popular featured treatment), homepage echo behavior and the separate inquiries area. Switching to per-item saves exposed two pre-existing defects that made saving seeded items impossible: (1) the services seed built `image.src` from whole image objects instead of their URL strings (a `??`/`?.` precedence mistake hidden by an `as` cast), which also rendered `src="[object Object]"` on public pages; (2) the packages schema required non-empty `customBadge` for every item while the seed stores `""` for non-custom badges and the form only shows the field for custom badges.
- **Decision:**
  1. **UX.** Each module editor is a state machine inside its existing `/admin/modules/*` island (same approach as the inquiries view, no new routes): list table with title plus Highlight state and the specified Add label (Add Service, Add Package, Add Gallery, Add FAQ) at the top; clickable keyboard-accessible rows opening a read-only detail (full fields, image preview, Highlight status, resolved badge text for packages) with Edit and Delete actions; create/edit forms reusing the existing field primitives and file-upload control with single-item Zod validation; delete guarded by `window.confirm` and a last-item guard on Services/Packages (the collections require at least one). Move/duplicate/reorder and whole-module reset were dropped as unrequired by the task. A small shared `ModuleCrud` helper (list hook, highlight pill, detail rows, image preview) keeps the four modules consistent.
  2. **Seed fix.** The services seed now reads `?.src` on each image branch, so `image.src` is always a URL string; the masking `as` cast was removed.
  3. **Schema fix.** Package `customBadge` is a plain capped string, required only when `badgeType` is `custom` via the existing `superRefine` (message and error path unchanged), matching the conditional form field and the seeded `""` values.
- **Alternatives considered:** Nested Astro routes per item (`/modules/services/[id]`, `/new`, `/edit`) — rejected; more files and param plumbing for no user benefit in a frontend-only admin, and it would break the preserved nav context. Normalizing blank `customBadge` values at save time instead of fixing the schema — rejected; it would write invented data to satisfy an over-strict rule whose real intent is already encoded in the `superRefine`.
- **Rationale:** Smallest change meeting the specified interaction pattern inside established conventions (no new dependencies, token CSS only, existing repository/image/validation seams untouched in shape).
- **Consequences:** The bulk `useModuleEditor` hook is removed (page editors keep using their own hook and shared form components). Per-item saves persist whole sections through the existing repository, so blob garbage collection and the public echo keep working. All 23 seeded module items now pass their element schemas, and public service imagery renders real URLs again.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-CMS, REQ-CON), `docs/ROADMAP.md` (Phase 2), `docs/ARCHITECTURE.md` (Astro-first, admin islands), `docs/DATA-MODEL.md`, DEC-018.
- **Supersedes / Superseded by:** Extends DEC-018 (module editors interaction pattern only; data model unchanged).
- **Open questions or follow-up:** Supabase adapter (Phase 3); client confirmation of all provisional content; real-browser pass of the new CRUD flows at mobile/desktop widths.

### DEC-020 — Required service badges with Most Popular highlight

- **ID:** DEC-020
- **Title:** Service badges become required dropdown badges with a Most Popular featured treatment
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** Service badges were optional free text, so a service could render with no badge and there was no way to mark a headliner service. The requirement is a required badge per service (Basic, Most Popular, Best Value, or custom text) with the Most Popular service rendering a distinct highlighted card on public pages. Packages already implement exactly this badge model with a Most Popular featured treatment.
- **Decision:**
  1. **Model.** `ServiceItem.badge?: string` becomes required `badgeType` (`basic` | `most-popular` | `best-value` | `custom`, no bare option) plus `customBadge`, mirroring the packages model, with a `serviceBadgeText()` display resolver. The public `Service` contract gains `featured` (true only for Most Popular), resolved in `cmsSource` alongside the badge text.
  2. **Seed.** Existing mock labels are preserved as custom badges ("Most booked", "Fan favourite"); the one badgeless service (360 Video Booth) seeds as Basic.
  3. **Saved data.** Pre-change per-browser saves are migrated on load in the repository (text becomes a custom badge, missing text becomes Basic); nothing is discarded.
  4. **Admin.** The services form uses a required badge dropdown with a conditional custom-text field (same options and guard messages as packages); new services default to Basic. List and detail show the resolved badge text and the featured-card state.
  5. **Public.** The homepage passes `featured` into the existing service `Card`, reusing the packages Most Popular treatment verbatim (featured dark card, star, champagne hairline; no new CSS). Services-page sections gain a `service--featured` class whose badge pill reuses the featured champagne fill. `CmsEcho` resolves service badge/featured from `badgeType` and applies them to homepage cards and services-page pills client-side.
- **Alternatives considered:** A service-only badge vocabulary distinct from packages — rejected; two parallel badge systems for no user benefit. A bespoke highlight style for services instead of reusing the packages treatment — rejected per the confirmed requirement to reuse it.
- **Rationale:** Smallest change satisfying the requirement by extending the proven packages pattern; no new dependencies, routes, or design tokens.
- **Consequences:** Services always render a badge on public pages. Setting a service to Most Popular highlights its homepage card and its services-page section at build and, after an admin save, via the echo.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-CMS, REQ-CON), `docs/ARCHITECTURE.md` (Astro-first, admin islands), `docs/DATA-MODEL.md`, DEC-018, DEC-019.
- **Supersedes / Superseded by:** Extends DEC-018/DEC-019 (services badge shape only).
- **Open questions or follow-up:** Supabase adapter (Phase 3); client confirmation of all provisional content including badge assignments.

### DEC-021 — Dedicated SEO module with per-page metadata

- **ID:** DEC-021
- **Title:** SEO leaves Website CMS for a dedicated module editing per-page metadata
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** Every Website CMS page form carried an SEO group editing `seoTitle`/`seoDescription`/`ogImage`, but no public page consumed that data (pages render hardcoded head values), so saved SEO edits never reached the site and SEO concerns were mixed into content forms. The requirement is a dedicated top-level SEO module covering all indexable pages with per-page titles, descriptions, keywords, canonicals, OG/Twitter metadata, index/follow controls, upload-backed imagery, a search preview and character guidance, reusing the existing head architecture.
- **Decision:**
  1. **Store.** The existing per-page `PageMeta` is extended with planning-only `keywords` (never rendered, no `meta keywords` tag), optional `canonicalUrl` override, `ogTitle`/`ogDescription` overrides and `noindex`/`nofollow` flags, all defaulted so older saves validate unchanged. Privacy/Terms gain SEO-only `seo-privacy`/`seo-terms` sections seeded from their current head values. The 404 stays code-managed `noindex` and outside the module.
  2. **Admin.** New top-level SEO sidebar group with `/admin/seo`, following the module list/detail pattern: page list (path, title, indexing state) opening a per-page form with SERP preview and non-blocking character counts (title 50-60, description 150-160). OG/Twitter images reuse the upload control; Twitter cards mirror OG values and OG URL/type stay derived, shown as read-only notes. The `SeoGroup` is removed from all Website CMS forms (and deleted) so SEO is edited in exactly one place.
  3. **Public.** `BaseLayout` gains optional `canonicalUrl`, `nofollow`, `ogTitle`, `ogDescription` and `ogImageAlt` props; robots is fully derived from the toggles with existing strings preserved. All nine pages resolve their SEO through a `getPageSeo` helper with the current hardcoded strings as fallbacks, so build output is unchanged until an admin saves.
- **Alternatives considered:** A parallel SEO-only store section per page — rejected; it would duplicate the existing `PageMeta` data and need migration. Separate Twitter title/description fields — rejected; the architecture derives them and duplication invites divergence. Editable OG type/locale — rejected; fixed by the implementation.
- **Rationale:** Smallest change that makes saved SEO edits reach public pages inside the established seams (repository sections, upload store, head layout), with zero migration and byte-identical output until first save.
- **Consequences:** Uploaded OG images resolve at build only via remote `src` until the Phase 3 backend serves stored blobs to SSR. Sitemap, robots.txt, JSON-LD and page content are untouched.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-SEO), `docs/ARCHITECTURE.md` (Astro-first, admin islands), `docs/DATA-MODEL.md`, DEC-016 (SEO foundation), DEC-018.
- **Supersedes / Superseded by:** — (extends DEC-016/DEC-018 interaction only).
- **Open questions or follow-up:** Supabase adapter (Phase 3), including server-side OG image resolution; client confirmation of all provisional SEO content.

### DEC-022 — SweetAlert2 as the standard admin alert system

- **ID:** DEC-022
- **Title:** Centralized SweetAlert2 modals replace browser-native dialogs across the admin
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** Admin destructive actions used `window.confirm` in sixteen places (item deletes, sub-item removes, image removal had none, discard/reset) with inconsistent wording, while operational results used inline notices. The requirement is one consistent modal system with explicit delete confirmations, success feedback, human-readable errors and no native dialogs.
- **Decision:**
  1. **Dependency.** `sweetalert2` added via npm (single allowed addition). A single `src/components/admin/alerts.ts` helper owns all configurations: destructive warning confirms (focus starts on Cancel), discard/reset confirms, auto-dismissing centered success modals and error modals. A shared base guarantees `position: "center"` with the backdrop enabled for every dialog, rendering above all admin layers. SweetAlert2 loads lazily per call, code-split into its own chunk, so islands stay SSR-safe. Buttons reuse the admin `ad-button` classes plus one destructive variant; the popup follows the admin type scale.
  2. **Confirmations** for deletes, sub-item removes, image removal, unsaved-changes discard and section reset. No pre-confirmation before routine create/save (reversible, re-editable content) and none for navigation or harmless interactions.
  3. **Feedback split.** Operational outcomes (save/create/delete success and failure) go through SweetAlert2 toasts and error modals; form-validation summaries stay inline and untouched. Error modals carry human-readable text only, never raw errors. The existing `beforeunload` leave guard is preserved unchanged.
- **Alternatives considered:** Confirm-before-every-save — rejected as blind over-confirmation against the spec's own restraint rule. One global toast container component — rejected; the helper covers it with less new UI.
- **Rationale:** Smallest consistent implementation inside existing seams; zero changes to validation, routing, data contracts or public pages.
- **Consequences:** No `window.confirm`/`alert` remains in admin code. Centered success modals replace the operational success notices; validation notices are unchanged.
- **Related documents:** `docs/ARCHITECTURE.md` (admin islands), `docs/UI-UX.md`, DEC-018/DEC-019 (affected flows).
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Supabase adapter (Phase 3); real-browser pass of the new dialogs.

### DEC-023 — Event Types module as the contact-form dropdown source

- **ID:** DEC-023
- **Title:** Dedicated Event Types module drives the inquiry form dropdown
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** Event type options lived in three unconnected places: a hardcoded `EVENT_TYPES` constant feeding the contact dropdown, a `home.eventTypes` list edited in the Homepage CMS form but never rendered anywhere, and a separate plural mock list rendering the homepage occasion chips. The requirement is one managed module as the dropdown source of truth with CRUD, ordering, and no hardcoded frontend list.
- **Decision:**
  1. **Module.** New `mod-event-types` collection of `{id, label}` items with the established list/detail/add/edit pattern, SweetAlert2 confirms and toasts, plus Up/Down row buttons that persist array order immediately (array order is the dropdown order; no drag-and-drop, no numeric order field).
  2. **Seed.** The eight documented dropdown values are preserved verbatim in order; the homepage chips keep their existing plural mock list untouched.
  3. **Dead code removed.** The `EVENT_TYPES` constant and the never-rendered `home.eventTypes` field (type, schema, seed, Homepage editor panel) are deleted; the editor keeps the event-types heading group. The dashboard summary counts the module instead.
  4. **Public.** `getEventTypes()` exposes the build-time labels; the contact page passes them into the inquiry island (server-rendered options), which refreshes live from saved module state in the editing browser. Submission validation (`eventType` optional string) is unchanged.
- **Alternatives considered:** Driving the homepage chips from the same module — rejected; it would visibly rewrite chip labels and exceeds the requirement. A numeric order field instead of move buttons — rejected; buttons match the existing StringList/ItemCard precedent and need no tiebreak rules.
- **Rationale:** Smallest change giving one source of truth inside the established module, repository, echo and dialog patterns.
- **Consequences:** An empty module degrades the dropdown to its "Select…" placeholder only. Homepage chips remain mock-driven until separately addressed.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-INQ-008..010), `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md`, DEC-018/DEC-019/DEC-022.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Supabase adapter (Phase 3); client confirmation of the dropdown values; real-browser pass of the module CRUD and dropdown echo.

### DEC-024 — Supabase backend foundation on free-tier limits + hybrid output

- **ID:** DEC-024
- **Title:** Minimal Supabase + Vercel hybrid foundation sized for free plans
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** The admin CMS is per-browser only (localStorage `mph-cms-v2`, IndexedDB blobs, mock inquiries) and the Astro build is fully static, so there is no production persistence, auth, or server endpoint. The operator runs Vercel Hobby and Supabase free, which cap function invocations, database size (500 MB), storage (1 GB) and idle projects. The requirement is a real backend without outgrowing those limits or rewriting working pages.
- **Decision:**
  1. **Dependencies.** `@supabase/supabase-js` + `@supabase/ssr` (session handling) and `@astrojs/vercel` v11 (matches Astro 7) are the only additions. No Express/second backend, no realtime, no codegen tooling.
  2. **Hybrid output.** The Vercel adapter with Astro 7 static-first behavior; every existing page stays prerendered/static and only future `src/pages/api/*` routes run as serverless functions, keeping Hobby invocations at zero until the inquiry endpoint lands.
  3. **Credential split.** `src/lib/supabase/client.ts` (anon key, browser-safe singleton) vs `src/lib/supabase/server.ts` (service-role, server-only). Secrets live in `.env`/Vercel settings, documented in `.env.example`; the service-role key never enters the browser bundle.
  4. **Lean schema.** `supabase/schema.sql` mirrors `cms/types.ts` exactly (services, packages, gallery_items, faqs, event_types, page_contents JSONB, page_seo, inquiries minimal, admin_users allow-list) with one `cms-media` public bucket; pgcrypto only, highlight/order/recency indexes, 2 MB upload cap retained.
  5. **Security.** `supabase/rls.sql` enables RLS everywhere: anon reads highlighted items/page copy/SEO/event types and inserts inquiries only; authenticated admins via `is_admin()` do all CRUD. Storage policies mirror this. RLS is never disabled.
  6. **Seed.** `supabase/seed.sql` upserts the current provisional seed verbatim (slugs as idempotency keys) so the first backed render matches the live site; page copy/SEO shells stay empty until Phase 7/11 so hardcoded fallbacks keep rendering.
- **Alternatives considered:** Full server output — rejected; it would run every page as a function on Hobby for no benefit. Separate Node backend — rejected per architecture; Astro endpoints already cover the one privileged operation (inquiry insert + delivery).
- **Rationale:** Smallest production backend that preserves the ModuleCrud UX, CmsEcho crawlability, SweetAlert2 feedback and validation caps while fitting free-tier quotas.
- **Consequences:** Requires a Supabase project, SQL runs (schema, rls, storage, seed) and one `admin_users` row before auth/CRUD phases proceed. Public pages and admin UI are untouched until wired phase by phase.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md`, `docs/API.md`, `docs/SECURITY.md`, `docs/TECH-STACK.md`, DEC-017/DEC-018/DEC-023.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Supabase project provisioning; first admin allow-list insert; client confirmation of provisional seed copy; real-browser pass after wiring.

### DEC-025 — Middleware admin guard with server-rendered admin pages

- **ID:** DEC-025
- **Title:** Supabase Auth cookie sessions with middleware route guard and sign-out
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** `/admin/login` validated input but created no session, and every admin page was static HTML reachable without sign-in. Static pages bypass middleware on Vercel, and browser localStorage sessions are invisible to the server, so a guard needs both cookie sessions and server-rendered admin pages.
- **Decision:**
  1. **Cookie sessions.** The browser client uses `@supabase/ssr` `createBrowserClient` (cookies, not localStorage) so `src/middleware.ts` can read the session server-side. No custom password storage; Supabase Auth only.
  2. **Middleware guard.** All `/admin/*` except `/admin/login` require a session whose user id is in `public.admin_users`; otherwise redirect to `/admin/login` (non-allow-listed sessions are signed out). With env vars absent, the guard passes through to preserve pre-provisioning local behavior.
  3. **Server-rendered admin.** The 16 protected admin pages set `prerender = false` so the guard executes on Vercel; the 9 public pages and `/admin/login` stay prerendered/static. Admin traffic is one operator, negligible on Hobby.
  4. **Login/logout UX.** `LoginForm` signs in via `signInWithPassword` with loading state, plain-language error mapping and redirect-on-existing-session; the unconnected fallback remains when env is absent. A sidebar `SignOutButton` clears cookies and returns to login. Validation summaries stay inline per DEC-022.
- **Alternatives considered:** Client-side guard island only — rejected; static HTML would still serve and route hiding is not authorization. Full-server output — rejected; public pages gain nothing from functions on Hobby.
- **Rationale:** Smallest server-enforced auth inside the existing shell, login UI and RLS model; RLS remains the data backstop even if a page were ever cached.
- **Consequences:** Admin pages cost one function invocation per view (one operator). CMS data wiring (Phases 5+) reuses the same cookie session.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `docs/TECH-STACK.md`, DEC-017/DEC-022/DEC-024.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Real-browser login/logout/session-expiry pass; Vercel env vars for preview/production.

### DEC-026 — Inquiry endpoint: store-first receipt with gated integrations

- **ID:** DEC-026
- **Title:** POST /api/inquiries stores durably, verifies when configured, forwards best-effort
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** The contact form needs a working submission path before Turnstile and EmailJS credentials exist. The alternatives are a dead form (503 until keys land) or a dishonest success. Meanwhile the inquiries table with an admin-visible list makes a stored record a genuine receipt.
- **Decision:**
  1. **Store-first.** The endpoint server-validates with the shared Zod schema, inserts via the service-role client (anon can never read the table), and answers success on durable storage. The admin list at `/admin/inquiries` shows every receipt with the existing Gmail-compose response action.
  2. **Turnstile verifies when configured.** With `TURNSTILE_SECRET_KEY` set, missing/invalid tokens are rejected (400). Without it, submissions are accepted and this gap is explicit here, not silent: anonymous insert is minimal-field, rate abuse is bounded by table size/free-tier monitoring, and keys should be added promptly.
  3. **EmailJS forwards best-effort.** With `EMAILJS_*` set, the endpoint forwards after storing; delivery failure is server-logged only and never fails the receipt, because nothing is lost (the admin list holds it).
  4. **Fail-safe otherwise.** Unreadable payloads and validation failures answer 400 with plain messages; a missing service-role key or DB failure answers 503 with a contact-directly fallback. No raw errors reach visitors; input is preserved on failure; the submit button disables while sending.
- **Alternatives considered:** Dead-until-configured 503 — rejected; it withholds working functionality (storage + admin visibility) for want of the email nicety. Success-only-on-email-delivery — rejected while keys are absent; adopted automatically once forwarding succeeds consistently.
- **Rationale:** Smallest honest working system: real receipt today, stricter spam posture and automatic Gmail delivery the moment keys land, no code changes needed then.
- **Consequences:** Requires `SUPABASE_SERVICE_ROLE_KEY` at runtime (server only). Until Turnstile/EmailJS keys exist, spam filtering and Gmail auto-delivery are pending — tracked explicitly in the final report, not silently dropped.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/SECURITY.md`, DEC-024.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Turnstile + EmailJS key provisioning; live submit/delete round-trip in a browser; Vercel runtime env vars.

### DEC-027 — Publish-on-demand via guarded Deploy Hook trigger

- **ID:** DEC-027
- **Title:** Sidebar Publish button triggers a production rebuild; no auto-rebuilds
- **Status:** Superseded by DEC-028
- **Date:** 2026-09-24
- **Context:** Public pages are prerendered static HTML, so saved CMS edits sit in the database invisible until a rebuild, and nothing triggers one. An earlier incident (edits made in an unconfigured admin with silent local-only saves) showed the UI must also state its backend mode out loud.
- **Decision:**
  1. **Explicit Publish.** A sidebar `PublishButton` posts to `POST /api/publish`, which re-verifies the admin session + `admin_users` allow-list server-side and then fires a Vercel Deploy Hook. No automatic rebuild on save (protects Hobby build minutes from half-finished drafts); one deployment per deliberate click.
  2. **Hook URL stays server-side.** `VERCEL_DEPLOY_HOOK_URL` has no `PUBLIC_` prefix and never enters the browser bundle; exposing it client-side would let anyone burn build minutes. The endpoint answers plain-language 401/403/503 on auth or configuration failures.
  3. **Backend-state banner.** The admin shell renders a warning banner whenever the Supabase env is absent (local-only mode), since islands otherwise degrade to browser storage with success feedback. This closes the exact silent trap from the incident.
  4. **Loud builds.** The public loaders log `live Supabase snapshot` vs `seed fallback (+reason)` so deploy logs always show which source rendered.
- **Alternatives considered:** Per-request SSR for public pages — rejected; burns Hobby invocations on every uncached view for content that changes infrequently. DB-webhook auto-redeploy — rejected; fires on drafts and needs secrets in the database. Browser-side hook call — rejected on security grounds.
- **Rationale:** Smallest change making the existing sidebar copy ("Changes go live after saving and publishing") true while keeping static SEO, performance, and free-tier costs.
- **Consequences:** Requires creating a Vercel Deploy Hook and setting `VERCEL_DEPLOY_HOOK_URL` (server env). Publishing takes one build duration to appear publicly.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY.md`, DEC-024/DEC-025.
- **Supersedes / Superseded by:** Superseded by DEC-028 (operator rejected hook/git-based publishing; server rendering removes the need).
- **Open questions or follow-up:** Deploy Hook provisioning; live publish round-trip; the open asset-layout incident (Phase 18) is unrelated to this flow.

### DEC-028 — Server-rendered public pages with edge SWR, no rebuilds

- **ID:** DEC-028
- **Title:** Public pages read live Supabase data per request with 60s edge caching
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** The operator works in the localhost admin against the production database and expects saves to reach the live site without redeploys, deploy hooks, or git involvement. Prerendered static pages fundamentally cannot do that.
- **Decision:**
  1. **Server-render the 9 public pages** (`prerender = false`); the existing live-first loaders run per request with seed fallback unchanged. Admin, login and API routes were already server-side.
  2. **Edge SWR caching.** One helper sets `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` on public responses; admin/API stay `no-store`. Visitors get fast cached HTML; edits surface within about a minute. Function runs happen only on cache miss/revalidation, negligible on Hobby.
  3. **Publish flow deleted.** The Deploy Hook endpoint, sidebar button, hook env docs and hook provisioning steps are removed (DEC-027 superseded). The sidebar note now states the minute-scale freshness; the backend-state banner stays as the local-only tripwire.
  4. **Sitemap lists public URLs explicitly** (`customPages`), since the sitemap integration only auto-discovers prerendered routes. Admin/API stay excluded; robots unchanged.
- **Alternatives considered:** Keeping static + hook publishing — rejected by the operator (no hooks/git wanted). Per-request SSR without CDN caching — rejected; wastes Hobby invocations for zero user benefit.
- **Rationale:** One mechanism for freshness with no operator rituals, no extra services, and full SSR HTML for SEO. Localhost saves flow to the live site through the shared database alone.
- **Consequences:** Public pages cost function runs on cache miss/revalidation (one operator-scale site: negligible). First view after deploy is server-rendered, not prebuilt.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, DEC-024/DEC-028 notes in prior reports.
- **Supersedes / Superseded by:** Supersedes DEC-027.
- **Open questions or follow-up:** Live save-to-public round-trip timing check; the open asset-layout incident (Phase 18) still needs its evidence.

### DEC-029 — Single-backend simplification: generated types, no local mode

- **ID:** DEC-029
- **Title:** Delete the local fallback layer; generate DB types; add a health endpoint
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** The integration carried two backends everywhere (14 configured/unconfigured branches, localStorage + IndexedDB alongside Supabase, hand-written DB types that failed compilation three times). The "edits not showing" incident was caused directly by silent local-only saves. Separately, RLS verification exposed a subtle PostgREST behavior worth recording (see consequences).
- **Decision:**
  1. **One backend.** Deleted `lib/cms/repository.ts`, `lib/cms/images.ts` and the mock inquiry source. Admin paths throw "CMS backend is not connected" without env instead of succeeding into browser storage. Seeds remain solely as the public build-time fallback.
  2. **Generated types.** `lib/supabase/database.types.ts` is produced by `supabase gen types` (command in the file header); hand edits there are forbidden. This deletes the `never[]` upsert saga class permanently.
  3. **Kept seams.** `createId`/`slugId` moved to `lib/cms/ids.ts`; `collectImageKeys` moved into `storage.ts`; `SectionMeta` now lives in `supabase/pages.ts`. Dashboard and inquiries read live data with error states.
  4. **Health endpoint.** Public `GET /api/health` reports `{ ok, source: live|seed, counts, storageReachable }` from anon-readable facts only, so the next "is it live data?" question takes 10 seconds.
- **Alternatives considered:** Keeping local mode as offline backup — rejected by the operator; it was the incident. A custom backend for public reads — rejected; anon RLS already scopes correctly.
- **Rationale:** Every past incident traced to duality (two truths, silent fallback, hand-rolled types). Fewer concepts, louder failures.
- **Consequences:** Local dev hard-requires `.env`; the PAT used for verification and codegen must be revoked after use. Verified live with a temporary project token: anon reads highlighted-only, anon module writes denied (401), anon inquiry insert works with `return=minimal` (201), service paths work, storage anon-upload denied (403) with working service upload/delete, zero orphan files, database left pristine. Recorded PostgREST subtlety: anon INSERT with `return=representation` fails (401) because anon cannot SELECT the new row back — inserts must use `return=minimal`; the inquiry endpoint is unaffected (service client).
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `docs/DATA-MODEL.md`, DEC-024.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Revoke the verification token; browser round-trips; the VSCode terminal error text and asset-layout evidence are still outstanding.

### DEC-030 — Content-completeness: eyebrow fix, settings, chips, legal blobs

- **ID:** DEC-030
- **Title:** Every public word is CMS-editable except an explicit static list
- **Status:** Accepted
- **Date:** 2026-09-24
- **Context:** Audit found the hero eyebrow saved but never rendered (missing prop passthrough), the settings admin surface rendered nowhere, homepage chips bypassed the Event-Types module, and privacy/terms bodies had no CMS home at all.
- **Decision:**
  1. **Hero eyebrow** passed from the home blob (one-line fix; the field was already editable and stored).
  2. **Site chrome from the settings blob**: brand, service-area line, review URL, footer CTA and messenger URL render from Site Settings with previous-value fallbacks; `socials` stays unwired (no footer UI exists for it — adding social icons is new UI scope, not a wiring fix).
  3. **Chips from the Event-Types module**, rendered verbatim (single source with the contact dropdown); icons resolve exact-then-plural label before the sparkles fallback, so current labels keep their glyphs.
  4. **Legal blobs**: `privacy`/`terms` keys in `page_contents` (check constraint migrated live and verified) holding header/intro/sections of paragraph/list blocks, transcribed verbatim; new Legal list/detail editor reusing established primitives; public pages render blobs with seed-shape fallback.
  5. **Deliberately static**: form labels/buttons/validation, per-card CTA labels, jump pills, aria-labels, SEO fallbacks, nav labels — functional/UI copy, excluded from CMS scope by choice, not oversight.
- **Alternatives considered:** Rich-text/HTML legal editing — rejected; paragraph+list blocks cover the content with validation. Code-pluralized chip labels — rejected; verbatim module labels win.
- **Rationale:** Smallest changes making every marketing word editable while keeping editor complexity proportional (no new dependencies, no new UI systems).
- **Consequences:** Legal saves require the migrated check constraint (applied + verified in production). Renaming event-type labels changes chips and dropdown together.
- **Related documents:** `docs/REQUIREMENTS.md`, `docs/DATA-MODEL.md`, DEC-018/DEC-023.
- **Supersedes / Superseded by:** —.
- **Open questions or follow-up:** Browser round-trips for the new surfaces; social-icons UI if ever wanted.

### DEC-031 — Inquiry endpoint: strict Gmail delivery, visible failures

- **ID:** DEC-031
- **Title:** Strict Gmail delivery with no silent EmailJS failures
- **Status:** Accepted
- **Date:** 2026-09-25
- **Context:** After EmailJS/Turnstile keys were provisioned, live inquiries stored admin rows but Gmail received nothing, with no EmailJS History entry and no runtime-log line. Root cause was two silent paths in `POST /api/inquiries`: the missing-key early-return and the unchecked `fetch` status (any 400/401/403 answered false `200`). This violated REQ-INQ-018, REQ-EML-003/004, and `docs/SECURITY.md` Section 19 (no false success).
- **Decision:**
  1. **Strict success.** The endpoint awaits the EmailJS send and answers `200 {ok:true}` only when the row is stored AND EmailJS accepts the send; otherwise it answers `502` with retry/direct-contact guidance. The stored row remains as the recovery receipt visible in `/admin/inquiries`.
  2. **Visible failures.** Missing keys log `EmailJS forward skipped. Missing <NAMES>` (names only, never values); HTTP rejections log `status + truncated error text` (no PII, no secrets). `GET /api/health` exposes `emailConfigured` presence booleans only.
  3. **Fresh Turnstile token per attempt.** The form resets the widget and clears the token after every outcome plus on widget error, so consumed/expired tokens are never reused.
- **Alternatives considered:** Keeping store-first best-effort success — rejected; it reports success when Gmail delivery failed. Deleting the DB row on email failure — rejected; the row is the only recovery path. Adding a delivered-flag column + retry queue — rejected as CRM-scale scope creep for the fixed-price constraint.
- **Rationale:** Smallest change restoring the required success-means-delivery contract while keeping every failure diagnosable from server logs and the health endpoint, with no new dependencies.
- **Consequences:** Production requires all four `EMAILJS_*` vars at runtime; any EmailJS rejection now surfaces as a user-facing `502` instead of silent success. No requirement-doc edits needed (behavior now matches existing Musts).
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-INQ-015/016/018, REQ-EML-001 through REQ-EML-004), `docs/API.md` (Sections 7, 10), `docs/SECURITY.md` (Sections 7, 19), `docs/DEPLOYMENT.md` (Section 26), DEC-026.
- **Supersedes / Superseded by:** Supersedes the lenient half of DEC-026.
- **Open questions or follow-up:** Live submit-to-Gmail round-trip after deploy; preview negative test with a bad template ID expecting `502` plus the new log line.

### DEC-032 — Social profiles rendered in footer, contact and sameAs

- **ID:** DEC-032
- **Title:** CMS social links wired to footer, contact page and Organization sameAs
- **Status:** Accepted
- **Date:** 2026-09-25
- **Context:** The settings blob already stored a generic `socials` list with a full CMS editor (DEC-030), but no public surface rendered it — `socials` stayed deliberately unwired with no footer UI. The client confirmed four networks (Facebook, Instagram, TikTok, YouTube) with URLs to follow.
- **Decision:**
  1. **Reuse the generic list.** No schema, validation, or database change: `{label, url}` entries, icon resolved by label keyword (facebook/instagram/tiktok/youtube, case-insensitive) with a generic link fallback. Editor hints steer labels toward those four names.
  2. **Two placements.** A "Follow" block in the footer brand column (every page) and in the contact-page aside; both `target="_blank" rel="noopener noreferrer"` with "opens in a new tab" names. Empty list renders nothing in both places.
  3. **Inline SVG icons.** No new dependency: stroke-style glyphs for Facebook/Instagram/YouTube plus a fill-style TikTok note, consistent with existing inline-SVG usage. `lucide-react` brand exports are deprecated and TikTok is absent, so they are not used.
  4. **`sameAs` gated.** The Organization node emits `sameAs` only when at least one CMS-saved social URL exists — never seed or placeholder data (DEC-016).
- **Alternatives considered:** Four fixed URL fields (facebookUrl, instagramUrl, …) — rejected; a migration plus editor rework for behavior the generic list already covers. `lucide-react` brand icons — rejected (deprecated exports, no TikTok). Feed embeds/share buttons — rejected as out-of-scope integrations.
- **Rationale:** Smallest change closing the DEC-030 gap: one new presentational component, two thin render blocks, gated schema — no new services, deps, or content models.
- **Consequences:** Seed stays `[]`, so both blocks and `sameAs` are hidden until the client saves real profile URLs in Site Settings. Entering a wrong URL propagates to `sameAs` — a content-accuracy handoff note, not a code problem.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-SEO-011, REQ-SEO-012), `docs/ARCHITECTURE.md`, DEC-016/DEC-030.
- **Supersedes / Superseded by:** Supersedes the "socials unwired" limb of DEC-030.
- **Open questions or follow-up:** Client to supply the four profile URLs; verify footer/contact/`sameAs` round-trip after entry.

### DEC-033 — Supabase Realtime sync for public content

- **ID:** DEC-033
- **Title:** Open public pages patch live via Supabase Realtime, no refresh
- **Status:** Accepted
- **Date:** 2026-09-25
- **Context:** Public pages are SSR snapshots: an admin save is invisible to already-open tabs until a manual refresh or the 60s edge-SWR revalidation. The operator ordered live sync (admin save → open public tab patches itself) across modules, page copy, settings and SEO meta, all pages at once, with no polling and no SPA rewrite.
- **Decision:**
  1. **Publication migration.** `supabase/migration-realtime.sql` adds the 7 already-public tables to `supabase_realtime`. Admin-only tables (`inquiries`, `admin_users`) are excluded. RLS continues to filter every event and refetch.
  2. **Shared channel core.** `src/lib/realtime/channels.ts` keeps one refcounted channel per table (no duplicate subscriptions across components); `useLiveSync` hooks subscribe on mount and release on unmount. `realtime-js` auto-reconnects; disconnects only freeze patches, never break the page, with no visitor-facing errors.
  3. **Debounced table-scoped refetch.** Any event for a table schedules one refetch of that table's public dataset after ~350ms (bursts from whole-list admin saves collapse to one small query; never a full-site refetch). Direct payload patching was rejected: under RLS, UPDATE payloads for rows losing visibility arrive without the new record, and admin saves rewrite ordering — a single refetch is the smallest obviously-correct mechanism.
  4. **Islands at section level.** New `client:visible` React islands own each dynamic region with SSR initial props (SEO and first paint unchanged); presentational markup mirrors the Astro components class-for-class, with component styles moved (not duplicated) to global stylesheets. No admin-code changes: direct RLS writes already fire `postgres_changes`.
  5. **Images need no cache-busting.** Uploads always mint new storage keys (`upsert: false`), so replacements arrive as new URLs by construction.
- **Alternatives considered:** Polling/`setInterval` — rejected per the explicit order. Per-row direct apply from payloads — rejected (RLS-visibility gaps, reorder handling). Full-page islands/SPA — rejected (SEO/perf cost, rewrite scale). `REPLICA IDENTITY FULL` — rejected (unnecessary; key + refetch suffices).
- **Rationale:** Smallest mechanism meeting the live-sync order inside the existing Astro+islands architecture: one migration, one shared hook, section-level islands, zero new dependencies (`realtime-js` already ships inside `supabase-js`).
- **Consequences:** Supersedes the no-realtime limb of DEC-024 and the `client.ts`/`schema.sql` no-realtime notes (to be updated with this change). Open tabs patch instantly; first-time visits still observe the 60s SWR cache. Free-tier Realtime connection caps should be glanced at after launch week.
- **Related documents:** `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `docs/API.md`, DEC-024/DEC-028.
- **Supersedes / Superseded by:** Supersedes the no-realtime limb of DEC-024.
- **Open questions or follow-up:** Apply the migration to the live database; two-browser verification matrix; `SeoLive` updates the open tab only and never claims search-index effects.

### DEC-034 — Testimonials move from the home blob to a Modules collection

- **ID:** DEC-034
- **Title:** Homepage reviews become a `mod-testimonials` module, no highlight toggle
- **Status:** Accepted
- **Date:** 2026-09-25
- **Context:** Testimonials were the only homepage item list still embedded in the `page_contents('home')` blob and edited inside the Homepage editor, while services, packages, gallery and FAQs had already moved to dedicated module tables with list/detail editors (DEC-018). The operator ordered testimonials moved into Modules with the same interaction shape.
- **Decision:**
  1. **New `testimonials` table** (`slug`, `quote` 1–2000, `name` 1–120, `event_type` 1–120, `rating` 1–5 nullable, `sort_order`; array position is display order). New `mod-testimonials` admin section, route and `TestimonialsModuleEditor` (list → detail → create/edit, reorder arrows, same `ModuleCrud` primitives).
  2. **No highlight flag.** Every saved testimonial shows on the homepage in module order; an empty module hides the reviews section. RLS is therefore public-read-all (like `event_types`), not highlighted-only. The `reviewsHeading` stays in the home blob, matching the `servicesHeading`/`packagesHeading` split.
  3. **Rating kept.** The optional 1–5 star rating is preserved and still renders only when set (REQ-REV-007). No custom review submission system is introduced (REQ-REV-005/006 boundary intact).
  4. **One-time seed migration.** The 6 current reviews are seeded verbatim into the table (`seed.sql`) and `cmsSeed.modules.testimonials`; `index.astro` prefers module rows and falls back to the legacy home blob only while the module is empty. The blob field stays readable (deprecated) until the module is saved in production, then a later cleanup removes it.
  5. **Realtime included.** `testimonials` joins the `supabase_realtime` publication; `LiveMarquee` switches from `useLiveHome` rows to `useLiveRows("testimonials", …)` with `fetchTestimonials`.
- **Alternatives considered:** Highlight toggle like the other four modules — rejected per operator call (simpler editor, reviews are always meant to show). Manual re-entry instead of seeding — rejected (would blank the homepage on deploy). Keeping testimonials in the home blob — rejected (the ordered change).
- **Rationale:** Smallest change completing the DEC-018 module split: one table, one editor, existing loader/realtime primitives, no new dependencies.
- **Consequences:** `database.types.ts` was extended by hand in the same shape as the CLI output because regen needs a live project token — re-run the documented `supabase gen types` command after applying the migration and diff before committing. `homeSchema.testimonials` remains as a deprecated fallback until the follow-up cleanup.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-REV-005/006/007), `docs/ARCHITECTURE.md`, `docs/DATA-MODEL.md` (§5.6), DEC-018/DEC-024/DEC-033.
- **Supersedes / Superseded by:** Extends DEC-018 (module pattern) to testimonials; narrows the Homepage editor scope.
- **Open questions or follow-up:** Apply `schema.sql`/`rls.sql`/`seed.sql`/`migration-realtime.sql` to the live database; verify module CRUD → homepage round-trip; remove the deprecated home-blob testimonials field once prod is saved.

### DEC-035 — Customer review submission with admin moderation

- **ID:** DEC-035
- **Title:** Customer review submission with admin moderation
- **Status:** Accepted
- **Date:** 2026-09-28
- **Context:** The client explicitly requested a visitor review flow for the homepage Testimonial section: a modal form (name, event type, 1–5 stars, message) whose submissions enter admin as Pending and never show publicly until approved. This directly conflicts with REQ-REV-005/006 (**Must**: no custom review submission system/database) and REQ-OOS-007 plus their restatements across the project docs. Per `docs/DECISIONS.md` §11 a decision cannot override a confirmed requirement, so the owning requirements were amended first (see Related documents) and this record captures the expansion.
- **Decision:**
  1. **Fail-closed moderation state.** New `review_status` enum (`pending | approved | rejected`) and `status` column defaulting to `pending`; existing rows backfilled to `approved`. Anonymous RLS reads approved rows only; there is deliberately no anonymous write policy — submissions go through `POST /api/reviews` only.
  2. **Server endpoint.** `POST /api/reviews` re-validates with a shared Zod schema (name 1–120, event type 1–120, rating int 1–5 required, quote 1–2000), verifies Turnstile when configured, and inserts with the service-role client as `pending` (slug minted server-side, `sort_order` appended). Status is hardcoded and never accepted from the visitor.
  3. **Public modal.** A "Send as Review" trigger replaces the section's "Enquire now" CTA in `LiveMarquee`; a `ReviewModal` island (lightbox dialog mechanics, token CSS, RHF + shared resolver, inline errors, inline success) posts to the endpoint. No new dependencies.
  4. **Single admin surface.** The existing `mod-testimonials` editor gains status pills, submitted dates, and Approve/Reject actions (SweetAlert2 confirmations) via a targeted `setTestimonialStatus` update; create/edit/reorder/delete and the whole-list save semantics are preserved, with statuses round-tripped.
  5. **No new realtime mechanism.** Approve/reject/delete propagate through the existing `testimonials` channel + debounced RLS-filtered refetch (DEC-033).
- **Alternatives considered:** Dedicated `/admin/reviews` moderation page — rejected (two surfaces managing one table; the module's delete-missing save would threaten out-of-list rows). Direct browser insert with an anon `pending`-only policy — rejected (wider write surface, no Turnstile gate). New CMS fields for the modal labels — rejected (hardcoded "Send as Review"/"Enquire now" matches the header and services-page precedent).
- **Rationale:** Smallest coherent expansion of the existing testimonials module into a moderated collection: reuses the table, RLS model, endpoint shape, form conventions, modal mechanics, alert system and realtime channel; the public site can only ever render approved rows.
- **Consequences:** `database.types.ts` extended by hand in CLI shape — re-run `supabase gen types` after migration and diff. Apply `supabase/migration-reviews.sql` once at rollout before the form goes live (the backfill must not re-run afterwards). `homeSchema.testimonials` fallback reads as approved (it predates moderation and was always public).
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-REV-005/006 amended, REQ-REV-008+ added, REQ-OOS-007), `docs/DATA-MODEL.md` (§5.6, §16), `docs/SECURITY.md`, `docs/API.md` (new endpoint), `docs/UI-UX.md` (§16, §26), `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/TECH-STACK.md`, `docs/ROADMAP.md`, `docs/DEPLOYMENT.md`, `docs/DEVELOPMENT.md`, `docs/TESTING.md`, DEC-034.
- **Supersedes / Superseded by:** Extends DEC-034 (moderates the module collection it created); amends the REQ-REV-005/006 exclusion with explicit client approval.
- **Open questions or follow-up:** Apply `supabase/migration-reviews.sql` to the live database; operator browser verification (submit → Pending in admin only; approve → appears live; reject → disappears live); `supabase gen types` regen-diff; visual modal sign-off on mobile/desktop.

### DEC-036 — Contextual enquiry: Service/Package selection from CMS

- **ID:** DEC-036
- **Title:** Contextual enquiry: Service/Package selection from CMS
- **Status:** Accepted
- **Date:** 2026-09-28
- **Context:** The contact form's provisional fields included "Estimated guests" and a hardcoded "Preferred photobooth" option list (`PHOTOBOOTHS`). The operator reworked the enquiry flow: Service and Package cards must preselect the matching item on the Contact form, the "Preferred photobooth" dropdown must be sourced from the live Services module, a new Packages dropdown must be sourced from the Packages module, and the Estimated guests field must be removed. No option list may be hardcoded (REQ-INQ-010 candidates were provisional; REQ-INQ-008 is **Confirmation Required**).
- **Decision:**
  1. **Query-param context.** Service/Package card CTAs link to `/contact?service=<slug>` / `?package=<slug>` using each item's stable `id` (slug) — never display text. `contact.astro` (SSR) resolves each param independently against the public (highlighted) module rows and passes the matched item names to `InquiryForm`. Unknown/absent params leave the dropdown on its placeholder (direct visits unchanged).
  2. **Live CMS options.** The Service and Package dropdowns read the existing `services` / `packages` modules through `useLiveRows` + `fetchServices`/`fetchPackages`, so options stay in step with admin edits via the DEC-033 realtime channel. Hardcoded `PHOTOBOOTHS` is deleted; no service/package names live in the form.
  3. **Preserved selection.** RHF `defaultValues` seed the two fields, the selected option is server-rendered via `defaultValue`, and RHF keeps the values through interaction and validation. A small "Enquiring about …" chip makes the contextual item immediately visible.
  4. **Field-set change.** "Estimated guests" is removed from the form, the shared `inquirySchema`, and the submission payload (the `guests` DB column and its historical values are retained). "Preferred photobooth" becomes "Service"; "Package" is added. Both remain optional, so validation behaviour is unchanged.
  5. **Persistence.** `supabase/migration-inquiry-service-package.sql` renames `photobooth` → `service` (data preserved) and adds nullable `package`; `schema.sql`, `database.types.ts`, `POST /api/inquiries`, the admin adapter and the admin inquiry views follow. The EmailJS payload keeps a legacy `photobooth` alias of the service value so the current Gmail template keeps rendering, and adds `service` / `package`.
- **Alternatives considered:** Passing the display name instead of a slug — rejected (renames/duplicates break the link). A second service/package data source — rejected (the modules are the single source). A client-side `location.search` effect — rejected (SSR props avoid a pre-hydration flash and keep the page cacheable per URL). Dropping the `guests` column outright — rejected (destroys historical inquiry data; the column stays, only the form/payload stops using it). Hardcoding Package options — rejected (explicit requirement).
- **Rationale:** Reuses the existing module data, realtime channel, validation schema and admin views; the only new backend surface is one idempotent migration. The slug-based, SSR-resolved context keeps the form honest (no invented values) and works for the initial render without client JS.
- **Consequences:** The migration must be applied **before** deploying the matching code, or inserts into `service`/`package` fail. `database.types.ts` was extended by hand in CLI shape — re-run `supabase gen types` after the migration and diff. The admin Guests column/detail row is removed (data retained). The EmailJS template should drop its `{{guests}}` line when convenient.
- **Related documents:** `docs/REQUIREMENTS.md` (REQ-INQ-008/010), `docs/PROJECT.md` (§11), `docs/API.md` (§6), `docs/UI-UX.md` (§13), `docs/DATA-MODEL.md`, DEC-004/DEC-031/DEC-033.
- **Supersedes / Superseded by:** Amends DEC-004's provisional field set (Service/Package selections confirmed by the operator); extends DEC-033 (realtime) to the enquiry dropdowns.
- **Open questions or follow-up:** Apply `supabase/migration-inquiry-service-package.sql` before deploy; `supabase gen types` regen-diff; operator browser verification (card → contact preselection on desktop/mobile, validation keeps the selection); update the EmailJS Gmail template to use `service`/`package` and drop `{{guests}}`; a real submission write test needs approval.

### DEC-037 — Derived homepage hero stat values

- **ID:** DEC-037
- **Title:** Derived homepage hero stat values
- **Status:** Accepted
- **Date:** 2026-09-28
- **Context:** The homepage hero stat row (`home.hero.stats` — value, label, icon) was entirely hand-typed in Admin → Home. The operator wants the "booth experiences" and hours ("longest hire window") values to stay correct automatically as the Services and Packages modules change, rather than being re-typed. The modules are the single source of truth (DEC-018) and are already public/realtime.
- **Decision:**
  1. **Per-stat source.** `HeroStat` gains an optional `source: "services" | "longest-hire"`. A blank source keeps the manually typed value; a set source makes the value derived at render. The admin Home editor gets a "Value source" select per stat and hides the Value input while a source is set (a hint names the source module).
  2. **Derivation.** `services` renders the count of publicly available services (`highlight !== false`, i.e. the anon-RLS set). `longest-hire` renders the maximum integer parsed from the packages' `durationLabel` values, formatted `"{n} hrs"` (`1 hr` singular), falling back to the stored value when nothing parses. Labels and icons stay CMS copy.
  3. **Realtime.** `LiveHomeHero` subscribes to `services`/`packages` with the shared `useLiveRows` hooks (the homepage sections' pattern), so the derived values patch live; SSR renders the computed values on first paint because the island renders with the SSR module props.
  4. **Schema.** The hero stat `value` becomes optional (an automatic stat needs no typed value) with a refinement requiring a value only for manual stats. No table/column change — the data lives in the `page_contents` JSONB blob.
- **Alternatives considered:** Hardcoding the two stats in the hero component — rejected (labels/icons would lose CMS editing and mixing with the manual "HD" stat became special-cased). Inferring the source from the stat icon or label — rejected (fragile; icon is decorative, label is editable). A structured numeric `durationHours` field on packages — rejected for now (the operator approved parsing the existing duration label; a structured field can supersede this later).
- **Consequences:** `supabase/migration-hero-stat-sources.sql` is available to stamp `source` on the two existing production stats by label (idempotent, ran once); without it they simply stay manual. Editing a package duration label to a form without a leading number makes `longest-hire` fall back to the stored value.
- **Related documents:** `docs/UI-UX.md` (§7 homepage hero), `docs/DESIGN-SYSTEM.md` (hero/stat presentation), DEC-018/DEC-033.
- **Supersedes / Superseded by:** Extends the module-as-source-of-truth model (DEC-018) into the hero stat values.
- **Open questions or follow-up:** Operator confirms the derived count and hours on the live site after the migration; consider a structured package duration field if labels become non-numeric.

### DEC-038 — 10 MB upload cap and CMS logo & favicon settings

- **ID:** DEC-038
- **Title:** 10 MB upload cap and CMS logo & favicon settings
- **Status:** Accepted
- **Date:** 2026-09-28
- **Context:** The single CMS image upload path capped files at 2 MB (`IMAGE_MAX_BYTES` in `lib/cms/storage.ts`), and the brand mark/wordmark and browser favicon were code-only (static SVG in `Header.astro`/`Footer.astro`, `/favicon.svg` in `BaseLayout.astro`). The client asked for larger uploads (up to 10 MB) and for the logo and favicon to be managed centrally.
- **Decision:**
  1. **Cap 2 MB → 10 MB.** `IMAGE_MAX_BYTES = 10 * 1024 * 1024`; the accept list (PNG/JPEG/WebP) is unchanged; the too-large message and `IMAGE_TYPES_LABEL` read "10 MB". The cap is enforced only in the browser upload validator (`validateImageFile`) — the only writer — so no storage policy or bucket change is needed (`supabase/storage.sql` comment updated).
  2. **Logo & favicon in Site Wide Settings.** `SiteSettingsContent` gains optional `logo` and `favicon` (`CmsImage`), validated with the existing `optionalImageSchema` and edited with the existing `ImageField` (new `showAlt` option; the favicon omits alt). They live in the existing `page_contents.settings` blob, so `savePageSection`'s existing image GC removes replaced/removed uploads. No new table, bucket or upload system.
  3. **Public rendering.** A new `LiveBrandLogo` island (realtime via `useLiveSettings`) renders the logo in the header and footer; `:has(.brand-logo)` hides the built-in mark/wordmark so no duplicate controls appear. `BaseLayout` overrides `<link rel="icon">` with the uploaded favicon and derives its MIME from the file extension, falling back to the bundled `/favicon.svg`.
- **Alternatives considered:** A dedicated logo/favicon table or bucket — rejected (the settings blob is the existing single source; a second store would duplicate upload/GC). Accepting SVG uploads for the favicon — rejected (keep the existing safe raster-only accept list; a PNG favicon is the standard, and the default stays SVG). SSR-only logo (no island) — rejected (the brand name is already live; the island keeps the header/footer consistent without new CSS architecture).
- **Consequences:** Existing uploads and other CMS image fields are unaffected; `showAlt` defaults true so no existing `ImageField` call site changes. The live settings blob has no `logo`/`favicon` keys, which read as "unset" and fall back to the built-in mark/SVG.
- **Related documents:** `docs/DESIGN-SYSTEM.md` (§17 media, §31 image guidelines), `docs/SECURITY.md` (upload handling), `docs/DATA-MODEL.md` (settings blob), DEC-024/DEC-028.
- **Supersedes / Superseded by:** Amends the 2 MB cap described in DEC-017/DEC-024 era docs for the current implementation.
- **Open questions or follow-up:** Operator browser test of a real 10 MB upload, replace and remove through the admin, and visual sign-off of the logo at header/footer sizes.

### DEC-039 — Package image removal (unrendered CMS field)

- **ID:** DEC-039
- **Title:** Package image removal (unrendered CMS field)
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** `PackageItem.image` existed in the CMS type, schema, seed, database columns, row mappers, and the Packages module editor (`ImageField`, detail preview, alt-text row), but no public consumer ever rendered it: `LivePlansSection` and `LivePackagesSection` pass no `imageSrc` to `LiveCard`, and `cmsSource.buildSiteContent` drops package images. The editor hint ("shown when the package card includes an image") described a state that never occurs, and uploads accumulated unused bytes in the `cms-media` bucket.
- **Decision:** Full model removal. `PackageItem` loses `image` (type, schema element, seed); the editor loses the upload field, detail preview, alt-text row, and image draft handling; `packageFromRow`/`packageToRow`, `database.types.ts`, and `supabase/schema.sql` lose the three columns. New `supabase/migration-packages-drop-image.sql` deletes orphaned package uploads from `storage.objects` first, then drops `image_key`/`image_src`/`image_alt` (idempotent; operator applies once in the SQL editor before deploy). Services and gallery images are untouched.
- **Alternatives considered:** Editor-UI-only removal (keep type/schema/columns) — rejected (leaves dead model surface and orphaned columns; the client asked for removal, not hiding). Relying on the save-path storage GC for cleanup — rejected (once the mapper drops the field, `collectImageKeys(previous)` can no longer see old keys, so nothing would be deleted; the migration is the correct one-time mechanism).
- **Rationale:** Smallest change that eliminates the dead end-to-end path: no public rendering changes (nothing rendered), no new code (existing GC/migration conventions reused), storage reclaimed in the same operator step as the column drop.
- **Consequences:** Saved package rows keep their `image_*` columns until the migration runs; `packageFromRow` ignores them, so public rendering is unaffected either way. Drafts validate under the slimmer schema (Zod strips unknown keys), and the next admin save writes imageless rows. `optionalImageSchema` stays for the settings logo/favicon. `supabase gen types` regen-diff still owed per convention.
- **Related documents:** `docs/DATA-MODEL.md` (module concepts), `docs/ARCHITECTURE.md` (§11 CMS, §17 media), `docs/DEPLOYMENT.md` (migration application), DEC-018/DEC-024/DEC-038.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator applies the migration once, re-runs `supabase gen types`, and verifies packages admin save + public `/packages` render in the browser.

### DEC-040 — Warm coral brand palette replaces "event noir"

- **ID:** DEC-040
- **Title:** Warm coral brand palette replaces "event noir"
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** The client adopted `#FF6B5B` as the primary brand colour and asked for a cohesive, premium, warm and approachable palette across the whole public site. The existing palette was the dark "event noir" espresso canvas with a champagne-gold thread (`--color-accent #7d5f24`, `--color-accent-on-dark #e6ce8a`), with the coral already used only for primary buttons. The brief asked for light warm neutrals/cream backgrounds, dark readable text, warm-tinted borders, and removal of dark/gold combinations that conflict with the new brand, while preserving accessibility, existing functionality, and the admin panel.
- **Decision:** Move the public site to a warm light theme built around `#FF6B5B`, keeping every semantic token name in `src/styles/tokens.css` (so all 19 consumer files keep working) and changing only values, plus four new tokens (`--color-accent-line-strong`, `--color-accent-glow`, `--color-header-bg`, `--color-header-bg-scrolled`; `--color-header-border`/`--color-header-shadow`). Key values: page ivory `#fbf6ef`, surface `#ffffff`, ink `#1f1814`, borders `#e9dcd0`/`#f2e9df`/`#d5c4b4`, accessible accent-on-light `--color-accent #c43d2e` / `--color-accent-strong #a93122` (coral for fills via `--color-coral`), accent-on-dark `#ff9e90`. The primary button uses the exact `#FF6B5B` with **deep-ink label** `--color-on-coral #1f1814` (~6.6:1 AA; white on coral was ~2.8:1). Surfaces: homepage canvas, services/packages/showcase/steps/trust-strip/FAQ-teaser/reviews sections, page headers, the 404 page, the contact aside and FAQ support panel become light; the footer and final CTA band stay deep warm-neutral charcoal with coral accents; overlays (mobile nav panel, gallery lightbox, review modal) stay dark. The admin panel keeps its layout and dark shell, sharing the coral accent and the neutral charcoal. Gold/champagne literals (`#fff2c8`, `#f0dca6`, `#e6ce8a`/`rgba(230,206,138,*)`, `#d9b45c`, `#faf3e2`, `rgba(125,95,36,*)`) and brown ink literals (`rgba(13,9,6,*)`, `rgba(23,18,12,*)`, `rgba(30,23,15,*)`) are replaced with tokens or `color-mix()`. Bundled favicon and public `theme-color` follow the new palette.
- **Alternatives considered:** Keeping the dark "event noir" structure and only swapping gold→coral — rejected (does not satisfy the brief's light warm neutrals, and keeps a dark canvas the client asked to move away from). Fully light with no dark bands — rejected (loses the premium contrast anchor; footer + final CTA kept dark). White label on `#FF6B5B` — rejected (below AA; the brief requires sufficient contrast). Isolating admin from the shared palette — rejected in favour of sharing the brand accent while preserving the admin shell.
- **Rationale:** Token-first change maximizes consistency and minimizes code churn: values live in one file, and the light/dark split keeps the site warm and approachable without becoming overwhelmingly coral. Deep-ink labels keep the exact brand colour while meeting AA. The retained dark footer/CTA and overlays preserve depth and image legibility.
- **Consequences:** Public pages, shared components, `live.css` (the island mirror), and the admin accent all shift together; `live.css` and the Astro component `<style>` blocks must stay in sync (both were updated). `--color-primary` now aliases the coral, so `.iq-submit` is coral automatically. The palette remains **provisional** pending client sign-off (docs/DESIGN-SYSTEM.md Sections 5–6). Package-card pure-black text (`--color-black`) is preserved. `#000` mask stops in the marquee/gallery are intentionally untouched.
- **Related documents:** `docs/DESIGN-SYSTEM.md` (§5–6, values still Requires Confirmation), `docs/UI-UX.md` (CTA hierarchy), `docs/ARCHITECTURE.md` (§6 rendering), `src/styles/tokens.css`, DEC-006/DEC-007 (the superseded provisional "event noir" visual direction, whose palette this replaces).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Client visual sign-off on the palette; browser QA for contrast, hover/focus states, and responsive behaviour; regenerate the badge/OG assets if any carry the old gold; client confirmation remains outstanding for the "5 star rated" hero claim.
### DEC-041 — Shared multi-delete for the admin item modules

- **ID:** DEC-041
- **Title:** Shared multi-delete for the admin item modules
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** The six item modules (Services, Packages, Gallery, FAQs, Testimonials, Event Types) only allowed deleting one item at a time from its detail view (`useModuleList.removeById`). Cleaning up several items meant opening each detail, confirming, and waiting for a whole-list save. The client asked for multi-delete across those modules. All six share the same list-and-detail shape built on `useModuleList` (`src/components/admin/ModuleCrud.tsx`) and the same persistence path (`saveModuleItems`: upsert remaining by `slug`, delete missing, then garbage-collect orphaned storage images), so the capability can live once in the shared layer rather than six times.
- **Decision:** Add multi-select to the module list views and one shared bulk-delete path. `ModuleCrud.tsx` gains `useModuleSelection(validIds)` (selection state that auto-drops ids leaving the list, so a save/reload/filter change never leaves a stale selection), a `removeMany(ids, guard?, noun)` action on `useModuleList` (single `confirmBulkDelete` confirmation, optional minimum-length guard, then one `persist` of the filtered list), and presentational primitives `SelectAllCheckbox` (native indeterminate), `RowSelectCheckbox` (stops row-click propagation) and `ModuleBulkBar`. `alerts.ts` gains `confirmBulkDelete(count, noun)` reusing the existing destructive SweetAlert2 dialog. Each editor adds a leading checkbox column plus header select-all and wires `removeMany`. Guards: Services and Packages keep their existing minimum of one item; Gallery, FAQs, Testimonials and Event Types may be emptied. Testimonials selection is scoped to the currently visible (status-filtered) rows, matching its existing reorder-disabled-while-filtered behaviour. No DB, RLS, API, schema or content change; `saveModuleItems` already performs the deletion and image cleanup. `admin.css` gains token-backed `.ad-bulk`, `.ad-select-cell` and `.ad-checkbox` styles; no new dependency.
- **Alternatives considered:** Per-editor duplicated selection logic — rejected (six copies to keep consistent). A targeted per-row `delete().in("slug", ids)` call — rejected for the default path (the whole-list save already deletes missing rows, re-contigs `sort_order`, and GCs storage images, so one code path serves all six modules). Type-to-confirm above a batch threshold — rejected as inconsistent with the single-item delete flow.
- **Rationale:** One shared hook, one confirmation helper and three presentational primitives make the behaviour identical and maintainable across all six modules, reuse the verified persistence/GC path, and add no infrastructure.
- **Consequences:** Bulk delete rewrites the remaining rows on save (the existing behaviour for every module edit) and runs the same storage GC, so bulk-removing gallery or service images reclaims their files. Selection is intentionally ephemeral. Row keyboard handling now ignores events originating in the checkbox so Space toggles selection instead of opening detail.
- **Related documents:** `docs/UI-UX.md` (admin safety/confirmation, §23–24), `docs/ARCHITECTURE.md` (§11 CMS), `docs/DATA-MODEL.md` (module concepts), `docs/SECURITY.md` (authenticated, authorized CMS writes), DEC-018/DEC-035.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Browser QA (select/subset/select-all/indeterminate, cancel deletes nothing, last-service/package guard, filtered testimonials scope, gallery image actually removed from `cms-media`, keyboard-only flow); no automated test tooling exists for the admin islands (per `docs/TESTING.md`).

### DEC-042 — Gallery admin listing is highlight-first

- **ID:** DEC-042
- **Title:** Gallery admin listing is highlight-first
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** The Gallery module already had a `highlight` boolean (controls homepage showcase membership) but the admin list ignored it: rows rendered purely in `sort_order`, so a non-highlighted image could sit above highlighted ones, and toggling highlight left the item in place. The client asked that highlighted images always list above non-highlighted ones, and that toggling highlight automatically relocate the item (unhighlighted → bottom of the list; highlighted → into the highlighted group) without manual reordering, persisting across refresh.
- **Decision:** Two-part, no new schema. (1) The admin/shared loader `loadModuleItems("mod-gallery")` now orders by `highlight` descending then `sort_order`, so the listing is highlight-first at the data level for legacy/unsorted rows too. (2) `GalleryModuleEditor` reorders the array before the existing whole-list save via `orderByHighlight(items, movedId?)`: a stable partition into highlighted then non-highlighted that preserves relative order within each group, with `movedId` re-inserted at the end of its group. On edit the item is repositioned only when its highlight value actually changed; on create it is appended to the end of its group. Because `saveModuleItems` already writes `sort_order` from array order, the grouping is persisted with no extra database write (the save already rewrites the rows). Reorder arrows are confined to a highlight group (`canMove`) so manual moves cannot break the grouping; the toggle is the grouping control.
- **Alternatives considered:** Query-only ordering (`order(highlight desc, sort_order)`) with no repositioning — rejected (a newly unhighlighted item would sort by its old `sort_order`, not move to the bottom as required). A separate admin-order column — rejected (new schema, more writes, and the request is satisfied by the existing `sort_order`). Normalising on every save regardless of change — rejected (would make untouched rows jump on unrelated edits).
- **Rationale:** Reuses the existing `sort_order` and save path, so there is no schema change, no extra query, and no additional write. Stable partitioning keeps within-group order intact, and the query ordering makes the grouping correct even before the next save.
- **Consequences:** Public **homepage** showcase is unchanged (it already filters `highlight` and lists by `sort_order`; the stable partition preserves the relative order of highlighted rows). The public **gallery page** lists all rows by `sort_order`, so after a gallery save its order becomes highlight-grouped as a side effect; called out here for confirmation. No `GalleryItem` fields, caption/image handling, lightbox, fetchers, or public SSR loaders change.
- **Related documents:** `docs/DATA-MODEL.md` (module concepts, ordering Confirmation Required §8), `docs/ARCHITECTURE.md` (§11 CMS, §7 content/render), `docs/UI-UX.md` (admin list behaviour §23), `src/lib/supabase/modules.ts`, `src/components/admin/editors/GalleryModuleEditor.tsx`, DEC-033 (realtime whole-list refetch), DEC-040/DEC-041.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Confirm whether the public gallery page should adopt the same highlight-first order or keep pure `sort_order` (currently it inherits the grouped order after any gallery save). Browser QA that refresh preserves grouping, arrows disable at the group boundary, and the homepage order is unchanged.

### DEC-043 — Gallery public read returns all items; homepage filters highlight

- **ID:** DEC-043
- **Title:** Gallery public read returns all items; homepage filters highlight
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** The public Gallery page showed only the highlighted images (9 of 13). The anonymous RLS policy on `gallery_items` was `using (highlight = true)` (`supabase/rls.sql`), so the anon key used by both the SSR loader (`loadPublicModules`) and the browser fetcher (`fetchGallery`) never received non-highlighted rows. The intended split is per-surface: homepage shows highlighted only, the dedicated `/gallery` page shows everything. The frontend already implemented that split (`LiveShowcaseSection` filters `highlight !== false`; `LiveGallerySection` renders every row), so the defect was purely the over-restrictive read policy.
- **Decision:** Serve every `gallery_items` row to anonymous readers and move the homepage filter entirely into code. `supabase/rls.sql` replaces the `"Public read highlighted gallery"` policy (`using (highlight = true)`) with `"Public read gallery"` (`for select to anon using (true)`), matching `event_types`/`page_contents`. New idempotent migration `supabase/migration-gallery-public-read-all.sql` drops the old policy and creates the new one; run once in the Supabase SQL editor. Services, packages and faqs keep their highlighted-only public read (their pages use the same highlighted set); no code, schema or `GalleryItem` change.
- **Alternatives considered:** Keep the anon policy and read the gallery via a service-role server call — rejected (adds a privileged path for ordinary public content and diverges from the other public tables). Keep RLS highlighted-only and mark gallery rows "published" separately — rejected (no publishing concept exists; `highlight` is a homepage-curation flag, not a visibility flag). Filter the homepage with a dedicated query — rejected (the existing code filter is correct and cheaper).
- **Rationale:** One policy change restores the intended per-surface behaviour, keeps the showcase filter in code where it is already tested, and adds no new abstraction.
- **Consequences:** The 4 non-highlighted images return to `/gallery` after the migration is applied; the homepage count stays at the highlighted subset. Anon can read all gallery rows (all are intentional public content). Realtime on `gallery_items` was already enabled (`migration-realtime.sql`) and now delivers inserts/updates for non-highlighted rows too, which the gallery page renders and the homepage ignores.
- **Related documents:** `docs/SECURITY.md` (RLS principles §4, §11), `docs/DATA-MODEL.md` (gallery concept §5.4), `docs/ARCHITECTURE.md` (§13 Supabase, §17 media), `supabase/rls.sql`, `supabase/migration-gallery-public-read-all.sql`, `src/components/islands/LiveShowcaseSection.tsx`, `src/components/islands/LiveGallerySection.tsx`, DEC-042.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator runs `migration-gallery-public-read-all.sql` once; verify `/gallery` shows all 13 and the homepage shows the 9 highlighted after refresh.

### DEC-044 — Hero stats: mobile two-up layout, label-first editor card, header photo reveal

- **ID:** DEC-044
- **Title:** Hero stats: mobile two-up layout, label-first editor card, header photo reveal
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** Three related homepage/header issues. (1) At ≤639px `.hero-stats` was a fixed three-up grid, so long labels ("prints and QR downloads") and wordy values crowded and a fourth stat orphaned; the client asked for a better mobile layout. (2) The client wanted the "longest hire window" hero stat replaced with a "Public Liability ensured" stat; the live `home` blob had been saved as the mangled element `{"value":"Liability","label":"Ensured"}`. (3) `HomeEditor` headed each hero-stat card with `watch(hero.stats.N.value)`, so a derived stat (value hidden) or a blank-value stat showed a generic "Stat N" — reading as if the label had vanished while editing. (4) The non-homepage `PageHeader` photo was barely visible: `.page-header__media { opacity: 0.16 }` under a heavy `ivory 55%→88%` veil.
- **Decision:** Four targeted fixes. **Mobile hero stats:** ≤639px uses `grid-template-columns: repeat(2, minmax(0, 1fr))` with `gap: var(--space-sm) var(--space-md)` and `overflow-wrap: anywhere`; base `.hero-stat-value` gains `flex-wrap: wrap` (both `live.css` and the `Hero.astro` mirror). **Stat content:** replace the longest-hire stat with `{ value: "Public Liability", label: "ensured" }` in `mock.ts` `heroStats`, and a new idempotent `supabase/migration-hero-stat-liability.sql` rewrites the mangled live element (matched on value `Liability` + label `Ensured`). **Editor:** the stat card is now identified by `label || value || "Stat N"`, with the value shown as the card's `idText`, so the field being edited always names the card. **Header photo:** `.page-header__media` opacity `0.16 → 0.5`, and `.page-header__glow` becomes a left-to-right ivory wash (90% → 62% → 38%) plus a light vertical wash, so the copy stays readable on the left while the photo reads on the right (both `live.css` and `PageHeader.astro`).
- **Alternatives considered:** Mobile one-up column — rejected (too tall, wastes the wide stat values). Keeping the editor card headed by value — rejected (the reported "label disappeared" symptom). Raising media opacity without changing the veil — rejected (dark text loses contrast over a bright photo). A shield icon for the liability stat — deferred (would touch the icon enum in `types.ts`/`schemas.ts`/`groups.tsx` and the icon maps; not requested).
- **Rationale:** Small CSS + editor-ID changes fix the mobile density and the "vanishing label" confusion; the default seed and an idempotent migration keep fresh installs and the live site consistent; the header veil change reveals the imagery while preserving AA text contrast on the copy side.
- **Consequences:** Homepage hero stats now read as a 2×2 (4) or 2+1 (3) grid on phones; long values wrap instead of overflowing. Non-homepage page headers show their photo. `mock.ts` no longer carries the `longest-hire` source example (the DEC-037 feature remains, just unused by seed). The live home row is repaired once the migration runs.
- **Related documents:** `docs/UI-UX.md` (§7 homepage, §8–12 page headers), `docs/DESIGN-SYSTEM.md` (§7 type scale, §20 media), `docs/ARCHITECTURE.md` (§6 rendering), `src/styles/live.css`, `src/components/Hero.astro`, `src/components/PageHeader.astro`, `src/components/admin/editors/HomeEditor.tsx`, `src/lib/content/mock.ts`, `supabase/migration-hero-stat-liability.sql`, DEC-037.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Confirm the value/label split for the liability stat (currently big "Public Liability", small "ensured"; wording "ensured" kept from the client) and whether to restore the dropped "1 day typical reply time" stat. Operator runs `migration-hero-stat-liability.sql` once. Browser QA of the 2-up mobile stats and the page-header photo contrast.

### DEC-045 — Shared CMS icon library (hero stats, steps, services)

- **ID:** DEC-045
- **Title:** Shared CMS icon library (hero stats, steps, services)
- **Status:** Accepted
- **Date:** 2026-09-29
- **Context:** The client asked for a proper icon for the "Public Liability ensured" hero stat and, better, for admins to pick any icon from a library. Icons were three separate hardcoded 3–4-name unions (`HeroStat.icon` camera/clock/qrcode/star; `ProcessStep.icon` message/palette/sparkles; `ServiceItem.icon` camera/users/video), three Zod enums, three admin option arrays, and hand-authored inline SVG path maps (`components/live/icons.ts`, `Hero.astro`, `Card.astro`) rendered with `dangerouslySetInnerHTML`. Adding one icon meant touching all of them.
- **Decision:** One curated Lucide-backed library shared by every CMS icon field. New `src/lib/cms/icons.ts` defines `ICON_NAMES` (32 keys, including all legacy keys) and `ICON_OPTIONS` (value + label); `CmsIconName` replaces the three unions in `cms/types.ts` and `content/types.ts`; the three Zod enums become `z.enum(ICON_NAMES)`. New `src/components/live/CmsIcon.tsx` maps each key to a statically imported Lucide component and renders nothing for blank/unknown keys. `LiveHomeHero`, `LiveSteps`, `LiveCard`, `LiveServiceSections` and `LiveServiceJump` render `<CmsIcon>` instead of `cardIconSvg` + `dangerouslySetInnerHTML` (also removing `innerHTML` for CMS values). The admin `SERVICE_ICON_OPTIONS`/`STEP_ICON_OPTIONS`/`STAT_ICON_OPTIONS` all alias `ICON_OPTIONS`, and each icon select gains a live preview chip (`.ad-icon-select` / `.ad-icon-preview`). The liability stat gets `shield-check` in the seed (`mock.ts`) plus new idempotent `supabase/migration-hero-stat-liability-icon.sql`, which matches the live stat by "liability" in label/value and overrides its icon.
- **Alternatives considered:** Add a single hand-written ShieldCheck path — rejected (does not deliver the library the client asked for). Full Lucide picker via `DynamicIcon`/`dynamicIconImports` — rejected (per-icon lazy chunks, no tree-shaking, larger surface). Separate libraries per field — rejected (drift; the client wants one library everywhere).
- **Rationale:** One source of keys/labels/components makes every CMS icon field consistent, removes three hand-maintained SVG maps, and lets the admin choose from a curated set using the already-selected Lucide dependency (no new package). Static imports keep the set tree-shakeable; unknown/legacy keys render nothing rather than breaking.
- **Consequences:** The homepage/services/steps islands now pull the shared icon chunk (curated 32, tree-shaken). Existing saved icon values stay valid (legacy keys included). `components/live/icons.ts` `cardIconSvg` becomes unused by the refactored islands (kept for now; `CHECK_SVG_INNER` still used). `Hero.astro`/`Card.astro` are unrendered and keep their legacy path maps (known mirror drift). The live liability stat shows the shield only after `migration-hero-stat-liability-icon.sql` runs.
- **Related documents:** `docs/UI-UX.md` (admin editing §23), `docs/DESIGN-SYSTEM.md` (icons), `docs/ARCHITECTURE.md` (§6 rendering, §8 islands), `docs/DATA-MODEL.md` (module concepts), `src/lib/cms/icons.ts`, `src/components/live/CmsIcon.tsx`, `supabase/migration-hero-stat-liability-icon.sql`, DEC-037/DEC-044.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator runs `migration-hero-stat-liability-icon.sql` once; browser QA that the shield renders on the homepage, the admin dropdown lists all options with previews, and old content still renders. Optional follow-up: swap the dropdown for a visual grid picker and/or retire the now-unused `cardIconSvg` map.

### DEC-046 — Performance pass: LCP discovery, lazy live-sync, upload-time image optimization

- **ID:** DEC-046
- **Title:** Performance pass: LCP discovery, lazy live-sync, upload-time image optimization
- **Status:** Accepted
- **Date:** 2026-09-30
- **Context:** PageSpeed Insights reported LCP 7.8 s, Speed Index 6.1 s, ~158 KiB unused JS, ~407 KiB image savings (369 KB logo at 152×52), ~942 KiB cache savings, ~450 ms render-blocking and non-composited animations. Investigation confirmed: the hero LCP image was a CSS `background-image` on a `<div>` (no `fetchpriority`), the preload pointed at the mock Pexels fallback instead of the live CMS hero, page-header images were background divs with no preload, page frontmatter awaited four Supabase loads sequentially, supabase-js (~230 KB) was statically bundled into every live island, Turnstile (~27 KB) was injected globally, reveal animations animated `filter`/`clip-path`, and CMS uploads stored full-resolution originals (Supabase free plan has no image transform service).
- **Decision:** (1) Render the hero and page-header images as real `<img>` elements (eager, `decoding="async"`, `fetchpriority="high"`, explicit dimensions, `object-fit: cover`) and preload the actual rendered source; preconnect to the Supabase storage origin. (2) Run each page's independent Supabase loads with `Promise.all`. (3) Defer supabase-js to a lazy dynamic import opened via `requestIdleCallback` (`lib/supabase/lazy.ts`, `lib/realtime/channels.ts`), extract client-free row mappers to `lib/supabase/rowMappers.ts` so public islands never statically import the client, and load Turnstile on demand from the form/modal (`lib/turnstile.ts`); chrome islands move to `client:idle`. (4) Replace the framer-motion `Reveal` with compositor-only CSS (transform/opacity) driven by IntersectionObserver/rAF. (5) Optimize images at upload: downscale to a max edge and re-encode to WebP before storing (`lib/cms/storage.ts`; `IMAGE_MAX_EDGE` 1920, `LOGO_MAX_EDGE` 512, `FAVICON_MAX_EDGE` 256) and set an immutable one-year `cacheControl` (keys are unique per upload). (6) Widen the public edge cache to `s-maxage=300, stale-while-revalidate=3600`. (7) Drop the unused Fraunces 700 weight.
- **Alternatives considered:** Supabase Storage image transforms — rejected (requires a paid plan). Vercel image service + `<Picture>` — rejected for now (Hobby optimization quotas; most CMS images render inside React islands where Astro `<Image>` cannot run). Upload-time resize is first-party and quota-free. Removing framer-motion entirely from the dialogs/mobile-nav — deferred (exit animations and focus management carry real regression risk; kept on Motion for now).
- **Rationale:** Fixes the confirmed causes (broken LCP discovery, oversized originals, blocking JS, non-composited motion, weak caching) with the existing architecture and no new dependencies or vendors, keeping SSR/inquiry/CMS/realtime behavior intact.
- **Consequences:** Supabase-js and Turnstile leave the initial JS graph (loaded post-idle / on demand). Existing oversized Storage objects keep their old bytes until re-uploaded through the CMS. Public pages may serve up to ~5 minutes stale at the edge to brand-new visitors (already-open pages still patch live via realtime). Motion remains on the homepage/gallery dialogs and mobile nav. Admin image uploads are re-encoded to WebP.
- **Related documents:** `docs/ARCHITECTURE.md` (§6–8, §14, §23), `docs/SECURITY.md` (§5, §8), `docs/TESTING.md`, `docs/DECISIONS.md` DEC-028 (cache window), DEC-031, DEC-033, DEC-028.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator re-uploads the current logo (and any other oversized CMS images) once so the new optimization applies; re-run a production PageSpeed audit to measure LCP/SI/JS/image/cache deltas; a follow-up may migrate the three Motion islands to CSS to remove the last framer-motion chunk from the homepage.

### DEC-047 — Media backfill and 1600px upload cap

- **ID:** DEC-047
- **Title:** Media backfill and 1600px upload cap
- **Status:** Accepted
- **Date:** 2026-09-30
- **Context:** PageSpeed (mobile) still reported LCP 5.8 s and 645 KiB of avoidable repeat-visit image transfer. Diagnosis: the DEC-046 upload-time optimization and 1-year cache only apply to *new* uploads; the pre-existing CMS objects (21 JPEGs, up to 6.5 MB) still served full-resolution bytes with `Cache-Control: max-age=3600`. The LCP element is the hero `<img class="hero-bg">`, whose dominant subpart is resource load duration (730 ms) — i.e. image bytes.
- **Decision:** (1) Add a one-off, committed, idempotent operator script `scripts/optimize-cms-media.mjs` that re-encodes every stored JPEG/PNG to a delivery-sized **mozjpeg JPEG** (`resize` inside 1600 px, quality 78, progressive) and re-uploads it **to the same path** with `cacheControl: 31536000` and `upsert: true`, skipping `.webp` objects, objects already at the long cache, and any re-encode that is not smaller. Same-path uploads keep every public URL/CMS reference valid, so **no database changes** are needed. (2) Lower `IMAGE_MAX_EDGE` from 1920 to **1600** in `src/lib/cms/storage.ts` so future uploads match the backfilled assets.
- **Alternatives considered:** Same-path WebP (better bytes in some cases, but a `.jpg` URL serving `image/webp` is a content-type/extension mismatch) — rejected for the safer, consistent JPEG encoding. New `.webp` key + rewriting references across module columns and JSONB blobs — rejected (much more code/risk for marginal gain, and the measured JPEG sizes were competitive). Manual re-upload of 21 images through the CMS — rejected (tedious; the script is reproducible and reviewable). Server-side transforms — impossible on the free Supabase plan.
- **Rationale:** Closes the exact gap PageSpeed reported with a bounded, reversible-by-reupload, no-runtime-change action. Measured on the live assets: 11.64 MB → 3.91 MB (**−7.73 MB**), hero 394 KB → 168 KB, the 6.5 MB outlier → 327 KB, and every touched object gains an immutable 1-year cache.
- **Consequences:** First-visit LCP transfer drops sharply; repeat visits stop re-downloading the flagged 645 KiB. The three small portraits that did not shrink are left untouched. The CDN may serve the pre-backfill bytes for up to ~1 h after each re-upload. Desktop full-bleed sharpness is capped at 1600 px (client-approved). The script is operator-run and requires the service-role key in a local (git-ignored) `.env`; it never prints or commits secrets.
- **Related documents:** `docs/DECISIONS.md` DEC-046 (image policy), DEC-028 (cache), DEC-040; `scripts/optimize-cms-media.mjs`, `src/lib/cms/storage.ts`, `src/components/islands/LiveHomeHero.tsx`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator runs the script once (`--apply`) and re-runs a production PageSpeed audit to measure LCP / cache-lifetime / image deltas; a future `srcset` (mobile variant) remains available if mobile LCP needs further work.

### DEC-048 — Inline public stylesheets (remove render-blocking CSS)

- **ID:** DEC-048
- **Title:** Inline public stylesheets (remove render-blocking CSS)
- **Status:** Accepted
- **Date:** 2026-09-30
- **Context:** PageSpeed (mobile) flagged ~1,810 ms of render-blocking requests: two first-party `<link rel="stylesheet">` files (`tokens.*.css`, 1.9 KiB at 550 ms, and `http-cache.*.css`, 16 KiB at 180 ms). The latency was connection/queue cost, not payload — a tiny separate token file was still a blocking round-trip ahead of first paint.
- **Decision:** Set `build.inlineStylesheets: "always"` in `astro.config.mjs` so the built CSS (~15 KB gzip across the public pages) is emitted as inline `<style>` in the document head instead of external stylesheet requests. No CSS content, token, or component change; the same styles ship, just inlined.
- **Alternatives considered:** Raise `assetsInlineLimit` so only the small token file inlines (leaves the 16 KiB bundle as a blocking request) — rejected (the second request is the larger cost). Async-load non-critical CSS via `media="print"` swap — rejected (FOUC risk, worse real UX). Critical-CSS extraction tooling — rejected (new dependency, out of scope).
- **Rationale:** Removes both blocking CSS requests from the LCP/FCP critical path with a one-line config change, at the cost of ~15 KB gzip added to each HTML response (which is already dynamically served and edge-cached with SWR). The site is not a multi-page SPA whose CSS benefits meaningfully from cross-page caching.
- **Consequences:** Public (and admin) HTML carries inline CSS; no CSS files are emitted. Page HTML grows but loses two blocking round-trips. Cross-page CSS caching no longer applies. Admin pages inline their larger stylesheet (behind auth; not performance-critical).
- **Related documents:** `astro.config.mjs`, `docs/ARCHITECTURE.md` (§6, §23), `docs/DECISIONS.md` DEC-028 (SSR + edge cache), DEC-046/DEC-047 (perf pass).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Re-run a production PageSpeed audit to confirm the render-blocking savings and that FCP/LCP improved.

### DEC-049 — Unused JavaScript: interaction-gated live-sync, no Motion, lazy zod, logo dimensions

- **ID:** DEC-049
- **Title:** Unused JavaScript: interaction-gated live-sync, no Motion, lazy zod, logo dimensions
- **Status:** Accepted
- **Date:** 2026-09-30
- **Context:** PageSpeed (mobile) reported 145 KiB of unused JavaScript across four first-party chunks — supabase-js (59.1 KiB, loaded by the idle realtime connect), framer-motion (41.6 KiB, used by MobileNav/GalleryLightbox/ReviewModal), react-dom (65.9 KiB, hydration runtime) and zod (36.6 KiB, statically imported by the two form islands). It also flagged the CMS logo image for missing `width`/`height`. The goal is to remove genuinely unnecessary bytes without weakening live-sync, dialog behaviour or form validation.
- **Decision:** (1) **Gate live-sync on first interaction**: `lib/realtime/channels.ts` connects on the first `pointerdown`/`touchstart`/`keydown`/`scroll` (with a 15 s fallback), so supabase-js stays off the initial critical path while live updates still start on the first real interaction. (2) **Remove Motion from public islands**: `MobileNav`, `GalleryLightbox` and `ReviewModal` now animate with CSS transitions + a mounted-then-`--in`-class pattern (exit handled by a short unmount timer matching the CSS duration). (3) **Lazy zod**: both form islands use an async resolver that dynamically imports `lib/validation/review|inquiry` + `zodResolver` on the first validation attempt. (4) **Logo dimensions**: `CmsImage` gains optional `width`/`height`, captured at upload (the optimizer already decodes the file) and rendered as explicit attributes on the logo `<img>`.
- **Alternatives considered:** Keep Motion and accept the 41.6 KiB — rejected (the animation system is small enough to reproduce in CSS with the existing tokens). Eagerly loading zod on form mount — rejected (still in the initial graph). Removing React/realtime entirely — rejected (breaks the confirmed live-content feature, DEC-033). Hard-coding logo dimensions — rejected (the logo is CMS-managed and replaceable).
- **Rationale:** Eliminates the three removable library chunks (supabase, Motion, zod) and the logo CLS flag while preserving every user-facing behaviour: live updates, accessible dialogs, full validation, and the CMS workflow.
- **Consequences:** framer-motion is no longer bundled at all; supabase-js and zod load on demand; the logo renders sized once its owner re-uploads it (existing stored logo lacks the new fields until replaced). Reduced-motion users get instant dialog transitions (global reduced-motion CSS already zeroes transition durations). Live updates for a visitor who never interacts begin after the 15 s fallback.
- **Related documents:** `docs/ARCHITECTURE.md` (§8 islands, §23 performance), `docs/DECISIONS.md` DEC-033 (realtime), DEC-035 (reviews), DEC-046/DEC-047/DEC-048 (perf pass), `lib/realtime/channels.ts`, `components/islands/{MobileNav,GalleryLightbox,ReviewModal,InquiryForm}.tsx`, `lib/cms/storage.ts`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Operator re-uploads the logo once so the explicit dimensions appear; re-run a mobile PageSpeed audit to confirm the unused-JS drop (react-dom remains, by design).

### DEC-050 — Remove react-dom from the homepage initial load

- **ID:** DEC-050
- **Title:** Remove react-dom from the homepage initial load
- **Status:** Accepted
- **Date:** 2026-09-30
- **Context:** After DEC-049 the only remaining "unused JavaScript" flag was `client.BcauovTw.js` — react-dom (65.9 KiB) — pulled in by the first React island to hydrate. The homepage started 19 islands: `client:idle` chrome (header/footer brand + panels, floating Messenger, SEO), `client:media` mobile nav, and above-the-fold `client:visible` (hero, trust strip). Astro's `client:visible`/`client:idle` lazily import the component and its dependencies, so removing React from the always/early-hydrating islands keeps react-dom out of the initial graph entirely.
- **Decision:** Move the public chrome off React and delay the interactive dialogs. (1) **Static chrome**: header brand, footer panels, floating Messenger are server-rendered Astro (no hydration). (2) **Vanilla live updates**: a small runtime (`lib/live/liveChrome.ts`) subscribes via the existing interaction-gated channel registry and, on a debounced event, re-fetches the current URL with a cache-busting query (`?live=<ts>`) and swaps `[data-live-section]` nodes with the fresh SSR markup; the seo row patches the current tab's metadata. (3) **Static homepage hero + trust ticker**: `Hero.astro`/`TrustStrip.astro` render server-side (the hero previously delayed LCP until hydration — removing that also protects LCP); CMS icons are rendered to static SVG on the server (`lib/ssrIcon.ts`). (4) **Vanilla mobile nav**: `MobileNav.astro` + a small script replace the React island. (5) **Load-on-click dialogs**: the review modal and gallery lightbox are mounted on first trigger click via dynamic `import()` (`islands/reviewMount.tsx`, `islands/lightboxMount.tsx`), so react-dom + the dialog code load only when opened. (6) **Deferred content islands**: the remaining homepage sections stay React but hydrate with `client:visible={{ rootMargin: "0px 0px -20% 0px" }}` so they only import React once scrolled into the upper viewport.
- **Alternatives considered:** Keep react-dom and accept the flag — rejected (the user prioritised mobile metrics and the fix was bounded). Full de-React of every island (dialogs, carousel, accordion) — rejected as a larger rewrite for marginal gain; interaction-loaded dialogs keep that code on React without shipping it initially. Targeted per-field DOM patching for live chrome — rejected in favour of the generic section swap (reuses exact SSR markup, no per-field code).
- **Rationale:** Removes the only remaining flagged chunk from the homepage's initial JavaScript without changing what visitors see or loosening live updates, dialogs, forms or SEO.
- **Consequences:** The homepage initial graph no longer includes react-dom (verified: its only static importers are the lazy mount modules). Live chrome updates now re-render server-side (cache-busted) — a low-frequency full SSR fetch per realtime burst. Interaction-loaded dialogs fetch their chunk on first open. React remains for the below-the-fold sections and all other pages' interactive islands (contact form, gallery page, etc.), so react-dom still loads when those are reached. `live.css` is now imported statically by `BaseLayout.astro` (the static chrome depends on it).
- **Related documents:** `docs/DECISIONS.md` DEC-033 (realtime), DEC-046/047/048/049 (perf pass), DEC-035 (reviews), `lib/live/liveChrome.ts`, `components/{Hero,TrustStrip,MobileNav,Header,Footer,FloatingMessenger}.astro`, `components/islands/{reviewMount,lightboxMount}.tsx`, `layouts/BaseLayout.astro`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Re-run a mobile PageSpeed audit to confirm react-dom is absent from the homepage's initial JS; browser-QA the live chrome refresh, mobile nav, review modal and lightbox; optionally delete the now-unused `islands/*.tsx` chrome components (kept for now, tree-shaken from the bundle).

### DEC-051 — Deep-ink CTA label on coral (AA contrast) and list semantics fix

- **ID:** DEC-051
- **Title:** Deep-ink CTA label on coral (AA contrast) and list semantics fix
- **Status:** Accepted
- **Date:** 2026-10-01
- **Context:** A mobile accessibility audit (Lighthouse) flagged two failures. (1) **Contrast:** the coral CTAs (header "Book Now", and the homepage's "Compare all packages", "Send Us a Review", "Read all FAQs" buttons, which `global.css` renders in the primary coral treatment) use a white label on `#FF6B5B` — ~2.8:1, below the WCAG AA 4.5:1 bar for normal text. The white label had been introduced per an explicit client direction (`3963ff5`), which diverged from DEC-040's documented AA-compliant deep-ink label. (2) **List semantics:** `LiveSteps.tsx` rendered `<Reveal>` (a `<div>`) as the direct child of `<ol class="steps">`, wrapping each `<li class="step">`; screen readers require `<li>` to be a direct child of `<ul>`/`<ol>`/`<menu>`, so both the non-`<li>` children and the orphaned `<li>`s were flagged.
- **Decision:** (1) Restore the deep-ink label by setting `--color-on-coral` back to `#1f1814` (DEC-040's value) — 6.26:1 on `#ff6b5b` and 4.96:1 on the hover `--color-coral-strong #ee5342`, both AA-compliant. The exact brand coral `#FF6B5B` is unchanged; only the label colour changes. This fixes every coral CTA at once because they all consume the token (`Button.astro`, `Header.astro`, `mobile-nav.css`, `inquiry-form.css`, `global.css` homepage override, `live.css`). (2) In `LiveSteps.tsx`, make `<li className="step">` the direct child of the `<ol>` and place `<Reveal>` inside it, matching the existing list pattern in `LiveGallerySection`/`LiveShowcaseSection`; no change to the shared `Reveal` component.
- **Alternatives considered:** Darken `--color-coral`/`--color-coral-strong` until white passes 4.5:1 — rejected (changes the exact client brand colour and has a wide blast radius across fills, gradients, rules and icons). Keep white and enlarge the label to "large text" (3:1) — rejected (the buttons are 14px/600, below the large-text threshold, and even 3:1 is not met at 2.8:1). Add `as`/`asChild` to `Reveal` to render the `<li>` itself — rejected (the existing gallery/showcase convention already nests `Reveal` inside the `<li>`, so restructuring `LiveSteps` is the smaller, consistent change).
- **Rationale:** A single token value (`--color-on-coral`) restores AA contrast while preserving the client-directed brand coral exactly, and it is the value already recorded in DEC-040. The list fix restores valid semantics with a two-line restructure and no shared-component change.
- **Consequences:** All coral CTAs (header, homepage secondary-as-primary buttons, mobile-nav CTA, inquiry submit) now render a deep-ink label; the rollover/hover coral also passes at 4.96:1. Visual change is confined to label colour. The white-label client direction is explicitly superseded by this record. No JS, data, API, or layout change.
- **Related documents:** DEC-040 (original deep-ink palette decision), `src/styles/tokens.css`, `src/components/islands/LiveSteps.tsx`, `src/styles/global.css` (homepage secondary-as-primary rule), `docs/REQUIREMENTS.md` (REQ-ACC-008), `docs/DESIGN-SYSTEM.md` (§heading "Accessible contrast and states").
- **Supersedes / Superseded by:** Supersedes the white-label portion of the `3963ff5` UI pass.
- **Open questions or follow-up:** Re-run the mobile accessibility audit to confirm both failures clear; browser QA of the coral CTA label on header/homepage/mobile-nav/inquiry submit; confirm the client accepts the deep-ink label over the previously requested white.

### DEC-052 — Phase 0 SEO remediation: www canonical host, confirmed facts, GA4 path

- **ID:** DEC-052
- **Title:** Phase 0 SEO remediation: www canonical host, confirmed facts, GA4 path
- **Status:** Accepted
- **Date:** 2026-10-05
- **Context:** The Phase 0 baseline audit (`docs/seo/PHASE-0.md`) confirmed launch-blocking issues: every canonical/OG/sitemap URL used the non-www host while the live apex domain 308-redirects to `www` (so every canonical redirected); the live `/services` H1 contained internal test copy ("Photobooth testing"); public pricing said "Price Starts $150" while packages start at $350; the hero displayed an unverified "5 star-rated" claim with placeholder testimonials; `Public Liability ensured` was misspelled; the contact email existed in the CMS but was never rendered; `og:image`/FAQ header fell back to hotlinked Pexels placeholders; and no analytics existed. The client then confirmed: official canonical domain `https://www.melbournephotoboothhire.com.au/`; packages start from $350; Public Liability Insured is current; business email `melbournephotoboothhire.au@gmail.com`; no Google Business Profile yet; GA4 approved; the three services and four target occasions; on-site testimonials remain placeholders to be replaced through the CMS.
- **Decision:**
  1. **Canonical host.** `astro.config.mjs` `site`, the explicit sitemap URL list, `public/robots.txt` and the `BaseLayout` fallback origin all use `https://www.melbournephotoboothhire.com.au`. The apex → www redirect is left to the existing Vercel/DNS configuration (already in place).
  2. **Content corrections.** The live CMS rows were corrected via `scripts/phase0-cms-fixes.mjs` (mirrored in `supabase/migration-phase0-seo-fixes.sql`): test H1 replaced with "Photobooth hire services in Melbourne"; pricing ledes and the FAQ answer now say "Packages start from $350" (the $150 extended-hire add-on price is retained as an add-on); the hero's unverified "5 / star-rated" stat is replaced by the derived services count ("3 / booth experiences"); "ensured" → "insured"; phones formatted as approved; package card duration label, duplicate inclusion, US spelling and "Full Liability Insured" label corrected; `contactEmail` set and rendered in the contact aside and footer.
  3. **Trust and schema.** `BaseLayout` adds a `ProfessionalService` node (name, URL, logo, telephone, email, Melbourne + Victoria `areaServed`, `parentOrganization`, `sameAs`) and expands `Organization` (`logo`, expanded `areaServed`). `/services` emits one `Service` node per confirmed booth, linked to `#localbusiness`. No postal address is emitted (mobile service-area business; none confirmed). No `Review`/`AggregateRating` is emitted: the testimonials are placeholders and Google does not support self-serving review snippets. No Google Business Profile or review URL is invented (`reviewUrl` stays empty and the footer link stays hidden).
  4. **Imagery.** The FAQ header no longer uses the Pexels `ctaImage` (it uses a client-uploaded service photo); the eight seeded Pexels gallery rows have `highlight` cleared so the homepage showcase and about story use client photos. The gallery page intentionally renders all public rows, so those eight rows remain until the client replaces or removes them in the admin.
  5. **Analytics.** GA4 is implemented in `BaseLayout`, env-gated on `PUBLIC_GA4_MEASUREMENT_ID` (validated `G-` format) and loaded with `async`; a blank value emits nothing. No Measurement ID is invented or hardcoded.
- **Alternatives considered:** Switching the site to non-www to match the code (rejected: the client confirmed www and the live host already serves www); deleting the placeholder gallery rows or repointing them at client photos (rejected: deletion is out of scope and repointing would duplicate images); emitting `LocalBusiness` with a fabricated address or `priceRange` (rejected: invented facts); adding `Review`/`AggregateRating` for placeholder testimonials (rejected: misleading and ineligible); hardcoding a GA4 ID (rejected: no confirmed ID).
- **Rationale:** Aligns every canonical signal with the host actually serving content, removes misleading/test content, represents only client-confirmed facts in visible copy and structured data, and prepares measurement without inventing identifiers — all inside the existing Astro/CMS architecture with no new dependencies.
- **Consequences:** Canonicals, OG URLs, JSON-LD and sitemap now use www; the CMS content changes are live immediately (within the edge cache window). The `page_seo` OG images now point at client-uploaded service photos. GA4 stays inert until the Measurement ID is supplied in Vercel env. The eight Pexels gallery rows still appear on the gallery page and must be replaced by the client.
- **Related documents:** `docs/seo/PHASE-0.md` (baseline audit), DEC-016 (SEO foundation; domain clarified), DEC-021 (SEO module), DEC-024/DEC-028 (Supabase SSR + edge cache), `scripts/phase0-cms-fixes.mjs`, `supabase/migration-phase0-seo-fixes.sql`, `src/layouts/BaseLayout.astro`, `src/pages/services.astro`, `src/pages/faq.astro`.
- **Supersedes / Superseded by:** Clarifies DEC-016's domain choice (non-www → www); does not supersede DEC-016 otherwise.
- **Open questions or follow-up:** Supply `PUBLIC_GA4_MEASUREMENT_ID`; confirm the Search Console property matches the www host; replace or remove the eight placeholder gallery rows; confirm the real `reviewUrl` once a Google Business Profile exists; decide on `FAQPage`/breadcrumb schema and the event-type content depth in a later phase.

### DEC-053 — Breadcrumb navigation with BreadcrumbList schema; footer heading semantics

- **ID:** DEC-053
- **Title:** Breadcrumb navigation with BreadcrumbList schema; footer heading semantics
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** `docs/seo/PHASE-0.md` (M4/M5) and `docs/seo/PHASE-1.md` (§11/13) identify two cheap, low-risk gaps: no breadcrumbs (visual or `BreadcrumbList` schema) on a shallow 9-URL site, and repeated footer `<h2>`s ("Follow", "Explore", "Legal", CTA title) on every page diluting the semantic outline. `BaseLayout` already accepts extra `structuredData` nodes but only `/services` used it.
- **Decision:**
  1. **Breadcrumbs.** New `src/lib/seo.ts:buildBreadcrumbList()` builds a `BreadcrumbList` node with absolute URLs; `LivePageHeader` renders the matching visual trail inside the page header above the eyebrow (Home › Page, `aria-label="Breadcrumb"`, `aria-current="page"`). All eight inner pages (services, packages, gallery, about, faq, contact, privacy, terms) emit the node via `structuredData` and pass the trail through the header's `breadcrumbs` prop (legal pages via `LiveLegalPage`). The homepage is excluded (single-item trail has no value). No new URLs are created; the sitemap list is unchanged.
  2. **Footer headings.** `Footer.astro` demotes the four repeated `<h2>`s to `<p class="footer-heading">` / `<p class="footer-cta-title">` with identical visuals. Scoped selectors and the `live.css` mirrors (`footer-social`, `footer-cta`) cover both the old `h2` and new class selectors so live-patched chrome stays pixel-identical.
- **Alternatives considered:** Adding `FAQPage` schema now (rejected: rich results ended May 2026, no display value — `PHASE-1 §11`); adding `Review`/`AggregateRating` for on-site testimonials (rejected: self-serving, ineligible); building suburb/location landing pages (rejected: doorway/thin-content risk, `REQ-SEO-021`); storing OG image dimensions (deferred: `page_seo` has no width/height columns, requires migration + admin changes).
- **Rationale:** Breadcrumbs are eligible, low-risk navigation hygiene with display eligibility; heading demotion removes outline dilution without visual change. Both fit the Astro-first, minimal-JS architecture with no new dependencies.
- **Consequences:** Eight pages emit `BreadcrumbList` alongside the existing Organization/ProfessionalService/WebSite/WebPage graph (`/services` appends to its `Service` nodes). No ranking change is promised; search-engine validation remains pending. OG dimensions and new service/occasion/location pages remain separate decisions requiring confirmation.
- **Related documents:** `docs/seo/PHASE-0.md` (M4/M5), `docs/seo/PHASE-1.md` (§10/11/13), `docs/REQUIREMENTS.md` (REQ-SEO-011, REQ-NAV-006/007, REQ-SEO-021/022), `src/layouts/BaseLayout.astro`, `src/components/Breadcrumbs.astro`, `src/lib/seo.ts`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Dedicated 360/occasion pages need explicit approval (`REQ-SEO-021`); OG image dimensions need a `page_seo` migration decision; GBP/review-URL, real photos, and Search Console verification remain client/external tracks.

### DEC-054 — Internal-linking pass: card secondary links, services → gallery

- **ID:** DEC-054
- **Title:** Internal-linking pass: card secondary links, services → gallery
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** `docs/seo/PHASE-1.md` (§10) prescribes contextual internal links between commercial pages (services ↔ packages ↔ gallery ↔ inquiry). The audit found: homepage booth cards linked only to `/contact?service=` (no path to the booth detail anchors); package cards linked only to `/contact?package=` (no path back to services); service sections linked to contact/packages but not the gallery. `LiveCard` exposed a single `href`/CTA, so any second link needed a component extension.
- **Decision:**
  1. **`LiveCard` secondary link.** New optional `secondaryHref`/`secondaryLabel`/`secondaryAriaLabel` props render an underlined tertiary text link beside the primary CTA. The booking button stays dominant; the link is omitted when unset, so existing callers are unaffected. Styles in `styles/live.css` (`.card-secondary`); the unused legacy `Card.astro` is untouched.
  2. **Wiring (all derived from live CMS rows, no invented targets):** homepage booth cards → `/services#<id>` ("Learn more", aria-labelled with the service name); homepage + packages-page package cards → `/services` ("Compare services"); each `/services` section links "See it in the gallery" → `/gallery` under its image (`.service-media-link`).
  3. **Already-present links kept as-is:** showcase → `/gallery`, FAQ teaser → `/faq`, gallery page → `/services`, contact page → `/services` + `/packages`, package CtaBands → `/contact` + `/services`.
- **Alternatives considered:** Linking each package card to a specific booth section (rejected: packages carry no service relation — inventing one would fabricate a data dependency); adding contextual links inside FAQ answers (deferred: requires a CMS per-FAQ link field plus client-approved targets, a schema + editor change); footer service sub-links (deferred until dedicated booth pages exist).
- **Rationale:** Closes the hub loop (services ↔ packages ↔ gallery ↔ inquiry) with descriptive anchor text using only confirmed routes and live CMS ids, inside the existing island architecture with no new dependencies and no visual redesign.
- **Consequences:** No new URLs; sitemap unchanged. Anchors match section `id={service.id}` (same source as the existing jump nav). No ranking change is promised; search-engine validation remains pending.
- **Related documents:** `docs/seo/PHASE-1.md` (§10), `docs/REQUIREMENTS.md` (REQ-NAV-006), `src/components/live/LiveCard.tsx`, `src/components/islands/LiveServicesSection.tsx`, `src/components/islands/LivePlansSection.tsx`, `src/components/islands/LivePackagesSection.tsx`, `src/components/islands/LiveServiceSections.tsx`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Per-FAQ contextual links need a CMS link-field decision; wedding/corporate pages still need explicit approval (`REQ-SEO-021`) — 360 approval consumed by DEC-055.

### DEC-055 — Dedicated 360 Video Booth page (B1): route, CMS key, hub rewiring

- **ID:** DEC-055
- **Title:** Dedicated 360 Video Booth page (B1): route, CMS key, hub rewiring
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** `docs/seo/PHASE-1.md` (§8–9) identifies the 360 cluster (*360 photobooth melbourne / 360 video booth melbourne / 360 booth hire melbourne*) as the strongest service-specific intent with competitor evidence, represented only as a `/services` anchor. The user explicitly approved a dedicated page (`REQ-SEO-021` gate passed for this URL only) with client-finalized content.
- **Decision:**
  1. **Route.** `/360-video-booth-melbourne` (`src/pages/360-video-booth-melbourne.astro`, SSR + edge SWR like all public pages). Not added to main nav (keeps 7-item `REQ-NAV-002`); entry via hub links. Sitemap registry 9→10 URLs.
  2. **CMS key.** New `"360"` page key: `BoothPageContent` type (header, steps, pricing block, best-for, venue notes, FAQ copy, ctaBand, seo — reusing `ProcessStep`/`AboutValue` shapes), `boothPageSchema`, empty-shape seed fallback (never invented copy; unfilled sections omit themselves), `supabase/migration-360-page.sql` (extends both key checks; operator-run once), `schema.sql` aligned (also backfills the previously missing privacy/terms keys so fresh environments match production), admin registry entry + `BoothPageEditor` + `/admin/360-page` route + SEO-module row.
  3. **Rendering.** `LiveBoothSections` island (blob via `useLiveDoc`, FAQs via `useLiveRows`, steps reuse `.steps` styles) + `LivePageHeader` (in-header breadcrumbs) + highlighted-FAQ block + gallery/services text links + `LiveCtaBand` to `/contact?service=360-video-booth`. Pricing panel omits itself on blank price (packages CTA remains). `Service` schema node on the new URL (description from the live module row); `BreadcrumbList` included.
  4. **Hub rewiring.** `serviceDetailHref()` map in `src/lib/seo.ts` (single entry, extendable only on approval): homepage 360 card and `/services` 360 section link to the page instead of the anchor; `/services` stays the hub.
- **Alternatives considered:** One section per booth page for all three booths (rejected: only 360 has the intent evidence; premium/roaming stay sections until the model proves); keyword-filtered 360 FAQs (rejected: fragile string matching — highlight order is the explicit signal); per-package→booth mapping (rejected: no such relation exists); booth-filtered gallery (rejected: same reason — honest general link instead).
- **Rationale:** Captures the evidenced 360 intent with a full commercial section while reusing every established pattern (SSR, islands, CMS blobs, contextual enquiry, sitemap discipline) and publishing zero unconfirmed facts.
- **Consequences:** New indexable URL (GSC inspection + indexing request post-deploy). `Service` schema now exists on two URLs (anchor node on `/services` kept stable to avoid churning indexed anchors). Migration must be operator-run before CMS saves; until then the page renders the empty fallback (verified 200, no crash, sections omitted).
- **Related documents:** `docs/seo/PHASE-1.md` (§3, 8–9), `docs/REQUIREMENTS.md` (REQ-SEO-021 approved for this URL; REQ-NAV-002/006), `docs/ARCHITECTURE.md` (§18), DEC-036 (contextual enquiry), DEC-053 (breadcrumbs), DEC-054 (internal links).
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** CMS `360` rows must be filled before this deploys (publish gate); wedding/corporate stay sections pending GSC query evidence; GBP track stays last per client direction.

### DEC-056 — Per-FAQ contextual link pair (single, internal-only)

- **ID:** DEC-056
- **Title:** Per-FAQ contextual link pair (single, internal-only)
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** `docs/seo/PHASE-1.md` (§10) prescribes contextual links from FAQ answers into commercial pages, but answers render as plain text (`LiveAccordion`: `<p>{item.answer}</p>`) with no link capability. Rich text would be a larger security/content change; an invented answer→page mapping would fabricate editorial intent.
- **Decision:**
  1. **One optional pair per FAQ** (`linkLabel` + `linkHref`): set together or left blank together, enforced by a `superRefine` on the faq item (field-specific errors via the existing `toFieldErrors` path). One link per answer keeps the editor simple and avoids link-stuffing.
  2. **Internal-only:** href must match `^/(?!/)[^\s]*$` (relative path, anchors and `?service=`/`?package=` queries allowed; external, protocol-relative, `javascript:` and whitespace paths rejected). The DB check additionally rejects whitespace; the renderer re-checks before emitting, so rows written outside the admin can never produce an external link.
  3. **Plumbing:** nullable `link_label`/`link_href` columns (`migration-faq-links.sql` + `schema.sql`; existing rows unaffected), `FaqItem` + `faqFromRow` + `LiveAccordionItem` extended, editor create/edit fields + detail row, single link rendered under the answer (`.accordion__link`, dark-tone aware). Covers `/faq`, homepage teaser, and 360 page at once. Dead `Accordion.astro` untouched.
  4. **No pre-filled links:** targets are per-row CMS content chosen in the editor, not invented here.
- **Alternatives considered:** Rich-text answers (rejected: sanitization burden, disproportionate scope); multiple links per answer (rejected: complexity without proven gain); hardcoded answer→page mapping (rejected: fabricated editorial intent).
- **Rationale:** Closes the last `PHASE-1 §10` loop with the smallest safe change: structured data instead of markup, enforced pairing, triple-layer internal-only guarantee (Zod + DB + render), fully backward compatible.
- **Consequences:** `rowMappers.ts` uses a regen-tolerant intersection type until `supabase gen types` is re-run post-migration (noted in code). Migration is operator-run. Suggested first links (CMS entry, not code): pricing answer → `/packages`, 360 answer → `/360-video-booth-melbourne`, booking answer → `/contact`.
- **Related documents:** `docs/seo/PHASE-1.md` (§10), `docs/REQUIREMENTS.md` (REQ-NAV-006, REQ-FAQ-006), DEC-054 (internal links), `src/components/live/LiveAccordion.tsx`, `src/components/admin/editors/FaqsModuleEditor.tsx`.
- **Supersedes / Superseded by:** —
- **Open questions or follow-up:** Fill the first per-row links in admin after deploy; OG dimensions, sitemap `lastmod`, and font trim remain separate batches.

### DEC-057 — Footer service-pages sub-list driven by the detail-page registry

- **ID:** DEC-057
- **Title:** Footer service-pages sub-list driven by the detail-page registry
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** The dedicated 360 page (DEC-055) had no footer entry, and future approved service pages will need one. A new footer column would break the 4-column grid; CMS-driven footer labels would duplicate content ownership (nav labels are already static IA in `NAV_ITEMS`).
- **Decision:**
  1. **Single source.** `SERVICE_DETAIL_PAGES` in `src/lib/seo.ts` now holds `{ href, label }` per entry (labels are stable IA names); `serviceDetailHref()` behavior unchanged, new `serviceDetailPages()` feeds `SERVICE_LINKS` in `src/lib/navigation.ts`. Future approved pages extend the registry only — no footer edit.
  2. **Placement.** A `footer-subnav` list (`aria-label="Service pages"`) inside the existing Explore nav, below a hairline separator, inheriting the nav link styles at small size. No grid change, no new heading level (consistent with DEC-053).
- **Alternatives considered:** New footer column (rejected: breaks the responsive 4-column grid); CMS-driven labels (rejected: duplicates ownership, nav labels are static precedent); hardcoding the 360 link in the footer (rejected: interstitial duplication — the registry already owns the href).
- **Rationale:** Smallest change that lists the page on every screen while making the next approved service page a one-line registry addition.
- **Consequences:** Footer on all pages links `/360-video-booth-melbourne`. No sitemap/nav-structure change.
- **Related documents:** DEC-055 (detail-page registry), DEC-053 (footer heading semantics), `docs/REQUIREMENTS.md` (REQ-NAV-006/008).
- **Supersedes / Superseded by:** — Extends DEC-055.
- **Open questions or follow-up:** None.

### DEC-058 — Premium + Roaming booth pages by generalizing the booth pattern

- **ID:** DEC-058
- **Title:** Premium + Roaming booth pages by generalizing the booth pattern
- **Status:** Accepted
- **Date:** 2026-10-06
- **Context:** DEC-055 proved the dedicated-booth model with the 360 page. The remaining services (Premium, Roaming) had only `/services` anchors while carrying distinct commercial intent (`PHASE-1 §9`: open-air/premium and roaming queries). The user approved building both.
- **Decision:**
  1. **Generalize, don't duplicate.** `LiveBoothSections` takes `pageKey`; `BoothPageEditor` takes `pageKey` + `pageName`; the detail registry holds all three entries (footer, cards, hub sections update with no further edits).
  2. **Two routes** (`/premium-photobooth-melbourne`, `/roaming-photobooth-melbourne`), same assembly as 360: header + in-header breadcrumbs, booth sections, gallery/services links, contextual CTA, per-page `Service` node (module-row description) + `BreadcrumbList`. Sitemap 10→12. Seed fallbacks are empty shapes; `migration-booth-pages.sql` extends both key checks; `schema.sql` aligned; `seed-premium/roaming-page.sql` furnish copy derived strictly from confirmed module/FAQ text (both pass the real `boothPageSchema`).
  3. **No booth-specific prices confirmed** (packages are duration-based), so both pricing panels omit themselves by the established rule; conversion runs via packages + enquiry CTAs.
  4. **Differentiation honesty.** The three pages share structure but must not share substance: each seeder draws only on its own booth's module row (open-air studio vs mingling vs 360 platform). Near-duplicate CMS copy across blobs would set the pages competing — flagged, not solved, in code.
- **Alternatives considered:** Duplicating the island/editor per booth (rejected: triple maintenance for identical logic); one dynamic `[booth].astro` route (rejected: all public pages are explicit files, and SSR routes aren't sitemap-discovered anyway); templated copy with swapped nouns (rejected: doorway-pattern risk — each seeder is hand-derived per booth).
- **Rationale:** Completes the service architecture (`PHASE-1 §9`) at minimal marginal cost by generalizing proven pieces, publishing zero unconfirmed facts.
- **Consequences:** `/services` title kept stable (revisit on GSC evidence only). Live DB already carries all three booth rows (verified via anon read); publish gate for premium/roaming is CMS review of the seeded copy, not furnishing.
- **Related documents:** DEC-055 (established pattern), `docs/seo/PHASE-1.md` (§3, 8–9), `docs/REQUIREMENTS.md` (REQ-SEO-021 approved for these URLs).
- **Supersedes / Superseded by:** — Extends DEC-055/057.
- **Open questions or follow-up:** GSC query evidence decides whether wedding/corporate stay sections; GBP track stays last.

### DEC-059 — OG image equals hero image per page; shared sitemap registry; heading/H1/404 hygiene

- **ID:** DEC-059
- **Title:** OG image equals hero image per page; shared sitemap registry; heading/H1/404 hygiene
- **Status:** Accepted
- **Date:** 2026-10-09
- **Context:** The user directed that every page's OG social image must be its hero section background image. Booth/legal pages with empty CMS OG rows emitted no `og:image` (summary card); the sitemap was a hardcoded 12-URL array that new pages could silently miss; the gallery grid had no H2, the contact aside used a parentless H3, booth blobs seed empty H1s, and `/404.html` served a soft-200 duplicate.
- **Decision:**
  1. **OG = hero rule.** Resolution chain per page: CMS SEO `ogImage.src` → page hero/header background `src` → omit. Alt follows the same chain (brand name as final fallback in `BaseLayout`); `og:image:width/height` emit only when the hero fallback supplies intrinsic dims (SEO rows store no dims). Legal pages (no photographic header) fall back to the home hero as the brand-level image.
  2. **Shared sitemap registry.** `PUBLIC_ROUTE_PATHS` in `lib/seo.ts` is the single source; `astro.config.mjs` maps it to absolute URLs (TS import verified by build; sitemap now 14 URLs).
  3. **Heading hygiene.** Gallery grid gains a visually-hidden H2 with `aria-labelledby` (replacing `aria-label`); contact-aside "Follow" H3 becomes a `<p>` matching the footer pattern (footer already uses `<p>` headings); `LivePageHeader` gains `fallbackTitle` so empty CMS titles render a descriptive H1 instead of an empty one (wired on all 3 booth + 2 occasion pages).
  4. **`/404.html` redirect.** `vercel.json` 302s `/404.html` → `/404` (platform-level, no code path change).
- **Alternatives considered:** Global default OG image (rejected: reintroduces the Phase-0 placeholder-sharing risk; the hero chain always reflects the page). CMS-stored OG dimensions (rejected: requires a `page_seo` migration for marginal social-render gain). Demoting footer headings further (rejected: already `<p>`, no issue).
- **Rationale:** Every share renders a real page image with zero CMS action required, while a client-uploaded OG image still wins; sitemap drift becomes impossible; no empty H1 can ship.
- **Consequences:** Until real CMS photos replace placeholders, some OG images are Pexels/mock URLs (same images as the hero — consistent, temporary). `vercel.json` is new repo surface (redirects only).
- **Related documents:** `docs/seo/PHASE-0.md` (M5, M11, M12), `docs/seo/PHASE-1.md` (§11), DEC-052 (OG fallback removal — narrowed, not reversed: no stock is hardcoded; pages pass their real hero).
- **Supersedes / Superseded by:** — Narrows DEC-052 §OG.
- **Open questions or follow-up:** Real photo replacement via CMS (client assets); social-debugger spot check post-deploy.

### DEC-060 — Wedding + Corporate occasion pages on the booth content shape

- **ID:** DEC-060
- **Title:** Wedding + Corporate occasion pages on the booth content shape
- **Status:** Accepted
- **Date:** 2026-10-09
- **Context:** `PHASE-1` §§3, 8–9 identifies wedding/corporate occasion intent as high commercial value with competitor evidence and no local-operator dedicated URL observed; DEC-058 left the occasion decision to GSC evidence. The user approved building both pages now (implementation Track 2), with GBP deferred to a later client handoff.
- **Decision:**
  1. **Reuse, don't invent.** Occasion pages reuse `BoothPageContent` + `boothPageSchema` + `BoothPageEditor` + `LiveBoothSections` with new `wedding`/`corporate` keys (`CmsPageKey`, seed, `migration-occasion-pages.sql`, `schema.sql` aligned). No new CMS machinery; RLS/Realtime/admin save-load flow automatically.
  2. **Two routes** (`/wedding-photobooth-melbourne`, `/corporate-photobooth-melbourne`): header + breadcrumbs, occasion sections, `OccasionCrossLinks` (sibling + services + gallery), contextual `/contact` CTA, `BreadcrumbList` only (no `Service` node — occasions are not services; no `FAQPage`/review markup per schema strategy). Sitemap 12→14 via the DEC-059 registry; footer gains an Occasions sub-list from the new occasion registry; SEO admin + dashboard extended.
  3. **Header/OG imagery.** Occasions have no service-module row, so the header/OG source is the CMS header upload with home-hero fallback (OG = hero rule, DEC-059).
  4. **Differentiation honesty.** Same structure, distinct substance required: wedding (run-sheet timing, styling, guest flow) vs corporate (branding, activations, invoicing). Templated copy with swapped nouns is a doorway-pattern risk — flagged for the CMS copy pass, not solved in code. Birthday/private stays a section, not a page; no suburb doorways.
- **Alternatives considered:** New bespoke occasion content model (rejected: duplicates the booth shape for identical sections); one dynamic `[occasion].astro` route (rejected: public pages are explicit files); four occasion pages incl. birthday/private (rejected: thin intent, doorway risk).
- **Rationale:** Highest-value `PHASE-1` gap closed at minimal marginal cost on proven pieces; user-approved scope expansion under REQ-SEO-021.
- **Consequences:** Publish gate is client-confirmed CMS copy + real photos for both blobs (seed shapes are empty; sections omit until saved). Production DB needs `migration-occasion-pages.sql` run once. GBP/review wiring untouched (deferred).
- **Related documents:** `docs/seo/PHASE-1.md` (§§3, 8–9, 16), DEC-055/058 (pattern), DEC-059 (OG/sitemap registries).
- **Supersedes / Superseded by:** — Extends DEC-058.
- **Open questions or follow-up:** CMS copy + photography for both pages; GSC monitoring for cannibalization vs `/services`; GBP review URL handoff later.

### DEC-061 — Persisted OG image dimensions; per-page OG/keyword variants in seeders

- **ID:** DEC-061
- **Title:** Persisted OG image dimensions; per-page OG/keyword variants in seeders
- **Status:** Accepted
- **Date:** 2026-10-09
- **Context:** DEC-059 made `BaseLayout` emit `og:image:width/height`, but `page_seo` had no columns for them (upload path already captured dims into the draft object, then dropped them on save), so stored OG images never emitted dimensions. Separately, all five booth/occasion seeders shipped blank `ogTitle`/`ogDescription`/`keywords`, leaving OG tags as plain copies of title/description.
- **Decision:**
  1. Nullable `og_image_width/height` columns (`migration-seo-og-dims.sql`, `schema.sql` + `database.types.ts` aligned); `normalizeSeo`/`rowToSeo`/`saveSeo` persist and return them; all 14 templates prefer stored dims, hero fallback otherwise (same-image rule: never attach hero dims to a CMS image).
  2. Distinct social-optimized `ogTitle`/`ogDescription` (≤120/≤400 chars, CTA-led) plus planning-only `keywords` from the Phase-1 map added to all five seeders (`page_contents` SEO block + `page_seo` row each). `twitter:site` stays omitted (no handle confirmed); canonical overrides stay blank (self-canonical correct); meta-keywords tag stays unrendered.
- **Alternatives considered:** Deriving dims at render by downloading images (rejected: slow, fragile); rendering meta keywords (rejected: ignored by Google, against convention).
- **Rationale:** Completes the DEC-059 OG contract with zero new dependencies; seeder values are CMS-editable planning defaults, never ranking claims.
- **Consequences:** Existing `page_seo` rows predate the variants (`on conflict do nothing` never overwrites) — live rows need admin edits in `/admin/seo` or delete + re-seed to pick them up; dimensions appear only after the migration runs and an OG image is (re-)saved.
- **Related documents:** DEC-059, DEC-060, `docs/seo/PHASE-1.md` (§3 keyword map).
- **Supersedes / Superseded by:** — Extends DEC-059.
- **Open questions or follow-up:** Run `migration-seo-og-dims.sql` on production; GSC/social-debugger spot check post-deploy.

### DEC-062 — "Must Try" roving photographer: enquiry radio + package/add-on copy

- **ID:** DEC-062
- **Title:** "Must Try" roving photographer: enquiry radio + package/add-on copy
- **Status:** Accepted
- **Date:** 2026-11-27
- **Context:** The client asked for a pre-booking "Must Try" roving photographer option: a Yes/No radio on the enquiry form, the line "Must Try – Roving Photographer: Add-on, Great Deal" on every package card, "Final pricing is confirmed at enquiry." as the homepage packages introduction, and the "Level Up Your Experience – Add a Roving Photographer!" marketing copy placed in the /packages add-ons section.
- **Decision:**
  1. New required `rovingPhotographer` Yes/No radio on the enquiry form (`src/lib/validation/inquiry.ts`, `src/components/islands/InquiryForm.tsx`), preselected to No so the form is never blocked; stored as non-nullable boolean `roving_photographer` default false (`supabase/migration-inquiry-roving-photographer.sql`, `schema.sql` + `database.types.ts` aligned); shown in Admin → Inquiries and forwarded to EmailJS as `roving_photographer` ("Yes"/"No"). The EmailJS dashboard template needs one manual line — `Roving Photographer: {{roving_photographer}}` — so the answer reaches Gmail.
  2. CMS copy (live database, applied 2026-11-27): homepage `packagesHeading.lede` set to "Final pricing is confirmed at enquiry."; the Must Try line appended to all 9 package `inclusions` (including the Photographer W/ Instant Print card, per operator choice); /packages `addonsHeading` set to Popular Add-Ons / the Level Up title / the Take-your-event-coverage lede; the `professional-photography` add-on row renamed to "Roving Photographer" with the More-coverage detail (id kept, so the camera icon is unchanged).
- **Alternatives considered:** Optional (unanswered-allowed) radio — rejected (operator chose required with No default). Excluding the photographer package card from the Must Try line — rejected (operator chose all 9 cards). A free-text add-on field instead of Yes/No — rejected (client asked for a radio; a boolean keeps admin/EmailJS reporting plain).
- **Rationale:** Follows the DEC-036 pattern (CMS-driven options, server re-validation, admin visibility, EmailJS forward); smallest change that answers all four client asks with no new dependencies.
- **Consequences:** `migration-inquiry-roving-photographer.sql` must run in the Supabase SQL editor BEFORE the matching code is deployed — until then, submissions fail at insert with a 503 (validation itself already accepts the field). Seed/mock fallbacks were left unchanged; fresh environments show pre-existing fallback copy until the CMS rows are saved.
- **Related documents:** DEC-026, DEC-031, DEC-036.
- **Supersedes / Superseded by:** — Extends DEC-036.
- **Open questions or follow-up:** Run the migration on production; add the `{{roving_photographer}}` line to the EmailJS template; submit one Yes and one No test enquiry (coordinates a real Gmail send — ask before sending).

## 22. Related Documentation

Conceptual links; each concern is owned by its document (see Section 3):

- `AGENTS.md` — development rules, scope control, agent behavior.
- `README.md` — repository orientation and project constraints.
- `docs/PROJECT.md` — product and business context; authoritative on business questions and known-versus-unconfirmed information.
- `docs/REQUIREMENTS.md` — functional and business requirements; governs required behavior and owns the client-confirmation checklist.
- `docs/TECH-STACK.md` — selected, conditional, and not-selected technologies.
- `docs/ARCHITECTURE.md` — system structure, flows, and boundaries.
- `docs/UI-UX.md` — behavior and experience; `docs/DESIGN-SYSTEM.md` — visual language and reusable styling.
- `docs/DATA-MODEL.md` — data concepts and boundaries; `docs/API.md` — endpoint and integration responsibility boundaries.
- `docs/SECURITY.md` — security requirements and constraints; governs security expectations.
- `docs/TESTING.md` — verification strategy; `docs/DEVELOPMENT.md` — development workflow; `docs/ROADMAP.md` — development phase progression.
- `docs/DEPLOYMENT.md` — owner of deployment and production procedures.

## 23. Scope Exclusions

This document does not become:

- a requirements document (requirements belong in `docs/REQUIREMENTS.md`);
- an implementation guide (implementation belongs in the repository and its owning docs);
- a deployment manual (procedures belong in `docs/DEPLOYMENT.md`);
- a testing plan (verification strategy belongs in `docs/TESTING.md`);
- a business-content source (business facts require client confirmation and belong in confirmed content, not here);
- a place for speculative architecture (unconfirmed ideas stay **Proposed** or **Revisit Required** with explicit triggers, never presented as direction).

Consistent with the project-wide exclusions, decisions here do not introduce reservation engines, payments, checkout, CRM, marketing automation, custom review systems, enterprise CMS machinery, unnecessary services or infrastructure, ranking guarantees, or ongoing campaign scope unless the client explicitly expands the project with rescoped requirements.

## 24. Shot&Prints Boundary

Shot&Prints material is **Reference-Only**. It is historical context from the previous website, not the current brand identity and never a decision, requirement, or implementation fact.

- Reference pricing, inclusions, add-ons, policies, descriptions, imagery, FAQs, testimonials, contact details, and brand language must not appear in any record as decided or confirmed content.
- A record may cite Shot&Prints material only as reference background, explicitly labeled **Reference-Only**, with any carryover marked **Confirmation Required**.

## 25. Acceptance Criteria

This document is complete when:

1. Only `docs/DECISIONS.md` was created; no existing file was modified, no deployment document was created, and no implementation code was created.
2. Purpose, scope, ownership, and authority are defined without overriding requirements or security rules.
3. The documented-choice versus recorded-decision versus implemented-behavior distinction is maintained throughout.
4. Record versus do-not-record guidance covers the material areas in Section 4 with clear exclusions.
5. Exactly the lifecycle statuses Proposed, Accepted, Superseded, Rejected, and Revisit Required are defined, with transitions stated and no additional statuses introduced.
6. A practical record format covers ID, title, status, date, context, decision, alternatives, rationale, consequences, related documents, supersession links, and open questions.
7. The ID convention is defined as an implementation decision of this document with no pre-existing IDs claimed.
8. Proposal, evidence, conflict-resolution, confirmation, and deferral rules are stated.
9. AI-assisted decision-making obligations are explicit.
10. The hierarchy section prohibits authorizing requirement violations, security weakening, invented business facts, or silent overrides.
11. Technology, architecture, security, data/API, testing/development, and deployment handling defer detail to their owning documents and create no new technology choices.
12. Superseding, evidence, and unresolved-decision rules prevent silent history edits and silent approvals.
13. The register invents no historical decisions; records DEC-001 and later exist only via the lifecycle in Sections 5–8.
14. Related documentation, scope exclusions, and the Shot&Prints Reference-Only boundary are explicit.
15. No invented decisions, confirmations, requirements, technologies, tooling, commands, versions, conventions, variables, credentials, addresses, links, or infrastructure details appear.
16. The fixed-price scope discipline (simplicity, maintainability, no overengineering) is preserved.

(End of file)
