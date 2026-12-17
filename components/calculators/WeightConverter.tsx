'use client';

import React, { useState } from 'react';
import { kgToLbs, lbsToKg, getKgLbsReferenceTable } from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, ArrowRightLeft } from 'lucide-react';

export function WeightConverter() {
  const [kg, setKg] = useState<string>('70');
  const [lbs, setLbs] = useState<string>(kgToLbs(70).toString());

  const handleKgChange = (val: string) => {
    setKg(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setLbs(kgToLbs(num).toFixed(2));
    } else {
      setLbs('');
    }
  };

  const handleLbsChange = (val: string) => {
    setLbs(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setKg(lbsToKg(num).toFixed(2));
    } else {
      setKg('');
    }
  };

  const handleReset = () => {
    setKg('70');
    setLbs(kgToLbs(70).toFixed(2));
  };

  const table = getKgLbsReferenceTable();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
        {/* Chilogrammi */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2" htmlFor="weightconverter-chilogrammi-kg-1">
            Chilogrammi (kg)
          </label>
          <div className="relative">
            <input id="weightconverter-chilogrammi-kg-1" aria-label="Chilogrammi (kg)"
              type="number"
              step="any"
              value={kg}
              onChange={(e) => handleKgChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-slate-400">kg</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Sistema Metrico Decimale</span>
            <CopyButton textToCopy={`${kg} kg`} label="Copia kg" />
          </div>
        </div>

        {/* Libbre */}
        <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-blue-700 mb-2" htmlFor="weightconverter-libbre-lbs-pounds-2">
            Libbre (lbs / pounds)
          </label>
          <div className="relative">
            <input id="weightconverter-libbre-lbs-pounds-2" aria-label="Libbre (lbs / pounds)"
              type="number"
              step="any"
              value={lbs}
              onChange={(e) => handleLbsChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-blue-300 rounded-lg text-blue-950 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-blue-500">lbs</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Sistema Consuetudinario Imperiale</span>
            <CopyButton textToCopy={`${lbs} lbs`} label="Copia lbs" />
          </div>
        </div>
      </div>

      {/* Tabella di Riferimento Rapido */}
      <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider">
          Tabella di Conversione Rapida KG &harr; Libbre
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Chilogrammi (kg)</th>
                <th className="px-4 py-2.5 font-semibold">Libbre (lbs)</th>
                <th className="px-4 py-2.5 font-semibold">Azione rapida</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((row) => (
                <tr key={row.kg} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{row.kg} kg</td>
                  <td className="px-4 py-2 text-slate-700">{row.lbs} lbs</td>
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleKgChange(row.kg.toString())}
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
