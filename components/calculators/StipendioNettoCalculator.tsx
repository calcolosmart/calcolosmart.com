'use client';

import React, { useState } from 'react';
import { calcolaStipendioNetto } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Wallet, Landmark, Info } from 'lucide-react';

export function StipendioNettoCalculator() {
  const [ral, setRal] = useState<number>(30000);
  const [mensilita, setMensilita] = useState<13 | 14>(13);
  const [addRegionale, setAddRegionale] = useState<number>(1.73);
  const [addComunale, setAddComunale] = useState<number>(0.8);

  const handleReset = () => {
    setRal(30000);
    setMensilita(13);
    setAddRegionale(1.73);
    setAddComunale(0.8);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = calcolaStipendioNetto({
      ral: ral,
      mensilita,
      addizionaleRegionalePercent: addRegionale,
      addizionaleComunalePercent: addComunale,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="stipendionettocalculator-retribuzione-annua-lorda-ral-1">
            Retribuzione Annua Lorda (RAL)
          </label>
          <div className="relative">
            <input id="stipendionettocalculator-retribuzione-annua-lorda-ral-1" aria-label="Retribuzione Annua Lorda (RAL)"
              type="number"
              step="500"
              min="1000"
              value={ral}
              onChange={(e) => setRal(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full text-xl font-bold px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">€</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Numero Mensilità
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMensilita(13)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                mensilita === 13
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              13 mensilità
            </button>
            <button
              type="button"
              onClick={() => setMensilita(14)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                mensilita === 14
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              14 mensilità
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="stipendionettocalculator-addizionali-locali-2">
            Addizionali Locali (%)
          </label>
          <div className="flex gap-1.5">
            <input id="stipendionettocalculator-addizionali-locali-2" aria-label="Addizionali Locali (%)"
              type="number"
              step="0.05"
              value={addRegionale}
              title="Addizionale Regionale media"
              onChange={(e) => setAddRegionale(parseFloat(e.target.value.replace(',', '.')))}
              className="w-1/2 px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-center"
            />
            <input
              type="number"
              step="0.05"
              value={addComunale}
              title="Addizionale Comunale media"
              onChange={(e) => setAddComunale(parseFloat(e.target.value.replace(',', '.')))}
              className="w-1/2 px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-center"
            />
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Reg. / Com. stimate</span>
        </div>
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg">
        Stima indicativa 2026: il modello assume contributi del 9,19%, applica una formula semplificata per la detrazione da lavoro dipendente e utilizza le percentuali di addizionali inserite dall’utente. Non considera tutte le categorie contrattuali, i giorni effettivi lavorati, altri redditi, ogni detrazione o credito, trattamento integrativo, premi e conguagli. Non è un cedolino né un calcolo fiscale personalizzato.
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-6">
          {/* Card Principale Netto Mensile */}
          <div className="p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-emerald-800 tracking-wider">
                  Netto mensile indicativo ({mensilita} mensilità)
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold text-emerald-950 mt-1">
                  ~{result.nettoMensile.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                </div>
                <p className="text-sm text-emerald-800 mt-2 font-medium">
                  Netto annuo complessivo: <strong>{result.nettoAnnuo.toLocaleString('it-IT')} €</strong>
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-2">
                <CopyButton
                  textToCopy={`${result.nettoMensile.toFixed(2)} €`}
                  label="Copia Netto Mensile"
                />
              </div>
            </div>
          </div>

          {/* Scomposizione Trattenute Busta Paga */}
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-slate-500" />
              Scomposizione Fiscale e Previdenziale (IRPEF a 3 aliquote)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Contributi ipotizzati (9,19%)</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">
                  -{result.contributiInps.toLocaleString('it-IT')} €
                </span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Imponibile Fiscale</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">
                  {result.imponibileIrpef.toLocaleString('it-IT')} €
                </span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">IRPEF Netta Trattenuta</span>
                <span className="text-base font-bold text-rose-700 mt-0.5 block">
                  -{result.irpefNetta.toLocaleString('it-IT')} €
                </span>
                <span className="text-[10px] text-slate-400">detrazione -{result.detrazioniLavoroDipendente.toFixed(0)}€</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Addizionali Locali</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">
                  -{result.addizionaliTotali.toLocaleString('it-IT')} €
                </span>
              </div>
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
