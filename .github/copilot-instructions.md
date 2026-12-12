# Nzhelele FM 103.0 Community Radio - Project Instructions

## Station identity and background

- The station identity provided for this project is **Nzhelele FM 103.0 Community Radio**.
- Treat the station as a community radio station, as stated in its name.
- No further verified background information is present in this repository. Do not invent its location, founding date, coverage area, mission, audience statistics, languages, affiliations, contact details, or other history.
- Add station-specific facts only when supplied by the station or verified against a station-approved source. When a fact is not available, ask for it rather than publishing a guess.

## Brand identity and visual direction

- Build a polished, trustworthy, welcoming radio website that clearly serves a community radio station.
- Keep the presentation focused on the station, listening, and station-approved updates. Favor clear hierarchy, readable typography, strong visual contrast, responsive layouts, and purposeful use of audio-related imagery.
- No official logo, color palette, slogan, photography, or other brand assets have been provided. Do not fabricate or imply that a design choice is official. Reuse supplied brand assets and tokens when they become available; otherwise keep design choices neutral and easy to revise.
- Do not use imagery, language, or visual motifs that stereotype the community or imply unverified cultural affiliation.

## Technology stack

- The checkout currently has no application source or dependency manifests, so its framework, runtime, and build tools are not established.
- Before making application changes, inspect the repository and follow its actual manifests, configuration, file organization, and established patterns. Do not introduce a framework, dependencies, or tooling without a clear need and appropriate project approval.
- If implementation requires choosing a stack and the project owner has not specified one, present the relevant options and ask before committing to a foundational choice.

## Coding conventions

- Prefer small, focused, maintainable changes that solve the requested problem without unrelated refactoring.
- Follow the repository's existing formatting, naming, component, styling, and localization conventions. If conventions are not established, use straightforward idiomatic patterns and keep them consistent.
- Keep content, presentation, and behavior appropriately separated. Reuse existing components and design tokens rather than duplicating them.
- Avoid unnecessary dependencies, abstractions, comments, and configuration. Add comments only to clarify non-obvious decisions.
- Handle errors visibly and accessibly. Do not hide failures behind silent fallbacks or fabricated success states.

## Responsive design

- Design mobile-first and verify the experience at narrow phone, tablet, laptop, and wide desktop sizes.
- Prevent horizontal overflow; ensure text, navigation, controls, cards, and media adapt to available space.
- Keep essential station information and listening controls usable on touch screens and with zoom. Do not rely on hover-only interactions.
- Use responsive assets and load media deliberately so the page remains usable on slower connections.

## Accessibility

- Target WCAG 2.2 AA for new and changed experiences.
- Use semantic HTML, a logical heading structure, descriptive link and button names, and correctly associated form labels and errors.
- Ensure full keyboard operation, visible focus, sufficient text and control contrast, and meaningful alternative text for informative images. Use empty alternative text for decorative images.
- Respect reduced-motion preferences. Do not autoplay audio or video.
- Give any embedded player an informative accessible title and ensure its controls are keyboard-accessible. Do not communicate status or meaning by color alone.

## SEO and sharing

- Provide a unique, accurate page title and description for each page, a clear heading hierarchy, and meaningful link text.
- Set canonical URLs, social-sharing metadata, favicons, and robots/sitemap behavior only when the correct production domain and assets are known.
- Add structured data only for facts that have been verified and are represented on the page. Never invent addresses, opening hours, people, events, or schedules for SEO.
- Keep important station content available as crawlable page text; do not make search engines depend on audio playback or client-only hidden content.

## Git and GitHub workflow

- Inspect `git status`, relevant files, and the diff before making changes. Preserve unrelated user edits and never overwrite files without understanding their purpose.
- Make focused changes on the appropriate branch. Do not commit, push, force-push, or open a pull request unless explicitly asked.
- Review the final diff for scope, accidental generated files, and secrets. Describe the changes and the checks performed.
- Use pull requests for review when the project workflow calls for them; keep descriptions factual and include relevant validation results.

## Security

- Never add credentials, API keys, private URLs, tokens, or other secrets to source code, examples, logs, or client bundles. Use an approved secret-management mechanism if one is later established.
- Validate and safely handle untrusted input. Avoid unsafe HTML injection, insecure external links, and unnecessary collection or exposure of personal data.
- Use HTTPS for external services when supported, minimize third-party scripts and dependencies, and review their privacy and security implications.
- Do not claim that a third-party integration is secure or operational without verifying its configuration and behavior.

## Zeno.FM integration

- Treat Zeno.FM as the intended streaming provider only when the station or project owner confirms the specific station stream and supplies its official, current player or stream URL.
- Never guess, synthesize, scrape, or substitute a Zeno.FM station ID, stream URL, embed URL, or API endpoint. Do not assume that a URL found elsewhere belongs to this station.
- Prefer the official player/embed and documented integration method supplied or approved for this station. Do not bypass provider controls or browser security restrictions.
- Do not autoplay. Provide accessible player labeling and controls, a clear unavailable/error state, and a verified official listening alternative when one has been supplied.
- Keep private credentials server-side if an approved integration ever requires them; do not expose secrets in browser code.

## Content accuracy

- Use the exact station name supplied: **Nzhelele FM 103.0 Community Radio**. Preserve station-approved spelling, capitalization, and language.
- Do not invent presenter or staff names, programmes, schedules, live/on-air status, stream availability, contacts, location, slogans, history, or station claims.
- Clearly distinguish confirmed information from pending information. Seek confirmation from an authorized station source before publishing uncertain details; do not turn placeholders or assumptions into public copy.
- Preserve attribution and permissions for supplied copy, logos, photographs, audio, and other media.

## Testing and verification

- Inspect available scripts and test/build configuration before choosing validation commands.
- For each code change, run the smallest relevant existing tests, then applicable lint, type-check, or build checks. Add focused tests for new behavior or bug fixes when the project has a suitable test setup.
- For user-interface changes, check responsive behavior, keyboard operation, accessibility basics, and loading/error states at the affected experience.
- If no test infrastructure exists, do not add tooling just for appearance. State which checks could not be run and why.
- Report test results accurately; never claim checks, accessibility audits, or browser verification that were not performed.
