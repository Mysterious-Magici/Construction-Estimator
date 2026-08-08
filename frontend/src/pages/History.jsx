import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEstimates, deleteEstimate } from '../services/api.js';

export default function History() {
  const [estimates, setEstimates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await getEstimates();
      setEstimates(data);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Could not load history.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    setEstimates((prev) => prev.filter((e) => e._id !== id));
    try {
      await deleteEstimate(id);
    } catch {
      load(); // revert on failure
    }
  }

  const fmt = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <div className="mb-8 flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-tape-dark mb-1">Saved Estimates</p>
          <h1 className="font-display font-800 text-3xl text-blueprint-950">History</h1>
        </div>
        <Link
          to="/estimate"
          className="rounded bg-blueprint-900 hover:bg-blueprint-700 text-white font-mono text-sm px-4 py-2 transition-colors"
        >
          + New Estimate
        </Link>
      </div>

      {loading && <p className="font-mono text-sm text-concrete-700">Loading…</p>}
      {error && <p className="text-rebar font-medium">{error}</p>}

      {!loading && !error && estimates.length === 0 && (
        <div className="border-2 border-dashed border-concrete-200 rounded-lg py-24 text-center">
          <p className="font-display font-700 text-concrete-400 text-xl">No saved estimates yet</p>
          <p className="text-concrete-400 text-sm mt-1">Estimates you save will show up here.</p>
        </div>
      )}

      {!loading && estimates.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {estimates.map((e) => (
            <div key={e._id} className="bg-white stamp-border rounded-lg p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-700 text-lg text-blueprint-900 leading-tight">
                  {e.projectName}
                </h3>
                <button
                  onClick={() => handleDelete(e._id)}
                  aria-label={`Delete ${e.projectName}`}
                  className="text-concrete-400 hover:text-rebar text-sm"
                >
                  ✕
                </button>
              </div>
              <p className="font-mono text-xs text-concrete-400 mt-1">
                {new Date(e.createdAt).toLocaleDateString()} · {e.dimensions?.length}×{e.dimensions?.width}×
                {e.dimensions?.height} {e.dimensions?.unit}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-xs text-concrete-700">
                <span>Cement: {e.quantities?.cementBags} bags</span>
                <span>Bricks: {fmt(e.quantities?.bricksCount)}</span>
                <span>Steel: {e.quantities?.steelKg} kg</span>
                <span>Sand: {e.quantities?.sandCft} cft</span>
              </div>

              <div className="mt-4 pt-4 border-t border-concrete-100 flex items-center justify-between">
                <span className="font-mono text-xs text-concrete-400">TOTAL</span>
                <span className="font-display font-700 text-lg text-blueprint-950">
                  ₹{fmt(e.totalCost)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
