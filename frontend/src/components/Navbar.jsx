import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/estimate', label: 'New Estimate' },
  { to: '/history', label: 'History' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-blueprint-950 border-b border-blueprint-700/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 grid place-items-center rounded-sm bg-tape text-blueprint-950 font-display font-800 text-lg rotate-[-3deg] group-hover:rotate-0 transition-transform">
            SE
          </span>
          <span className="font-display font-700 text-xl tracking-wide text-concrete-50">
            SITE<span className="text-tape">ESTIMATE</span>
          </span>
        </NavLink>

        <nav className="hidden sm:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded text-sm font-medium font-mono tracking-tight transition-colors ${
                  isActive
                    ? 'bg-blueprint-700 text-tape'
                    : 'text-concrete-200 hover:text-tape hover:bg-blueprint-800'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
    <nav className="flex sm:hidden items-center gap-3">
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            `text-xs font-mono px-2 py-1 rounded ${
              isActive ? 'text-tape' : 'text-concrete-300'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}
