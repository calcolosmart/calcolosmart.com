'use client';

import React, { useState } from 'react';
import { calcolaRataMutuo } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Building, Table } from 'lucide-react';

export function MutuoCalculator() {
  const [prezzo, setPrezzo] = useState<number>(180000);
  const [anticipo, setAnticipo] = useState<number>(30000);
  const [tasso, setTasso] = useState<number>(3.2);
  const [durata, setDurata] = useState<number>(25);

  const handleReset = () => {
    setPrezzo(180000);
    setAnticipo(30000);
    setTasso(3.2);
    setDurata(25);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = calcolaRataMutuo({
      prezzoImmobile: prezzo,
      anticipo: anticipo,
      tassoAnnuoPercent: tasso,
      durataAnni: durata || 1,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="mutuocalculator-prezzo-immobile-1">
            Prezzo Immobile (€)
          </label>
          <input id="mutuocalculator-prezzo-immobile-1" aria-label="Prezzo Immobile (€)"
            type="number"
            step="5000"
            min="10000"
            value={prezzo}
            onChange={(e) => setPrezzo(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="mutuocalculator-anticipo-disponibile-2">
            Anticipo Disponibile (€)
          </label>
          <input id="mutuocalculator-anticipo-disponibile-2" aria-label="Anticipo Disponibile (€)"
            type="number"
            step="5000"
            min="0"
            value={anticipo}
            onChange={(e) => setAnticipo(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="mutuocalculator-tasso-fisso-annuo-3">
            Tasso Fisso Annuo (%)
          </label>
          <div className="relative">
            <input id="mutuocalculator-tasso-fisso-annuo-3" aria-label="Tasso Fisso Annuo (%)"
              type="number"
              step="0.05"
              min="0.1"
              max="15"
              value={tasso}
              onChange={(e) => setTasso(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2 text-slate-400 font-bold">%</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="mutuocalculator-durata-del-mutuo-4">
            Durata del Mutuo
          </label>
          <select id="mutuocalculator-durata-del-mutuo-4" aria-label="Durata del Mutuo"
            value={durata}
            onChange={(e) => setDurata(parseInt(e.target.value) || 20)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="10">10 anni (120 rate)</option>
            <option value="15">15 anni (180 rate)</option>
            <option value="20">20 anni (240 rate)</option>
            <option value="25">25 anni (300 rate)</option>
            <option value="30">30 anni (360 rate)</option>
          </select>
        </div>
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg">
        Simulazione matematica di un mutuo a tasso fisso con ammortamento alla francese. Non è un’offerta bancaria né una valutazione di merito creditizio e non include necessariamente TAEG, istruttoria, perizia, assicurazioni, imposte, spese notarili o altri costi. Le condizioni effettive dipendono dall’intermediario e dal contratto.
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-6">
          {/* Card Rata Mensile */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Rata mensile simulata (ammortamento francese)
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold text-blue-900 mt-1">
                  {result.rataMensile.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2 font-medium">
                  <span>Capitale Finanziato: <strong>{result.importoFinanziato.toLocaleString('it-IT')} €</strong></span>
                  <span>Interessi Totali: <strong>{result.interessiTotali.toLocaleString('it-IT')} €</strong></span>
                  <span>Totale Rimborsato: <strong>{result.totaleRimborsato.toLocaleString('it-IT')} €</strong></span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2">
                <CopyButton
                  textToCopy={`${result.rataMensile.toFixed(2)} €`}
                  label="Copia Rata Mensile"
                />
              </div>
            </div>
          </div>

          {/* Sintesi Piano di Ammortamento */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Table className="w-4 h-4 text-slate-500" />
              Sintesi Piano di Ammortamento (Prime Rate e Scadenze Annuali)
            </div>
            <div className="overflow-x-auto max-h-60">
              <table className="w-full text-left text-xs divide-y divide-slate-200">
                <thead className="bg-slate-50 text-slate-500 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 font-semibold">Rata / Mese</th>
                    <th className="px-4 py-2 font-semibold">Quota Capitale</th>
                    <th className="px-4 py-2 font-semibold">Quota Interessi</th>
                    <th className="px-4 py-2 font-semibold">Capitale Residuo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {result.pianoAmmortamentoSintesi.map((row: any) => (
                    <tr key={row.mese} className="hover:bg-slate-50">
                      <td className="px-4 py-1.5 font-medium text-slate-900">
                        {row.mese <= 12 ? `Mese ${row.mese}` : `Anno ${row.mese / 12} (Rata ${row.mese})`}
                      </td>
                      <td className="px-4 py-1.5 text-slate-700">{row.quotaCapitale.toFixed(2)} €</td>
                      <td className="px-4 py-1.5 text-rose-700">{row.quotaInteressi.toFixed(2)} €</td>
                      <td className="px-4 py-1.5 font-mono text-slate-800">{row.capitaleResiduo.toFixed(2)} €</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
