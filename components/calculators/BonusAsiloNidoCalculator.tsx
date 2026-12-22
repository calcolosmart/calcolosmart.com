'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  calcolaBonusAsiloNido,
  calcolaIseeNeutralizzato,
} from '@/lib/calculations/italian-tax';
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
  isee: '12942,71',
  iseeFamiliare: '41000',
  assegnoPercepito: '3100',
  parametroScala: '3,10',
  retta: '520',
  mesi: '11',
};

export function BonusAsiloNidoCalculator() {
  const [fields, setFields] = useState(EXAMPLE);
  const [anno, setAnno] = useState<2026 | 2027>(2026);
  const [natoDal2024, setNatoDal2024] = useState(true);
  const [senzaIsee, setSenzaIsee] = useState(false);
  const [usaNeutralizzazione, setUsaNeutralizzazione] = useState(false);

  const set = (key: keyof typeof EXAMPLE) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setFields(EXAMPLE);
    setAnno(2026);
    setNatoDal2024(true);
    setSenzaIsee(false);
    setUsaNeutralizzazione(false);
  };

  const parsed = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, parseItalianNumber(v)]),
  ) as Record<keyof typeof EXAMPLE, number | null>;

  let result: ReturnType<typeof calcolaBonusAsiloNido> | null = null;
  let iseeNeutralizzatoCalcolato: number | null = null;
  let errorMsg = '';

  const requiredKeys: (keyof typeof EXAMPLE)[] = ['retta', 'mesi'];
  if (!senzaIsee) {
    if (usaNeutralizzazione) {
      requiredKeys.push('iseeFamiliare', 'assegnoPercepito', 'parametroScala');
    } else {
      requiredKeys.push('isee');
    }
  }

  if (requiredKeys.some((k) => parsed[k] === null)) {
    errorMsg = 'Compila tutti i campi richiesti: un campo vuoto non vale zero.';
  } else {
    try {
      let iseeNeutralizzato: number | null = null;
      if (!senzaIsee) {
        if (usaNeutralizzazione) {
          iseeNeutralizzatoCalcolato = calcolaIseeNeutralizzato(
            parsed.iseeFamiliare as number,
            parsed.assegnoPercepito as number,
            parsed.parametroScala as number,
          );
          iseeNeutralizzato = iseeNeutralizzatoCalcolato;
        } else {
          iseeNeutralizzato = parsed.isee as number;
        }
      }
      result = calcolaBonusAsiloNido({
        anno,
        natoDal2024: anno === 2027 ? true : natoDal2024,
        iseeNeutralizzato,
        rettaMensile: parsed.retta as number,
        mesiRichiesti: parsed.mesi as number,
      });
    } catch (err: any) {
      errorMsg = err.message;
    }
  }

  const inputCls =
    'w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none disabled:opacity-50';
  const labelCls = 'block text-xs font-semibold uppercase text-slate-500 mb-1.5';
  const hintCls = 'text-[11px] text-slate-500 block mt-0.5';

  const field = (key: keyof typeof EXAMPLE, label: string, hint?: string, disabled = false) => (
    <div>
      <label className={labelCls} htmlFor={`bonus-nido-${key}`}>
        {label}
      </label>
      <input
        id={`bonus-nido-${key}`}
        type="text"
        inputMode="decimal"
        value={fields[key]}
        disabled={disabled}
        aria-invalid={errorMsg !== ''}
        aria-describedby={errorMsg ? 'bonus-nido-error' : undefined}
        onChange={set(key)}
        className={inputCls}
      />
      {hint ? <span className={hintCls}>{hint}</span> : null}
    </div>
  );

  const toggle = (
    id: string,
    label: string,
    value: boolean,
    onClick: () => void,
    onText: string,
    offText: string,
    hint?: string,
    disabled = false,
  ) => (
    <div>
      <span className={labelCls} id={`${id}-label`}>
        {label}
      </span>
      <button
        type="button"
        aria-pressed={value}
        aria-labelledby={`${id}-label`}
        disabled={disabled}
        onClick={onClick}
        className={`w-full py-2.5 rounded-lg text-xs font-bold border transition-colors disabled:opacity-50 ${
          value
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-slate-50 text-slate-700 border-slate-200'
        }`}
      >
        {value ? onText : offText}
      </button>
      {hint ? <span className={hintCls}>{hint}</span> : null}
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <p className="text-xs text-slate-500 mb-5">
        I valori precompilati sono l’esempio della guida (ISEE prestazioni familiari neutralizzato
        12.942,71 €, bambino nato dal 2024, retta 520 € per 11 mensilità): sostituiscili con i tuoi
        dati. Non hai l’ISEE?{' '}
        <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">
          Stimalo con il simulatore ISEE
        </Link>{' '}
        e verifica l’Assegno unico con il{' '}
        <Link href="/calcolo-assegno-unico/" className="text-blue-700 font-semibold underline">
          calcolatore assegno unico
        </Link>
        . Decimali con la virgola.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        <div>
          <span className={labelCls} id="bonus-nido-anno-label">
            Anno di riferimento
          </span>
          <div className="flex gap-2" role="group" aria-labelledby="bonus-nido-anno-label">
            {([2026, 2027] as const).map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={anno === a}
                onClick={() => setAnno(a)}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                  anno === a
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {a === 2026 ? '2026 istruzioni INPS' : '2027 normativa vigente'}
              </button>
            ))}
          </div>
          <span className={hintCls}>
            Per il 2027 gli importi sono quelli della normativa vigente: le istruzioni INPS 2027 non
            sono ancora pubblicate.
          </span>
        </div>
        {toggle(
          'bonus-nido-nascita',
          'Data di nascita del bambino',
          natoDal2024 || anno === 2027,
          () => setNatoDal2024((v) => !v),
          'Nato dal 1° gennaio 2024',
          'Nato prima del 2024',
          anno === 2027
            ? 'Nel 2027 le fasce pre-2024 non si applicano: quei bambini compiono 3 anni nel 2026'
            : 'Le fasce cambiano in base alla data di nascita',
          anno === 2027,
        )}
        {toggle(
          'bonus-nido-senza-isee',
          'ISEE minorenni valido',
          senzaIsee,
          () => setSenzaIsee((v) => !v),
          'Senza ISEE / difforme: minimo',
          'Con ISEE valido',
          'Senza ISEE valido o con ISEE difforme spetta il minimo di 1.500 €/anno',
        )}
        {!usaNeutralizzazione
          ? field(
              'isee',
              'ISEE minorenni neutralizzato (€)',
              'ISEE prestazioni familiari al netto dell’Assegno unico, non l’ISEE ordinario',
              senzaIsee,
            )
          : null}
        {toggle(
          'bonus-nido-neutralizzazione',
          'Calcola l’ISEE neutralizzato',
          usaNeutralizzazione,
          () => setUsaNeutralizzazione((v) => !v),
          'Sì: ISEE − Assegno unico ÷ scala',
          'No: inserisco già il valore neutralizzato',
          'Esempio INPS: 41.000 − (3.100 ÷ 3,10) = 40.000 €',
          senzaIsee,
        )}
        {usaNeutralizzazione && !senzaIsee ? (
          <>
            {field('iseeFamiliare', 'ISEE prestazioni familiari (€)')}
            {field('assegnoPercepito', 'Assegno unico percepito (€)', 'Importo annuo erogato da neutralizzare')}
            {field('parametroScala', 'Parametro scala di equivalenza', 'Dall’attestazione ISEE, ad esempio 3,10')}
          </>
        ) : null}
        {field('retta', 'Retta mensile pagata (€)', 'Il rimborso non supera mai la retta documentata')}
        {field('mesi', 'Mensilità richieste', 'Da 1 a 11 per anno solare')}
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Simulazione non ufficiale: importi e rate dalla scheda INPS e dalla circolare n. 29 del 27
          marzo 2026 (L. 232/2016, art. 1, comma 355). Per il 2027 valgono gli importi della
          normativa vigente, in attesa delle istruzioni INPS. Il contributo richiede domanda,
          struttura autorizzata e ricevute con pagamento tracciabile; le risorse sono finite e
          assegnate in ordine di caricamento delle ricevute. Non cumulabile con la detrazione IRPEF
          per le spese di asilo nido.
        </span>
      </div>

      {errorMsg ? (
        <div id="bonus-nido-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4" aria-live="polite">
          <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
            <span className="text-xs uppercase font-bold tracking-wider">
              Rimborso bonus asilo nido stimato {result.anno}
              {result.anno === 2027 ? ' (normativa vigente)' : ''}
            </span>
            <div className="text-4xl font-extrabold mt-1">~{fmt(result.totaleRimborso)} €</div>
            <p className="text-xs mt-2">
              {fmt(result.rimborsoMensile)} € al mese per {result.mesiApplicati} mensilità
              {result.mesiApplicati === 11
                ? `, con undicesima rata di conguaglio fino a ${fmt(result.rataConguaglio)} €`
                : ''}
              . Costo residuo: {fmt(result.costoResiduoMensile)} € al mese,{' '}
              {fmt(result.costoResiduoTotale)} € in totale.
            </p>
            {iseeNeutralizzatoCalcolato !== null ? (
              <p className="text-xs mt-1">
                ISEE neutralizzato calcolato: {fmt(iseeNeutralizzatoCalcolato)} €.
              </p>
            ) : null}
            {result.senzaIsee ? (
              <p className="text-xs mt-1 font-semibold">
                Senza ISEE valido spetta il minimo: con un ISEE neutralizzato entro la soglia il
                tetto annuo salirebbe a {fmt(anno === 2027 || natoDal2024 ? 3600 : 3000)} €.
              </p>
            ) : null}
            {result.costoResiduoMensile === 0 ? (
              <p className="text-xs mt-1">
                La retta è sotto la rata massima: viene rimborsata per intero e il tetto annuo non
                viene raggiunto.
              </p>
            ) : null}
            {result.mesiLimitatiA11 ? (
              <p className="text-xs mt-1 font-semibold">
                Il contributo copre al massimo 11 mensilità per anno solare: il calcolo è stato
                limitato a 11.
              </p>
            ) : null}
          </div>

          <div className="border border-slate-200 rounded-xl bg-slate-50 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-slate-500" />
              Dettaglio del calcolo
            </h4>
            <ul className="text-sm text-slate-700 space-y-1.5">
              {result.dettaglio.map((riga) => (
                <li key={riga.voce} className="flex justify-between gap-4">
                  <span>{riga.voce}</span>
                  <strong className="text-slate-900">{fmt(riga.importo)} €</strong>
                </li>
              ))}
            </ul>
            <div className="flex justify-end mt-4">
              <CopyButton
                textToCopy={`Bonus asilo nido ${result.anno} ~${fmt(result.totaleRimborso)} € per ${result.mesiApplicati} mensilità (${fmt(result.rimborsoMensile)} € al mese)`}
                label="Copia importo bonus asilo nido"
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
