import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

// Contact link shown on the page. Leave it empty to hide the LinkedIn button.
const LINKEDIN_URL = 'https://www.linkedin.com/in/mathewisaac/';

const BUILT = [
  'Decision engine: six hold rules (amount over the approved range, off route, wrong recipient, recent bank change, no proof of delivery, delivery exception) and duplicate-invoice blocking. It matches the answer key for all 500 shipments.',
  'Payment breakdown for every paid load: fee, who pays it, carrier funds, card bill and float.',
  'Review queue with the evidence for each hold, and Release, Reject or Request info.',
  'Append-only audit log of every review action, and one record per shipment ID.',
];

const SIMULATED = [
  '500 shipments and every company in them: forwarders, shippers and carriers are fictional.',
  'GPS updates, delivery milestones and proof of delivery.',
  'The card issuer, the card-to-account payout provider and the notifications.',
  'Pricing: the 2.75% fee and its split are illustrative.',
];

const PILOT = [
  'One carrier segment: small and mid-sized truckload carriers.',
  'A forwarder’s live feeds: booking, GPS and milestones, and proof of delivery.',
  'A card issuer for the forwarder’s virtual card.',
  'A card-to-account partner to pay carriers’ verified bank accounts.',
];

const TECH: [string, string][] = [
  ['Language', 'TypeScript throughout, run directly by Node.js 24'],
  ['Web app', 'React 19 with React Router and Tailwind CSS 4, built with Vite'],
  ['API', 'Node.js with Express 5'],
  ['Database', 'SQLite, built into Node.js. It is rebuilt from the CSV sample data at each start, and every payment decision is worked out then.'],
  ['Decision engine', 'Pure functions with no clock or database, so every rule can be tested on its own'],
  ['Testing', '56 automated tests with Node’s built-in test runner'],
  ['Hosting', 'Render web service, redeployed on every push to the GitHub repository'],
];

export function About() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">About CashBridge</h1>
        <p className="mt-2 text-lg text-stone-700">
          A working prototype by <strong>Isaac Mathew</strong>. It is built on Mastercard’s white paper{' '}
          <em>Transforming freight payments for efficiency and growth</em> (June 2025).
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {LINKEDIN_URL && (
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"
              className="rounded-full bg-ink px-4 py-1.5 font-semibold text-white hover:bg-stone-800">LinkedIn</a>
          )}
          <Link to="/why-cashbridge" className="rounded-full px-4 py-1.5 font-medium text-accent-ink hover:underline">
            Start with Why CashBridge →
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Built and working">
          <List items={BUILT} mark="✓" tone="text-emerald-700" />
        </Card>
        <Card title="Simulated">
          <List items={SIMULATED} mark="○" tone="text-stone-400" />
        </Card>
      </div>

      <Card title="What a pilot would need">
        <List items={PILOT} mark="→" tone="text-accent-ink" />
        <p className="mt-3 text-sm text-stone-600">
          The question to answer: can real shipment data be trusted to release payment, for carriers that would adopt this and at a
          price that covers funding and integration?
        </p>
      </Card>

      <Card title="Built with AI">
        <p className="text-sm text-stone-700">
          CashBridge was built with <strong>Claude Code</strong>, Anthropic’s AI coding agent. Isaac set the product direction: the
          problem, the users, the hold rules, what each screen should show and what to leave out. He reviewed every change. Claude Code
          wrote and tested the code, from the data model and decision engine to these screens.
        </p>
      </Card>

      <Card title="How it’s built">
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
          {TECH.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-semibold text-stone-500">{k}</dt>
              <dd className="text-stone-700">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-stone-500">{title}</h2>
      {children}
    </section>
  );
}

function List({ items, mark, tone }: { items: string[]; mark: string; tone: string }) {
  return (
    <ul className="space-y-2 text-sm text-stone-700">
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span aria-hidden className={`shrink-0 font-semibold ${tone}`}>{mark}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
