# Decisions and assumptions

Every value the handoff marks UNSPECIFIED, every prototype assumption (A-nn), and every place the build differs from the handoff, with the reason. Open business decisions (Q-nn) use the prototype defaults from chapter 16 of the handoff.

## Sources

- **Build source:** "MVP IMPLEMENTATION · Design → Development" PDF (v1, Oct 22, 2026, 98 pages). It is the implementation contract and contains all 77 screen images, so it was used for both behavior and visuals.
- **Figma:** the file linked in the brief (`DyQIznmwYwI7OZVdM4d4E9`) was reachable through the Figma MCP, but its pages are `Mobile`, `Assets`, `Desktop` and `drafts`, not the `01 Student / 02 Teacher / 03 Components / 04 Build Reference` pages the PDF cites. Variables could not be read without a selection. Because the PDF is newer and self-contained, it wins; tokens come from the PDF's chapter 08 table.
- **Project folder:** the PDF says `Underground/`; the brief says use the existing `undergroundprototype/` folder. The brief wins.
- **Repository visibility:** the PDF's command uses `--public`; the brief says private by default. The brief wins (see README for the Pages consequence).

## Money (A-01, Q-09, Q-20, Q-22, Q-13)

- Marketplace fee 15% from the teacher (`FEE_RATE = 0.15` in `src/data/money.ts`, the only place it is defined). Student service fee $0.00 and tax $0.00, both lines stay visible.
- Integer cents everywhere. Fee is rounded half up to the cent. Per-lesson release: lessons 1 to n−1 get round-half-up(net ÷ n); lesson n gets the remainder.
- Refunds return the full listed price per untaught lesson; the matching ledger entries move to Refunded (A-03).
- $15 per lesson floor, no ceiling.
- T09 asks for the **course price** (as drawn: "$ 260"); the per-lesson price is derived as course price ÷ lessons and stored as `pricePerLessonCents`.
- T20 / Refunded: the image shows the full $39.00 fee next to a $55.26 share, which does not add up. The build shows the fee on the lessons that were kept, so Student paid − fee − refund = Your share always balances (for the demo: $260.00 − $4.87 − $227.50 = $27.63).

## Time

- One demo zone, America/Chicago, labeled "Central Time" (A-12). Demo clock starts Mon, Nov 2, 2026, 10:00 AM; `clock.now()` = real time + a developer offset that is persisted.
- Break after each lesson: 15 minutes (UNSPECIFIED). Leo's Thursday 4–7 PM and Saturday 10 AM–1 PM windows therefore give 6 weekly times (4, 5, 6 PM; 10, 11, 12).
- Hold length 10 minutes (Q-08). The time remaining is shown on S11 as an Info inline alert ("Held for 9:41") (display UNSPECIFIED, WCAG 2.2.1).
- Holidays that warn on S10 (UNSPECIFIED list): Nov 26, Dec 24, Dec 25, Dec 31, Jan 1. All affected dates are listed.
- Unanswered reschedule requests keep the original time after 48 hours (A-09, Q-14).
- Payouts are dated the next Monday at 9:00 AM.

## Seed data (chapter 13)

- Leo has 37 reviews (33 × 5 stars, 4 × 4 stars = 4.9), including Jordan M. and Priya S.; 210 lessons taught (206 before Scale plus 4 seeded lessons).
- Maya Chen (3 single lessons) and Jordan Ellis (1) are seeded as completed, paid-out single lessons, so Leo's ledger and payout history are consistent and Leo's Pending starts at $0.00. As a result, every weekly time is open at the start and S08 shows "6 weekly times open" (the S08 image shows 3); the scenario's money values are exact. The S10 "Booked" slot and S08 / No Open Times are demonstrated with the developer panel ("Another student holds a time").
- Other teachers (Ana Ruiz, Marcus Bell, Dana Kim, Sofia Reyes) make S05 show "4 results near Austin, TX" for guitar + beginner once the course is published (names other than Leo and Ana are not in the images). Sofia's "Ukulele in Four Weeks" ($140 for 4 lessons, 30 min) is the course shown on S03.
- Acoustic Guitar Foundations: 8 lessons map to 4 skills (Tune ← L1; Chords ← L2, L4, L5; Strum ← L3, L7; Full song ← L6, L8), so S15 reads "1 of 4 skills" after lesson 1.
- Alex's password and every seeded account's password: `demo-pass-1` (only Alex's is specified).
- Sign in with Apple (simulated, ~600 ms) creates one Apple demo user, "Sam Taylor", on first use and signs back into it afterwards.

## Navigation and screens

- Hash routes from chapters 03 and 04. Unknown routes go to the role root with the toast "That page is not available". A deep link into the user's other role switches role first, with a toast.
- After S13 the payment route is replaced; S10 and S11 redirect to the course once an active enrollment exists, so Back never reopens payment.
- Learning tab: opens the most recent active enrollment; with several courses a chip row switches between them (A-15; the list is not designed).
- S15 adds Lessons, "Message Leo", "Course details" and "Cancel course" rows at the end (A-04 adds Cancel course).
- T12 adds a glass avatar button next to the bell that opens A07 (A-07).
- S06 Level has an "Any" segment so the control can show "no level filter" (the image has three segments and always one selected).
- T03 / T17: one window per day (the image only shows one per day); times are `<input type="time" step="900">`.
- T08: lessons are edited in a sheet (title, milestone, reuse an existing milestone). Reorder uses a Reorder mode with Move up / Move down buttons (the WCAG 2.5.7 alternative); drag reorder is not built.
- T14 / Reschedule: offers the next open times inside the teacher's windows within a week of the chosen lesson (the image shows a Friday time outside Leo's windows).
- T18 lists this lesson's skill plus any skill already Practicing; the lesson's own skill is pre-selected to confirm.
- "Weekly lessons" offering type is accepted in T07 and behaves like a course (fixed lesson count).
- Single lessons book through the same S10 → S13 path with one lesson.
- Messaging before booking is allowed from S07 (A-08). One thread per student and teacher; the latest enrollment is pinned as the course chip.
- Guardian booking (Q-19): choosing "Maya (under 18)" as the student, or a student account under 18, shows the Info notice and blocks payment.
- Undesigned destinations show a disabled control or a "… is not in the prototype" toast (A-14): forgot password, bank editing, most settings rows, receipt, add to calendar, typed delete confirmation (replaced by a Destructive alert), unpublish, editing a published course, background check, photos, materials, attachments.
- Join opens a "Lesson room" placeholder; video is out of scope.
- Attendance values are stored only (A-11, Q-21).

## Design system 2.0 (visual direction, December 2026)

A second pass replaced the handoff's visual layer while keeping its layout, content, flows and behavior. Requested by the product designer: standardize type, use a lighter serif very sparingly, add high-quality public-domain photography, bring core features forward, and apply a hybrid of Apple HIG, IBM Carbon and Microsoft Fluent 2 (in that priority order), with Underground's identity last.

- **Type: three sizes, two weights.** Large 28/34, Medium 17/24, Small 14/20; weights 400 and 600 only. This replaces roughly 20 sizes (13 named styles plus 46 inline overrides). The handoff's Display styles (Playfair Display) are retired. Hierarchy comes from weight, color and spacing.
- **Serif.** Source Serif 4 Regular (one 20 KB Latin WOFF2) replaces Playfair Display (three files, about 70 KB) and appears only in the "Scale" wordmark (A01, S03, T12). This brings fonts under the 60 KB budget.
- **Section labels** are 14 pt semibold in sentence case (the handoff used uppercase captions).
- **Spacing:** Carbon's scale (2, 4, 8, 12, 16, 24, 32, 40, 48). Sheet section gaps moved from 20 to 24.
- **Radius:** controls 10, grouped content 14, dialogs 20, sheets 24, capsules for buttons and chips (the handoff used 12 / 16 / 22 / 28).
- **Surfaces and elevation:** content is flat (page, then a white layer). Two elevation levels, Control and Overlay, apply only to floating layers (tab bar, sheets, toasts, menus, selected segment).
- **Ink and page:** text and the filled button use #1D1D1F instead of #0A0A0A; the grouped page is #F5F5F7. Contrast was re-checked with axe on 33 screens.
- **Glass:** unchanged scope (tab bar, navigation buttons, bottom action bars, sheets): `color-mix(in srgb, var(--bg-elevated) 72%, transparent)` with `backdrop-filter: blur(24px) saturate(180%)`, opaque under Reduce Transparency. The 72% value is UNSPECIFIED in Figma.
- **Touch feedback:** buttons scale to 98% and dim to 85% when pressed; cards and tiles scale slightly; list rows highlight. All transforms are removed under Reduce Motion.
- **Reduced decoration:** metadata icons on course cards and tag pills on teacher cards became plain text; prose sections (About, Before you start, Cancellation and refunds, Before your first lesson) are grouped by spacing instead of cards; the welcome screen's logo circle was replaced by a photo, the wordmark and the three core features.
- **Core features forward:** student Home starts with search, then recommendations ("Your picks" moved to the end); Discover starts with instrument photo tiles ("Recent searches" moved below "New this week"); the teacher's Today shows this week's money before student activity. The Discover "Bass" tile became "Music theory" so every tile has a matching photo and teacher.
- **Photography:** 8 CC0 photos from Wikimedia Commons (see docs/IMAGE_CREDITS.md), stored as WebP at 960 and 480 px, lazy-loaded with fixed aspect ratios. Photos show instruments and hands only; people in the app remain initials. Each offering's photo is chosen from its instrument text (`photoFor` in `src/components/Photo.tsx`).
- **Figma.** A new page, "Scale 2.0 — Design system", holds the variables (Light and Dark colors, spacing, radius, with web code syntax), six text styles, two elevation styles, six components and eight renders of the working app. Existing pages were not changed. Inter stands in for SF Pro in Figma, as in the original handoff.
- **Motion** (UNSPECIFIED in the handoff): push 300 ms ease-out slide, sheet 350 ms rise, alert 200 ms fade and scale, toast 200 ms fade; a 150 ms cross-fade under Reduce Motion.
- **Icons:** hand-drawn inline SVG stand-ins for the named SF Symbols (`src/components/Icon.tsx`). Icons that carry meaning stay (navigation, notification types, status, milestone states); decorative ones were removed.
- **Dark mode:** tokens define Dark values, but no dark screens were designed or reviewed (A-10).

## Sequence and action pass (December 2026)

- **Welcome copy.** Title "Music starts here.", subtitle "Find your next music teacher, learn at your pace, or share your skills with students." The eyebrow "Scale by Underground" (14 pt semibold sans) replaces the serif wordmark on A01; the wordmark stays on S03 and T12. The three feature rows were removed so the screen has one message and one action.
- **Role first.** Get started opens a new public route, `/start` (A03 before sign-up), asking "What brings you here?". The choice is passed to A02 as `?role=` so the account screen's subtitle fits the role, and after sign-up the user lands directly in that role's onboarding. Signing in with an account that has no role still goes to A03 after sign-in. Role rows move on as soon as they are tapped; there is no separate Continue button.
- **Action hierarchy.** One filled primary per screen, in the bottom bar. A secondary sits under it as plain text (Sign in, Message Leo, Add a single lesson); gray buttons appear only inside content. "Continue with Apple" is a gray button above the email form so the primary stays the form's Create account / Sign in.
- **Labels.** Step flows read "Next: <step>"; the last step names the outcome (Finish setup, Publish course, Create account). Choose Time keeps a stable "Continue to review" label, disabled with a visible reason until a time is picked. S07's bottom bar has one primary (See course details or See lesson details); "Message" moved to a "Questions before booking?" row.
- **T01 default.** Independent teacher is preselected; Music school is shown disabled as "Coming after launch" (music schools are out of MVP scope).
- **Progressive disclosure.** S01 styles appear after an instrument; S02 location only for in-person or mixed formats; T02 levels and formats after an instrument; S10's Where after a time is picked; T06's filter only with more than 2 offerings. Revealed content fades in, with no motion under Reduce Motion.
- **Confirmations.** S13 Booked and T11 Published share `SuccessHeader` (check mark, outcome title announced as an alert, what happens next) and one continue button. T11 dropped its photo. The "booked" notification is still created but its toast is suppressed, since the confirmation screen already says it.
- **Toasts** sit above whatever bottom bar is on screen (measured into `--bottombar-h`), so they never cover the primary button.
- **New-teacher Today.** With no students and no live course, T12 shows one card: Publish your first course (or Continue your draft), with the ID-check note. Next up, Student activity and This week appear once they have content.
- **T16.** For course students, Update progress is disabled until the first lesson is taught, with a reason.
- **Earnings rows.** Transaction state (Pending, Available, Paid out, Refunded) is colored text under the amount, not a pill.
- **Teacher cards** are three lines: name and price per lesson; instrument, city and rating (or "New teacher"); format and "Open this week".
- **Home.** The "Your picks" card became one line under the greeting with an Edit link.
- **Learning.** The course switcher sits above the summary in enrollment order; the "Lesson N next" badge was removed (the next lesson row says it).
- **T14 copy.** Attendance helper text now explains the effect to the teacher ("Saved with the lesson for your records. It does not change payment or progress.") instead of citing an internal question number.
- **Dev panel** opens from a small tab on the left edge, so it no longer overlaps screen titles. (Superseded: now `?dev`.)
- **Audit.** axe-core WCAG 2.2 AA: 0 violations on 43 routes (19 student, 19 teacher, 5 public). Rendered type checked: only 28, 17 and 14 px at weights 400 and 600, plus the wordmark.

## Minimal, image-led and two-size pass (December 2026)

- **Copy.** Subtitles that repeated the title or step were removed on every screen; StepIndicator shows only "Step N of M" (the step name moved to the progress bar's accessible label). Welcome is the title "Music starts here.", the subtitle "Find a teacher or share what you know.", Get started and Sign in, with no eyebrow. Pricing, refund terms, qualifications, payment details and course requirements were shortened, never removed.
- **Appearance.** Light is the default regardless of the system setting. Account › Appearance (Light, Dark, Match device) is stored in `underground:appearance` and applied by an inline script in `index.html` before first paint. `prefers-color-scheme` is used only when Match device is chosen.
- **Demo tools.** The left-edge Dev tab was removed. The panel opens only with `?dev` on any hash route, loads as a separate lazy chunk, and closing it removes the parameter.
- **Focus.** `:focus-visible` keeps its 2 px ring for keyboard users. The app records the last input type on `<html data-input>`; after pointer or touch input the ring is hidden, and headings focused by the router (`tabindex=-1`) never show it.
- **Imagery.** Photos are used only where they match the subject: Welcome, learn/teach photo cards, instrument tiles (S01, S04), course cards and details, a teaching image behind the initials on S07, and thumbnails on Learning and Offerings. Teacher rows keep initials, because reusing one guitar photo for every guitar teacher said nothing. Instruments without a matching photo stay as chips. No new images were downloaded; the eight existing CC0 WebP files are reused, lazy-loaded with reserved dimensions, with `fetchpriority=high` on the Welcome image and a neutral fill if one fails.
- **Radius and depth.** Tokens: `--radius-control` 4, `--radius-surface` 4, `--radius-image` 2, `--radius-overlay` 12 (sheets and action sheets), `--radius-full` for circles only. Old 8/12/16/22/28 tokens were removed. No pill buttons. The glossy inset highlight and stacked shadows were removed; controls carry a hairline, and only overlays cast one soft shadow. The floating capsule tab bar became a docked flat bar with a hairline top edge.
- **Type.** Two size tokens, `--text-display` 1.5rem (24 px) and `--text-body` 0.9375rem (15 px), with `--lh-display` and `--lh-body`. The root is `font-size: 100%`, so the browser's text-size setting scales everything; the previous `-apple-system-body` root font was removed because it would add a third, device-dependent size. `.t-s` remains as a semantic class for supporting text but has the body size. Uppercase labels on the payment sheet became sentence case.
- **Exception.** Text-entry fields render at 16 px on touch-only Apple devices (`@supports (-webkit-touch-callout: none)`), because iOS Safari zooms the page when a field under 16 px is focused. Documented in `base.css`.
- **Serif screen titles.** Each screen's main title (`h1.t-l`, including the shared confirmation title) is Source Serif 4 Light (300) at `--text-title` 1.875rem (30 px), line height 1.2. This is the only type outside the two sizes. Light serif needs more size than the sans to hold its weight, hence 30 rather than 24. Key amounts, names in previews and the wordmark keep 24 px. The Light file (21 KB, OFL, from `@fontsource/source-serif-4`) is self-hosted and preloaded. Pushed detail screens keep the iOS inline top-bar title at body size.
- **Welcome photo** is sized to the viewport (`clamp(200px, 48dvh, 440px)`) so the title stays above the buttons on a 375 × 667 iPhone.
- **Offerings** cards use a 48 px thumbnail instead of a 21:9 photo; the teacher already knows their courses.
- **Audit.** axe-core WCAG 2.2 AA: 0 violations on 35 routes (16 student, 19 teacher). Computed-style audit of 41 routes: only 15 px and 24 px. No horizontal overflow at 375 or 390 px; no clipping at 125% text size.

## Startup sequence and information priority (December 2026)

- **Startup.** `src/startup/` holds the sequence, apart from Scale: `Startup.tsx` (a stage in React state: underground-loading → product-selection → scale-loading → scale-welcome → scale-app), `BrandLoader.tsx` (the temporary loader), `ProductSelect.tsx` and `resetEntry.ts`. `resetEntry` is imported first in `main.tsx`, before the hash router reads the URL, and replaces whatever hash the page opened with by `#/`, so a refresh never lands back inside Scale. Nothing about the stage or the chosen product is written to storage. `?dev` is remembered for that load and reapplied when Scale opens.
- **Entering Scale.** Get started sends signed-out visitors to `/start` (role choice) and signed-in users to `/`, which resolves to their role home as before. Sign in (signed-out only) goes to `/signin`. Scale's own A01 Welcome is now the same `ScaleWelcome` component, used after signing out, so the startup welcome and A01 are never shown back to back and never differ.
- **Motion.** Loaders: letters rise 520 ms with a stagger, a 1 px rule draws over 80% of the loader time; Underground 1200 ms, Scale 1000 ms; stage handovers fade 250 ms. Scale loading → welcome has no fade: the wordmark keeps its exact position (checked: 397.5 px from the top in both). Reduced motion: loaders hold 400 ms with no movement, no fades.
- **Loader type** uses the serif screen-title style (Source Serif 4 Light, 30 px), so the brand marks add no new size.
- **Encore and Gear** are list items with `aria-disabled`, not buttons, so they cannot be tapped or focused.
- **Information priority.** Lesson lists (S15, T16) show a three-lesson window around the next lesson with Show all (`src/app/lessonWindow.ts`). Removed as repeated or self-evident: the per-slot sentence on T13 open times, T14's Status row when it only restated the date, T16's earnings explanation and empty practice row, T20 row subtitles that restated the release rule, T21's tax footnote and the "requested before" line once submitted, S07's second reply time, S08's skills helper, T06's drafts footnote, A07's settings subtitles, T05's "As students see it". Cancel course on S15 moved into its own group.

## Direction 3.0: type and colour (December 2026)

Supplied by the product designer as the new direction for type and colour. It replaces the visual layer of Design system 2.0 and the later passes; layouts, flows and behavior are unchanged.

- **Colour:** Ground `#0A0A0A`, Bone `#EDEBE6`, Stone `#8A8780` / `#A9A59E`, Muted `#6F6C67`, lines `#2A2A2A`–`#4A4845`, Scale signal `#FF5B2E` as the only colour. Light mode, dark mode and Account › Appearance were removed: there is one theme.
- **Where the signal appears (interpretation):** the direction says it is the only colour and appears only when Scale is on screen. Inside Scale it marks the primary action (filled button), errors and destructive actions, the hold notice, and the notification dot. In the startup it appears only with Scale: the Scale product mark, the SCALE loader rule and the welcome rule. The Underground loader and product list are otherwise monochrome.
- **Status colours retired:** green, gold, blue and red are gone. Success and info are bone; warning and danger are the signal. Badges and inline alerts are outlined in their colour instead of filled. Rating stars are bone.
- **Type:** Inter Tight (one variable font) for all app text as well as the wordmarks; the direction names Inter Tight for the wordmarks and does not name an app font, so one family was used throughout. Screen titles are now 24 px Inter Tight 600, replacing the 30 px light serif; Source Serif 4 was removed. JetBrains Mono is used for the step counter ("Step 3 of 5"). The total font payload is 66 KB (it was 41 KB).
- **Wordmarks:** UNDERGROUND loads at 44 px and SCALE at 88 px, then each shrinks to 24 px into the top-left header of the next screen (product selection, Scale welcome). The app headers on Home and Today show SCALE at 24 px.
- **Product marks (placeholder):** the direction mentions Underground shapes and inactive marks next to Encore and Gear, but no artwork was supplied. Simple placeholders were drawn: three rising bars in the signal for Scale, and two square-based marks in the line greys for Encore and Gear. Replace them with the real shapes when they exist.
- **Shape:** 24 px side margins (was 16), square corners, 2 px maximum on buttons and controls (avatars, icon tiles and confirmation marks became square). Cards, shadows, glass blur and the photo-tile gradient were removed: groups and cards are ruled blocks flush with the margins, sheets are separated by a top rule, and photo labels sit under the image.
- **Control outlines:** the direction's line greys (`#2A2A2A`–`#4A4845`) reach at most 2.2:1 on the ground, below the 3:1 WCAG 2.2 requires for field and button boundaries. Control outlines therefore use Muted `#6F6C67` (3.8:1); the line greys are kept for rules and inactive marks.
- **Checks after the change:** axe-core (WCAG 2.0–2.2 A and AA) found no violations on 18 routes (8 student, 10 teacher), measured after screen transitions settle. The README's 41-route computed-style audit and the 125% text-size check were not re-run.

## Not built (out of MVP scope per chapter 02)

Group classes, music schools, saved searches, distance sort, lesson packages, calendar sync, instant payouts, real payments, real identity checks, push notifications, video lessons, multi-device sync.
