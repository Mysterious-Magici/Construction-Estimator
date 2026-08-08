import { useState } from 'react';
import EstimateForm from '../components/EstimateForm.jsx';
import CostTable from '../components/CostTable.jsx';
import ExportPDF from '../components/ExportPDF.jsx';
import { calculateEstimate, saveEstimate } from '../services/api.js';

export default function EstimatorPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [projectMeta, setProjectMeta] = useState(null); // { projectName, dimensions }
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error

  async function handleSubmit(payload) {
    setError('');
    setLoading(true);
    setSaveState('idle');
    try {
      const data = await calculateEstimate(payload);
      setResult(data);
      setProjectMeta({
        projectName: payload.projectName,
        dimensions: { length: payload.length, width: payload.width, height: payload.height, unit: payload.unit },
        raw: payload,
      });
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Something went wrong.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!projectMeta) return;
    setSaveState('saving');
    try {
      await saveEstimate({ ...projectMeta.raw, source: 'manual' });
      setSaveState('saved');
    } catch (err) {
      setSaveState('error');
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-tape-dark mb-1">New Estimate</p>
        <h1 className="font-display font-800 text-3xl text-blueprint-950">Room / Building Estimator</h1>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <EstimateForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <div className="lg:col-span-3 space-y-5">
          {error && (
            <div className="bg-rebar/10 border border-rebar text-rebar rounded-lg px-5 py-4 text-sm font-medium">
              {error}
            </div>
          )}

          {!result && !error && (
            <div className="h-full grid place-items-center border-2 border-dashed border-concrete-200 rounded-lg py-24 text-center">
              <div>
                <p className="font-display font-700 text-concrete-400 text-xl">No estimate yet</p>
                <p className="text-concrete-400 text-sm mt-1">
                  Fill in dimensions on the left to see quantities and cost.
                </p>
              </div>
            </div>
          )}

          {result && (
            <>
              <CostTable result={result} currency={result.currency} />

              <div className="flex flex-wrap items-center gap-3">
                <ExportPDF
                  projectName={projectMeta?.projectName}
                  dimensions={projectMeta?.dimensions}
                  result={result}
                  currency={result.currency}
                />
                <button
                  onClick={handleSave}
                  disabled={saveState === 'saving' || saveState === 'saved'}
                  className="rounded bg-blueprint-900 hover:bg-blueprint-700 disabled:opacity-60 text-white font-mono text-sm px-4 py-2 transition-colors"
                >
                  {saveState === 'saving' && 'Saving…'}
                  {saveState === 'saved' && '✓ Saved to History'}
                  {(saveState === 'idle' || saveState === 'error') && 'Save to History'}
                </button>
                {saveState === 'error' && (
                  <span className="text-rebar text-sm font-mono">Could not save. Try again.</span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
