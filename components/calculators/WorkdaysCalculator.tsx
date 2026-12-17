'use client';

import React, { useState } from 'react';
import { calculateWorkingDays } from '@/lib/calculations/datetime';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Briefcase, CalendarCheck } from 'lucide-react';

export function WorkdaysCalculator() {
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [endDate, setEndDate] = useState<string>('2026-01-31');
  const [excludeHolidays, setExcludeHolidays] = useState<boolean>(true);
  const [customHoliday, setCustomHoliday] = useState<string>('');

  const handleReset = () => {
    setStartDate('2026-01-01');
    setEndDate('2026-01-31');
    setExcludeHolidays(true);
    setCustomHoliday('');
  };

  let workResult: any = null;
  let errorMsg = '';
  try {
    const customList = customHoliday.trim() ? [customHoliday.trim()] : [];
    workResult = calculateWorkingDays(startDate, endDate, excludeHolidays, customList);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="workdayscalculator-data-di-inizio-1">
            Data di Inizio
          </label>
          <input id="workdayscalculator-data-di-inizio-1" aria-label="Data di Inizio"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="workdayscalculator-data-di-fine-2">
            Data di Fine
          </label>
          <input id="workdayscalculator-data-di-fine-2" aria-label="Data di Fine"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pt-2">
        <div>
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={excludeHolidays}
              onChange={(e) => setExcludeHolidays(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
            />
            Escludi le 11 festività nazionali italiane ufficiali
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1" htmlFor="workdayscalculator-festivita-locale-facoltativa-es-santo-patrono-3">
            Festività locale facoltativa (es. Santo Patrono)
          </label>
          <input id="workdayscalculator-festivita-locale-facoltativa-es-santo-patrono-3" aria-label="Festività locale facoltativa (es. Santo Patrono)"
            type="date"
            value={customHoliday}
            onChange={(e) => setCustomHoliday(e.target.value)}
            className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-md text-xs text-slate-800"
          />
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : workResult ? (
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Giorni Lavorativi Effettivi
                </span>
                <div className="text-4xl font-extrabold text-blue-900 mt-1">
                  {workResult.workingDays} giorni lavorativi
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-3">
                  <span>Giorni solari: <strong>{workResult.totalCalendarDays}</strong></span>
                  <span>Sabati e domeniche: <strong>{workResult.weekendDays}</strong></span>
                  <span>Festività infrasettimanali: <strong>{workResult.holidaysCount}</strong></span>
                </div>
              </div>
              <CopyButton
                textToCopy={`${workResult.workingDays} giorni lavorativi`}
                label="Copia Risultato"
              />
            </div>
          </div>

          {workResult.holidaysEncountered.length > 0 && (
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900">
              <span className="font-semibold block mb-1">Festività infrasettimanali escluse:</span>
              <ul className="list-disc list-inside space-y-0.5">
                {workResult.holidaysEncountered.map((h: string, idx: number) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          )}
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
