'use client';

import React, { useState } from 'react';
import { addTimeToDate } from '@/lib/calculations/datetime';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Calendar, ArrowRight } from 'lucide-react';

export function DateAddCalculator() {
  const [startDate, setStartDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [amount, setAmount] = useState<number>(30);
  const [unit, setUnit] = useState<'days' | 'weeks' | 'months' | 'years'>('days');

  const handleReset = () => {
    setStartDate(new Date().toISOString().split('T')[0]);
    setAmount(30);
    setUnit('days');
  };

  let addResult: any = null;
  let errorMsg = '';
  try {
    addResult = addTimeToDate(startDate, amount, unit);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="dateaddcalculator-data-di-partenza-1">
            Data di Partenza
          </label>
          <input id="dateaddcalculator-data-di-partenza-1" aria-label="Data di Partenza"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="dateaddcalculator-quantita-da-aggiungere-o-sottrarre-2">
            Quantità da Aggiungere o Sottrarre
          </label>
          <input id="dateaddcalculator-quantita-da-aggiungere-o-sottrarre-2" aria-label="Quantità da Aggiungere o Sottrarre"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value, 10))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          <span className="text-[11px] text-slate-500">Usa un valore negativo per sottrarre</span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="dateaddcalculator-unita-temporale-3">
            Unità Temporale
          </label>
          <select id="dateaddcalculator-unita-temporale-3" aria-label="Unità Temporale"
            value={unit}
            onChange={(e) => setUnit(e.target.value as any)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          >
            <option value="days">Giorni</option>
            <option value="weeks">Settimane</option>
            <option value="months">Mesi</option>
            <option value="years">Anni</option>
          </select>
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : addResult ? (
        <div className="p-6 bg-teal-50/70 border border-teal-200 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-teal-800 tracking-wider">
                Data Risultante di Scadenza
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-950 mt-1 capitalize">
                {addResult.formattedItalian}
              </div>
              <p className="text-xs text-slate-600 mt-2">
                Giorno della settimana: <strong>{addResult.dayOfWeek}</strong>
              </p>
            </div>
            <CopyButton textToCopy={addResult.formattedItalian} label="Copia Data" />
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
