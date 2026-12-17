'use client';

import React, { useState } from 'react';
import { simulaIsee } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Home, AlertCircle } from 'lucide-react';

export function IseeCalculator() {
  const [componenti, setComponenti] = useState<number>(3);
  const [redditi, setRedditi] = useState<number>(35000);
  const [patrMobiliare, setPatrMobiliare] = useState<number>(15000);
  const [patrImmobiliare, setPatrImmobiliare] = useState<number>(0);
  const [affitto, setAffitto] = useState<number>(6000);
  const [disabili, setDisabili] = useState<number>(0);

  const handleReset = () => {
    setComponenti(3);
    setRedditi(35000);
    setPatrMobiliare(15000);
    setPatrImmobiliare(0);
    setAffitto(6000);
    setDisabili(0);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = simulaIsee({
      componentiNucleo: componenti || 1,
      redditoComplessivoFamiliare: redditi,
      patrimonioMobiliare: patrMobiliare,
      patrimonioImmobiliare: patrImmobiliare,
      canoneLocazioneAnnuo: affitto,
      disabiliNelNucleo: disabili,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-componenti-del-nucleo-familiare-1">
            Componenti del Nucleo Familiare
          </label>
          <input id="iseecalculator-componenti-del-nucleo-familiare-1" aria-label="Componenti del Nucleo Familiare"
            type="number"
            min="1"
            max="12"
            value={componenti}
            onChange={(e) => setComponenti(parseInt(e.target.value) || 1)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-redditi-complessivi-nucleo-2">
            Redditi Complessivi Nucleo (€)
          </label>
          <input id="iseecalculator-redditi-complessivi-nucleo-2" aria-label="Redditi Complessivi Nucleo (€)"
            type="number"
            step="1000"
            min="0"
            value={redditi}
            onChange={(e) => setRedditi(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-canone-di-affitto-annuo-opzionale-3">
            Canone di Affitto Annuo (€ opzionale)
          </label>
          <input id="iseecalculator-canone-di-affitto-annuo-opzionale-3" aria-label="Canone di Affitto Annuo (€ opzionale)"
            type="number"
            step="500"
            min="0"
            value={affitto}
            onChange={(e) => setAffitto(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-patrimonio-mobiliare-totale-4">
            Patrimonio Mobiliare Totale (€)
          </label>
          <input id="iseecalculator-patrimonio-mobiliare-totale-4" aria-label="Patrimonio Mobiliare Totale (€)"
            type="number"
            step="1000"
            min="0"
            value={patrMobiliare}
            onChange={(e) => setPatrMobiliare(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          <span className="text-[11px] text-slate-500">Saldi e giacenze conti correnti</span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-patrimonio-immobiliare-oltre-prima-casa-5">
            Patrimonio Immobiliare Oltre Prima Casa (€)
          </label>
          <input id="iseecalculator-patrimonio-immobiliare-oltre-prima-casa-5" aria-label="Patrimonio Immobiliare Oltre Prima Casa (€)"
            type="number"
            step="5000"
            min="0"
            value={patrImmobiliare}
            onChange={(e) => setPatrImmobiliare(parseFloat(e.target.value.replace(',', '.')))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          <span className="text-[11px] text-slate-500">Valore IMU seconde case / terreni</span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="iseecalculator-persone-con-disabilita-nel-nucleo-6">
            Persone con Disabilità nel Nucleo
          </label>
          <input id="iseecalculator-persone-con-disabilita-nel-nucleo-6" aria-label="Persone con Disabilità nel Nucleo"
            type="number"
            min="0"
            max="5"
            value={disabili}
            onChange={(e) => setDisabili(parseInt(e.target.value, 10))}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Risultato del modello ISEE semplificato
                </span>
                <div className="text-4xl font-extrabold text-blue-900 mt-1">
                  ~{result.valoreIsee.toLocaleString('it-IT')} €
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2">
                  <span>Valore ISE: <strong>{result.valoreIse.toLocaleString('it-IT')} €</strong></span>
                  <span>Scala di Equivalenza: <strong>{result.scalaEquivalenza}</strong></span>
                  <span>ISR (Redditi netti): <strong>{result.isr.toLocaleString('it-IT')} €</strong></span>
                  <span>ISP (Patrimoni netti): <strong>{result.isp.toLocaleString('it-IT')} €</strong></span>
                </div>
              </div>
              <CopyButton
                textToCopy={`${result.valoreIsee.toLocaleString('it-IT')} €`}
                label="Copia ISEE"
              />
            </div>
          </div>

          <div className="p-3 bg-amber-50/70 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Attenzione: questo è un modello didattico semplificato, non un calcolo ISEE ordinario completo. Non applica tutte le regole della DSU, le franchigie aggiornate, la nuova franchigia per l’abitazione principale, le maggiorazioni per figli e le regole speciali ISEE applicabili a specifiche prestazioni nel 2026. Non usarlo per verificare l’accesso a bonus o prestazioni: consulta il servizio INPS o un CAF.
            </span>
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
