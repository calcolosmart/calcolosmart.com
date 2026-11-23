'use client';

import React, { useState } from 'react';
import { calcolaBolloAuto } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Car, AlertCircle } from 'lucide-react';

export function BolloAutoCalculator() {
  const [kw, setKw] = useState<number>(85);
  const [classeAmbientale, setClasseAmbientale] = useState<any>('Euro 6');
  const [regione, setRegione] = useState<string>('Lombardia');
  const [anniVeicolo, setAnniVeicolo] = useState<number>(2);

  const handleReset = () => {
    setKw(85);
    setClasseAmbientale('Euro 6');
    setRegione('Lombardia');
    setAnniVeicolo(2);
  };

  let result: any = null;
  let errorMsg = '';
  try {
    result = calcolaBolloAuto({
      kw: kw || 0,
      classeAmbientale,
      regione,
      anniVeicolo: anniVeicolo || 1,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  const cvEquivalenti = Math.round((kw || 0) * 1.35962);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Potenza Veicolo (kW)
          </label>
          <div className="relative">
            <input
              type="number"
              min="1"
              value={kw}
              onChange={(e) => setKw(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">kW</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Corrisponde a circa <strong>{cvEquivalenti} CV</strong>
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Classe Ambientale
          </label>
          <select
            value={classeAmbientale}
            onChange={(e) => setClasseAmbientale(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Euro 6">Euro 6 (Nuove immatricolazioni)</option>
            <option value="Euro 5">Euro 5</option>
            <option value="Euro 4">Euro 4</option>
            <option value="Euro 3">Euro 3</option>
            <option value="Euro 2">Euro 2</option>
            <option value="Euro 1">Euro 1</option>
            <option value="Euro 0">Euro 0</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Regione di Residenza
          </label>
          <select
            value={regione}
            onChange={(e) => setRegione(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Lombardia">Lombardia</option>
            <option value="Lazio">Lazio</option>
            <option value="Campania">Campania</option>
            <option value="Piemonte">Piemonte</option>
            <option value="Veneto">Veneto</option>
            <option value="Emilia-Romagna">Emilia-Romagna</option>
            <option value="Toscana">Toscana</option>
            <option value="Puglia">Puglia</option>
            <option value="Sicilia">Sicilia</option>
            <option value="Altra">Altre Regioni Italiane</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Anzianità Auto (Anni)
          </label>
          <input
            type="number"
            min="0"
            max="35"
            value={anniVeicolo}
            onChange={(e) => setAnniVeicolo(parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          <span className="text-[11px] text-slate-500 mt-1 block">Per riduzione superbollo</span>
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
                  Totale Tassa Automobilistica Dovuta
                </span>
                <div className="text-4xl font-extrabold text-blue-900 mt-1">
                  {result.totaleDovuto.toFixed(2)} €
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2">
                  <span>Bollo ordinario: <strong>{result.bolloBase.toFixed(2)} €</strong></span>
                  {result.superbollo > 0 && (
                    <span className="text-rose-700 font-semibold">
                      Superbollo (&gt;185 kW): <strong>{result.superbollo.toFixed(2)} €</strong>
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">{result.dettaglioCalcolo}</p>
              </div>
              <CopyButton
                textToCopy={`${result.totaleDovuto.toFixed(2)} €`}
                label="Copia Importo"
              />
            </div>
          </div>

          <div className="p-3 bg-amber-50/70 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Stima indicativa: il calcolatore usa tariffe di riferimento semplificate per alcune Regioni; per le Regioni non presenti applica un valore predefinito che potrebbe non coincidere con la tariffa locale. Non gestisce tutte le esenzioni o agevolazioni e non produce un avviso ufficiale. Verifica l’importo sul portale ACI o sul servizio tributario regionale. L’anzianità inserita approssima le decorrenze del superbollo, che ACI calcola dal 1° gennaio dell’anno successivo a quello di costruzione.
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
