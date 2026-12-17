'use client';

import React, { useState } from 'react';
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  getTemperatureReferenceTable,
} from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function TempConverter() {
  const [celsius, setCelsius] = useState<string>('20');
  const [fahrenheit, setFahrenheit] = useState<string>('68');
  const [kelvin, setKelvin] = useState<string>('293.15');

  const handleCelsiusChange = (val: string) => {
    setCelsius(val);
    const c = parseFloat(val);
    if (!isNaN(c)) {
      setFahrenheit(celsiusToFahrenheit(c).toString());
      setKelvin(celsiusToKelvin(c).toString());
    } else {
      setFahrenheit('');
      setKelvin('');
    }
  };

  const handleFahrenheitChange = (val: string) => {
    setFahrenheit(val);
    const f = parseFloat(val);
    if (!isNaN(f)) {
      const c = fahrenheitToCelsius(f);
      setCelsius(c.toString());
      setKelvin(celsiusToKelvin(c).toString());
    } else {
      setCelsius('');
      setKelvin('');
    }
  };

  const handleReset = () => {
    setCelsius('20');
    setFahrenheit('68');
    setKelvin('293.15');
  };

  const table = getTemperatureReferenceTable();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-2" htmlFor="tempconverter-gradi-celsius-c-1">
            Gradi Celsius (°C)
          </label>
          <div className="relative">
            <input id="tempconverter-gradi-celsius-c-1" aria-label="Gradi Celsius (°C)"
              type="number"
              step="any"
              value={celsius}
              onChange={(e) => handleCelsiusChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-slate-400">°C</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Scala Metrica</span>
            <CopyButton textToCopy={`${celsius} °C`} label="Copia °C" />
          </div>
        </div>

        <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-amber-800 mb-2" htmlFor="tempconverter-gradi-fahrenheit-f-2">
            Gradi Fahrenheit (°F)
          </label>
          <div className="relative">
            <input id="tempconverter-gradi-fahrenheit-f-2" aria-label="Gradi Fahrenheit (°F)"
              type="number"
              step="any"
              value={fahrenheit}
              onChange={(e) => handleFahrenheitChange(e.target.value)}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-white border border-amber-300 rounded-lg text-amber-950 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-amber-500">°F</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Scala Statunitense</span>
            <CopyButton textToCopy={`${fahrenheit} °F`} label="Copia °F" />
          </div>
        </div>

        <div className="p-5 bg-indigo-50/70 border border-indigo-200 rounded-xl">
          <label className="block text-xs font-semibold uppercase text-indigo-800 mb-2" htmlFor="tempconverter-kelvin-k-3">
            Kelvin (K)
          </label>
          <div className="relative">
            <input id="tempconverter-kelvin-k-3" aria-label="Kelvin (K)"
              type="number"
              step="any"
              disabled
              value={kelvin}
              className="w-full text-2xl font-bold px-4 py-2.5 bg-slate-100 border border-indigo-200 rounded-lg text-indigo-950 outline-none cursor-not-allowed"
            />
            <span className="absolute right-3.5 top-3.5 font-bold text-indigo-400">K</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
            <span>Scala Assoluta Fisica</span>
            <CopyButton textToCopy={`${kelvin} K`} label="Copia K" />
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider">
          Punti Noti di Temperatura
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Descrizione</th>
                <th className="px-4 py-2.5 font-semibold">Celsius (°C)</th>
                <th className="px-4 py-2.5 font-semibold">Fahrenheit (°F)</th>
                <th className="px-4 py-2.5 font-semibold">Azione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((row) => (
                <tr key={row.description} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{row.description}</td>
                  <td className="px-4 py-2 text-slate-700">{row.c} °C</td>
                  <td className="px-4 py-2 text-slate-700">{row.f} °F</td>
                  <td className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleCelsiusChange(row.c.toString())}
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
