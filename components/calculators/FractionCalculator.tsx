'use client';

import React, { useState } from 'react';
import { operateFractions, simplifyFraction, Fraction } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw } from 'lucide-react';

export function FractionCalculator() {
  const [f1, setF1] = useState<Fraction>({ numerator: 3, denominator: 4 });
  const [f2, setF2] = useState<Fraction>({ numerator: 2, denominator: 5 });
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('+');

  const handleReset = () => {
    setF1({ numerator: 3, denominator: 4 });
    setF2({ numerator: 2, denominator: 5 });
    setOp('+');
  };

  let resultOutput: any = null;
  let errorMsg = '';
  try {
    resultOutput = operateFractions(f1, f2, op);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      {/* Editor Frazioni */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 py-4">
        {/* Frazione 1 */}
        <div className="flex flex-col items-center w-28">
          <input
            type="number"
            value={f1.numerator}
            onChange={(e) => setF1({ ...f1, numerator: parseInt(e.target.value) || 0 })}
            className="w-full text-center py-2 bg-slate-50 border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:bg-white outline-none"
          />
          <div className="w-full h-1 bg-slate-800 my-2 rounded-full"></div>
          <input
            type="number"
            value={f1.denominator}
            onChange={(e) => setF1({ ...f1, denominator: parseInt(e.target.value) || 1 })}
            className="w-full text-center py-2 bg-slate-50 border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:bg-white outline-none"
          />
        </div>

        {/* Operatore */}
        <div className="flex md:flex-col gap-2">
          {(['+', '-', '*', '/'] as const).map((operation) => (
            <button
              key={operation}
              type="button"
              onClick={() => setOp(operation)}
              className={`w-10 h-10 rounded-lg font-bold text-lg flex items-center justify-center border transition-colors ${
                op === operation
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {operation === '*' ? '×' : operation === '/' ? '÷' : operation}
            </button>
          ))}
        </div>

        {/* Frazione 2 */}
        <div className="flex flex-col items-center w-28">
          <input
            type="number"
            value={f2.numerator}
            onChange={(e) => setF2({ ...f2, numerator: parseInt(e.target.value) || 0 })}
            className="w-full text-center py-2 bg-slate-50 border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:bg-white outline-none"
          />
          <div className="w-full h-1 bg-slate-800 my-2 rounded-full"></div>
          <input
            type="number"
            value={f2.denominator}
            onChange={(e) => setF2({ ...f2, denominator: parseInt(e.target.value) || 1 })}
            className="w-full text-center py-2 bg-slate-50 border border-slate-300 rounded-lg text-lg font-bold text-slate-900 focus:bg-white outline-none"
          />
        </div>
      </div>

      {/* Box Risultato */}
      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : resultOutput ? (
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <span className="text-xl font-bold text-slate-400">=</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-extrabold text-blue-900">
                  {resultOutput.simplified.numerator}
                </span>
                <div className="w-16 h-1 bg-blue-600 my-1 rounded-full"></div>
                <span className="text-3xl font-extrabold text-blue-900">
                  {resultOutput.simplified.denominator}
                </span>
              </div>
              <div className="pl-4 border-l border-slate-200 text-xs text-slate-600">
                <div>Forma decimale: <strong>{resultOutput.decimal}</strong></div>
                <div>Grezza: {resultOutput.raw.numerator}/{resultOutput.raw.denominator}</div>
              </div>
            </div>
            <CopyButton
              textToCopy={`${resultOutput.simplified.numerator}/${resultOutput.simplified.denominator}`}
              label="Copia Frazione"
            />
          </div>

          {resultOutput.steps.length > 0 && (
            <div className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1">
              <span className="font-semibold text-slate-700 block mb-1">Passaggi di calcolo:</span>
              {resultOutput.steps.map((st: string, idx: number) => (
                <div key={idx} className="font-mono text-slate-500">• {st}</div>
              ))}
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
