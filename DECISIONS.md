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

## Not built (out of MVP scope per chapter 02)

Group classes, music schools, saved searches, distance sort, lesson packages, calendar sync, instant payouts, real payments, real identity checks, push notifications, video lessons, multi-device sync.
