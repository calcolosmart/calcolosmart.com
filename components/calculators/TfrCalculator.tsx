'use client';

import React, { useState } from 'react';
import { calcolaTfr } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, PiggyBank } from 'lucide-react';

export function TfrCalculator() {
  const [ral, setRal] = useState<number>(28000);
  const [anniServizio, setAnniServizio] = useState<number>(5);
  const [inflazione, setInflazione] = useState<number>(2.0);

  const handleReset = () => {
    setRal(28000);
    setAnniServizio(5);
    setInflazione(2.0);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = calcolaTfr({
      retribuzioneAnnuaLorda: ral,
      anniServizio: anniServizio || 1,
      inflazioneMediaStimata: inflazione,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="tfrcalculator-retribuzione-annua-lorda-media-ral-1">
            Retribuzione Annua Lorda Media (RAL)
          </label>
          <div className="relative">
            <input id="tfrcalculator-retribuzione-annua-lorda-media-ral-1" aria-label="Retribuzione Annua Lorda Media (RAL)"
              type="number"
              step="500"
              min="1000"
              value={ral}
              onChange={(e) => setRal(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">€</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="tfrcalculator-anni-di-servizio-maturati-2">
            Anni di Servizio Maturati
          </label>
          <input id="tfrcalculator-anni-di-servizio-maturati-2" aria-label="Anni di Servizio Maturati"
            type="number"
            min="1"
            max="45"
            value={anniServizio}
            onChange={(e) => setAnniServizio(parseInt(e.target.value, 10))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="tfrcalculator-inflazione-media-istat-stimata-3">
            Inflazione Media ISTAT Stimata (%)
          </label>
          <div className="relative">
            <input id="tfrcalculator-inflazione-media-istat-stimata-3" aria-label="Inflazione Media ISTAT Stimata (%)"
              type="number"
              step="0.1"
              min="0"
              max="15"
              value={inflazione}
              onChange={(e) => setInflazione(parseFloat(e.target.value.replace(',', '.')))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">%</span>
          </div>
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div>
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Scenario netto indicativo (aliquota ipotetica 24%)
                </span>
                <div className="text-4xl font-extrabold text-emerald-700 mt-1">
                  ~{result.tfrNettoStimato.toLocaleString('it-IT')} €
                </div>
                <div className="text-xs text-slate-600 mt-2 space-y-1">
                  <div>TFR Lordo complessivo: <strong>{result.tfrLordoTotale.toLocaleString('it-IT')} €</strong></div>
                  <div>Ritenuta fiscale stimata (tassazione separata): <strong>{result.ritenutaFiscaleStimata.toLocaleString('it-IT')} €</strong></div>
                  <div>Rivalutazione ISTAT cumulata: <strong>{result.rivalutazioneStimata.toLocaleString('it-IT')} €</strong></div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end justify-center gap-3">
                <CopyButton
                  textToCopy={`${result.tfrNettoStimato.toLocaleString('it-IT')} €`}
                  label="Copia scenario netto"
                />
                <span className="text-xs text-slate-400 sm:text-right">
                  Quota annua base accantonata: {result.accantonamentoAnnuoMedio.toLocaleString('it-IT')} €/anno
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            {result.dettagli} Il 24% è un’ipotesi fissa didattica, non l’aliquota effettiva della tassazione separata. Il netto fiscale effettivo dipende dalla storia reddituale e dai dati del rapporto di lavoro e può essere ricalcolato dall’Agenzia delle Entrate.
          </p>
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
