'use client';

import React, { useState } from 'react';
import { calculateAge } from '@/lib/calculations/datetime';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Calendar, Gift, Clock } from 'lucide-react';

export function AgeCalculator() {
  const [birthDate, setBirthDate] = useState<string>('1995-06-15');
  const [refDate, setRefDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const handleReset = () => {
    setBirthDate('1995-06-15');
    setRefDate(new Date().toISOString().split('T')[0]);
  };

  let ageResult: any = null;
  let errorMsg = '';
  try {
    ageResult = calculateAge(birthDate, refDate);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="agecalculator-data-di-nascita-1">
            Data di Nascita
          </label>
          <input id="agecalculator-data-di-nascita-1" aria-label="Data di Nascita"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="agecalculator-data-di-riferimento-oggi-o-data-futura-2">
            Data di Riferimento (Oggi o data futura)
          </label>
          <input id="agecalculator-data-di-riferimento-oggi-o-data-futura-2" aria-label="Data di Riferimento (Oggi o data futura)"
            type="date"
            value={refDate}
            onChange={(e) => setRefDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : ageResult ? (
        <div className="space-y-6">
          {/* Card Principale Età Esatta */}
          <div className="p-6 bg-blue-50/70 border border-blue-100 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                  Età Anagrafica Esatta
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1">
                  {ageResult.years} anni, {ageResult.months} mesi, {ageResult.days} giorni
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  Nato di <strong>{ageResult.dayOfWeekBorn}</strong>
                </p>
              </div>
              <CopyButton
                textToCopy={`${ageResult.years} anni, ${ageResult.months} mesi, ${ageResult.days} giorni`}
                label="Copia Età"
              />
            </div>
          </div>

          {/* Griglia Statistiche di vita e compleanno */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase">
                <Gift className="w-4 h-4 text-rose-500" /> Prossimo Compleanno
              </div>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                {ageResult.daysUntilNextBirthday === 0 ? 'Oggi! 🎉' : `${ageResult.daysUntilNextBirthday} giorni`}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Cadrà di {ageResult.nextBirthdayDayOfWeek}
              </p>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase">
                <Calendar className="w-4 h-4 text-teal-500" /> Giorni Vissuti
              </div>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                {ageResult.totalDays.toLocaleString('it-IT')}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Pari a {ageResult.totalWeeks.toLocaleString('it-IT')} settimane
              </p>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase">
                <Clock className="w-4 h-4 text-indigo-500" /> Ore Vissute
              </div>
              <div className="text-2xl font-bold text-slate-900 mt-1">
                {ageResult.totalHours.toLocaleString('it-IT')}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Ore totali trascorse
              </p>
            </div>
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
