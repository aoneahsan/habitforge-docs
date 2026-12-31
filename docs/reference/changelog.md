---
id: changelog
title: "HabitForge changelog, latest first"
description: 'What is new in HabitForge, latest first: templates for courses with numbered days, AI drafts and Speak, card payments, and the rebuild and history before them.'
sidebar_label: Changelog
sidebar_position: 1
last_update:
  date: 2026-12-31
  author: Ahsan Mahmood
topics:
  - changelog
  - releases
keywords:
  - habitforge changelog
  - release notes
  - what is new
---

# Changelog

**What is new in HabitForge, latest first.** These notes mirror the app's release notes, so what you read here matches what shipped.

## Web — 2026-12-31 — Every habit has its own page {#web--2026-12-31--every-habit-has-its-own-page}

Press a habit's name to open it. Its rope, its days, its loop and its template are on one page, and each part can be edited from there.

- **Days:** correct today and the two days before it, skip a day without breaking the run, or leave yourself a note.
- **Schedules and goals:** every other day, or a number of days a week. A habit can have an amount to reach, such as 8 glasses, and more than one reminder.
- **Templates:** put one on a habit you already keep, change it or take it off. Come back later and go on from the day you left.
- **What you write** in the loop keeps its bold, its lists and its paragraphs.
- **The list** can show the whole month. A habit you are done with can be finished instead of deleted.
- **To take with you:** the rope as a picture, and your check-ins as a CSV.

Speak now sits in a small bar at the bottom of the screen, which you can hide. The Android app gets all of this with its next release.

Details: [Manage habits](../habits/manage.md).

## Web — 2026-12-31 — The Arabic course has a full page, and there is a page on offering yours {#web--2026-12-31--the-arabic-course-page-and-offering-yours}

[Arabic Language: The Complete Course](https://habitforge.aoneahsan.com/templates/arabic-language-the-complete-course) now says what is good about the course: one new lesson a day and never two, four kinds of practice for each, and all 180 days in one picture. It ends with what its author can ask us to change.

[Put your course here](https://habitforge.aoneahsan.com/templates/offer-yours) is new. It explains how a course, a book or a routine gets on the list, and what stays with the person who made it.

## Web — 2026-12-23 — Undo works while the Speak sheet is open {#web--2026-12-23--undo-in-speak-works-again}

Saving what Speak suggested shows an Undo for ten seconds. While the sheet was open, pressing it did nothing. It now takes those records back, and the cards open again so you can change them and save once more. The Android app gets this with its next release.

Replays of visits, which show us where a page confuses people, are now recorded only when nobody is signed in. They stop when you sign in.

## Web — 2026-12-22 — HabitForge in ten languages {#web--2026-12-22--ten-languages}

The website, the app, its emails and the docs now read in English, Chinese, Hindi, Spanish, Arabic, French, Portuguese, Russian, Japanese and Urdu.

The globe at the top of a page changes the language, and your account remembers it. What people write, such as a post or a habit name, stays as they wrote it. The Android app gets the ten languages with its next release.

## Web — 2026-12-22 — Speak records again on the web, and pages open where you left them {#web--2026-12-22--speak-records-again-on-the-web-and-pages-open-where-you-left-them}

Speak could not reach the microphone in a browser: a rule our own site sent refused it before you were asked. It works
again. Opening Today or any other signed-in page from a bookmark showed our home page for a few seconds first; it now
goes straight to the page.

New notifications arrive within a second or so, and a payment shows on the plans page as soon as it is confirmed. If you
pinned a time zone, Today and your check-ins follow it even when your phone is somewhere else. Leaving the leaderboard
takes effect at once. With no connection, a page you have not opened yet says so inside the app, and opens by itself when
you are back online.

Charts keep their labels readable on a phone, small links are easier to press, and each
[comparison page](https://habitforge.aoneahsan.com/compare) now leads to the next. The Android app gets all of this with
its next release.

The home page has less to load. Below each public page is a row of our other products you can step through, and each one
has a page of its own [on the website](https://habitforge.aoneahsan.com/ecosystem) and [here](/ecosystem/), where we
write down what to have ready before you start.

## Web — 2026-12-17 — templates: follow a course by its numbered days {#web--2026-12-17--templates-follow-a-course-by-its-numbered-days}

A habit can now follow a template: a list of numbered days with something to tick on each. The first one is
[Arabic Language: The Complete Course](https://habitforge.aoneahsan.com/templates/arabic-language-the-complete-course),
180 days. Start on the day you have reached, tick what it asks for, and finish it from its own page or with the usual
check-in on Today. A missed day waits for you to come back to it. Anybody can send us a template, and we read each one
before it goes on the list. Details: [Templates](../habits/templates.md).

Three faults are gone with it. Enter did nothing in fields that take several lines, since 2 December. A check-in made
after the connection dropped could be lost, and is now kept on the device until it has been sent. On a phone, the open
tab in Settings could be off the edge of the screen. The Android app gets all of this with its next release.

## Web — 2026-10-29 — card only, a clearer privacy policy, and HabitForge on Google Play {#web--2026-10-29--card-only-a-clearer-privacy-policy-and-habitforge-on-google-play}

Plans are paid for by card on the plans page; the other way to pay is gone. The privacy policy now names
OpenAI, which writes the AI drafts when our Anthropic credit is used up. A keyboard shows where it is on every
control again, the help page speaks for the HabitForge team, and the feed lists the latest releases. The
Android app is on [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.habitforge), and
these pages now say so. The appearance panel lists nine choices: the pointer is the browser's own again.

## Web — 2026-10-25 — page tours, and How HabitForge works {#web--2026-10-25--page-tours-and-how-habitforge-works}

Nine pages now have a short tour behind the signpost button in the header, and a new page,
[How HabitForge works](https://habitforge.aoneahsan.com/how-habitforge-works), explains the whole app in six steps.
A first visit shows one quiet line at the bottom about the Privacy Policy and the Terms of Service, which leaves by
itself. Details: [Page tours and How HabitForge works](../features/tours-and-walkthrough.md).

## Web — 2026-10-13 — AI drafts, a weekly read-back, and Speak {#web--2026-10-13--ai-drafts-a-weekly-read-back-and-speak}

A new habit can be drafted with AI: the cue, routine, reward, craving and investment, from its name. The
dashboard reads your last seven finished days back with one suggestion, and the community board can help word a
post you wrote. Speak listens to what you did and what you want to start, then suggests check-ins, a new habit
or a post for you to check. Nothing is saved until you press Save. Each plan has a monthly AI allowance, and
the levels are Spark, Pulse and Surge. Details: [AI and Speak](../features/ai-and-speak.md). The Android app's
microphone permission arrives with its next release.

## Web — 2026-10-02 — pay for a plan by card {#web--2026-10-02--pay-for-a-plan-by-card}

Pro and Family can now be paid for by card on the plans page. The card is entered on a page run by Polar, the
payment provider; the app never sees it. The plan starts when the payment is confirmed, usually within a
minute, and the same page shows the subscription with its renewal date, a way to cancel or resume it, and,
for Family, a way to change the number of seats. Paying another way still works and is still granted by hand.
Web only: the Android app sells nothing.

## Web — 2026-09-05 — bring somebody with you: the referral programme {#web--2026-09-05--bring-somebody-with-you-the-referral-programme}

Every member now has a link. When somebody creates an account from it and verifies their email, the member
earns points and a badge, and a plan month once enough people have joined — the numbers are set from the
admin's own screen rather than fixed in the app. The page shows a count and a state, never who joined, and it
produces a link and nothing else.

The person who accepts an invitation is told so on the sign-up page, and is never named to the inviter.

## Web — 2026-09-03 — promotions for the developer's other apps, and a share card for pricing {#web--2026-09-03--promotions-for-the-developers-other-apps-and-a-share-card-for-pricing}

Two small panels now show one of the developer's own other apps: on today's entry and under the community
board. No advertising network is involved, HabitForge never promotes itself, and the words are edited from
the admin's own screen. Sharing the pricing page now produces a card that names the plans. Web only: the
Android build of that day was unchanged, and its store answer for ads stays "No" until a build
carries the panels.

## 1.0.0 — 2026-08-31 — the first public release {#100--2026-08-31--the-first-public-release}

:::note About the numbering
The versions listed below this one — 1.2.0, 1.1.0 and 1.0 — are the development history of the **earlier
app** this one replaced. **None of them was ever published**, so no one is being asked to move backwards:
this is the first HabitForge release to reach a store, and it starts the version line at 1.0.0.
:::

**HabitForge was rebuilt from the ground up.** Same idea, same rope, new foundations — a new stack, a new
backend, and a lot of things the 1.x app could not do.

- **Feature** — Habits gain real schedules, and pauses that keep your history while the run starts again from zero on resume.
- **Feature** — **Check-ins work offline.** They queue on your device and sync when you reconnect.
- **Feature** — **Challenges are scored.** Participants are ranked against the target, ties are joint wins, and
  a challenge can be bound to a habit each person chooses for themselves.
- **Feature** — **Plans, and a free tier that is genuinely generous.** Free carries **30 habits, 30
  challenges a month and up to 500 friends** — the things that cost nothing to run are not the things worth
  rationing. Pro and a Family household whose members inherit the plan sit above it. See
  [pricing](pathname:///pricing.md), which reads its numbers from the live plan table rather than from a
  page somebody has to remember to update.
- **Feature** — **A notification bell** for what happened while you were away.
- **Feature** — **Reminders raised by your own device.** A daily one at a time you choose, and **a reminder
  per habit**, on the days that habit is actually due. Both are scheduled on your phone rather than sent from
  a server, so they are right across a time-zone change and work with no connection at all.
- **Feature** — **A third kind of habit: Maintain**, beside Build and Break — for the things you are keeping
  up rather than starting or stopping.
- **Feature** — **Your longest streak ever**, on the dashboard and on the leaderboard, kept separately from
  the one you are running now so a broken streak no longer erases what you did.
- **Feature** — **A line on your dashboard about the people you know** — who kept what today.
- **Feature** — **Export everything you have, or delete your account**, from inside the app.
- **Improvement** — The theme customiser grows from a handful of options to **ten settings**, applied before
  the first paint so there is no flash of the wrong theme.
- **Improvement** — Every screen was rebuilt for keyboard and screen-reader use.
- **Improvement** — **The household screens.** If you own a Family plan you get a roster, a seat meter, an
  invitation list and a way to hand the household over; if you are a member you get a plain account of what
  you inherit and one way out.
- **Improvement** — **Deleting your account now tells you it worked** before signing you out, instead of the
  app simply disappearing.
- **Improvement** — Every link that leaves HabitForge opens in a new tab.
- **Removed** — Profile photos. Profiles now carry a handle and a display name.

**Android:** the native app is built, signed and **uploaded to Google Play** for testing, the first
step before the public track. The web app installs to your home screen in the meantime.

## 1.2.0 — 2026-07-23 {#120--2026-07-23}

- **Feature** — Upload a profile photo, shown on the leaderboard and community posts.
- **Feature** — In-app [contact form](./support.md) on the Help page, so you do not need a mail app.
- **Improvement** — [Automatic in-app updates](../apps/android.md) so fixes arrive without waiting for a store update.
- **Improvement** — Faster startup and lighter pages through code-splitting and lazy loading.
- **Improvement** — Groundwork for more reliable error handling and analytics.
- **Fixes** — Data, reliability, and UI polish throughout.

## 1.1.0 — 2026-07-08 {#110--2026-07-08}

- **Feature** — Share your streaks, achievements, and the app with friends.
- **Improvement** — In-app Privacy, Terms, and Account-deletion pages.
- **Improvement** — Android App Links and a `habitforge://` deep link, so shared links open straight in the app.
- **Improvement** — Brand and app-icon refresh.
- **Fixes** — Stability and polish.

## 1.0 — initial release {#10--initial-release}

- **Feature** — Create and track habits with the cue, routine, and reward loop.
- **Feature** — Daily check-ins with streaks and points.
- **Feature** — Rope-strength visualisation that grows with your consistency.
- **Feature** — Weekly analytics and charts.
- **Feature** — Optional community: posts, comments, challenges, friends, and a leaderboard.
- **Feature** — Achievements with celebration moments.
- **Feature** — Light and dark themes with a theme customiser.
- **Feature** — Offline support so tracking works without a connection.

## Where to next {#where-to-next}

- [The Android app](../apps/android.md) — where automatic updates land.
- [Get started](../getting-started.md) — try the latest release.
