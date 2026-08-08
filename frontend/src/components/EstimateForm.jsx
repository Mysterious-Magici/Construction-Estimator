import { useState } from 'react';
import { parsePrompt } from '../services/api';

const initialForm = {
  projectName: '',
  length: '',
  width: '',
  height: '',
  unit: 'ft',
  wallThickness: '',
  slabThickness: '',
};

export default function EstimateForm({ onSubmit, loading }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'ai'
  const [form, setForm] = useState(initialForm);
  const [prompt, setPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleParsePrompt() {
    setAiError('');
    setAiLoading(true);
    try {
      const parsed = await parsePrompt(prompt);
      setForm((f) => ({
        ...f,
        projectName: parsed.projectName || f.projectName || 'AI Parsed Estimate',
        length: parsed.length ?? f.length,
        width: parsed.width ?? f.width,
        height: parsed.height ?? f.height,
        unit: parsed.unit || f.unit,
        wallThickness: parsed.wallThickness ?? f.wallThickness,
        slabThickness: parsed.slabThickness ?? f.slabThickness,
      }));
      setMode('manual');
    } catch (err) {
      setAiError(err?.response?.data?.error || err.message || 'Could not parse that prompt.');
    } finally {
      setAiLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      projectName: form.projectName || 'Untitled Project',
      length: Number(form.length),
      width: Number(form.width),
      height: Number(form.height),
      unit: form.unit,
      wallThickness: form.wallThickness ? Number(form.wallThickness) : undefined,
      slabThickness: form.slabThickness ? Number(form.slabThickness) : undefined,
    };
    onSubmit(payload);
  }

  return (
    <div className="bg-white stamp-border rounded-lg overflow-hidden">
      {/* Mode toggle */}
      <div className="flex border-b border-concrete-200 font-mono text-sm">
        <button
          type="button"
          onClick={() => setMode('manual')}
          className={`flex-1 py-3 tracking-tight transition-colors ${
            mode === 'manual' ? 'bg-blueprint-900 text-tape' : 'bg-concrete-50 text-concrete-700 hover:bg-concrete-100'
          }`}
        >
          01 · Manual Dimensions
        </button>
        <button
          type="button"
          onClick={() => setMode('ai')}
          className={`flex-1 py-3 tracking-tight transition-colors ${
            mode === 'ai' ? 'bg-blueprint-900 text-tape' : 'bg-concrete-50 text-concrete-700 hover:bg-concrete-100'
          }`}
        >
          02 · Describe It (AI)
        </button>
      </div>

      {mode === 'ai' ? (
        <div className="p-6 space-y-4">
          <label className="block text-sm font-semibold text-blueprint-900">
            Describe the room or building
          </label>
          <textarea
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='e.g. "Estimate materials for a 20x15 feet brick room with 10 feet height"'
            className="w-full rounded border border-concrete-200 p-3 text-sm font-mono focus:border-blueprint-600 focus:ring-0"
          />
          {aiError && <p className="text-sm text-rebar font-medium">{aiError}</p>}
          <button
            type="button"
            onClick={handleParsePrompt}
            disabled={!prompt.trim() || aiLoading}
            className="w-full rounded bg-tape hover:bg-tape-dark disabled:opacity-50 disabled:cursor-not-allowed text-blueprint-950 font-display font-700 tracking-wide py-3 transition-colors"
          >
            {aiLoading ? 'Reading the brief…' : 'Extract Dimensions →'}
          </button>
          <p className="text-xs text-concrete-400 font-mono">
            Parses into the form on the Manual tab. Works with or without an AI API key configured.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <Field label="Project Name">
            <input
              type="text"
              value={form.projectName}
              onChange={(e) => updateField('projectName', e.target.value)}
              placeholder="e.g. Sharma Residence — Bedroom 2"
              className="input"
            />
          </Field>

          <div className="grid grid-cols-3 gap-3">
            <Field label="Length">
              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={form.length}
                onChange={(e) => updateField('length', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Width">
              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={form.width}
                onChange={(e) => updateField('width', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Height">
              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={form.height}
                onChange={(e) => updateField('height', e.target.value)}
                className="input"
              />
            </Field>
          </div>

          <Field label="Unit">
            <select value={form.unit} onChange={(e) => updateField('unit', e.target.value)} className="input">
              <option value="ft">Feet (ft)</option>
              <option value="m">Metres (m)</option>
            </select>
          </Field>

          <details className="text-sm">
            <summary className="cursor-pointer font-mono text-blueprint-700 select-none">
              Advanced (wall & slab thickness)
            </summary>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Field label={`Wall thickness (${form.unit})`}>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.wallThickness}
                  onChange={(e) => updateField('wallThickness', e.target.value)}
                  placeholder={form.unit === 'ft' ? '0.75 (default)' : '0.23 (default)'}
                  className="input"
                />
              </Field>
              <Field label={`Slab thickness (${form.unit})`}>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.slabThickness}
                  onChange={(e) => updateField('slabThickness', e.target.value)}
                  placeholder={form.unit === 'ft' ? '0.5 (default)' : '0.15 (default)'}
                  className="input"
                />
              </Field>
            </div>
          </details>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blueprint-900 hover:bg-blueprint-700 disabled:opacity-50 text-white font-display font-700 tracking-wide py-3 transition-colors"
          >
            {loading ? 'Calculating…' : 'Calculate Estimate →'}
          </button>
        </form>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-mono uppercase tracking-wide text-concrete-700 mb-1">{label}</span>
      {children}
    </label>
  );
}
