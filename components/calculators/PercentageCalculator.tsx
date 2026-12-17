'use client';

import React, { useState } from 'react';
import {
  calculatePercentageOf,
  calculateWhatPercentage,
  calculatePercentageChange,
  calculateOriginalValue,
} from '@/lib/calculations/percentage';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function PercentageCalculator() {
  const [activeTab, setActiveTab] = useState<'of' | 'what' | 'change' | 'original'>('of');

  // Tab 1: X% di Y
  const [percentOfP, setPercentOfP] = useState<number>(20);
  const [percentOfY, setPercentOfY] = useState<number>(150);

  // Tab 2: Che % è X rispetto a Y
  const [whatX, setWhatX] = useState<number>(25);
  const [whatY, setWhatY] = useState<number>(200);

  // Tab 3: Variazione da V1 a V2
  const [changeV1, setChangeV1] = useState<number>(100);
  const [changeV2, setChangeV2] = useState<number>(125);

  // Tab 4: Valore originario
  const [origFinal, setOrigFinal] = useState<number>(80);
  const [origPercent, setOrigPercent] = useState<number>(-20);

  // Reset
  const handleReset = () => {
    setPercentOfP(20);
    setPercentOfY(150);
    setWhatX(25);
    setWhatY(200);
    setChangeV1(100);
    setChangeV2(125);
    setOrigFinal(80);
    setOrigPercent(-20);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      {/* Tab Selector */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('of')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            activeTab === 'of'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Calcola X% di un numero
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('what')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            activeTab === 'what'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Che percentuale è X di Y
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('change')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            activeTab === 'change'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Aumento o Diminuzione %
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('original')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            activeTab === 'original'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Valore iniziale prima dello sconto
        </button>
      </div>

      {/* Tab 1 Content */}
      {activeTab === 'of' && (() => {
        const result = calculatePercentageOf(percentOfP, percentOfY);
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-percentuale-desiderata-1">
                  Percentuale desiderata (%)
                </label>
                <div className="relative">
                  <input id="percentagecalculator-percentuale-desiderata-1" aria-label="Percentuale desiderata (%)"
                    type="number"
                    value={percentOfP}
                    onChange={(e) => setPercentOfP(parseFloat(e.target.value.replace(',', '.')))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                  />
                  <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">%</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-del-numero-totale-2">
                  Del numero totale
                </label>
                <input id="percentagecalculator-del-numero-totale-2" aria-label="Del numero totale"
                  type="number"
                  value={percentOfY}
                  onChange={(e) => setPercentOfY(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
            </div>

            <div className="p-5 bg-blue-50/70 border border-blue-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                  Risultato
                </span>
                <div className="text-3xl font-extrabold text-blue-900 mt-0.5">
                  {result.value.toLocaleString('it-IT')}
                </div>
                <p className="text-xs text-blue-800/80 mt-1 font-mono">{result.formula}</p>
                <p className="text-xs text-slate-600 mt-1">{result.explanation}</p>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton textToCopy={String(result.value)} label="Copia Risultato" />
              </div>
            </div>
          </div>
        );
      })()}

      {/* Tab 2 Content */}
      {activeTab === 'what' && (() => {
        let resultText = '';
        let resultVal = 0;
        let formula = '';
        try {
          const res = calculateWhatPercentage(whatX, whatY);
          resultVal = res.value;
          resultText = res.explanation;
          formula = res.formula;
        } catch (e: any) {
          resultText = e.message;
        }

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-il-valore-parziale-x-3">
                  Il valore parziale (X)
                </label>
                <input id="percentagecalculator-il-valore-parziale-x-3" aria-label="Il valore parziale (X)"
                  type="number"
                  value={whatX}
                  onChange={(e) => setWhatX(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-rispetto-al-totale-y-4">
                  Rispetto al totale (Y)
                </label>
                <input id="percentagecalculator-rispetto-al-totale-y-4" aria-label="Rispetto al totale (Y)"
                  type="number"
                  value={whatY}
                  onChange={(e) => setWhatY(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
            </div>

            <div className="p-5 bg-teal-50/70 border border-teal-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-teal-700 tracking-wider">
                  Percentuale Calcolata
                </span>
                <div className="text-3xl font-extrabold text-teal-900 mt-0.5">
                  {resultVal.toLocaleString('it-IT')}%
                </div>
                {formula && <p className="text-xs text-teal-800/80 mt-1 font-mono">{formula}</p>}
                <p className="text-xs text-slate-600 mt-1">{resultText}</p>
              </div>
              <CopyButton textToCopy={`${resultVal}%`} label="Copia %" />
            </div>
          </div>
        );
      })()}

      {/* Tab 3 Content */}
      {activeTab === 'change' && (() => {
        let resultText = '';
        let resultVal = 0;
        let formula = '';
        try {
          const res = calculatePercentageChange(changeV1, changeV2);
          resultVal = res.value;
          resultText = res.explanation;
          formula = res.formula;
        } catch (e: any) {
          resultText = e.message;
        }

        const isPositive = resultVal >= 0;

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-valore-iniziale-di-partenza-v1-5">
                  Valore iniziale di partenza (V1)
                </label>
                <input id="percentagecalculator-valore-iniziale-di-partenza-v1-5" aria-label="Valore iniziale di partenza (V1)"
                  type="number"
                  value={changeV1}
                  onChange={(e) => setChangeV1(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-valore-finale-raggiunto-v2-6">
                  Valore finale raggiunto (V2)
                </label>
                <input id="percentagecalculator-valore-finale-raggiunto-v2-6" aria-label="Valore finale raggiunto (V2)"
                  type="number"
                  value={changeV2}
                  onChange={(e) => setChangeV2(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
            </div>

            <div
              className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isPositive ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div>
                <span
                  className={`text-xs uppercase font-bold tracking-wider ${
                    isPositive ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {isPositive ? 'Aumento Percentuale (+)' : 'Diminuzione Percentuale (-)'}
                </span>
                <div
                  className={`text-3xl font-extrabold mt-0.5 ${
                    isPositive ? 'text-emerald-950' : 'text-rose-950'
                  }`}
                >
                  {isPositive ? `+${resultVal.toLocaleString('it-IT')}%` : `${resultVal.toLocaleString('it-IT')}%`}
                </div>
                {formula && <p className="text-xs text-slate-600 mt-1 font-mono">{formula}</p>}
                <p className="text-xs text-slate-700 mt-1">{resultText}</p>
              </div>
              <CopyButton textToCopy={`${resultVal}%`} label="Copia Variazione" />
            </div>
          </div>
        );
      })()}

      {/* Tab 4 Content */}
      {activeTab === 'original' && (() => {
        let resultVal = 0;
        let formula = '';
        let explanation = '';
        try {
          const res = calculateOriginalValue(origFinal, origPercent);
          resultVal = res.value;
          formula = res.formula;
          explanation = res.explanation;
        } catch (e: any) {
          explanation = e.message;
        }

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-prezzo-o-valore-finale-7">
                  Prezzo o valore finale
                </label>
                <input id="percentagecalculator-prezzo-o-valore-finale-7" aria-label="Prezzo o valore finale"
                  type="number"
                  value={origFinal}
                  onChange={(e) => setOrigFinal(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="percentagecalculator-variazione-applicata-8">
                  Variazione applicata (%)
                </label>
                <input id="percentagecalculator-variazione-applicata-8" aria-label="Variazione applicata (%)"
                  type="number"
                  value={origPercent}
                  placeholder="Es. -20 per sconto 20% o +15 per aumento 15%"
                  onChange={(e) => setOrigPercent(parseFloat(e.target.value.replace(',', '.')))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
                />
                <span className="text-[11px] text-slate-500">Usa segno meno (-) per gli sconti</span>
              </div>
            </div>

            <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-amber-800 tracking-wider">
                  Valore Originale Iniziale
                </span>
                <div className="text-3xl font-extrabold text-amber-950 mt-0.5">
                  {resultVal.toLocaleString('it-IT')}
                </div>
                {formula && <p className="text-xs text-amber-900/80 mt-1 font-mono">{formula}</p>}
                <p className="text-xs text-slate-700 mt-1">{explanation}</p>
              </div>
              <CopyButton textToCopy={String(resultVal)} label="Copia Valore Iniziale" />
            </div>
          </div>
        );
      })()}

      {/* Bottom controls */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Ripristina valori predefiniti
        </button>
      </div>
    </div>
  );
}
