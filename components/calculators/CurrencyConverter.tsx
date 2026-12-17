'use client';

import React, { useState } from 'react';
import {
  convertCurrency,
  SUPPORTED_CURRENCIES,
} from '@/lib/calculations/conversions';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, ArrowRightLeft, ShieldCheck } from 'lucide-react';

export function CurrencyConverter() {
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('EUR');
  const [toCurrency, setToCurrency] = useState<string>('USD');

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const handleReset = () => {
    setAmount(100);
    setFromCurrency('EUR');
    setToCurrency('USD');
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = convertCurrency(amount, fromCurrency, toCurrency);
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center mb-6">
        {/* Importo */}
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="currencyconverter-importo-da-convertire-1">
            Importo da Convertire
          </label>
          <div className="flex gap-2">
            <input id="currencyconverter-importo-da-convertire-1" aria-label="Importo da Convertire"
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-28 px-2 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {SUPPORTED_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pulsante Inverti */}
        <div className="md:col-span-1 flex justify-center pt-5">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Inverti valute"
            className="p-2.5 rounded-full bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 border border-slate-200 transition-colors"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Valuta Destinazione */}
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="currencyconverter-valuta-di-arrivo-2">
            Valuta di Arrivo
          </label>
          <select id="currencyconverter-valuta-di-arrivo-2" aria-label="Valuta di Arrivo"
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Box Risultato Conversione */}
      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                Risultato del Cambio
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-900 mt-1">
                {result.result.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
                {toCurrency}
              </div>
              <p className="text-xs text-slate-600 mt-2 font-medium">
                1 {fromCurrency} = {result.rate} {toCurrency} &bull; 1 {toCurrency} = {result.inverseRate} {fromCurrency}
              </p>
            </div>
            <CopyButton
              textToCopy={`${result.result.toFixed(2)} ${toCurrency}`}
              label="Copia Importo"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Tassi indicativi statici, non aggiornati in tempo reale e non forniti dalla BCE. Verifica il cambio applicato dalla tua banca o dal servizio di pagamento prima di effettuare una transazione.</span>
          </div>
        </div>
      ) : null}

      <div className="pt-2 flex justify-end">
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
