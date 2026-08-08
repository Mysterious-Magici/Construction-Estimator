export default function Footer() {
  return (
    <footer className="mt-20 border-t border-concrete-200 bg-concrete-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-concrete-700">
          SITEESTIMATE — quantities are early-stage budgeting estimates. Confirm with a site engineer before ordering.
        </p>
        <p className="font-mono text-xs text-concrete-400">Built with the MERN stack</p>
      </div>
    </footer>
  );
}
