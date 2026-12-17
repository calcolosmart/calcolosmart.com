'use client';

import React, { useState } from 'react';
import { kmToMiles, milesToKm, getKmMilesReferenceTable } from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function DistanceConverter() {
  const [km, setKm] = useState<string>('100');
  const [miles, setMiles] = useState<string>(kmToMiles(100).toFixed(2));

  const handleKmChange = (val: string) => {
    setKm(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setMiles(kmToMiles(num).toFixed(2));
    } else {
      setMiles('');
    }
  };

  const handleMilesChange = (val: string) => {
    setMiles(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setKm(milesToKm(num).toFixed(2));
    } else {
      setKm('');
    }
  };

  const handleReset = () => {
    setKm('100');
    setMiles(kmToMiles(100).toFixed(2));
  };

  const table = getKmMilesReferenceTable();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2" htmlFor="distanceconverter-chilometri-km-1">
            Chilometri (km)
          </label>
          <div className="relative">
            <input id="distanceconverter-chilometri-km-1" aria-label="Chilometri (km)"
              type="number"
              step="any"
              value={km}
              onChange={(e) => handleKmChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-slate-400">km</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Distanza Metrica Internazionale</span>
            <CopyButton textToCopy={`${km} km`} label="Copia km" />
          </div>
        </div>

        <div className="p-5 bg-indigo-50/70 border border-indigo-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-indigo-800 mb-2" htmlFor="distanceconverter-miglia-terrestri-miles-mi-2">
            Miglia Terrestri (miles / mi)
          </label>
          <div className="relative">
            <input id="distanceconverter-miglia-terrestri-miles-mi-2" aria-label="Miglia Terrestri (miles / mi)"
              type="number"
              step="any"
              value={miles}
              onChange={(e) => handleMilesChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-indigo-300 rounded-lg text-indigo-950 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-indigo-500">mi</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>1 miglio = 1,609344 km</span>
            <CopyButton textToCopy={`${miles} miglia`} label="Copia miglia" />
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider">
          Tabella di Conversione Chilometri &harr; Miglia
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Chilometri (km)</th>
                <th className="px-4 py-2.5 font-semibold">Miglia (mi)</th>
                <th className="px-4 py-2.5 font-semibold">Azione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((row) => (
                <tr key={row.km} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{row.km} km</td>
                  <td className="px-4 py-2 text-slate-700">{row.miles} mi</td>
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleKmChange(row.km.toString())}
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
