'use client';

import React, { useState } from 'react';
import { calculateArithmeticMean, calculateWeightedMean, WeightedValue } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { Plus, Trash2, RotateCcw } from 'lucide-react';

export function AverageCalculator() {
  const [mode, setMode] = useState<'simple' | 'weighted'>('simple');

  // Modalità Semplice: lista di valori
  const [simpleValues, setSimpleValues] = useState<number[]>([28, 30, 26, 29, 27]);

  // Modalità Ponderata: lista con pesi (es. esami e crediti CFU)
  const [weightedItems, setWeightedItems] = useState<WeightedValue[]>([
    { value: 28, weight: 6 },
    { value: 30, weight: 12 },
    { value: 27, weight: 9 },
  ]);

  const addSimpleValue = () => setSimpleValues([...simpleValues, 28]);
  const removeSimpleValue = (index: number) => {
    if (simpleValues.length > 1) {
      setSimpleValues(simpleValues.filter((_, i) => i !== index));
    }
  };
  const updateSimpleValue = (index: number, val: number) => {
    const copy = [...simpleValues];
    copy[index] = val;
    setSimpleValues(copy);
  };

  const addWeightedItem = () => setWeightedItems([...weightedItems, { value: 28, weight: 6 }]);
  const removeWeightedItem = (index: number) => {
    if (weightedItems.length > 1) {
      setWeightedItems(weightedItems.filter((_, i) => i !== index));
    }
  };
  const updateWeightedItem = (index: number, field: 'value' | 'weight', val: number) => {
    const copy = [...weightedItems];
    copy[index] = { ...copy[index], [field]: val };
    setWeightedItems(copy);
  };

  const handleReset = () => {
    setSimpleValues([28, 30, 26, 29, 27]);
    setWeightedItems([
      { value: 28, weight: 6 },
      { value: 30, weight: 12 },
      { value: 27, weight: 9 },
    ]);
  };

  const simpleRes = calculateArithmeticMean(simpleValues);
  const weightedRes = calculateWeightedMean(weightedItems);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      {/* Selettore modalità */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={() => setMode('simple')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'simple'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Media Aritmetica Semplice
        </button>
        <button
          type="button"
          onClick={() => setMode('weighted')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'weighted'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
                Elenco Numeri ({simpleValues.length} valori inseriti)
              </span>
              <button
                type="button"
                onClick={addSimpleValue}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
              >
                <Plus className="w-3.5 h-3.5" /> Aggiungi valore
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {simpleValues.map((val, idx) => (
                <div key={idx} className="relative flex items-center">
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => updateSimpleValue(idx, parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 pr-8 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold text-center focus:bg-white outline-none"
                  />
                  {simpleValues.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSimpleValue(idx)}
                      className="absolute right-2 text-slate-400 hover:text-rose-600 p-0.5"
                      title="Elimina"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-blue-50/70 border border-blue-100 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                  Media Aritmetica
                </span>
                <div className="text-4xl font-extrabold text-blue-950 mt-0.5">
                  {simpleRes.arithmeticMean.toFixed(2)}
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">
                  <span>Somma: <strong>{simpleRes.sum}</strong></span>
                  <span>Mediana: <strong>{simpleRes.median}</strong></span>
                  <span>Minimo: <strong>{simpleRes.min}</strong></span>
                  <span>Massimo: <strong>{simpleRes.max}</strong></span>
                </div>
              </div>
              <CopyButton textToCopy={String(simpleRes.arithmeticMean)} label="Copia Media" />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Esami o Valori con relativo Peso / Credito
              </span>
              <button
                type="button"
                onClick={addWeightedItem}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
              >
                <Plus className="w-3.5 h-3.5" /> Aggiungi riga
              </button>
            </div>

            <div className="space-y-2">
              {weightedItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder="Voto / Valore"
                      value={item.value}
                      onChange={(e) => updateWeightedItem(idx, 'value', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:bg-white outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder="Peso (es. CFU)"
                      value={item.weight}
                      onChange={(e) => updateWeightedItem(idx, 'weight', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:bg-white outline-none"
                    />
                  </div>
                  {weightedItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeWeightedItem(idx)}
                      className="p-2 text-slate-400 hover:text-rose-600"
                      title="Elimina"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-teal-50/70 border border-teal-100 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-teal-700 tracking-wider">
                  Media Ponderata
                </span>
                <div className="text-4xl font-extrabold text-teal-950 mt-0.5">
                  {weightedRes.weightedMean.toFixed(2)}
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">
                  <span>Totale Pesi (CFU): <strong>{weightedRes.totalWeights}</strong></span>
                  <span>Base di Laurea (su 110): <strong>{((weightedRes.weightedMean * 110) / 30).toFixed(2)}</strong></span>
                </div>
              </div>
              <CopyButton textToCopy={String(weightedRes.weightedMean)} label="Copia Media" />
            </div>
          </div>
        </div>
      )}

      <div className="pt-4 border-t border-slate-100 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Ripristina
        </button>
      </div>
    </div>
  );
}
