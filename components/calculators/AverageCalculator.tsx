'use client';

import React, { useState } from 'react';
import { calculateArithmeticMean, calculateWeightedMean } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { Plus, Trash2, RotateCcw, AlertCircle } from 'lucide-react';

const parseIt = (s: string) => {
  const t = s.trim().replace(',', '.');
  return t === '' ? NaN : Number(t);
};
const fmt = (n: number, digits = 2) =>
  n.toLocaleString('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function AverageCalculator() {
  const [mode, setMode] = useState<'simple' | 'weighted'>('simple');
  const [simpleValues, setSimpleValues] = useState<string[]>(['28', '30', '26', '29', '27']);
  const [weightedItems, setWeightedItems] = useState<{ value: string; weight: string }[]>([
    { value: '28', weight: '6' },
    { value: '30', weight: '12' },
    { value: '27', weight: '9' },
  ]);

  const addSimpleValue = () => setSimpleValues([...simpleValues, '']);
  const removeSimpleValue = (index: number) => {
    if (simpleValues.length > 1) setSimpleValues(simpleValues.filter((_, i) => i !== index));
  };
  const updateSimpleValue = (index: number, val: string) => {
    const copy = [...simpleValues];
    copy[index] = val;
    setSimpleValues(copy);
  };
  const addWeightedItem = () => setWeightedItems([...weightedItems, { value: '', weight: '' }]);
  const removeWeightedItem = (index: number) => {
    if (weightedItems.length > 1) setWeightedItems(weightedItems.filter((_, i) => i !== index));
  };
  const updateWeightedItem = (index: number, field: 'value' | 'weight', val: string) => {
    const copy = [...weightedItems];
    copy[index] = { ...copy[index], [field]: val };
    setWeightedItems(copy);
  };
  const handleReset = () => {
    setSimpleValues(['28', '30', '26', '29', '27']);
    setWeightedItems([
      { value: '28', weight: '6' },
      { value: '30', weight: '12' },
      { value: '27', weight: '9' },
    ]);
  };

  const simpleNums = simpleValues.map(parseIt);
  const simpleValid = simpleNums.length > 0 && simpleNums.every((n) => Number.isFinite(n));
  const weightedNums = weightedItems.map((i) => ({ value: parseIt(i.value), weight: parseIt(i.weight) }));
  const weightedValid =
    weightedNums.length > 0 &&
    weightedNums.every((i) => Number.isFinite(i.value) && Number.isFinite(i.weight) && i.weight > 0);
  const simpleRes = simpleValid ? calculateArithmeticMean(simpleNums) : null;
  const weightedRes = weightedValid ? calculateWeightedMean(weightedNums) : null;

  const validationMsg = (
    <div role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm flex items-start gap-2">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <span>Inserisci un numero valido in ogni campo (i pesi devono essere maggiori di zero). I campi vuoti non vengono conteggiati come zero.</span>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <p className="text-xs text-slate-500 mb-4">
        I valori precompilati sono un esempio: sostituiscili con i tuoi. I decimali possono usare la virgola (es. 27,5).
      </p>
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-100 pb-4" role="group" aria-label="Modalità di calcolo della media">
        <button
          type="button"
          aria-pressed={mode === 'simple'}
          onClick={() => setMode('simple')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'simple' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Media Aritmetica Semplice
        </button>
        <button
          type="button"
          aria-pressed={mode === 'weighted'}
          onClick={() => setMode('weighted')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'weighted' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Media Ponderata (Pesi / Crediti CFU)
        </button>
      </div>

      {mode === 'simple' ? (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Elenco numeri ({simpleValues.length} valori)
              </span>
              <button
                type="button"
                onClick={addSimpleValue}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 px-2 py-1"
              >
                <Plus className="w-3.5 h-3.5" /> Aggiungi valore
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {simpleValues.map((val, idx) => (
                <div key={idx} className="relative flex items-center">
                  <input
                    type="text"
                    inputMode="decimal"
                    aria-label={`Valore ${idx + 1}`}
                    aria-invalid={!Number.isFinite(parseIt(val))}
                    value={val}
                    onChange={(e) => updateSimpleValue(idx, e.target.value)}
                    className="w-full px-3 py-2 pr-9 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold text-center focus:bg-white outline-none"
                  />
                  {simpleValues.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSimpleValue(idx)}
                      aria-label={`Elimina valore ${idx + 1}`}
                      className="absolute right-1 text-slate-400 hover:text-rose-600 p-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          {simpleRes ? (
            <div className="p-6 bg-blue-50/70 border border-blue-100 rounded-xl" aria-live="polite">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">Media Aritmetica</span>
                  <div className="text-4xl font-extrabold text-blue-950 mt-0.5">{fmt(simpleRes.arithmeticMean)}</div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">
                    <span>Somma: <strong>{fmt(simpleRes.sum)}</strong></span>
                    <span>Mediana: <strong>{fmt(simpleRes.median)}</strong></span>
                    <span>Minimo: <strong>{fmt(simpleRes.min)}</strong></span>
                    <span>Massimo: <strong>{fmt(simpleRes.max)}</strong></span>
                  </div>
                </div>
                <CopyButton textToCopy={fmt(simpleRes.arithmeticMean)} label="Copia Media" />
              </div>
            </div>
          ) : (
            validationMsg
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Esami o valori con relativo peso / credito
              </span>
              <button
                type="button"
                onClick={addWeightedItem}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 px-2 py-1"
              >
                <Plus className="w-3.5 h-3.5" /> Aggiungi riga
              </button>
            </div>
            <div className="space-y-2">
              {weightedItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="Voto / Valore"
                      aria-label={`Voto o valore, riga ${idx + 1}`}
                      aria-invalid={!Number.isFinite(parseIt(item.value))}
                      value={item.value}
                      onChange={(e) => updateWeightedItem(idx, 'value', e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:bg-white outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="Peso (es. CFU)"
                      aria-label={`Peso o CFU, riga ${idx + 1}`}
                      aria-invalid={!(parseIt(item.weight) > 0)}
                      value={item.weight}
                      onChange={(e) => updateWeightedItem(idx, 'weight', e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:bg-white outline-none"
                    />
                  </div>
                  {weightedItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeWeightedItem(idx)}
                      aria-label={`Elimina riga ${idx + 1}`}
                      className="p-2 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          {weightedRes ? (
            <div className="p-6 bg-teal-50/70 border border-teal-100 rounded-xl" aria-live="polite">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-bold text-teal-700 tracking-wider">Media Ponderata</span>
                  <div className="text-4xl font-extrabold text-teal-950 mt-0.5">{fmt(weightedRes.weightedMean)}</div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">
                    <span>Totale pesi (CFU): <strong>{fmt(weightedRes.totalWeights, 0)}</strong></span>
                    <span>Base di laurea (su 110): <strong>{fmt((weightedRes.weightedMean * 110) / 30)}</strong></span>
                  </div>
                </div>
                <CopyButton textToCopy={fmt(weightedRes.weightedMean)} label="Copia Media" />
              </div>
            </div>
          ) : (
            validationMsg
          )}
        </div>
      )}

      <div className="pt-4 border-t border-slate-100 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Ripristina esempio
        </button>
      </div>
    </div>
  );
}
