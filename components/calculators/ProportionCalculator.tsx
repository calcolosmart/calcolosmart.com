'use client';

import React, { useState } from 'react';
import { solveProportion } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function ProportionCalculator() {
  const [a, setA] = useState<string>('4');
  const [b, setB] = useState<string>('300');
  const [c, setC] = useState<string>('7');
  const [d, setD] = useState<string>(''); // D è l'incognita X

  const handleReset = () => {
    setA('4');
    setB('300');
    setC('7');
    setD('');
  };

  const valA = a.trim() === '' ? null : parseFloat(a);
  const valB = b.trim() === '' ? null : parseFloat(b);
  const valC = c.trim() === '' ? null : parseFloat(c);
  const valD = d.trim() === '' ? null : parseFloat(d);

  let resultOutput: any = null;
  let errorMsg = '';

  try {
    resultOutput = solveProportion(valA, valB, valC, valD);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="mb-4 text-xs font-semibold uppercase text-slate-500">
        Formula: A : B = C : D (lascia vuoto il campo dell&rsquo;incognita X)
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 py-6 bg-slate-50 border border-slate-200 rounded-xl mb-6">
        {/* A */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-slate-500 mb-1">A</span>
          <input id="proportioncalculator-x-1" aria-label="X"
            type="number"
            placeholder="X"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="w-20 sm:w-24 px-3 py-2.5 text-center bg-white border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <span className="text-2xl font-bold text-slate-400">:</span>

        {/* B */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-slate-500 mb-1">B</span>
          <input id="proportioncalculator-x-2" aria-label="X"
            type="number"
            placeholder="X"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="w-20 sm:w-24 px-3 py-2.5 text-center bg-white border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <span className="text-2xl font-bold text-blue-600">=</span>

        {/* C */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-slate-500 mb-1">C</span>
          <input id="proportioncalculator-x-3" aria-label="X"
            type="number"
            placeholder="X"
            value={c}
            onChange={(e) => setC(e.target.value)}
            className="w-20 sm:w-24 px-3 py-2.5 text-center bg-white border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <span className="text-2xl font-bold text-slate-400">:</span>

        {/* D */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-slate-500 mb-1">D</span>
          <input id="proportioncalculator-x-4" aria-label="X"
            type="number"
            placeholder="X"
            value={d}
            onChange={(e) => setD(e.target.value)}
            className="w-20 sm:w-24 px-3 py-2.5 text-center bg-white border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Risultato proporzione */}
      {errorMsg ? (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm">
          {errorMsg}
        </div>
      ) : resultOutput ? (
        <div className="p-6 bg-blue-50/70 border border-blue-100 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                Valore Incognito ({resultOutput.missingTerm})
              </span>
              <div className="text-4xl font-extrabold text-blue-950 mt-0.5">
                {resultOutput.resultValue.toLocaleString('it-IT')}
              </div>
              <p className="text-xs text-blue-800/80 mt-1 font-mono">{resultOutput.formula}</p>
              <p className="text-xs text-slate-600 mt-1">{resultOutput.explanation}</p>
            </div>
            <CopyButton textToCopy={String(resultOutput.resultValue)} label="Copia Risultato" />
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
