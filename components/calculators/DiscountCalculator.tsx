'use client';

import React, { useState } from 'react';
import { calculateDiscount, calculateMultipleDiscounts } from '@/lib/calculations/math';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Tag } from 'lucide-react';

export function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState<number>(100);
  const [discountPercent, setDiscountPercent] = useState<number>(30);
  const [extraDiscountPercent, setExtraDiscountPercent] = useState<number>(0);
  const [vatRate, setVatRate] = useState<number>(0);

  const isDouble = extraDiscountPercent > 0;

  const handleReset = () => {
    setOriginalPrice(100);
    setDiscountPercent(30);
    setExtraDiscountPercent(0);
    setVatRate(0);
  };

  const singleResult = calculateDiscount(originalPrice, discountPercent, vatRate);
  const multipleResult = isDouble
    ? calculateMultipleDiscounts(originalPrice, [discountPercent, extraDiscountPercent])
    : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="discountcalculator-prezzo-di-listino-1">
            Prezzo di Listino (€)
          </label>
          <div className="relative">
            <input id="discountcalculator-prezzo-di-listino-1" aria-label="Prezzo di Listino (€)"
              type="number"
              min="0"
              step="0.01"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">€</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="discountcalculator-percentuale-di-sconto-2">
            Percentuale di Sconto (%)
          </label>
          <div className="relative">
            <input id="discountcalculator-percentuale-di-sconto-2" aria-label="Percentuale di Sconto (%)"
              type="number"
              min="0"
              max="100"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">%</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="discountcalculator-ulteriore-sconto-saldi-opzionale-3">
            Ulteriore Sconto Saldi (% opzionale)
          </label>
          <div className="relative">
            <input id="discountcalculator-ulteriore-sconto-saldi-opzionale-3" aria-label="Ulteriore Sconto Saldi (% opzionale)"
              type="number"
              min="0"
              max="100"
              value={extraDiscountPercent}
              placeholder="Es. 20 extra"
              onChange={(e) => setExtraDiscountPercent(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">%</span>
          </div>
        </div>
      </div>

      {/* Risultato Principale */}
      <div className="p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-1">
              <Tag className="w-4 h-4" />
              Prezzo Finale Scontato
            </div>
            <div className="text-4xl font-extrabold text-emerald-950">
              {isDouble && multipleResult
                ? `${multipleResult.finalPrice.toFixed(2)} €`
                : `${singleResult.finalPrice.toFixed(2)} €`}
            </div>
            <p className="text-sm text-emerald-800 mt-2 font-medium">
              Risparmi:{' '}
              <strong>
                {isDouble && multipleResult
                  ? `${multipleResult.totalSaved.toFixed(2)} € (${multipleResult.effectiveDiscountRate}%)`
                  : `${singleResult.discountAmount.toFixed(2)} € (${singleResult.discountPercent}%)`}
              </strong>
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <CopyButton
              textToCopy={
                isDouble && multipleResult
                  ? `${multipleResult.finalPrice.toFixed(2)} €`
                  : `${singleResult.finalPrice.toFixed(2)} €`
              }
              label="Copia Prezzo Scontato"
            />
          </div>
        </div>

        {isDouble && multipleResult && (
          <div className="mt-4 pt-3 border-t border-emerald-200/80 text-xs text-slate-700">
            <strong>Dettaglio doppio sconto saldi:</strong> Prezzo dopo il primo sconto del {discountPercent}%: {multipleResult.intermediatePrices[0]} €. Secondo sconto del {extraDiscountPercent}% calcolato sul prezzo già scontato. Sconto reale effettivo: {multipleResult.effectiveDiscountRate}%.
          </div>
        )}
      </div>

      {/* Pulsanti veloci di sconto saldi */}
      <div className="mb-4">
        <span className="text-xs font-medium text-slate-500 block mb-2">Percentuali sconti rapidi:</span>
        <div className="flex flex-wrap gap-2">
          {[10, 20, 30, 40, 50, 70].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setDiscountPercent(rate)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                discountPercent === rate
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              -{rate}%
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex justify-end">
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
