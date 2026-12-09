# Scale by Underground

**A two-sided marketplace that connects music students with independent teachers.** Students find a teacher, book one weekly time for a course, pay once and see their progress after every lesson. Teachers publish courses, run their week, and get paid lesson by lesson.

This repository is the working MVP: a mobile-first web app that behaves like a native iOS app, with all eight MVP flows running on one shared set of data.

**[Open the live prototype](https://rockysahooart.github.io/underground-mvp/)** (best at phone width, or on an iPhone) · [Design decisions](DECISIONS.md) · [Image credits](docs/IMAGE_CREDITS.md) · [Run it locally](#run-it-locally)

![Three screens from the prototype: the student's Home with a guitar course, the course details page with its booking bar, and the teacher's Today screen with a new enrollment](docs/hero.jpg)

All people, prices and payments in the prototype are fictional. Nothing is charged, sent or verified.

---

## What you can do

| As a student | As a teacher |
|---|---|
| **Find a teacher you trust.** Search or browse by instrument; filter by level, format, price and availability; see verified badges and reviews that only come from real lessons. | **Publish a course in four steps.** Basics, curriculum with a milestone per lesson, price with a live earnings preview, and a readiness checklist before publishing. |
| **Book one weekly time and pay once.** Pick a recurring time, review the total, and pay with a simulated Apple Pay sheet. The time is held for 10 minutes while you pay. | **Run the week.** Today shows new enrollments, the next lessons and this week's money; Schedule shows each day; every lesson can be completed, rescheduled or cancelled. |
| **See your progress.** After each lesson your teacher confirms skills, writes a note and assigns practice; you log practice and leave a review when the course ends. | **Get paid lesson by lesson.** Each booking releases money as lessons are taught; balances move from Pending to Available to Paid out every Monday. |

One account can hold both roles, and switching never signs you out.

## Contents

1. [The problem](#the-problem)
2. [Who it serves](#who-it-serves)
3. [Business model](#business-model)
4. [The marketplace loop](#the-marketplace-loop)
5. [The eight MVP flows](#the-eight-mvp-flows)
6. [Design system](#design-system)
7. [Startup sequence](#startup-sequence)
8. [Sequence and action hierarchy](#sequence-and-action-hierarchy)
9. [Key product decisions](#key-product-decisions)
10. [Accessibility](#accessibility)
11. [Visual consistency audit](#visual-consistency-audit)
12. [From design to working prototype](#from-design-to-working-prototype)
13. [How it was validated](#how-it-was-validated)
14. [Trade-offs and open decisions](#trade-offs-and-open-decisions)
15. [What is not validated yet, and next steps](#what-is-not-validated-yet-and-next-steps)
16. [Try the demo](#try-the-demo)
17. [Run it locally](#run-it-locally)

---

## The problem

Independent music teachers usually run their business by hand: they find students through word of mouth, schedule over text messages, take payment through separate apps and track each student's progress in their head or a notebook. Students, especially adult beginners, struggle to judge whether a teacher is right for them, what they will actually learn, and what they are paying for.

Underground, with **Scale** as its learning product, puts both sides of that relationship in one place: discovery, evaluation, booking, payment, scheduling, progress and earnings.

## Who it serves

| | Student | Teacher |
|---|---|---|
| **Example in the prototype** | Alex Rivera, an adult who has never played guitar | Leo Park, an independent guitar teacher in Austin |
| **Goals** | Find a teacher they trust, know what they will learn and when, pay once, see progress | Fill their weekly hours, sell structured courses, spend less time on admin, get paid reliably |
| **Key worries** | "Is this teacher any good?" "What happens if I need to cancel?" | "When do I actually get paid?" "What does the platform take?" |
| **Where the design answers them** | Verified badges, reviews only from real lessons, curriculum and outcomes before booking, the refund amount shown before cancelling | A live earnings preview while pricing, a per-lesson release schedule, weekly payouts with a clear status |

Music schools are a later phase and appear disabled in teacher onboarding.

## Business model

Underground is transaction-based: teachers set their own price per lesson, and the marketplace keeps a fee from each booking.

| Term | Rule | Worked example: 8 lessons at $32.50 |
|---|---|---|
| Course price | listed price × lessons, paid once at booking | $260.00 |
| Student service fee | 0% in the prototype; the line stays visible so a future fee is not a surprise | $0.00 |
| Marketplace fee | 15% of the course price, taken from the teacher | $39.00 |
| Teacher net | course price − fee | $221.00 |
| Per-lesson release | net ÷ lessons, rounded; the last lesson takes the remainder | $27.63 × 7, then $27.59 |
| Refund on cancellation | full listed price for every untaught lesson | after lesson 1: $227.50 |

The 15% rate is a placeholder pending a business decision, so it lives in one config value (`FEE_RATE` in [`src/data/money.ts`](src/data/money.ts)). All money is stored and calculated in integer cents, and unit tests check the worked example. For the teacher, money moves through four visible states: **Pending** (paid, not taught) → **Available** (taught, waiting for Monday) → **Paid out**, or **Refunded** if a student cancels.

## The marketplace loop

```mermaid
flowchart LR
    A["1 · Teacher publishes a course<br/>(T06–T11)"] --> B["2 · Student discovers it<br/>(S03–S09)"]
    B --> C["3 · Student books and pays<br/>(S10–S13)"]
    C --> D["4 · Teacher teaches the lessons<br/>(T12–T14)"]
    D --> E["5 · Student tracks progress<br/>(S15–S17, T18)"]
    D --> F["6 · Teacher receives earnings<br/>(T19–T21)"]
    F -. "earnings and reviews bring the teacher back" .-> A
```

Both roles read the **same records**: the booking a student makes is the record the teacher sees; a lesson the teacher marks complete changes the student's progress and the teacher's balance at once; a cancellation refunds the student and reduces the teacher's pending balance in one step. Derived values (open times, ratings, balances, progress) are computed from those records every time, never stored twice, so the two sides cannot disagree.

## The eight MVP flows

Screen IDs are fixed: **A** = both roles, **S** = student, **T** = teacher. They are used in routes, component names and the handoff, so every screen traces back to its specification.

| Flow | Screens | States designed and built |
|---|---|---|
| **01 Onboarding** (both roles) | A01 Welcome, A02 Create Account, A03 Choose Role, A04 Sign In, S01 Interests, S02 Level and Format, T01–T05 teacher setup | Email In Use, inline validation, ID check Pending, setup resumes at the last unfinished step |
| **02 Teacher discovery** | S04 Discover, S05 Search Results, S06 Filters | Loading skeletons after 300 ms, No Results with a way out, Offline with saved results, live result count on the filter button |
| **03 Teacher and course evaluation** | S07 Teacher Profile, S08 Course Details, S09 Reviews | "New teacher" under 3 reviews, No Open Times with "Notify me", Enrolled |
| **04 Booking and payment** | S10 Choose Time, S11 Review and Pay, S12 payment sheet, S13 Booked, S14 Cancel Course | Time Taken (live), 10-minute hold with countdown, Card Declined, hold expired, Guardian Booking (under 18) |
| **05 Course creation and publishing** | T06 Offerings, T07 Basics, T08 Curriculum, T09 Price and Schedule, T10 Preview and Publish, T11 Published | Empty, Title Missing, Price Too Low, readiness checklist, Confirm Publish, save draft at any step |
| **06 Scheduling and student management** | T12 Today, T13 Schedule, T14 Session Detail, T15 Students, T16 Student Detail, T17 Edit Availability | Empty Day, Reschedule request, Cancel Lessons, Mark complete locked until the lesson starts |
| **07 Learning and progress** | S03 Home, S15 Course Progress, S16 Lesson Notes, S17 Log Practice, S18 Write a Review, T18 Update Progress | No Courses, Completed, Discard Changes |
| **08 Earnings** | T19 Earnings, T20 Booking Earnings, T21 Payouts | Empty, Refunded, Payout Failed |
| **Shared** | A05 Notifications, A06 Messages, A07 Account, A08 Delete Account, A09 Report a Concern | Reschedule accept with a 5-second undo, failed message retry, delete with refund summary |

### Startup

Every load or refresh runs **Underground loading → product selection → Scale loading → Scale welcome → Scale**. Only Scale is selectable; Encore and Gear are shown as coming soon.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/00-product-select.jpg" alt="Underground product selection: a Scale photo card, Learn and teach music, and two disabled rows, Encore and Gear, coming soon" width="200"><br><sub>Product selection</sub></td>
    <td align="center"><img src="docs/screenshots/01-welcome.jpg" alt="Scale welcome: the Scale wordmark, Learn music. Teach music., a Get started button and a Sign in link" width="200"><br><sub>Scale welcome (A01)</sub></td>
    <td align="center"><img src="docs/screenshots/01b-choose-role.jpg" alt="What brings you here: two photo cards, Learn and Teach" width="200"><br><sub>A03 Choose Role (before sign-up)</sub></td>
  </tr>
</table>

### Student journey

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/02-home.jpg" alt="Home: the student's picks in one line, search, a recommended beginner course and matched teachers" width="200"><br><sub>S03 Home</sub></td>
  <tr>
    <td align="center"><img src="docs/screenshots/03-discover.jpg" alt="Discover: search field and photo tiles for six instruments" width="200"><br><sub>S04 Discover</sub></td>
    <td align="center"><img src="docs/screenshots/04-search-results.jpg" alt="Search results for guitar: one course and three-line teacher rows with price per lesson" width="200"><br><sub>S05 Search Results</sub></td>
    <td align="center"><img src="docs/screenshots/04b-teacher-profile.jpg" alt="Teacher profile for Leo Park with trust badges, stats, offerings and one See course details button" width="200"><br><sub>S07 Teacher Profile</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/05-course-details.jpg" alt="Course details with a photo, facts and a fixed booking bar" width="200"><br><sub>S08 Course Details</sub></td>
    <td align="center"><img src="docs/screenshots/06-choose-time.jpg" alt="Choose a weekly time: Thursday 5:00 PM selected, the Where choice and the first and last lesson dates" width="200"><br><sub>S10 Choose Time</sub></td>
    <td></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/07-payment-sheet.jpg" alt="Review and pay with the simulated payment sheet showing $260.00" width="200"><br><sub>S11 + S12 Review and Pay</sub></td>
    <td align="center"><img src="docs/screenshots/08-booked.jpg" alt="Booking confirmation with the first lesson and receipt" width="200"><br><sub>S13 Booked</sub></td>
    <td align="center"><img src="docs/screenshots/11-course-progress.jpg" alt="Course progress: a course thumbnail, 1 of 8 lessons and 1 of 4 skills with a progress bar, and a note from the teacher" width="200"><br><sub>S15 Course Progress</sub></td>
  </tr>
</table>

### Teacher journey

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/13-builder-price.jpg" alt="Price and schedule with a live earnings preview: $260.00, minus a $39.00 fee, you earn $221.00" width="200"><br><sub>T09 Price and Schedule</sub></td>
    <td align="center"><img src="docs/screenshots/14-builder-publish.jpg" alt="Preview and publish: the course card students will see and a readiness checklist" width="200"><br><sub>T10 Preview and Publish</sub></td>
    <td align="center"><img src="docs/screenshots/09-teacher-today.jpg" alt="Teacher Today with a new enrollment, the next lesson and this week's money" width="200"><br><sub>T12 Today</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/10-update-progress.jpg" alt="Update progress sheet: confirm a skill, write a note, assign practice" width="200"><br><sub>T18 Update Progress</sub></td>
    <td align="center"><img src="docs/screenshots/12-earnings.jpg" alt="Earnings: Available $27.63, Pending $193.37 and activity by lesson, with each line's state in words" width="200"><br><sub>T19 Earnings</sub></td>
    <td align="center"><img src="docs/screenshots/15-course-live.jpg" alt="Your course is live: a check mark, what happens next, and one Back to Offerings button" width="200"><br><sub>T11 Published</sub></td>
  </tr>
</table>

## Design system

Underground's design system is an original synthesis, not a collage of other kits. It borrows **principles** from three established systems and applies them in a fixed priority order whenever they disagree:

| Priority | Source | What it decides in Underground |
|---|---|---|
| 1 | **Apple HIG, iOS 26** | Interaction and navigation: a docked tab bar, push navigation with Back, sheets with a grabber, safe areas and 44 pt touch targets |
| 2 | **IBM Carbon** | Structure and precision: an 8-point spacing scale, a strict type hierarchy, near-square corners, flat layered surfaces, predictable forms (label above, helper below, one error per field), and grouping by spacing before containers |
| 3 | **Microsoft Fluent 2** | Feedback: one elevation level for true overlays only, a named state for every control (default, pressed, focus, disabled, loading), a visible 2 px focus ring |
| 4 | **Underground** | Identity: soft ink instead of pure black, a warm gold accent used sparingly, real instrument photography, and one serif (Source Serif 4) for screen titles and the Scale wordmark |

No third-party component library is installed: the components are written for Underground in [`src/components`](src/components) and share one set of tokens in [`src/styles/tokens.css`](src/styles/tokens.css).

### Typography: two sizes, plus a serif screen title

| Token | Size / line height | Weight | Used for |
|---|---|---|---|
| `--text-title` | 30 / 36 (1.875rem) | Source Serif 4 Light | Each screen's main title, once per screen. **The only exception to the two sizes.** |
| `--text-display` | 24 / 30 (1.5rem) | Semibold | Key amounts and names in previews; the "Scale" wordmark in Source Serif 4 Regular |
| `--text-body` | 15 / 22 (0.9375rem) | Regular or Semibold | Everything else: body, rows, labels, buttons, tab labels, badges, metadata, fields |

Below the title, hierarchy comes from weight (section headings and card titles are semibold), color (metadata is secondary ink) and spacing, never from a third size or uppercase labels. Sizes are in rem and the root follows the browser's text size, so enlarged text scales everything together; at 125% no text clipped and nothing overflowed horizontally.

The light serif title gives each screen an editorial voice without adding weight; everything people read and tap stays in the system sans. A computed-style audit of every text element on 41 routes found only 15 px and 24 px, plus the 30 px serif on each screen's one main title. Pushed detail screens (a lesson, payouts, a student) keep the iOS inline title in the top bar at body size. **One documented exception:** on iPhone, Safari zooms the page when a text field under 16 px gets focus, so text-entry fields render at 16 px on touch-only Apple devices. Everywhere else, fields are 15 px like the rest of the body.

### Tokens

- **Color:** 23 semantic tokens with Light and Dark values (surfaces, ink, lines, the gold accent, four status colors). Field and chip borders use a darker border token to meet 3:1 non-text contrast.
- **Spacing:** Carbon's scale, 2, 4, 8, 12, 16, 24, 32, 40, 48.
- **Radius:** 4 for controls, chips, inputs and cards; 2 for images and tags; 12 for sheets and action sheets (the iOS convention for overlays); circles stay circular. No pill buttons.
- **Elevation:** no bevels, stacked shadows or glossy highlights. Content and controls are flat with a hairline edge; only genuine overlays (sheets, menus, toasts) cast one soft shadow. Softness comes from the warm gray surfaces, not from rounding.
- **Touch feedback:** pressed controls sink slightly (98% scale) and dim; list rows highlight. Both turn off under Reduce Motion.

### Appearance

Light is the default on every device, whatever the system setting. Account › Appearance offers Light, Dark or Match device; the choice is saved and applied before the first paint, so there is no flash. Translucency is limited to the bottom action bar behind content; the tab bar is docked and flat. Under Reduce Transparency it becomes opaque.

### Photography

Photography leads discovery: one strong image on Welcome, photo cards for the learn/teach choice, instrument tiles on onboarding and Discover, course images on cards and details, a teaching image behind the teacher's initials on profiles, and small thumbnails on Learning and Offerings. Earnings and operational lists have none. A photo is shown only where it matches the subject; instruments and genres without a matching photo stay as text chips rather than reuse an image. All are public domain (CC0) from Wikimedia Commons, stored as small WebP files (7–52 KB) and lazy-loaded with fixed aspect ratios so nothing shifts while they load. No photo stands in for a teacher or student: people in the app are shown with initials. Sources and photographers are listed in [docs/IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md).

### What the system avoids, on purpose

Glass on cards, decorative gradients or glows, rounded or bevelled cards, pill buttons, nested containers, decorative icons, uppercase labels, repeated filler photos, and a third type size. Examples of what this changed in the app: teacher and course metadata became plain text instead of icon rows and tag pills; prose blocks (About, Before you start, Cancellation) are grouped by spacing instead of sitting in cards; card shadows were removed.

### In Figma

The same system is documented on a new page, **"Scale 2.0 — Design system"**, in the project's Figma file. It holds:

- the color, spacing and radius variables (Light and Dark), with web code syntax that matches the CSS names
- six text styles: the three sizes in regular and strong, plus the wordmark
- two elevation styles
- six core components built from those variables: Button, Search field, Filter chip, List row, Course card, Tab bar
- eight screens rendered from the working app

Existing pages were not changed. Inside Figma, Inter stands in for SF Pro, matching the convention of the original handoff.

![Figma page: principles, the three-size type scale, color tokens, spacing, radius and elevation](docs/figma-foundations.jpg)

![Figma page: core components built from the variables](docs/figma-components.jpg)

## Startup sequence

Opening the prototype, from any URL, always runs the same sequence. The stage lives only in React state (`underground-loading → product-selection → scale-loading → scale-welcome → scale-app`) and is never stored, so a refresh anywhere, including deep inside Scale or mid-animation, starts again at Underground. Demo data in localStorage is untouched.

- **Loaders** are one temporary component, [`BrandLoader`](src/startup/BrandLoader.tsx): the wordmark in the light serif rises letter by letter while a 1 px rule draws beneath it (Underground about 1.2 s, Scale about 1 s, 250 ms handovers, transforms and opacity only). Replacing it with the final motion design only requires calling `onDone`.
- **Product selection** waits for a tap. Scale is a photo card; Encore and Gear are inert rows marked "Coming soon".
- **Scale welcome** is title, subtitle and Get started (plus Sign in for signed-out visitors). The wordmark stays exactly where the Scale loader left it; only the rule fades and the subtitle and button arrive. It never advances on its own. Get started goes to the role choice for new visitors, or to the role home for a signed-in user. The in-app welcome (A01, after signing out) is the same component, so there is never a second, different welcome.
- **Reduced motion:** no movement; each loader holds for 400 ms and stages switch without fades, but selection and Get started still require a tap.
- `?dev` in the opening URL is remembered for that load and reapplied once Scale opens.

## Sequence and action hierarchy

A third pass treated every screen as one step in a sequence: **introduce → orient → choose → act → confirm → continue**. Each screen has one job, one obvious next step and a clear way back.

**The first minute.** Welcome says what the product is ("Music starts here."), with one filled **Get started** button and a plain **Sign in** link. Get started asks one question, *What brings you here?*, as two tappable rows (learn or teach) that move on immediately. Only then does it ask for an account, and the account screen already knows which role it is for. A new teacher's setup starts with the common answer (Independent teacher) preselected; Music school is shown but marked "Coming after launch".

**Action rules, applied through the shared components:**

| Level | Treatment | Used for |
|---|---|---|
| Primary | Filled button (4 px corners), one per screen, in the bottom bar | The step that moves the task forward |
| Secondary | Plain text button under the primary, or a gray button in content | A real alternative: Sign in, Message Leo, Add a single lesson |
| Tertiary | Inline link or list row | Edit, See all, Preview |
| Destructive | Red text, always behind a confirmation that states the consequence | Cancel course, Delete account, Unpublish |

Labels say what happens: step flows use **Next: Your level**, **Next: Payouts**; the last step names its outcome (**Finish setup**, **Publish course**, **Create account**). A button that cannot be used yet stays visible with a short reason ("Choose a time above to continue") rather than changing its label.

**Progressive disclosure.** Questions appear when they become relevant: music styles after an instrument is chosen, lesson location only for in-person or mixed formats, the teacher's levels and formats after the instrument, the Where choice after a time is picked. Filters on Offerings appear only once there is something to filter.

**Meaningful endings.** Booking, publishing and setup end on one shared confirmation pattern: a check mark, a title that states the outcome (*You're booked*, *Your course is live*), what happens next, and one button to continue. Toasts never repeat a confirmation screen and always sit above the bottom bar.

**Information priority.** <a id="information-priority"></a>A later pass asked of every screen: what is the user trying to do, what is the one action, and what do they need to decide? Content was kept, moved behind disclosure, or removed:

| Screen | Change |
|---|---|
| Course Progress (S15), Student Detail (T16) | Lesson lists show the last taught lesson and the next two; "Show all" reveals the rest. Cancel course sits in its own group, away from routine rows. |
| Student Detail (T16) | Practice row appears only once practice is assigned or logged; the earnings explanation under "Lessons completed" was removed (it belongs on Earnings). |
| Schedule (T13) | Open slots say "Open" once, instead of repeating a sentence under every slot. |
| Session Detail (T14) | The Status row appears only when it adds something (in progress, taught, cancelled), not to repeat the date. |
| Booking Earnings (T20), Payouts (T21) | Row subtitles that re-explained the release rule were removed; the rule stays once at the bottom. The fee row keeps its percentage. |
| Teacher Profile (S07), Course Details (S08) | Reply time appears once (in the stats); the helper restating how skills are confirmed was removed. |
| Offerings (T06), Account (A07), Profile preview (T05) | Footnotes and micro-labels that restated the row title were removed. |

Nothing that affects a decision was hidden: prices, the marketplace fee, refund and cancellation terms, qualifications, requirements, payment status and errors stay visible where the decision is made.

**Cross-role continuity.** What one side does is visible on the other side's next screen: Leo publishes and the course appears in Alex's search; Alex books and Leo's Today leads with the enrollment and the pending $221.00; Leo saves progress and Alex's Learning shows the note and practice. A brand-new teacher's Today shows exactly one thing to do: publish the first course.

## Key product decisions

**Booking is a weekly time, not a calendar slot.** A course is the same time every week. The student picks one recurring time and sees the first and last lesson dates, plus a warning when a date falls on a holiday. This matches how private lessons actually run and keeps checkout to three steps.

**The price students see is the price they pay.** Prices are shown per lesson and as a course total; the service fee and tax lines stay visible at $0.00. Teachers carry the marketplace fee and see it before publishing, in a preview that recalculates as they type.

**Teachers see exactly when money becomes theirs.** Money is released lesson by lesson as each is marked complete; the booking earnings screen shows the release schedule, and completing a lesson says what it releases.

**Holding a time protects both sides.** Tapping Pay holds the time for 10 minutes with a visible countdown; other students see it as Booked. If the hold lapses, the student returns to choosing a time with a clear message. A time taken while a student is choosing greys out live.

**Every error says whether money moved and what to do next.** "Your card was declined. You were not charged," with the hold kept and a "Use a different card" retry. A failed payout states the amount, why it came back, and that the money is safe in Available.

**Progress is lessons plus confirmed skills, never a percentage.** A skill becomes Practicing when its lesson is taught and Confirmed only when the teacher confirms it. Logged practice is visible to the teacher but never changes a skill's status. The three states use different icon shapes so they survive grayscale.

**Trust signals come from real activity.** Reviews only come from completed lessons; ratings appear after 3 reviews, before that a "New teacher" badge. A course cannot be published until the teacher's ID check passes.

**Core actions come first.** The student's Home leads with search and a recommended course; Discover leads with instruments; the teacher's Today leads with new enrollments, the next lessons and this week's money.

**Back never reopens payment.** After booking, the checkout history is replaced, so the browser or swipe Back cannot reopen a payment sheet for something already paid.

**Students under 18 book through a guardian.** In the MVP, choosing a student under 18 shows the guardian flow and blocks payment with a clear notice.

## Accessibility

The target is WCAG 2.2 AA.

- **Contrast:** text uses only the color tokens; borders meet 3:1 non-text contrast; the gold rating star is decorative, so the number sits next to it.
- **Never color alone:** status badges always have text, milestone states differ by shape, errors have an icon and a message, booked times say "Booked".
- **Structure:** each screen title is the page heading and receives focus after navigation; the tab bar is a navigation landmark; cards read as one element with a full description.
- **Forms:** visible labels, errors shown on leaving a field or tapping the main button, focus moves to the first invalid field, errors are announced.
- **Status messages:** toasts, the booking hold and the undo toast are announced politely to screen readers.
- **Keyboard:** everything works with a keyboard; sheets and dialogs trap focus and close with Escape. The 2 px focus ring shows for keyboard use only; tapping a control leaves no lingering box.
- **Touch targets:** 44 × 44 pt minimum; chips are 36 pt tall inside a 44 pt target.
- **Motion and transparency:** transitions become a short cross-fade under Reduce Motion; translucent bars become opaque under Reduce Transparency.
- **Text size:** all type is in rem and follows the browser's text-size setting; no fixed-height text containers.
- **Images:** photos are decorative and have empty alt text; the information they accompany is always in text.

An automated scan with axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) reported **no violations on 35 routes** (16 student, 19 teacher) after the latest pass, including sheets and dialogs. Automated checks do not cover everything; see [What is not validated yet](#what-is-not-validated-yet-and-next-steps).

## Visual consistency audit

Each rendered screen was reviewed against these questions after the redesign. Fixes were made in the shared system (tokens and components) rather than screen by screen.

| Question | How it was checked | Result and fixes |
|---|---|---|
| Does it follow Apple's mobile conventions? | Rendered every route at 390 × 844 | Tab bar, push navigation, sheets, safe areas and 44 pt targets throughout |
| Is the layout structured and consistent? | Compared spacing and radii across screens | Radii reduced to 4 / 2 / 12; spacing aligned to the 8-point scale; sheet gaps 24 |
| Are components reusable? | Grepped for one-off styles | No hardcoded font sizes; all text uses the two size tokens |
| Is every visual treatment purposeful? | Looked for decoration with no job | Removed card shadows, metadata icons and tag pills; prose sections lost their cards |
| Is content readable? | Computed-style audit of every text element on 41 routes | Only 24 and 15 px (weights 400 and 600) plus the 30 px light serif screen title; no horizontal overflow at 375 or 390 px; no clipping at 125% text size |
| Are component states consistent? | Pressed, focus, disabled and loading reviewed in shared CSS | One pressed treatment per component type; reduced-motion fallback for all |
| Are primary actions obvious? | One filled button per task screen; labels read aloud out of context | Secondary actions are plain text under the primary; step buttons say "Next: <step>"; side-by-side button pairs removed |
| Does it keep Underground's identity? | Review against the brand cues | Ink, the gold accent, the Scale wordmark and real music photography |
| Does it avoid generic AI-generated styling? | Checked against the avoid list above | No gradients except the legibility scrim on photo tiles; no glass on content; no purple or blue SaaS palette |

## From design to working prototype

1. **Design:** high-fidelity iOS 26 screens for both roles in Figma, with component states, tokens and flow diagrams.
2. **Implementation handoff:** a 98-page document that puts every screen image next to its specification: purpose, entry points, layout, components, actions, validation, states, data changes, cross-role effects, accessibility and open questions. It also defines the data model, the state machines for bookings, payments and payouts, the seed data and a 13-step acceptance scenario.
3. **Build:** the prototype was implemented from the handoff with Claude Code (Anthropic's AI coding tool), screen by screen.
4. **Design system 2.0:** a second pass standardized typography to three sizes, replaced the display serif, added photography, brought core actions forward and applied the Apple / Carbon / Fluent synthesis above, then documented it in Figma.
5. **Sequence and action pass:** a role-first start, one primary action per screen, progressive disclosure, a shared confirmation pattern and a new-teacher Today, walked end to end in both roles (see [Sequence and action hierarchy](#sequence-and-action-hierarchy)).
6. **Minimal, image-led, precise:** copy cut on every screen (no step names repeated under titles, no labels that restate the obvious), light mode by default with an Appearance setting, image-led discovery, corner radii reduced to 4 px with bevels and stacked shadows removed, and type reduced to two sizes, 24 and 15 px, with a light serif for screen titles as the one exception.
7. **Startup and information pass:** an Underground startup sequence with product selection and a single minimal Scale welcome; then every screen was audited for what the user needs at that moment (see [Startup sequence](#startup-sequence) and [Information priority](#information-priority)).
8. **Validate:** the acceptance scenario, an automated accessibility scan, a check of rendered type sizes, performance measurements and a test on the deployed site.

Because every value in the handoff was either specified or explicitly marked UNSPECIFIED, the build could follow the design without inventing behavior; every gap was logged as a decision. The full list is in [DECISIONS.md](DECISIONS.md).

## How it was validated

**The connected journey.** The handoff's 13-step scenario was run end to end in a 390 × 844 viewport, switching between Leo and Alex:

| Step | What happens | Checked result |
|---|---|---|
| 1–3 | Leo creates and publishes "Acoustic Guitar Foundations" | Earnings preview $221.00 after the 15% fee; every checklist row passes |
| 4–5 | Alex searches "guitar" and opens the course | "4 results near Austin, TX"; $260 for 8 lessons |
| 6–7 | Alex picks Thursdays at 5:00 PM and pays | $260.00 total, fee $0.00, tax $0.00; booking confirmed |
| 8–9 | Both sides update | Alex: next lesson Thu, Nov 5, 5:00 PM. Leo: new enrollment "Paid $260.00", Pending $221.00 |
| 10–11 | Leo teaches lesson 1 and saves progress | $27.63 moves to Available; skill confirmed; note and practice sent |
| 12 | Alex checks progress and logs practice | "1 of 8 lessons · 1 of 4 skills"; Leo sees 15 min logged |
| 13 | Monday payout | Available $27.63, Pending $193.37, then $27.63 paid on Mon, Nov 9 |

**Alternate states.** Card decline and retry, a time taken by another student, an expired hold, reschedule request and accept with undo, student cancellation ($227.50 refund, reflected on the teacher's booking earnings), teacher cancellation, payout failure, course completion with a review that updates the teacher's rating, new-account onboarding for both roles, and the empty states.

**Quality checks.**

- No horizontal scrolling and no error screens on any route at 390 px wide; no console errors.
- Money unit tests pass (`npm test`).
- Production build: about 74 KB of JavaScript (gzip) on first load, CSS 6.5 KB, one 20 KB font. Student and teacher screens load as separate bundles. Photos load lazily, 1–3 per screen.
- Performance on the live site (measured before the redesign): 4 requests on first load, all same-origin; Largest Contentful Paint 452 ms and Cumulative Layout Shift 0.000 in a desktop browser at phone size **without** throttling.

## Trade-offs and open decisions

**Where the prototype differs from the original screen images, and why** (details in [DECISIONS.md](DECISIONS.md)):

- **Visual direction 2.0** intentionally departs from the original handoff's look: three type sizes instead of about 20, sans-serif titles instead of Playfair Display, photography, flatter surfaces and smaller radii. Layout, content and behavior are unchanged.
- Course pages start with "6 weekly times open" rather than 3, so the demo's earnings numbers stay exact. The "Booked" and "No open times" states are shown with the developer panel.
- The refunded-booking earnings screen shows the fee only on the lessons that were kept, so the numbers add up.
- Undesigned destinations (forgot password, editing bank details, most settings, receipts, add to calendar, video lessons) show a disabled control or a "not in the prototype" message rather than a dead end.

**Business decisions still open.** The prototype uses a default for each so the flows can run:

| Decision | Prototype default |
|---|---|
| Fee model | 15% from the teacher, $0 from the student |
| Is the fee refunded with refunded lessons? | Yes: the student gets the full listed price back per untaught lesson |
| Sales tax on lessons | $0.00, line kept visible |
| Hold length; price floor | 10 minutes; $15 per lesson, no ceiling |
| Unanswered reschedule after 48 hours | The original time is kept |
| What "No-show" and "I cancelled" do to payment and progress | The value is stored only |
| Guardian booking in the MVP | Shown, with payment blocked and a notice |
| Messaging before a booking | Allowed from the teacher profile |

## What is not validated yet, and next steps

- **No usability testing yet.** The flows have not been tested with real students or teachers. The first round should test the riskiest moments: choosing a weekly time, understanding the hold, cancelling with a refund, and the teacher's per-lesson earnings model.
- **Not tested on a real iPhone.** Safe areas, the keyboard, Add to Home Screen and VoiceOver were not checked on a device; Lighthouse with mobile throttling has not been run, and live performance was not re-measured after adding photos.
- **Dark mode** is optional (Account › Appearance) and built from the tokens, but was not reviewed screen by screen.
- **Photography** reuses eight CC0 photos; teachers are fictional, so profiles show a teaching photo and initials rather than a portrait. Genres have no imagery.
- **Data lives in one browser.** Each device keeps its own demo data; there is no backend or sync.
- **The Figma page documents the system; the original screen designs in Figma were not redrawn** in the new direction. The eight screens on the new page are renders of the working app.

Natural next steps: moderated usability sessions with both roles, iPhone Safari testing with VoiceOver, settling the open business decisions, redrawing the remaining Figma screens with the new components, and designing the screens currently marked "not in the prototype".

---

## Try the demo

Open the [live prototype](https://rockysahooart.github.io/underground-mvp/) at phone width. It opens on the Underground loader; tap **Scale**, then **Get started**. The demo tools are kept out of the interface: add **`?dev`** to any address (for example [`#/welcome?dev`](https://rockysahooart.github.io/underground-mvp/#/welcome?dev)) to open a sheet that switches accounts and controls the simulation. Below, "Dev ›" means that sheet. The demo clock starts on Mon, Nov 2, 2026, 10:00 AM Central.

1. Dev › **Leo Park · teacher**. Offerings › **+**, or Dev › **Create the demo course draft** to skip typing the 8 lessons.
2. Basics → Curriculum → Price: enter **260**. The preview shows a $39.00 fee and $221.00 earnings.
3. Preview: every checklist row is green. **Publish course** › **Publish**.
4. Dev › **Alex Rivera · student**. Discover › search **guitar**: 4 results, including the new course.
5. Open Leo › **See course details**: $260 for 8 lessons.
6. **Choose a weekly time** › Thursday **5:00 PM** › **Continue to review**.
7. **Buy with Apple Pay** › **Confirm with Side Button** (simulated) › You're booked.
8. **Go to your course**: the next lesson is Thu, Nov 5, 5:00 PM.
9. Dev › Leo: Today shows the new enrollment; Earnings shows Pending $221.00.
10. Dev › **Jump to the next lesson start**, open the lesson › **Mark complete and update progress**.
11. Confirm the skill, write a note, add practice › **Save**.
12. Dev › Alex: Learning shows "1 of 8 lessons · 1 of 4 skills" and the note. Log 15 minutes of practice.
13. Dev › Leo › Earnings: Available $27.63, Pending $193.37. Dev › **Run Monday payout**: the payout history shows $27.63 on Mon, Nov 9.

The panel can also make the next payment decline, have another student hold a time, teach every remaining lesson (to see a completed course and leave a review), fail a payout, go offline, show empty search results and reset all demo data.

Sign-in details for the seeded accounts: `alex.rivera@email.com` / `demo-pass-1` (student) and `leo@scale.example` / `demo-pass-1` (teacher).

## Run it locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open http://localhost:5173/underground-mvp/ and use your browser's device toolbar at 390 × 844, the designed size.

```bash
npm test          # money rules (Vitest)
npm run build     # type-check and production build to dist/
npm run preview   # serve the production build
```

### Tech stack

React 18, TypeScript and Vite, with plain CSS custom properties. The only runtime dependencies are `react` and `react-dom`: no UI kit, router or state library. Data is kept in one versioned `localStorage` store, and every change goes through a small mock service layer that plays the role of the server.

### Project structure

```
src/
  data/        schema, seed data, store, selectors, money, clock, search
  services/    the mock server: every write goes through one service function
  router/      hash router and the route tables
  layout/      screen frame, tab bar, sheets, alerts, toasts
  components/  buttons, fields, chips, cards, rows, photos, icons
  screens/     shared (A01–A09), student (S01–S18), teacher (T01–T21)
  styles/      tokens.css (design tokens) and base.css
  dev/         developer panel
public/images/ CC0 instrument photos (WebP)
tests/         money unit tests
docs/          README images and image credits
```

### Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) tests, builds and deploys to GitHub Pages on every push to `main`. Hash routing lets any screen survive a refresh on static hosting.
