'use client';

import React, { useState } from 'react';
import { cmToInches, inchesToCm, getCmInchesReferenceTable } from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function LengthConverter() {
  const [cm, setCm] = useState<string>('25.4');
  const [inches, setInches] = useState<string>('10');

  const handleCmChange = (val: string) => {
    setCm(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setInches(cmToInches(num).toFixed(2));
    } else {
      setInches('');
    }
  };

  const handleInchesChange = (val: string) => {
    setInches(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setCm(inchesToCm(num).toFixed(2));
    } else {
      setCm('');
    }
  };

  const handleReset = () => {
    setCm('25.4');
    setInches('10');
  };

  const table = getCmInchesReferenceTable();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2" htmlFor="lengthconverter-centimetri-cm-1">
            Centimetri (cm)
          </label>
          <div className="relative">
            <input id="lengthconverter-centimetri-cm-1" aria-label="Centimetri (cm)"
              type="number"
              step="any"
              value={cm}
              onChange={(e) => handleCmChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-slate-400">cm</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Sistema Metrico</span>
            <CopyButton textToCopy={`${cm} cm`} label="Copia cm" />
          </div>
        </div>

        <div className="p-5 bg-sky-50/70 border border-sky-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-sky-800 mb-2" htmlFor="lengthconverter-pollici-inches-quot-2">
            Pollici (Inches &quot;)
          </label>
          <div className="relative">
            <input id="lengthconverter-pollici-inches-quot-2" aria-label="Pollici (Inches &quot;)"
              type="number"
              step="any"
              value={inches}
              onChange={(e) => handleInchesChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-sky-300 rounded-lg text-sky-950 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-sky-500">&quot;</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>1 pollice = 2,54 cm</span>
            <CopyButton textToCopy={`${inches} pollici`} label="Copia pollici" />
          </div>
        </div>
      </div>

      {/* Preset diagonali TV comuni */}
      <div className="mb-6">
        <span className="text-xs font-medium text-slate-500 block mb-2">Diagonali display e TV comuni:</span>
        <div className="flex flex-wrap gap-2">
          {[24, 32, 43, 50, 55, 65, 75].map((tv) => (
            <button
              key={tv}
              type="button"
              onClick={() => handleInchesChange(tv.toString())}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700"
            >
              {tv}&quot; TV
            </button>
          ))}
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider">
          Tabella di Conversione Centimetri &harr; Pollici
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Centimetri (cm)</th>
                <th className="px-4 py-2.5 font-semibold">Pollici (&quot;)</th>
                <th className="px-4 py-2.5 font-semibold">Azione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((row) => (
                <tr key={row.cm} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{row.cm} cm</td>
                  <td className="px-4 py-2 text-slate-700">{row.inches}&quot;</td>
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleCmChange(row.cm.toString())}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Imposta
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end">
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
