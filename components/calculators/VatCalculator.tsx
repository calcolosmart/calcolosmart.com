'use client';

import React, { useState } from 'react';
import { addVat, removeVat } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Receipt } from 'lucide-react';

export function VatCalculator() {
  const [mode, setMode] = useState<'add' | 'remove'>('remove');
  const [amount, setAmount] = useState<number>(122);
  const [vatRate, setVatRate] = useState<number>(22);

  const result =
    mode === 'add'
      ? addVat(amount || 0, vatRate || 0)
      : removeVat(amount || 0, vatRate || 0);

  const handleReset = () => {
    setMode('remove');
    setAmount(122);
    setVatRate(22);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      {/* Modalità Aggiunta o Scorporo */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={() => {
            setMode('remove');
            if (amount === 100) setAmount(122);
          }}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'remove'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Scorporo IVA (da Lordo a Netto)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('add');
            if (amount === 122) setAmount(100);
          }}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
            mode === 'add'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Aggiungi IVA (da Imponibile a Lordo)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            {mode === 'remove' ? 'Totale Lordo (IVA Inclusa) in €' : 'Importo Imponibile (IVA Esclusa) in €'}
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">€</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Aliquota IVA Ufficiale Italiana
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[4, 5, 10, 22].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setVatRate(rate)}
                className={`py-2 text-xs font-bold rounded-lg border transition-colors ${
                  vatRate === rate
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {rate}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Riquadro Risultati Scomposti */}
      <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="p-4 bg-white rounded-lg border border-slate-200/80 shadow-xs">
            <div className="text-xs uppercase font-semibold text-slate-500">Imponibile Netto</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {result.taxableAmount.toFixed(2)} €
            </div>
            <div className="mt-2">
              <CopyButton textToCopy={`${result.taxableAmount.toFixed(2)} €`} label="Copia Netto" />
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg border border-slate-200/80 shadow-xs">
            <div className="text-xs uppercase font-semibold text-slate-500">Importo IVA ({vatRate}%)</div>
            <div className="text-2xl font-bold text-blue-600 mt-1">
              {result.vatAmount.toFixed(2)} €
            </div>
            <div className="mt-2">
              <CopyButton textToCopy={`${result.vatAmount.toFixed(2)} €`} label="Copia IVA" />
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg border border-slate-200/80 shadow-xs">
            <div className="text-xs uppercase font-semibold text-slate-500">Totale Lordo Fattura</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {result.grossAmount.toFixed(2)} €
            </div>
            <div className="mt-2">
              <CopyButton textToCopy={`${result.grossAmount.toFixed(2)} €`} label="Copia Totale" />
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs text-slate-600 font-mono">
          {result.formula}
        </div>
      </div>

      <div className="pt-2 flex justify-end">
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
