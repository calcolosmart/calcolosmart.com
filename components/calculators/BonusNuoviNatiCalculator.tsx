'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  calcolaBonusNuoviNati,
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

function fmtData(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const EXAMPLE = {
  isee: '12942,71',
  iseeFamiliare: '41000',
  assegnoPercepito: '3100',
  parametroScala: '3,10',
  figli: '1',
};

const TIPI_EVENTO = [
  { value: 'nascita', label: 'Nascita' },
  { value: 'adozione', label: 'Adozione' },
  { value: 'affidamento', label: 'Affidamento preadottivo' },
] as const;

export function BonusNuoviNatiCalculator() {
  const [fields, setFields] = useState(EXAMPLE);
  const [tipoEvento, setTipoEvento] = useState<(typeof TIPI_EVENTO)[number]['value']>('nascita');
  const [dataEvento, setDataEvento] = useState('2026-12-15');
  const [senzaIsee, setSenzaIsee] = useState(false);
  const [usaNeutralizzazione, setUsaNeutralizzazione] = useState(false);

  const set = (key: keyof typeof EXAMPLE) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setFields(EXAMPLE);
    setTipoEvento('nascita');
    setDataEvento('2026-12-15');
    setSenzaIsee(false);
    setUsaNeutralizzazione(false);
  };

  const parsed = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, parseItalianNumber(v)]),
  ) as Record<keyof typeof EXAMPLE, number | null>;

  let result: ReturnType<typeof calcolaBonusNuoviNati> | null = null;
  let iseeNeutralizzatoCalcolato: number | null = null;
  let errorMsg = '';

  const requiredKeys: (keyof typeof EXAMPLE)[] = ['figli'];
  if (!senzaIsee) {
    if (usaNeutralizzazione) {
      requiredKeys.push('iseeFamiliare', 'assegnoPercepito', 'parametroScala');
    } else {
      requiredKeys.push('isee');
    }
  }

  if (!dataEvento) {
    errorMsg = 'Inserisci la data di nascita o di ingresso in famiglia.';
  } else if (requiredKeys.some((k) => parsed[k] === null)) {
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
      result = calcolaBonusNuoviNati({
        dataEvento,
        iseeNeutralizzato,
        numeroFigli: parsed.figli as number,
        oggi: new Date().toISOString().slice(0, 10),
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
      <label className={labelCls} htmlFor={`bonus-nuovi-nati-${key}`}>
        {label}
      </label>
      <input
        id={`bonus-nuovi-nati-${key}`}
        type="text"
        inputMode="decimal"
        value={fields[key]}
        disabled={disabled}
        aria-invalid={errorMsg !== ''}
        aria-describedby={errorMsg ? 'bonus-nuovi-nati-error' : undefined}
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
        I valori precompilati sono l’esempio della guida (nascita il 15 dicembre 2026, ISEE per
        prestazioni familiari neutralizzato 12.942,71 €, un figlio): sostituiscili con i tuoi dati.
        Non hai l’ISEE?{' '}
        <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">
          Stimalo con il simulatore ISEE
        </Link>
        , verifica l’Assegno unico con il{' '}
        <Link href="/calcolo-assegno-unico/" className="text-blue-700 font-semibold underline">
          calcolatore assegno unico
        </Link>{' '}
        e il rimborso della retta con il{' '}
        <Link href="/calcolo-bonus-asilo-nido/" className="text-blue-700 font-semibold underline">
          calcolatore bonus asilo nido
        </Link>
        . Decimali con la virgola.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        <div>
          <span className={labelCls} id="bonus-nuovi-nati-tipo-label">
            Tipo di evento
          </span>
          <div className="flex gap-2" role="group" aria-labelledby="bonus-nuovi-nati-tipo-label">
            {TIPI_EVENTO.map((t) => (
              <button
                key={t.value}
                type="button"
                aria-pressed={tipoEvento === t.value}
                onClick={() => setTipoEvento(t.value)}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                  tipoEvento === t.value
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className={hintCls}>
            Per adozione e affidamento conta la data di ingresso in famiglia del minore.
          </span>
        </div>
        <div>
          <label className={labelCls} htmlFor="bonus-nuovi-nati-data">
            Data dell’evento
          </label>
          <input
            id="bonus-nuovi-nati-data"
            type="date"
            value={dataEvento}
            aria-invalid={errorMsg !== ''}
            aria-describedby={errorMsg ? 'bonus-nuovi-nati-error' : undefined}
            onChange={(e) => setDataEvento(e.target.value)}
            className={inputCls}
          />
          <span className={hintCls}>La domanda va presentata entro 120 giorni da questa data.</span>
        </div>
        {field('figli', 'Figli per questo evento', 'Da 1 a 4: gemelli = due domande, 2.000 €')}
        {toggle(
          'bonus-nuovi-nati-senza-isee',
          'ISEE valido con il minore',
          senzaIsee,
          () => setSenzaIsee((v) => !v),
          'Senza ISEE / DSU non presentata',
          'Con ISEE valido',
          'Senza ISEE valido il bonus non spetta: non esiste un importo minimo',
        )}
        {!usaNeutralizzazione
          ? field(
              'isee',
              'ISEE prestazioni familiari neutralizzato (€)',
              'Al netto dell’Assegno unico, non l’ISEE ordinario; soglia 40.000 €',
              senzaIsee,
            )
          : null}
        {toggle(
          'bonus-nuovi-nati-neutralizzazione',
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
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Simulazione non ufficiale: 1.000 € una tantum per figlio nato, adottato o in affidamento
          preadottivo dal 1° gennaio 2025 (art. 1, commi 206–208, L. 207/2024), con ISEE per
          prestazioni familiari neutralizzato fino a 40.000 €, secondo la scheda INPS e la circolare
          n. 45 del 10 aprile 2026. La domanda va presentata entro 120 giorni dall’evento a pena di
          decadenza. Per gli eventi 2027 l’importo è quello della normativa vigente: le istruzioni
          INPS 2027 e l’apertura del servizio non sono ancora pubblicate. Il pagamento avviene in
          ordine cronologico delle domande accolte, nei limiti delle risorse annue.
        </span>
      </div>

      {errorMsg ? (
        <div id="bonus-nuovi-nati-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4" aria-live="polite">
          <div
            className={`p-6 rounded-xl border ${
              result.spettante && !result.scaduta
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : 'bg-rose-50/70 border-rose-200 text-rose-950'
            }`}
          >
            <span className="text-xs uppercase font-bold tracking-wider">
              Bonus nuovi nati stimato
            </span>
            <div className="text-4xl font-extrabold mt-1">
              {result.spettante ? `~${fmt(result.totale)} €` : '0,00 €'}
            </div>
            <p className="text-xs mt-2">{result.motivo}</p>
            <p className="text-xs mt-1 font-semibold">
              Scadenza domanda: {fmtData(result.scadenzaDomanda)} (120 giorni dall’evento)
              {result.scaduta
                ? ` — termine già superato da ${Math.abs(result.giorniRimanenti)} giorni: diritto decaduto, salvo proroghe INPS per eventi precedenti l’apertura del servizio.`
                : ` — restano ${result.giorniRimanenti} giorni da oggi.`}
            </p>
            {iseeNeutralizzatoCalcolato !== null ? (
              <p className="text-xs mt-1">
                ISEE neutralizzato calcolato: {fmt(iseeNeutralizzatoCalcolato)} €.
              </p>
            ) : null}
            {result.evento2027 ? (
              <p className="text-xs mt-1 font-semibold">
                Evento 2027: il servizio INPS non è ancora aperto (nel 2025 aprì il 17 aprile, nel
                2026 il 14 aprile). Prepara subito la DSU con il minore e controlla il messaggio INPS
                di apertura: in passato l’INPS ha dato 120 giorni dall’apertura per gli eventi
                precedenti, ma non è una garanzia.
              </p>
            ) : null}
            {!result.evento2027 && result.scadenzaDomanda.startsWith('2027') && !result.scaduta ? (
              <p className="text-xs mt-1">
                L’ISEE 2026 scade il 31 dicembre: per la domanda nel 2027 serve la DSU rinnovata
                includendo il minore.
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
                textToCopy={`Bonus nuovi nati ~${fmt(result.totale)} €, scadenza domanda ${fmtData(result.scadenzaDomanda)}`}
                label="Copia importo bonus nuovi nati"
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
