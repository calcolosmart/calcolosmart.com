'use client';

import React, { useState } from 'react';
import { calcolaBolloAuto } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Car, AlertCircle } from 'lucide-react';

export function BolloAutoCalculator() {
  const [kwInput, setKwInput] = useState<string>('75');
  const [classeAmbientale, setClasseAmbientale] = useState<any>('Euro 6');
  const [regione, setRegione] = useState<string>('Lombardia');
  const [anniInput, setAnniInput] = useState<string>('2');
  const [alimentazione, setAlimentazione] = useState<'benzina-gasolio' | 'elettrica' | 'altro'>('benzina-gasolio');
  const [personaFisica, setPersonaFisica] = useState<boolean>(true);
  const [veicoloEsenteDesignato, setVeicoloEsenteDesignato] = useState<boolean>(true);
  const [assicurato, setAssicurato] = useState<boolean>(true);
  const [annoScadenza, setAnnoScadenza] = useState<number>(2027);

  const handleReset = () => {
    setKwInput('75');
    setClasseAmbientale('Euro 6');
    setRegione('Lombardia');
    setAnniInput('2');
    setAlimentazione('benzina-gasolio');
    setPersonaFisica(true);
    setVeicoloEsenteDesignato(true);
    setAssicurato(true);
    setAnnoScadenza(2027);
  };

  const kw = Number(kwInput.trim().replace(',', '.'));
  const anniVeicolo = Number(anniInput.trim().replace(',', '.'));
  const fmt = (n: number) =>
    n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  let result: any = null;
  let errorMsg = '';
  if (!kwInput.trim() || !Number.isFinite(kw) || kw <= 0) {
    errorMsg = 'Inserisci la potenza del veicolo in kW (un numero maggiore di zero). Il campo vuoto non viene conteggiato come zero.';
  } else if (!anniInput.trim() || !Number.isFinite(anniVeicolo) || anniVeicolo < 0) {
    errorMsg = "Inserisci l'anzianità del veicolo in anni (zero o più).";
  } else {
    try {
      result = calcolaBolloAuto({ kw, classeAmbientale, regione, anniVeicolo, alimentazione, personaFisica, veicoloEsenteDesignato, assicurato, annoScadenza });
    } catch (err: any) {
      errorMsg = err.message;
    }
  }
  const cvEquivalenti = Number.isFinite(kw) && kw > 0 ? Math.round(kw * 1.35962) : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>Simulazione non ufficiale. Dal 2027 esenzione bollo per un solo veicolo assicurato a persona fisica, benzina o gasolio anche ibrido fino a 80 kW (L. 242/2026, commi 5–13); superbollo oltre 200 kW per le scadenze ordinarie del solo 2027 (comma 147). Esempio precompilato: 75 kW esente. Tariffe regionali semplificate: verifica su ACI.</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bolloautocalculator-potenza-veicolo-kw-1">
            Potenza Veicolo (kW)
          </label>
          <div className="relative">
            <input id="bolloautocalculator-potenza-veicolo-kw-1" aria-label="Potenza Veicolo (kW)"
              type="text"
              inputMode="decimal"
              value={kwInput}
              onChange={(e) => setKwInput(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">kW</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Corrisponde a circa <strong>{cvEquivalenti} CV</strong>
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bolloautocalculator-classe-ambientale-2">
            Classe Ambientale
          </label>
          <select id="bolloautocalculator-classe-ambientale-2" aria-label="Classe Ambientale"
            value={classeAmbientale}
            onChange={(e) => setClasseAmbientale(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Euro 6">Euro 6</option>
            <option value="Euro 5">Euro 5</option>
            <option value="Euro 4">Euro 4</option>
            <option value="Euro 3">Euro 3</option>
            <option value="Euro 2">Euro 2</option>
            <option value="Euro 1">Euro 1</option>
            <option value="Euro 0">Euro 0</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bolloautocalculator-regione-di-residenza-3">
            Regione di Residenza
          </label>
          <select id="bolloautocalculator-regione-di-residenza-3" aria-label="Regione di Residenza"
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
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bolloautocalculator-anzianita-auto-anni-4">
            Anzianità Auto (Anni)
          </label>
          <input id="bolloautocalculator-anzianita-auto-anni-4" aria-label="Anzianità Auto (Anni)"
            type="number"
            min="0"
            max="35"
            value={anniInput}
            onChange={(e) => setAnniInput(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          <span className="text-[11px] text-slate-500 mt-1 block">Per riduzione superbollo</span>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bollo-alimentazione">Alimentazione</label>
          <select id="bollo-alimentazione" value={alimentazione} onChange={(e) => setAlimentazione(e.target.value as any)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="benzina-gasolio">Benzina o gasolio (anche ibrido)</option>
            <option value="elettrica">Elettrica</option>
            <option value="altro">Altro (GPL, metano…)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bollo-intestatario">Intestatario</label>
          <select id="bollo-intestatario" value={personaFisica ? 'persona' : 'societa'} onChange={(e) => setPersonaFisica(e.target.value === 'persona')} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="persona">Persona fisica</option>
            <option value="societa">Società / altro</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bollo-designato">Veicolo agevolabile</label>
          <select id="bollo-designato" value={veicoloEsenteDesignato ? 'si' : 'no'} onChange={(e) => setVeicoloEsenteDesignato(e.target.value === 'si')} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="si">Unico o meno potente</option>
            <option value="no">Altro veicolo più potente</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="bollo-assicurato">Assicurato e scadenza ordinaria</label>
          <div className="flex gap-2">
            <select id="bollo-assicurato" aria-label="Veicolo assicurato" value={assicurato ? 'si' : 'no'} onChange={(e) => setAssicurato(e.target.value === 'si')} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="si">Assicurato</option>
              <option value="no">Non assicurato</option>
            </select>
            <select aria-label="Anno scadenza ordinaria" value={annoScadenza} onChange={(e) => setAnnoScadenza(Number(e.target.value))} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
              <option value={2026}>Scad. 2026</option>
              <option value={2027}>Scad. 2027</option>
              <option value={2028}>Scad. 2028+</option>
            </select>
          </div>
        </div>
      </div>

      {errorMsg ? (
        <div role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl" aria-live="polite">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Totale stimato (non ufficiale)
                </span>
                <div className="text-4xl font-extrabold text-blue-900 mt-1">
                  {fmt(result.totaleDovuto)} €
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2">
                  <span>Bollo dovuto: <strong>{fmt(result.bolloBase)} €</strong></span>
                  {result.esenteBollo && <span>Ordinario stimato senza esenzione: <strong>{fmt(result.bolloOrdinarioStimato)} €</strong> (risparmio {fmt(result.bolloOrdinarioStimato)} €)</span>}
                  {result.superbollo > 0 && (
                    <span className="text-rose-700 font-semibold">
                      Superbollo (oltre {result.sogliaSuperbollo} kW): <strong>{fmt(result.superbollo)} €</strong>
                    </span>
                  )}
                </div>
                {result.esenteBollo && <p className="text-xs text-emerald-800 mt-2">{result.motivoEsenzione}</p>}
                {result.dettaglioCalcolo && !result.dettaglioCalcolo.toLowerCase().includes('bollo ordinario') && (
                  <p className="text-xs text-slate-500 mt-1">{result.dettaglioCalcolo}</p>
                )}
              </div>
              <CopyButton
                textToCopy={`${fmt(result.totaleDovuto)} €`}
                label="Copia Importo"
              />
            </div>
          </div>

          <div className="p-3 bg-amber-50/70 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Stima indicativa: tariffe regionali semplificate, valore predefinito per le Regioni non presenti. Non modellati: accordo per Regioni a statuto speciale e province autonome, moto/ciclomotori, contributo famiglie numerose (commi 14–18), agevolazioni elettriche/GPL/metano. Verifica su ACI o portale regionale prima di pagare o non pagare. Anzianità approssimata per le riduzioni superbollo.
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
