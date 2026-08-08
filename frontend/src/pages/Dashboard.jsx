import { Link } from 'react-router-dom';

const steps = [
  {
    n: '01',
    title: 'Enter dimensions',
    body: 'Type in room length, width, and height — or just describe the project in plain English.',
  },
  {
    n: '02',
    title: 'Engine runs the math',
    body: 'Standard civil-engineering formulas calculate cement, bricks, steel, sand, and aggregate.',
  },
  {
    n: '03',
    title: 'Get a live quotation',
    body: 'See a cost breakdown at current market rates, save it, and export a PDF quotation.',
  },
];

export default function Dashboard() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-blueprint-950 text-concrete-50 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <p className="font-mono text-tape text-sm tracking-widest mb-4">MATERIAL COST · QUANTITY · ESTIMATE</p>
          <h1 className="font-display font-800 text-4xl sm:text-6xl leading-[0.95] tracking-tight max-w-3xl">
            Blueprint the budget
            <br />
            before you lay a brick.
          </h1>
          <p className="mt-6 max-w-xl text-concrete-200 text-base sm:text-lg">
            Give a room's dimensions — or just describe it — and get an instant material take-off:
            cement bags, bricks, steel, sand, and aggregate, priced at today's rates.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/estimate"
              className="rounded bg-tape hover:bg-tape-dark text-blueprint-950 font-display font-700 tracking-wide px-7 py-3 transition-colors"
            >
              Start an Estimate →
            </Link>
            <Link
              to="/history"
              className="rounded border-2 border-blueprint-700 hover:border-tape text-concrete-100 font-mono text-sm px-7 py-3 transition-colors"
            >
              View History
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <h2 className="font-display font-700 text-2xl text-blueprint-950 mb-2">How it works</h2>
        <p className="text-concrete-700 mb-10 max-w-xl">
          Three steps from dimensions to a printable quotation — built for contractors and civil
          engineering students who need a number fast.
        </p>
        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="bg-white stamp-border rounded-lg p-6">
              <span className="font-display font-800 text-4xl text-concrete-200">{s.n}</span>
              <h3 className="font-display font-700 text-lg text-blueprint-900 mt-3">{s.title}</h3>
              <p className="text-sm text-concrete-700 mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Materials strip */}
      <section className="bg-concrete-100 border-y border-concrete-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <h2 className="font-display font-700 text-2xl text-blueprint-950 mb-6">What gets calculated</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 font-mono text-sm">
            {['Cement', 'Bricks', 'Steel', 'Sand', 'Aggregate'].map((m) => (
              <div
                key={m}
                className="bg-white border border-concrete-200 rounded px-4 py-6 text-center text-blueprint-900 font-semibold"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
