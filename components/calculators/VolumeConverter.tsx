'use client';

import React, { useState } from 'react';
import {
  litersToUsGallons,
  usGallonsToLiters,
  litersToUkGallons,
  getVolumeReferenceTable,
} from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function VolumeConverter() {
  const [liters, setLiters] = useState<string>('10');
  const [usGallons, setUsGallons] = useState<string>(litersToUsGallons(10).toFixed(2));
  const [ukGallons, setUkGallons] = useState<string>(litersToUkGallons(10).toFixed(2));

  const handleLitersChange = (val: string) => {
    setLiters(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setUsGallons(litersToUsGallons(num).toFixed(2));
      setUkGallons(litersToUkGallons(num).toFixed(2));
    } else {
      setUsGallons('');
      setUkGallons('');
    }
  };

  const handleUsGallonsChange = (val: string) => {
    setUsGallons(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      const l = usGallonsToLiters(num);
      setLiters(l.toFixed(2));
      setUkGallons(litersToUkGallons(l).toFixed(2));
    } else {
      setLiters('');
      setUkGallons('');
    }
  };

  const handleReset = () => {
    setLiters('10');
    setUsGallons(litersToUsGallons(10).toFixed(2));
    setUkGallons(litersToUkGallons(10).toFixed(2));
  };

  const table = getVolumeReferenceTable();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2" htmlFor="volumeconverter-litri-l-1">
            Litri (L)
          </label>
          <div className="relative">
            <input id="volumeconverter-litri-l-1" aria-label="Litri (L)"
              type="number"
              step="any"
              value={liters}
              onChange={(e) => handleLitersChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-slate-400">L</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Sistema Metrico</span>
            <CopyButton textToCopy={`${liters} L`} label="Copia L" />
          </div>
        </div>

        <div className="p-5 bg-sky-50/70 border border-sky-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-sky-800 mb-2" htmlFor="volumeconverter-galloni-usa-us-gal-2">
            Galloni USA (US gal)
          </label>
          <div className="relative">
            <input id="volumeconverter-galloni-usa-us-gal-2" aria-label="Galloni USA (US gal)"
              type="number"
              step="any"
              value={usGallons}
              onChange={(e) => handleUsGallonsChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-sky-300 rounded-lg text-sky-950 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-sky-500">US gal</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>1 gal USA = 3,785 L</span>
            <CopyButton textToCopy={`${usGallons} US gal`} label="Copia US gal" />
          </div>
        </div>

        <div className="p-5 bg-indigo-50/70 border border-indigo-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-indigo-800 mb-2" htmlFor="volumeconverter-galloni-uk-imperiale-3">
            Galloni UK Imperiale
          </label>
          <div className="relative">
            <input id="volumeconverter-galloni-uk-imperiale-3" aria-label="Galloni UK Imperiale"
              type="number"
              step="any"
              disabled
              value={ukGallons}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-slate-100 border border-indigo-200 rounded-lg text-indigo-950 outline-none cursor-not-allowed"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-indigo-400">UK gal</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>1 gal UK = 4,546 L</span>
            <CopyButton textToCopy={`${ukGallons} UK gal`} label="Copia UK gal" />
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider">
          Tabella di Conversione Litri &harr; Galloni US &harr; Galloni UK
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Litri</th>
                <th className="px-4 py-2.5 font-semibold">Galloni USA (US)</th>
                <th className="px-4 py-2.5 font-semibold">Galloni UK (Imperiale)</th>
                <th className="px-4 py-2.5 font-semibold">Azione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((row) => (
                <tr key={row.liters} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{row.liters} L</td>
                  <td className="px-4 py-2 text-slate-700">{row.usGal} US gal</td>
                  <td className="px-4 py-2 text-slate-700">{row.ukGal} UK gal</td>
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleLitersChange(row.liters.toString())}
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
