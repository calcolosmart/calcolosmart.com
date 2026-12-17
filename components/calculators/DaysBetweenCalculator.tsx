'use client';

import React, { useState } from 'react';
import { calculateDaysBetween } from '@/lib/calculations/datetime';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, CalendarDays } from 'lucide-react';

export function DaysBetweenCalculator() {
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [endDate, setEndDate] = useState<string>('2026-12-31');
  const [includeStart, setIncludeStart] = useState<boolean>(false);

  const handleReset = () => {
    setStartDate('2026-01-01');
    setEndDate('2026-12-31');
    setIncludeStart(false);
  };

  let diffResult: any = null;
  let errorMsg = '';
  try {
    diffResult = calculateDaysBetween(startDate, endDate, includeStart);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="daysbetweencalculator-data-di-inizio-1">
            Data di Inizio
          </label>
          <input id="daysbetweencalculator-data-di-inizio-1" aria-label="Data di Inizio"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="daysbetweencalculator-data-di-fine-2">
            Data di Fine
          </label>
          <input id="daysbetweencalculator-data-di-fine-2" aria-label="Data di Fine"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
          <input
            type="checkbox"
            checked={includeStart}
            onChange={(e) => setIncludeStart(e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
          />
          Includi giorno iniziale nel conteggio (+1 giorno)
        </label>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : diffResult ? (
        <div className="p-6 bg-blue-50/70 border border-blue-100 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                Giorni Totali di Differenza
              </span>
              <div className="text-4xl font-extrabold text-blue-950 mt-1">
                {diffResult.totalDays.toLocaleString('it-IT')} giorni
              </div>
              <p className="text-xs text-slate-600 mt-2">
                Equivalenti a <strong>{diffResult.weeks} settimane</strong> e <strong>{diffResult.remainingDays} giorni</strong> (~{diffResult.monthsApprox} mesi)
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Totale ore: {diffResult.hours.toLocaleString('it-IT')} ore
              </p>
            </div>
            <CopyButton textToCopy={`${diffResult.totalDays} giorni`} label="Copia Giorni" />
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
