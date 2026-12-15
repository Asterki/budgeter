# Budget — User Manual

Budget is a single-user, local-first personal budgeting app. Everything you enter
is stored in your browser's IndexedDB on this device. There is no account, no
login and no cloud copy unless you connect the optional encrypted sync relay.

Money is stored in integer minor units (cents) and formatted for display with
your chosen currency and locale.

Open this manual anytime from **User manual** in the desktop rail footer, from
**Settings → User manual** (button **Open manual**), from **More → User manual**
on mobile, or with `?`.

---

## 1. First run

1. Open the app. The ledger starts empty.
2. Open **Settings** (the rail footer, **More → Settings** on mobile, or tab
   `7`) and add at least one account under **Accounts**, with its opening
   balance.
3. Optionally set **Currency** (ISO code such as `USD`, `EUR`, `GBP`) and
   **Locale** under **Appearance**. The locale formats numbers, currency and
   percentages; dates keep English labels.
4. Return to **Transactions** and record your first transaction with the quick
   add line or **Add transaction** (`n`).

Settings, categories and the theme are saved immediately as you change them.

---

## 2. Layout

### Desktop

- **Top bar** — search, progress HUD and **Add transaction**.
- **Left rail** — Views (**All transactions**, **Uncategorized**), Planning
  (**Budget**, **Forecast**, **Reports**, **Calendar**), Accounts with an add
  button, category groups, payee search, and the **User manual** and **Settings**
  links in the footer.
- **Workspace** — the selected view.
- **Detail panel** — the transaction editor opens on the right.

### Mobile (up to 860 px)

- Bottom tabs switch between **Transactions**, **Accounts**, **Budget** and
  **More**. More opens a bottom sheet with Forecast, Reports, Calendar,
  Settings and **User manual**.
- The left rail is replaced by a scope selector in the ledger header; accounts
  are a dedicated tab.
- Creation and detail dialogs slide up as thumb-zone bottom sheets. Drag the
  handle down, tap the backdrop or press `Esc` to close. The floating **+**
  opens a quick-add sheet with an **Open full form** option for every field.

---

## 3. Views and shortcuts

| Key | Action |
| --- | --- |
| `1` | All transactions |
| `2` | Uncategorized |
| `3` | Budget |
| `4` | Forecast |
| `5` | Reports |
| `6` | Calendar |
| `7` | Settings |
| `n` | Focus quick add |
| `/` | Focus ledger search |
| `?` | Open or close the user manual |
| `Esc` | Close the top dialog or sheet, or the desktop detail panel when not editing a field |

Shortcuts are ignored while typing in a field or while a dialog or bottom sheet is open.
`?` closes the manual when it is already open.

---

## 4. Ledger

- Transactions are grouped by date with a daily net total.
- Scoped to one account, each row also shows the running balance after that
  transaction, and a net worth line appears below the list.
- **Search** matches payee, notes and tags. It also matches the formatted or plain
  amount unless **Hide balances** is on.
- **Filters** cover date range, category (including Uncategorized), account, tag
  and cleared state; sorting supports newest, oldest, largest and smallest.
  **Clear** resets the filters.
- **CSV** exports exactly what the current scope and filters show.
- The **Upcoming** section lists planned rows for the next 30 days in a dimmed
  style. They are projections, not ledger entries.
- Long histories load 200 rows at a time; use **Load more**.

### Adding a transaction

Choose **Expense**, **Income** or **Transfer**.

- Expenses are negative, income is positive, transfers move money between two
  accounts and create two linked rows.
- Amount is entered in normal units (`12.50`, or locale-aware decimals); it is
  stored in cents.
- Pick an account, an optional category, a payee (autocomplete reuses existing
  payees case-insensitively), a date, optional comma-separated tags, notes and
  the cleared flag.
- **Repeat this transaction** turns it into a recurring rule.
- Deleting a transaction removes that row; deleting a transfer removes both legs.

### Cleared and reconciliation

Marking a transaction cleared is reconciliation and earns XP once per row.
Clearing an already-cleared row again does not pay XP twice.

---

## 5. Quick add syntax

One line creates one transaction. The amount is required; everything else is
optional. Unknown payees and categories are shown as “new” chips and created
when you submit. An unknown `^account` is an error — accounts are never created
silently.

| Token | Meaning | Example |
| --- | --- | --- |
| amount | Required. `+` means income, otherwise expense | `4.50`, `+2500`, `$18`, `1.234,56` |
| `@name` | Payee | `@Starbucks` |
| `#name` | Category | `#Food` |
| `^name` | Account (must already exist) | `^Checking` |
| `+tag` | Tag | `+work` |
| `!cleared` | Mark cleared | `!cleared` |

Examples:

```text
coffee 4.50 @Starbucks #Food
salary +2500 ^Checking friday
rent 1200 monthly on the 1st #Housing
transfer 300 from Checking to Savings
300 -> Savings
lunch 12,5 yesterday
taxi $18 2d ago
groceries 84.20 last monday
```

Dates understood: `today`, `tomorrow`, `yesterday`, `tonight`, weekdays
(`friday`, `next monday`, `last tuesday`), `in 3 days`, `2 weeks ago`, ISO
`2026-11-03`, `11/3`, `Nov 3`, and `on the 1st` for monthly rules.

Recurrence: `daily`, `weekly`, `monthly`, `yearly`, `every 2 weeks`,
`every monday`, `monthly on the 1st`. Future occurrences are planned, not stored.

The remaining words become notes. A known payee with a default category
pre-fills it, and a categorization rule can fill a missing category. The
**Repeat** button under the input adds or edits an inline recurrence. While
**Hide balances** is on, the amount chip and preview show `••••` instead of the
amount.

---

## 6. Accounts, categories and rules

- **Accounts** have a name, type (checking, savings, cash, credit card,
  investment), colour, opening balance and archived flag. Credit accounts may
  also set a credit limit. Archive hides an account from pickers and net worth
  without deleting history.
- **Category groups** are envelopes such as Living or Fun. Categories are
  expense or income, belong to at most one group, have a colour, and can be
  archived. Deleting a category asks where to move its transactions (or
  Uncategorized) and removes its budgets.
- **Categorization rules** in Settings match contains-text against payee and
  notes and assign a category. They run in quick add and CSV import. Explicit
  `#category` always wins.

---

## 7. Budgets

- Pick a month with the arrows, or click the month name to return to today.
- Each expense category has an editable limit. Changes save on blur or `Enter`;
  `Esc` reverts the field. While **Hide balances** is on, the limit appears as a
  masked `••••` button; activate it to reveal and edit the input, then save on
  blur or `Enter`, or press `Esc` to cancel and return to the masked button.
  **Roll over** carries the previous month's leftover — or overspend — into the
  month.
- Bars are green below 80%, amber from 80%, and red with an “over by” amount when
  spending exceeds the available limit.
- **Copy last month's budgets** copies limits for matching categories.
- **Set all from 3-month average** seeds limits from the previous three months.
- Clicking a category opens the ledger filtered to that category and month.
- The summary shows income, spending, savings rate, budgeted, spent, left to
  spend and unbudgeted spending.

---

## 8. Scheduled and recurring

Create a rule from quick add (`rent 1200 monthly on the 1st`), from the
transaction editor's **Repeat** section, or manage existing rules under
**Settings → Recurring**.

- Rules store the next date and the last generated date.
- When the app opens or the tab becomes visible, every due occurrence up to today
  is generated, capped at 366 per pass, with deterministic ids so reloads and
  sync cannot create duplicates.
- Future occurrences are never stored. They appear as planned rows in the ledger
  (next 30 days), in Calendar and in Forecast.
- **Pause** stops generation; **Resume** catches up immediately.
- **Skip next** moves the rule forward without creating a row.
- Deleting offers **Delete rule only** (keeps generated rows) or **Delete rule +
  rows** (removes rows dated today or later).
- Recurring transfers are not supported.

---

## 9. Calendar, forecast and reports

**Calendar** — a Monday-first month grid with each day's net total, filled dots
for actual transactions and outlined dots for planned ones. Select a day to see
its net, its actual rows (open one to edit) and its planned recurring items.

**Forecast** — projected total balance for the next 60 or 90 days from current
balances plus active planned recurring items. Negative days are flagged, with
per-account today, end and low values.

**Reports** — month, quarter, year or a custom range, with previous-period
comparison. Includes a category donut, spending over time, income vs expense, net
worth over time, top payees and category trend. Charts include table fallbacks.

---

## 10. CSV import and export

### Import

1. **Settings → Data → Import CSV**.
2. Choose a `.csv` file, the target account and the date format
   (`YYYY-MM-DD`, `MM/DD/YYYY`, `DD/MM/YYYY` or `DD.MM.YYYY`).
3. Confirm the column mapping: date, amount (or separate debit/credit), payee,
   notes, category. Mapping is guessed from common header names.
4. Review the preview. Rows matching an existing transaction on the same account,
   date, amount and payee (case-insensitive) are marked **Duplicate** and skipped
   by default; uncheck the skip option to import them anyway.
5. Categories are resolved from the CSV category name, then the payee's default,
   then categorization rules. Missing payees are created.

Amounts follow the configured locale's decimal convention. Rows with an invalid
date or a zero amount are skipped. Imported rows do not award XP.

### Export

The ledger's **CSV** button exports the current filtered rows with date, account,
amount, type, category, payee, notes, tags and cleared state.

---

## 11. Backup, import and reset

- **Settings → Data → Export JSON** downloads a complete version 5 backup:
  accounts, categories, groups, payees, categorization rules, transactions,
  budgets, recurring rules and settings/progress.
- **Import JSON** validates the file and replaces all current data in place
  (no reload). It is refused while sync is connected — disconnect first.
- **Reset app** asks for confirmation, disconnects sync and erases local data,
  including settings and sync configuration. It does not delete the encrypted
  copy on the relay: that copy remains under the same passphrase and can be
  reached again by reconnecting with it. Export a backup first.

CSV is for moving transactions; JSON is the full backup.

---

## 12. Privacy

**Settings → Appearance → Hide balances** masks displayed balances, amounts and
budget limits across the app: rail balances, the Accounts view, ledger rows and
totals, Upcoming, Budget summaries and limits, Forecast, Reports, Calendar,
Settings account and recurring values, quick add chips and previews, and the CSV
import preview. Masked values display `••••`. Ledger search ignores amounts
while it is on, and the search box only invites payee, notes or tags. Edit
dialogs may show an item's existing amount while editing, and derived
percentages, chart geometry and bars remain visible. The underlying data is
unchanged, and CSV/JSON exports still contain actual amounts. The setting syncs
with your other devices when sync is on.

---

## 13. Sync between devices (optional)

Run the relay from `server/` (see README) or use your own deployment.

1. On the first device: **Settings → Sync**, enter the relay URL and a passphrase
   of at least eight characters, then **Create space** and confirm. Invalid
   details show an error inline in the Sync card.
2. On the second device: enter the same URL and passphrase, then **Connect**.
   The fingerprint should match on both devices. Connecting to an existing space
   merges local data into it; it does not replace either side.
3. Changes sync every few seconds, shortly after local edits, on focus, when the
   connection returns and when the tab becomes visible again.
4. **Disconnect** asks for confirmation, keeps local data and stops syncing. The
   encrypted copy on the relay remains under the same passphrase. You can also
   **Sync now** or **Repair from snapshot** from the Sync card.

Encryption keys are derived from the passphrase (PBKDF2 + HKDF, AES-GCM). The
relay stores encrypted payloads and never sees the passphrase. There is no
password recovery: losing the passphrase means the space cannot be reopened.

Sync uses protocol 2 and schema 6. Old Tasker spaces are refused, importing JSON
is refused while connected, and transfer deletions propagate as a pair.

---

## 14. Install and offline use

- **Install** from the browser's address bar or menu (Chrome/Edge) or
  Share → Add to Home Screen (Safari).
- The service worker caches the app shell and build assets, so a reload works
  offline.
- If a new build is deployed, reload once to pick it up; the cache is
  version-stamped per build.
- The manifest adds an **Add transaction** shortcut which opens the new
  transaction form directly.

---

## 15. Progress and achievements

- Logging a transaction earns XP (`5 × combo`, combo builds within eight seconds
  and is capped at 5, plus a small streak bonus). Transfers, generated recurring
  rows and CSV imports do not earn XP.
- Reconciling (clearing) a transaction earns 3 XP once per row.
- Closed months are evaluated once: under budget (30 XP), budget master (20 XP),
  zero-based (15 XP) and a savings rate of at least 20% (40 XP).
- Streak = consecutive days with at least one logged transaction.
- 18 achievements cover entry counts, streaks, budgeting, savings, no-spend days,
  reconciliation, debt-free accounts and the emergency-fund target; unlocking one
  awards bonus XP.
- The header HUD shows level, streak and sync state; **Settings → Progress**
  lists everything.

---

## 16. Troubleshooting

| Problem | What to do |
| --- | --- |
| Amount is rejected | Include a number such as `4.50`; use `+` for income. Only one amount per line. |
| `^Account` is rejected | Create the account in Settings first. Accounts are never auto-created. |
| CSV rows are missing | Check the date format and mapping; invalid dates and zero amounts are skipped. |
| CSV rows are marked duplicate | Same account, date, amount and payee already exists. Uncheck the skip option to import anyway. |
| Import JSON is refused | Disconnect sync first. |
| Balances show bullets (`••••`) | Turn off Hide balances in Settings → Appearance. |
| Scheduled rows did not appear | Open the app (or the tab) again; catch-up runs on boot/visibility. Check that the rule is active and its next date is not in the future. |
| Sync shows an incompatible-protocol error | The relay is an older Tasker/Budget protocol. Update the relay image. |
| Nothing appears after reload | Confirm the browser allows IndexedDB for this origin and that you are on the same profile/device. |

---

## 17. Where data lives

- IndexedDB database `budget`, schema version 6.
- Stores: accounts, categories, category groups, payees, transactions, budgets,
  recurring rules, categorization rules, settings, plus sync outbox/versions/state.
- No cookies, analytics or third-party requests. The only optional network
  traffic is the sync relay you configure.
