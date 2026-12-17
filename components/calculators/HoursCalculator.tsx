'use client';

import React, { useState } from 'react';
import { calculateShiftHours } from '@/lib/calculations/datetime';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Clock } from 'lucide-react';

export function HoursCalculator() {
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('18:00');
  const [breakMins, setBreakMins] = useState<number>(60);
  const [hourlyRate, setHourlyRate] = useState<number>(15);

  const handleReset = () => {
    setStartTime('09:00');
    setEndTime('18:00');
    setBreakMins(60);
    setHourlyRate(15);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = calculateShiftHours(startTime, endTime, breakMins, hourlyRate);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="hourscalculator-orario-di-inizio-1">
            Orario di Inizio
          </label>
          <input id="hourscalculator-orario-di-inizio-1" aria-label="Orario di Inizio"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="hourscalculator-orario-di-fine-2">
            Orario di Fine
          </label>
          <input id="hourscalculator-orario-di-fine-2" aria-label="Orario di Fine"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="hourscalculator-pausa-pranzo-riposo-min-3">
            Pausa Pranzo / Riposo (min)
          </label>
          <input id="hourscalculator-pausa-pranzo-riposo-min-3" aria-label="Pausa Pranzo / Riposo (min)"
            type="number"
            min="0"
            value={breakMins}
            onChange={(e) => setBreakMins(parseInt(e.target.value, 10))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="hourscalculator-tariffa-oraria-opzionale-4">
            Tariffa Oraria (€ opzionale)
          </label>
          <input id="hourscalculator-tariffa-oraria-opzionale-4" aria-label="Tariffa Oraria (€ opzionale)"
            type="number"
            min="0"
            step="0.5"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                Ore Lavorate Effettive
              </span>
              <div className="text-4xl font-extrabold text-blue-900 mt-1">
                {result.formattedTime}
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2">
                <span>Ore decimali: <strong>{result.decimalHours} ore</strong></span>
                <span>Minuti totali: <strong>{result.totalMinutes} min</strong></span>
                {result.estimatedEarnings && (
                  <span className="text-emerald-700 font-semibold">
                    Retribuzione stimata: <strong>{result.estimatedEarnings.toFixed(2)} €</strong>
                  </span>
                )}
              </div>
            </div>
            <CopyButton
              textToCopy={`${result.formattedTime} (${result.decimalHours}h)`}
              label="Copia Ore"
            />
          </div>
        </div>
      ) : null}

      <div className="pt-4 border-t border-slate-100 flex justify-end mt-4">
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
