'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaBonusMamme, type TipoLavoroBonusMamme } from '@/lib/calculations/italian-tax';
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
  etaFiglioMinore: '7',
  redditoLavoro: '35000',
  mesiLavorati: '12',
};

const TIPI_LAVORO: { value: TipoLavoroBonusMamme; label: string }[] = [
  { value: 'dipendente-indeterminato', label: 'Dipendente a tempo indeterminato' },
  { value: 'dipendente-determinato', label: 'Dipendente a tempo determinato' },
  { value: 'autonoma', label: 'Autonoma / gestione obbligatoria' },
  { value: 'domestico', label: 'Lavoro domestico (escluso)' },
];

export function BonusMammeCalculator() {
  const [fields, setFields] = useState(EXAMPLE);
  const [anno, setAnno] = useState<2026 | 2027>(2027);
  const [numeroFigli, setNumeroFigli] = useState<2 | 3>(2);
  const [tipoLavoro, setTipoLavoro] =
    useState<TipoLavoroBonusMamme>('dipendente-indeterminato');

  const set = (key: keyof typeof EXAMPLE) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setFields(EXAMPLE);
    setAnno(2027);
    setNumeroFigli(2);
    setTipoLavoro('dipendente-indeterminato');
  };

  const parsed = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, parseItalianNumber(v)]),
  ) as Record<keyof typeof EXAMPLE, number | null>;

  let result: ReturnType<typeof calcolaBonusMamme> | null = null;
  let errorMsg = '';

  if (Object.values(parsed).some((v) => v === null)) {
    errorMsg = 'Compila tutti i campi richiesti: un campo vuoto non vale zero.';
  } else {
    try {
      result = calcolaBonusMamme({
        anno,
        numeroFigli,
        etaFiglioMinore: parsed.etaFiglioMinore as number,
        tipoLavoro,
        redditoLavoro: parsed.redditoLavoro as number,
        mesiLavorati: parsed.mesiLavorati as number,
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

  const field = (key: keyof typeof EXAMPLE, label: string, hint?: string) => (
    <div>
      <label className={labelCls} htmlFor={`bonus-mamme-${key}`}>
        {label}
      </label>
      <input
        id={`bonus-mamme-${key}`}
        type="text"
        inputMode="decimal"
        value={fields[key]}
        aria-invalid={errorMsg !== ''}
        aria-describedby={errorMsg ? 'bonus-mamme-error' : undefined}
        onChange={set(key)}
        className={inputCls}
      />
      {hint ? <span className={hintCls}>{hint}</span> : null}
    </div>
  );

  const choiceGroup = <T extends string | number>(
    id: string,
    label: string,
    options: { value: T; label: string }[],
    value: T,
    onSelect: (v: T) => void,
    hint?: string,
    gridCls = 'flex gap-2',
  ) => (
    <div>
      <span className={labelCls} id={`${id}-label`}>
        {label}
      </span>
      <div className={gridCls} role="group" aria-labelledby={`${id}-label`}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onSelect(o.value)}
            className={`flex-1 py-2.5 px-2 rounded-lg text-xs font-bold border transition-colors ${
              value === o.value
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {hint ? <span className={hintCls}>{hint}</span> : null}
    </div>
  );

  const confronto = result?.confrontoAltroAnno;
  const confrontoLabel =
    confronto?.anno === 2027
      ? '2027 secondo la L. 242/2026'
      : '2026 secondo la legge vigente';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <p className="text-xs text-slate-500 mb-5">
        I valori precompilati sono l’esempio della guida (2 figli, figlio minore di 7 anni,
        dipendente a tempo indeterminato, reddito da lavoro 35.000 €, 12 mesi lavorati nel 2027):
        sostituiscili con i tuoi dati. Attenzione: questo bonus non usa l’ISEE, ma il reddito da
        lavoro della madre. Per le altre misure per i figli verifica l’{' '}
        <Link href="/calcolo-assegno-unico/" className="text-blue-700 font-semibold underline">
          assegno unico
        </Link>
        , il{' '}
        <Link href="/calcolo-bonus-asilo-nido/" className="text-blue-700 font-semibold underline">
          bonus asilo nido
        </Link>{' '}
        e il{' '}
        <Link href="/calcolo-bonus-nuovi-nati/" className="text-blue-700 font-semibold underline">
          bonus nuovi nati
        </Link>
        . Decimali con la virgola.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        {choiceGroup(
          'bonus-mamme-anno',
          'Anno',
          [
            { value: 2026 as const, label: '2026 — 60 €/mese, domanda chiusa il 31 dicembre 2026' },
            { value: 2027 as const, label: '2027 — L. 242/2026, in vigore dal 1° gennaio 2027' },
          ],
          anno,
          setAnno,
          '2027: 100 €/mese secondo la L. 242/2026, commi 247-250, in vigore dal 1° gennaio 2027; domanda 2027 in attesa di circolare INPS. 2026: 60 €/mese, domanda chiusa il 31 dicembre 2026 (31 gennaio 2027 solo se il requisito si è perfezionato a dicembre 2026)',
        )}
        {choiceGroup(
          'bonus-mamme-figli',
          'Numero di figli',
          [
            { value: 2 as const, label: '2 figli' },
            { value: 3 as const, label: '3 o più figli' },
          ],
          numeroFigli,
          setNumeroFigli,
          '2 figli: fino ai 10 anni del minore. 3 o più: fino ai 18 anni del minore',
        )}
        {field(
          'etaFiglioMinore',
          'Età del figlio minore (anni)',
          'Anni compiuti: a 10 anni compiuti (2 figli) o 18 anni compiuti (3 o più) il bonus cessa',
        )}
        <div className="sm:col-span-2">
          {choiceGroup(
            'bonus-mamme-lavoro',
            'Tipo di lavoro della madre',
            TIPI_LAVORO,
            tipoLavoro,
            setTipoLavoro,
            'Dipendenti pubbliche/private e autonome in gestioni obbligatorie (incluse casse professionali e Gestione Separata); lavoro domestico escluso',
            'grid grid-cols-1 sm:grid-cols-2 gap-2',
          )}
        </div>
        {field(
          'redditoLavoro',
          'Reddito da lavoro annuo della madre (€)',
          'Solo il reddito da lavoro della madre, non ISEE né reddito familiare; limite 40.000 €',
        )}
        {field(
          'mesiLavorati',
          'Mesi lavorati nell’anno',
          'Da 1 a 12: conta anche la frazione di mese',
        )}
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Simulazione non ufficiale. 2026 (legge vigente, art. 1, comma 207, L. 199/2025; INPS
          circolare n. 106 del 16 ottobre 2026 e messaggio n. 3343 del 20 ottobre 2026): 60 € per
          mese o frazione, massimo 720 €, reddito da lavoro fino a 40.000 €, domanda entro il 31
          dicembre 2026 (31 gennaio 2027 solo se il requisito si perfeziona a dicembre 2026),
          pagamento INPS in unica soluzione a dicembre 2026. Con 3 o più figli a tempo
          indeterminato nel 2026 non spetta il bonus ma l’esonero IVS fino a 3.000 €/anno, in
          scadenza il 31 dicembre 2026. 2027: 100 €/mese, massimo 1.200 €, pagamento trimestrale,
          limite di reddito rimosso per 3 o più figli e ingresso delle madri con 3 o più figli a
          tempo indeterminato secondo la L. 242/2026, commi 247-250, in vigore dal 1° gennaio
          2027; non ci sono ancora date per la domanda 2027, in attesa di circolare INPS.
        </span>
      </div>

      {errorMsg ? (
        <div
          id="bonus-mamme-error"
          role="alert"
          className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm"
        >
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4" aria-live="polite">
          <div
            className={`p-6 rounded-xl border ${
              result.spettante
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : 'bg-rose-50/70 border-rose-200 text-rose-950'
            }`}
          >
            <span className="text-xs uppercase font-bold tracking-wider">
              Bonus mamme {result.anno} stimato
              {result.annoInAttesaDiLegge ? ' (L. 242/2026, in vigore dal 1° gennaio 2027)' : ''}
            </span>
            <div className="text-4xl font-extrabold mt-1">
              {result.spettante ? `~${fmt(result.totale)} €` : '0,00 €'}
            </div>
            {result.spettante ? (
              <p className="text-xs mt-1 font-semibold">
                {fmt(result.importoMensile)} € × {result.mesiApplicati}{' '}
                {result.mesiApplicati === 1 ? 'mese' : 'mesi'} (tetto annuo{' '}
                {fmt(result.tettoAnnuo)} €)
              </p>
            ) : null}
            <p className="text-xs mt-2">{result.motivo}</p>
            {result.margineReddito !== null && result.margineReddito >= 0 ? (
              <p className="text-xs mt-1">
                Margine sotto il limite di reddito di 40.000 €: {fmt(result.margineReddito)} €.
              </p>
            ) : null}
            {result.eccedenzaReddito !== null ? (
              <p className="text-xs mt-1">
                Eccedenza sopra il limite di reddito di 40.000 €: {fmt(result.eccedenzaReddito)}{' '}
                €.
              </p>
            ) : null}
            {!result.limiteRedditoApplicabile ? (
              <p className="text-xs mt-1">
                Nel 2027, secondo la L. 242/2026, con 3 o più figli il limite di
                reddito di 40.000 € non si applicherebbe più (con 2 figli resterebbe).
              </p>
            ) : null}
            {result.esoneroIvs2026 ? (
              <p className="text-xs mt-1 font-semibold">
                Esonero IVS 2026: 100% della quota contributiva a carico della lavoratrice, fino
                a 3.000 € l’anno, in scadenza il 31 dicembre 2026. Non lo calcoliamo dal reddito
                annuo perché dipende dalla quota IVS in busta paga: verifica in busta paga o con
                il datore di lavoro.
              </p>
            ) : null}
            {result.anno === 2026 ? (
              <p className="text-xs mt-1 font-semibold">
                Scadenza domanda 2026: 31 dicembre 2026
                {result.giorniAllaScadenza2026 > 0
                  ? ` — restano ${result.giorniAllaScadenza2026} ${result.giorniAllaScadenza2026 === 1 ? 'giorno' : 'giorni'} da oggi.`
                  : result.giorniAllaScadenza2026 === 0
                    ? ' — oggi è l’ultimo giorno.'
                    : ` — termine superato da ${Math.abs(result.giorniAllaScadenza2026)} ${Math.abs(result.giorniAllaScadenza2026) === 1 ? 'giorno' : 'giorni'}: resta possibile solo la domanda entro il 31 gennaio 2027 se il requisito si è perfezionato a dicembre 2026.`}
              </p>
            ) : (
              <p className="text-xs mt-1 font-semibold">
                Per il 2027 non ci sono ancora date di domanda: servono approvazione definitiva,
                Gazzetta Ufficiale e circolare INPS.
              </p>
            )}
            {confronto ? (
              <p className="text-xs mt-1">
                Confronto con gli stessi dati nel {confrontoLabel}: ~{fmt(confronto.totale)} €
                {confronto.differenza !== 0
                  ? ` (${confronto.differenza > 0 ? '+' : '−'}${fmt(Math.abs(confronto.differenza))} € rispetto al ${result.anno})`
                  : ' (stesso totale)'}
                .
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
                textToCopy={`Bonus mamme ${result.anno}${result.annoInAttesaDiLegge ? ' (L. 242/2026, in vigore dal 1° gennaio 2027)' : ''} ~${fmt(result.totale)} € (${fmt(result.importoMensile)} € x ${result.mesiApplicati} mesi)`}
                label="Copia importo bonus mamme"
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
