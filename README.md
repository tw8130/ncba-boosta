# NCBA BOOSTA — Customer Frontend Prototype

A high-fidelity, clickable prototype of a fully NCBA-owned NCBA BOOSTA customer
experience, built to preserve the existing (Pezesha-era) customer journey while
fixing the six pain points the business team identified.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL. Every screen is clickable — no login is
required, a sample customer (Bonface Macharia) is pre-seeded so you land on a
fully populated dashboard after signing in.

`npm run build` produces a static production build in `dist/`.

## How the six problems map to what's in here

**A — Vendor dependency.** Nothing in the UI, copy, or code references Pezesha,
Patascore, or any vendor name. Every screen reads simply "NCBA BOOSTA." The API
layer (`src/services/api.ts`) is written as if it were already calling an
NCBA-owned backend.

**B — CRB/application rejection confusion.** `src/pages/loan/LoanStatus.tsx`
shows a declined application's reason in its own card, with an explicit line
telling the customer their approved limit is unaffected. The limit itself
lives on the `Anchor` object (`limitStatus`), completely separate from any
single `LoanApplication`'s `status` — see `src/types/index.ts`. Try it: apply
against "NCBA Anchor" (seeded with a suspended/on-hold limit) from
`/loan/apply`.

**C — Unused portion of limit.** Anchors track `approvedLimit`, `usedLimit`,
and `availableLimit` independently (not "one loan gates everything"). The
dashboard and `AnchorCard` always show what's still available, and "Use
remaining limit" just starts a new application against that figure — nothing
in the frontend hard-codes whether a second concurrent draw is allowed; that
rule lives in `api.submitApplication`'s decisioning (easy to swap for a real
backend rule).

**D — Multi-anchor.** `Anchor[]` is a first-class list on the customer, not a
single field. Onboarding (`SelectAnchor.tsx`) is multi-select, `/anchors`
shows every relationship with its own limit, and loan application always asks
which anchor a draw is against.

**E — M-Pesa STK retry.** `src/services/mpesa.ts` models the Daraja callback
as a proper outcome type (`WRONG_PIN`, `TIMEOUT`, `CANCELLED`,
`INSUFFICIENT_FUNDS`, `SYSTEM_FAILURE`, `SUCCESS`), and `Repay.tsx` implements
the retry state machine: up to two retries, attempts-remaining counter, stays
on the same screen, falls back to choosing a different payment source once
exhausted. The M-Pesa PIN is never entered inside this app.

**F — Manual consent / branch visit.** `src/pages/limitReview/` replaces the
physical CPA-visit process with an in-app flow: explanation → digital consent
→ OTP confirmation → optional document upload → submit → a status timeline
(`Submitted → Under review → Assessment in progress → Outcome`). The customer
can never edit their own limit — only request a review.

## Architecture

```
Customer UI (this app)
   │  fetch/async calls only — see src/services/api.ts
   ▼
NCBA BOOSTA backend/API   (mocked in-memory for this prototype)
   │
   ├─ NCBA Scorecard / Credit Decision service  → src/services/api.ts#getScorecardDecision
   ├─ T24 / core banking                         → disbursement, GL, never called directly by the UI
   ├─ M-Pesa (Daraja)                             → src/services/mpesa.ts
   └─ CRB / KYC / anchor data integrations
```

The frontend never computes a credit limit or talks to T24/CRB/the scorecard
directly — it only ever calls the functions in `src/services/api.ts`, which
return the same shape a real NCBA BOOSTA backend would (see
`ScorecardDecision` in `src/types/index.ts`). Swapping the mock store in that
one file for real `fetch()` calls against NCBA's backend is the only change
needed to go from prototype to production wiring — no page or component
should need to change.

## Project structure

```
src/
  types/         Shared TypeScript types — the "contract" every page relies on
  mocks/         Realistic seed data (Kenyan names, KES amounts) — prototype only
  services/      Mock API + M-Pesa STK simulation — swap these for real calls later
  context/       Global in-memory store (AppContext) wrapping the API layer
  lib/           Formatting (KES, dates) and status→label/colour mappings
  components/
    ui/          Generic building blocks: Button, Card, Modal, StatusBadge, etc.
    domain/      NCBA BOOSTA-specific: AnchorCard, LoanCard, PaymentStatus, etc.
    layout/      Header, Sidebar (desktop), BottomNav (mobile), AppShell
  pages/         One file per route, grouped by flow (onboarding/, loan/, repay/, limitReview/)
```

## Design decisions worth knowing about

- **Evolutionary, not revolutionary.** Every screen in the original customer
  journey deck still exists as its own route, in the same order. Nothing was
  cut — only the six problem areas got new states layered on top.
- **Plain language throughout.** "Available to use" instead of "undrawn
  facility," "Payment failed" instead of "transaction processing exception" —
  per the brief, this needs to work for retailers who may not be highly
  digitally sophisticated, without becoming childish.
- **Responsive by default.** A sidebar appears on desktop (`lg:` breakpoint);
  the same routes collapse to a bottom tab bar on mobile. No separate mobile
  build.
- **No exposed internals.** The "Improve / review my limit" flow deliberately
  never shows a percentage, score, or formula — matching the requirement that
  the scorecard stay a backend concern.
- **State resets on refresh.** The mock store in `api.ts` is in-memory by
  design — this is a prototype, not a persistence layer. A page refresh gives
  you a clean demo run.

## Prototype data

All customer, anchor, loan, and transaction data in `src/mocks/data.ts` is
fictional sample data for demonstration only — it is not real NCBA, Pezesha,
or customer information.
