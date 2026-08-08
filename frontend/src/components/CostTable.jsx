export default function CostTable({ result, currency = 'INR' }) {
  if (!result) return null;
  const { costBreakdown, totalCost } = result;

  const fmt = (n) =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

  return (
    <div className="bg-white stamp-border rounded-lg overflow-hidden">
      <div className="bg-blueprint-900 px-6 py-4 flex items-center justify-between">
        <h3 className="font-display font-700 text-lg text-concrete-50 tracking-wide">
          COST BREAKDOWN
        </h3>
        <span className="font-mono text-xs text-tape">{currency}</span>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-concrete-200 text-left font-mono text-xs uppercase text-concrete-700">
            <th className="px-6 py-3">Material</th>
            <th className="px-4 py-3 text-right">Qty</th>
            <th className="px-4 py-3">Unit</th>
            <th className="px-4 py-3 text-right">Rate</th>
            <th className="px-6 py-3 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {costBreakdown.map((row, i) => (
            <tr key={i} className="border-b border-concrete-100 hover:bg-concrete-50">
              <td className="px-6 py-3 font-medium text-blueprint-900">{row.item}</td>
              <td className="px-4 py-3 text-right font-mono">{fmt(row.quantity)}</td>
              <td className="px-4 py-3 font-mono text-concrete-700">{row.unit}</td>
              <td className="px-4 py-3 text-right font-mono text-concrete-700">
                {fmt(row.rate)}
              </td>
              <td className="px-6 py-3 text-right font-mono font-semibold text-blueprint-900">
                {fmt(row.subtotal)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-tape/20">
            <td colSpan={4} className="px-6 py-4 font-display font-700 text-blueprint-950 tracking-wide">
              TOTAL ESTIMATED COST
            </td>
            <td className="px-6 py-4 text-right font-display font-700 text-xl text-blueprint-950">
              ₹{fmt(totalCost)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
