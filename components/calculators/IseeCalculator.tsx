'use client';

import React, { useState } from 'react';
import { calcolaIseeDuale } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';

const fmt = (n: number) =>
  n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function parseItalianNumber(value: string): number | null {
  const normalized = value.trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  if (normalized === '') return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

const EXAMPLE = {
  componenti: '4',
  figli: '2',
  reddito: '30000',
  mobiliare: '15000',
  titoli: '0',
  casa: '150000',
  mutuo: '40000',
  altriImmobili: '0',
  canone: '0',
  disabili: '0',
};

export function IseeCalculator() {
  const [fields, setFields] = useState(EXAMPLE);
  const [capoluogo, setCapoluogo] = useState(false);

  const set = (key: keyof typeof EXAMPLE) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setFields(EXAMPLE);
    setCapoluogo(false);
  };

  const parsed = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, parseItalianNumber(v)]),
  ) as Record<keyof typeof EXAMPLE, number | null>;

  let result: ReturnType<typeof calcolaIseeDuale> | null = null;
  let errorMsg = '';
  if (Object.values(parsed).some((v) => v === null)) {
    errorMsg = 'Compila tutti i campi: un campo vuoto non vale zero. Per le voci non presenti inserisci 0.';
  } else {
    try {
      result = calcolaIseeDuale({
        componentiNucleo: parsed.componenti as number,
        figliConviventi: parsed.figli as number,
        redditoDsu: parsed.reddito as number,
        patrimonioMobiliare: parsed.mobiliare as number,
        titoliStatoPostali: parsed.titoli as number,
        casaAbitazioneImu: parsed.casa as number,
        mutuoResiduoCasa: parsed.mutuo as number,
        altriImmobiliImu: parsed.altriImmobili as number,
        canoneLocazioneAnnuo: parsed.canone as number,
        disabiliNelNucleo: parsed.disabili as number,
        capoluogoCittaMetropolitana: capoluogo,
      });
    } catch (err: any) {
      errorMsg = err.message;
    }
  }

  const inputCls =
    'w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
  const labelCls = 'block text-xs font-semibold uppercase text-slate-500 mb-1.5';
  const hintCls = 'text-[11px] text-slate-500 block mt-0.5';

  const field = (key: keyof typeof EXAMPLE, label: string, hint?: string) => (
    <div>
      <label className={labelCls} htmlFor={`isee-${key}`}>
        {label}
      </label>
      <input
        id={`isee-${key}`}
        type="text"
        inputMode="decimal"
        value={fields[key]}
        aria-invalid={errorMsg !== ''}
        aria-describedby={errorMsg ? 'isee-error' : undefined}
        onChange={set(key)}
        className={inputCls}
      />
      {hint ? <span className={hintCls}>{hint}</span> : null}
    </div>
  );

  const resultCard = (
    title: string,
    subtitle: string,
    r: NonNullable<typeof result>['ordinario'],
    accent: string,
  ) => (
    <div className={`p-6 rounded-xl border ${accent}`}>
      <span className="text-xs uppercase font-bold tracking-wider">{title}</span>
      <div className="text-4xl font-extrabold mt-1">~{fmt(r.valoreIsee)} €</div>
      <p className="text-xs mt-2">{subtitle}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3">
        <span>ISE: <strong>{fmt(r.valoreIse)} €</strong></span>
        <span>ISR: <strong>{fmt(r.isr)} €</strong></span>
        <span>ISP: <strong>{fmt(r.isp)} €</strong></span>
        <span>Scala: <strong>{r.scalaEquivalenza.toLocaleString('it-IT', { minimumFractionDigits: 2 })}</strong></span>
        <span>Franchigia casa: <strong>{fmt(r.franchigiaCasa)} €</strong></span>
        <span>Casa rilevante: <strong>{fmt(r.casaRilevante)} €</strong></span>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <p className="text-xs text-slate-500 mb-5">
        I valori precompilati sono l’esempio della guida (nucleo di 4, 2 figli): sostituiscili con i
        tuoi dati DSU. Decimali con la virgola (es. 30.000,50). Per le voci non presenti lascia 0.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        {field('componenti', 'Componenti del nucleo')}
        {field('figli', 'Figli conviventi')}
        {field('disabili', 'Persone con disabilità medio-grave', 'Maggiorazione scala +0,50 ciascuna')}
        {field('reddito', 'Redditi del nucleo da DSU (€)', 'Somma dei redditi di riferimento, prima del canone')}
        {field('canone', 'Canone di locazione annuo (€)', 'Solo se in affitto: dedotto fino a 7.000 € + 500 € per figlio oltre il secondo')}
        {field('mobiliare', 'Patrimonio mobiliare (€)', 'Saldi e giacenze medie, titoli e investimenti')}
        {field('titoli', 'di cui titoli di Stato / postali (€)', 'Esclusi fino a 50.000 € per nucleo')}
        {field('casa', 'Casa di abitazione, valore IMU (€)', '0 se in locazione o senza casa di proprietà')}
        {field('mutuo', 'Mutuo residuo sulla casa (€)')}
        {field('altriImmobili', 'Altri immobili, valore IMU netto (€)', 'Seconde case e terreni, al netto dei mutui')}
        <div>
          <span className={labelCls} id="isee-capoluogo-label">
            Casa in capoluogo di Città metropolitana
          </span>
          <button
            type="button"
            aria-pressed={capoluogo}
            aria-labelledby="isee-capoluogo-label"
            onClick={() => setCapoluogo((v) => !v)}
            className={`w-full py-2.5 rounded-lg text-xs font-bold border transition-colors ${
              capoluogo
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            {capoluogo ? 'Sì: franchigia familiare 120.000 €' : 'No: franchigia familiare 91.500 €'}
          </button>
          <span className={hintCls}>
            Bari, Bologna, Cagliari, Catania, Firenze, Genova, Messina, Milano, Napoli, Palermo,
            Reggio Calabria, Roma, Sassari, Torino, Venezia.
          </span>
        </div>
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Simulazione non ufficiale con le regole D.P.C.M. 159/2013 e, per il secondo valore, la
          franchigia casa e le maggiorazioni figli della L. 199/2025 (INPS messaggio n. 102/2026).
          Il valore per prestazioni familiari vale solo per Assegno di Inclusione, Supporto per la
          Formazione e il Lavoro, Assegno unico, bonus asilo nido e bonus nuovi nati. Non è una DSU
          e non verifica l’accesso alle prestazioni: per l’attestazione valida usa INPS o un CAF.
        </span>
      </div>

      {errorMsg ? (
        <div id="isee-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4" aria-live="polite">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resultCard(
              'ISEE ordinario stimato',
              'Per la generalità delle prestazioni: franchigia casa 52.500 € (+2.500 € per figlio oltre il secondo).',
              result.ordinario,
              'bg-slate-50 border-slate-200 text-slate-900',
            )}
            {resultCard(
              'ISEE prestazioni familiari stimato',
              'Solo ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati: franchigia casa più alta e maggiorazioni figli rafforzate.',
              result.prestazioniFamiliari,
              'bg-emerald-50/70 border-emerald-200 text-emerald-950',
            )}
          </div>

          <div className="border border-slate-200 rounded-xl bg-slate-50 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-slate-500" />
              Dettaglio del calcolo
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Deduzione canone</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.deduzioneCanone)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Titoli esclusi</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.titoliEsclusi)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Franchigia mobiliare</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.franchigiaMobiliare)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Mobiliare rilevante</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.patrimonioMobiliareNetto)} €</span>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <CopyButton
                textToCopy={`ISEE ordinario ~${fmt(result.ordinario.valoreIsee)} €; ISEE prestazioni familiari ~${fmt(result.prestazioniFamiliari.valoreIsee)} €`}
                label="Copia i due valori ISEE"
              />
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
          Ripristina esempio
        </button>
      </div>
    </div>
  );
}
