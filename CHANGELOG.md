# 📜 Changelog

All notable changes to Finance are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). How versions are cut is described in [docs/releases.md](./docs/releases.md).

## [Unreleased]

## [1.1.0] - 2026-12-01

### Changed

- 🟢 One lime button per view, as the Von Restorff effect asks: beside a page's own main action, such as **Add** on Expenses, the top bar's **New entry** goes quiet; elsewhere it stays lime.
- 🧭 Empty states always offer a way forward (NN/g): the recent entries, where the money went and the health score now offer **Add an expense**.
- 🔔 Toasts are announced from a live region the page has from the start, so screen readers hear each one, and a toast holds while the pointer is over it or the focus is in it.
- 📝 Forms follow the NN/g and Baymard advice on errors: **Save** stays on, a blank form says nothing, a refused save names the problem under the form and takes the focus to the field to fix, and a change that brings a new problem names it at once. A state that is not a mistake, such as a balance that already matches, still shows at once.
- 🎚️ Meters fill with a rounded clip instead of a width, so a new value never moves the layout.
- ⌨️ Focus and jumps stop clear of the floating tab bar on phones and tablets (`scroll-padding`), and a picker's list no longer scrolls the page when it reaches its end.
- 👆 A tap acts at once: `touch-action: manipulation` drops the double-tap zoom delay, and the press light marks a tap instead of the grey flash.
- 📰 Headings break into even lines and paragraphs keep their last word company (`text-wrap: balance` and `pretty`), and the copy uses typographic apostrophes (’) in every language.
- 🔎 The ledger's filters reach further: what an entry has (a note, tags, a receipt, a split across categories or a bank origin), an amount range in the base currency, from and up to, and the currency when entries come in more than one; saved views keep them too.
- ⚙️ Settings read as rows, as in the DevOps platform: each setting's name and hint on the left and its control on the right, split by hairlines, and a narrow card puts the control under its name (`SettingRow`). The calendar link turns on and off with a switch, notifications are rows with their explanation in small print under them, and each exchange rate sits beside its currency.
- 🧱 The settings cards run on in two columns on tablets, so a short card beside a tall one leaves no hole.
- 📊 On phones the trend chart of a page's headline block is a short band, so the figures under it come into view sooner.
- 📋 The reports' export menu stays beside the title on phones while the period switches wrap under it, and on tablets it stays at the end of their row.
- 🔤 A card's name keeps room for a word or two: a long note beside it wraps first instead of squeezing the name to a letter (German "Man schuldet dir" on accounts at 1024 px).
- ⏳ A deposit or bond that is still running shows its term as a bar from the day it opened to the day it ends, with how long is left, instead of two separate date facts; four facts share one row.
- 🧱 The rows of data actions, sign-in methods, recent sign-ins, passkeys and matured investments are the same rows as every list, with their button or state at the end and moving under the words on a narrow card; a destructive row is tinted red.
- 🚦 CI skips the build, the browser tests and the image when only the docs change, cancels older runs of `development`, installs quicker, and the browser tests start the build of the build job instead of building it twice more; the hourly monitor checks out only its check and skips the weekly Lighthouse run, and a release build of the image starts from the layers CI already built.
- ⬆️ Every package on its latest version: Next.js 16.4.6, PGlite 0.6 for the throwaway databases, SimpleWebAuthn 14.1, Vite 8.4, Vitest 5.1, jsdom 31, jest-dom 8, Node types 26, Playwright 1.65, Lighthouse 13.6, Sass 1.108, oxlint 1.96 and oxfmt 0.81 (the code is formatted again with it); Auth.js stays on its newest 5 beta.
- 🧭 A glass side panel replaces the top bar on laptops: pages in groups with their keys, the open page on a capsule of its colour that glides to the next one, the account and a way out at its foot, and a rail of icons on narrower laptops; a capsule of glass over the page holds search, the save, hiding amounts, **New entry** and the settings.
- 🪟 Tiles are glass: a rim of light, a corner lit in the colour of their subject and a glint under the pointer, over a backdrop whose light follows the mouse; fields are wells, what is chosen is ink on light and lime glass on dark, and sheets open as a tile in the middle of the screen.
- 🔤 Page titles, the sign-in headline and the figure a page leads with are set in Unbounded, with a lime line above each title.
- 🌊 Blocks rise as a page opens, charts grow every time, figures count up, a press sends a ring of light, switches stretch their knob and a new theme spreads as a circle from the picker.
- 📱 The tab bar wears each page's colour, and **More** on phones can sign out.
- 📅 Month and period switchers are one capsule with steps; the month opens a list of the year back and the planned months with their figures, and <kbd>[</kbd> and <kbd>]</kbd> step through them.
- 🗂️ Secondary header actions sit behind **More actions**: the first debt, loan and goal on Accounts, CSV and PDF on Reports.
- 🗒️ Card heads are one line with a short note, and descriptive subtitles are gone; figure tiles count up and show a meter where they are a share; dates in rows say how far they are.
- 📊 Monthly columns show each month's net over the bars and the average as a dashed line; summary bands lead with a larger tinted figure.
- 🔎 Cards tell more: each account's change this month, each place's average and share, each large expense's share, what an income source brings a month, what tomorrow allows if nothing goes out today, and spending against last month by this day.
- 🧱 Lists in cards share one row: subscriptions, recurring rules, budgets, places, coming up, goals, debts, instalments, money owed, income, events, wishes and the largest expenses each have a mark, a name with its status, a line of when, a figure with a line under it and a bar where there is a share; long names and lines wrap to two lines instead of being cut, budgets wear their category's disc, goals show the share saved, and instalments their progress.
- 🗂️ A card too narrow for its name, note and action on one line puts the note under the name and keeps the action at the end; the month tile on the overview shows its labels whole, and the subscriptions summary no longer repeats the page's month.
- 🧹 Fields, pickers, the date picker, the palette, chips, meters, sliders, tick boxes and calendar days share the glass treatment; unused styles, tokens, exports and messages are gone.

### Added

- ⌨️ <kbd>?</kbd> and the command palette list every keyboard shortcut, and a held finger shows the name of an icon-only button.

### Fixed

- 📱 Nothing scrolls a phone sideways down to 320 px: quick add, the ledger's kind filter, the profile level, restoring default categories and long achievement names stay inside their tiles.
- 🎚️ Segmented controls keep equal segments while every word fits and give each its own width when one would be cut, with the thumb measured under the chosen one.
- 🔢 A headline figure or summary figure too long for its line is set smaller instead of running into the chart beside it.
- 🧷 What a press changes no longer moves what is next to it: **Select** and **Done**, **Copy** and **Copied**, **Add** and **Added**, and the arrows of the month and period switchers keep their place.
- 🪟 Opening a sheet in development no longer plays a closing copy of it over the new one.
- ✂️ Rows of sign-in methods and data actions, ledger day heads, the ledger summary and hero comparisons wrap as whole parts on narrow screens, and long names in narrow tiles are hyphenated.
- 🧮 An amount over a trillion is refused instead of saved, and notes and debt names have a length limit.
- 🌍 German and Polish month counts on the profile read correctly.
- 🧾 The ledger no longer repeats its count and month in the head, which said "across every month" for a quarter or a year; the line over the list counts what is shown.
- ⌨️ Single-key shortcuts are not held up by a closing sheet's leaving copy.

## [1.0.0] - 2026-11-01

The first release.

### Added

- 📊 A dashboard with first steps for a new account, net worth from daily snapshots, this month against the last, heads-up notes such as bank operations waiting to be reviewed, quick add with the latest entries beside it, cash flow, spending with every budget, cash ahead for the next 30 or 60 days, holdings, subscriptions, currencies and progress, in a layout each account can rearrange.
- 💸 A month-by-month ledger with search, saved views, filters, tags, split purchases, receipt photos and QR scans of fiscal receipts, expenses paid partly for someone else, bulk edit and CSV export, and Copy and Make recurring on every entry; recurring rules and subscriptions weekly, monthly, quarterly or yearly with a real lifetime, instalments that end on their own, and monthly or yearly budgets with rollover, pace, a suggested limit and the month's rest moved between them.
- 🧾 Income with a day-rate calculator, taxes that are opt-in (no tax by default, a regime and ЄСВ on or off in Settings), tax per entry for every FOP group, the general system or a regime of your own, the annual limit, a tax calendar, a quarterly summary at the NBU rate of the day and the income book.
- 🏦 Accounts with derived balances, a check against Monobank, cryptocurrency and game item accounts, an archive for the ones no longer in use, savings goals of an account or of their own, credit cards with their grace period, allocation over time, debts and instalments with a payoff planner, and money owed to you.
- 📈 Investments that know how each kind earns, Inzhur funds from their published pages, the next 12 months and a schedule of top-ups, payouts and maturities.
- 🔮 A forecast up to 40 years ahead with three scenarios, the schedules ahead, planned events, a goal and a wishlist; a calendar of the month with its key dates; reports for a month, quarter, year or range of months against the period before or the same one a year earlier, kept in the address.
- 🧑‍🚀 Levels, XP, 70 achievements and a financial health score in seven parts.
- 🏦 Bank import from Monobank, with automatic import through its webhook, from any CSV statement or from a Monefy, Spendee or Wallet export, with categories and merchant names learned from corrections, a queue of new operations to review, transfer pairing, entries typed by hand matched to the bank's and duplicates skipped.
- 💱 Exchange rates and coin prices that refresh by themselves every hour, with each ended month counted at its average NBU rate.
- 🔔 Push notifications every morning with what is due, credit card grace periods included, a weekly or monthly summary, notes for new bank operations and budgets at 80 % and 100 %, encrypted end to end for each device, and a private calendar link for Google Calendar or Apple Calendar.
- 👥 Accounts for more than one person, each with its own data; `OWNER_EMAIL` limits sign-up to one address, and staging and production keep sign-up closed without it.
- 🔐 Passwords hashed with scrypt, passkeys, two-step verification with recovery codes, Google sign-in, recent sign-ins with a note for a new device, and signing out every device.
- 🔒 Every record sealed in Postgres with AES-256-GCM, a second key for changing it without downtime, and records sealed again with the new key on the next load.
- 💾 Edits that wait in the browser while the server cannot be reached, saves that send only the fields that changed and merge between devices field by field, and undo for every change that leaves other devices' edits alone.
- ⌨️ A command palette on <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd>, single-key shortcuts (<kbd>N</kbd>, <kbd>I</kbd>, <kbd>H</kbd>, <kbd>/</kbd>, <kbd>1</kbd> to <kbd>8</kbd>) that Settings can turn off, and entry sheets that open from the address and lead with the amount.
- 🙈 Amounts hidden on a device with the eye in the top bar or <kbd>H</kbd>, chart scales and money achievements included, for using the app where others can see the screen.
- 🌍 Ten languages: English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese, with money, dates, plurals and exported spreadsheets in each.
- 🎨 Flat ink and lime tiles laid out as a bento over an aurora and a dot grid, in light, dark and system themes, in the design language of the other apps: a floating top bar with every page side by side as its pastel disc and name, an account menu and New entry, a tab bar with an add button and More on phones, capsule controls in two even heights, a round lime logo, the same icon disc beside the name of every tile, a sign-in page in two columns that follows the system theme, a greeting, Safe to spend, the month so far and Coming up on the dashboard, accounts and positions as cards in the colour of their kind, spending pace and a map of categories on Expenses, and calm motion: page transitions without morphing, a pill that slides to the open page, sheets and toasts that leave the way they came, and headline figures that roll to new values.
- ♿ WCAG 2.2 AA support: landmarks, a skip link, native dialogs, real radio groups, a combobox in the command palette, a hidden table behind every chart, reflow down to 320 px, and support for reduced motion, reduced transparency and forced colours.
- 📱 An installable web app with shortcuts and an offline page in every language.
- 🖨️ Every page printable in the light theme, without the navigation.
- 🚫 Kept out of every search engine by `robots.txt`, a `noindex` meta tag and an `X-Robots-Tag` header.
- 🛡️ A nonce-based Content Security Policy, security headers, validated input and rate limits on sign-in, sign-up and every sensitive route.
- 🧪 Unit tests with coverage thresholds, end-to-end tests on a throwaway Postgres in Chrome, Safari's WebKit and a phone, visual tests, axe checks and a Lighthouse budget in CI.
- 🐳 Docker images for development, staging and production: a multi-stage Dockerfile, a Compose overlay per environment with a database of its own, a non-root standalone server without Linux capabilities and with resource limits, a `/healthz` endpoint and nightly backups with optional copies off the server, and a development database that comes back after a reboot, answers on this computer only and is dumped every day; every release also publishes the image to GitHub Packages for amd64 and arm64 with provenance and an SBOM.
- 📡 A `security.txt` for private reports and a monitor that checks a running server every hour and its Lighthouse scores every week.
- 🪝 Git hooks and CI checks for formatting, one-line comments, em and en dashes, Conventional Commits and pull request titles.
- 🛠️ A Makefile with a coloured, grouped `make help`: setup that creates `.env` with fresh keys, the dev server on Docker or on a throwaway database, checks, end-to-end tests, every Docker environment, backups and restores, and a sync of the files the four apps share.

[Unreleased]: https://github.com/sacrificed666/finance/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/sacrificed666/finance/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sacrificed666/finance/releases/tag/v1.0.0
