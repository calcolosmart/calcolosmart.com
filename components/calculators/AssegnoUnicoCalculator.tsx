'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaAssegnoUnico } from '@/lib/calculations/italian-tax';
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
  sotto1: '0',
  da1a3: '0',
  da4a17: '2',
  da18a20: '0',
  disabilitaMedia: '0',
  disabilitaGrave: '0',
  disabilitaNonAuto: '0',
};

export function AssegnoUnicoCalculator() {
  const [fields, setFields] = useState(EXAMPLE);
  const [anno, setAnno] = useState<2026 | 2027>(2026);
  const [senzaIsee, setSenzaIsee] = useState(false);
  const [entrambiLavorano, setEntrambiLavorano] = useState(true);
  const [madreUnder21, setMadreUnder21] = useState(false);

  const set = (key: keyof typeof EXAMPLE) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setFields(EXAMPLE);
    setAnno(2026);
    setSenzaIsee(false);
    setEntrambiLavorano(true);
    setMadreUnder21(false);
  };

  const parsed = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, parseItalianNumber(v)]),
  ) as Record<keyof typeof EXAMPLE, number | null>;

  let result: ReturnType<typeof calcolaAssegnoUnico> | null = null;
  let errorMsg = '';
  const requiredKeys = (Object.keys(EXAMPLE) as (keyof typeof EXAMPLE)[]).filter(
    (k) => !(senzaIsee && k === 'isee'),
  );
  if (requiredKeys.some((k) => parsed[k] === null)) {
    errorMsg = 'Compila tutti i campi: un campo vuoto non vale zero. Per le voci non presenti inserisci 0.';
  } else {
    try {
      result = calcolaAssegnoUnico({
        anno,
        isee: senzaIsee ? null : (parsed.isee as number),
        figliSotto1Anno: parsed.sotto1 as number,
        figli1a3Anni: parsed.da1a3 as number,
        figli4a17Anni: parsed.da4a17 as number,
        figli18a20Anni: parsed.da18a20 as number,
        figliDisabilitaMedia: parsed.disabilitaMedia as number,
        figliDisabilitaGrave: parsed.disabilitaGrave as number,
        figliDisabilitaNonAutosufficienza: parsed.disabilitaNonAuto as number,
        entrambiGenitoriLavorano: entrambiLavorano,
        madreUnder21,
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
      <label className={labelCls} htmlFor={`assegno-${key}`}>
        {label}
      </label>
      <input
        id={`assegno-${key}`}
        type="text"
        inputMode="decimal"
        value={fields[key]}
        disabled={disabled}
        aria-invalid={errorMsg !== ''}
        aria-describedby={errorMsg ? 'assegno-error' : undefined}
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
  ) => (
    <div>
      <span className={labelCls} id={`${id}-label`}>
        {label}
      </span>
      <button
        type="button"
        aria-pressed={value}
        aria-labelledby={`${id}-label`}
        onClick={onClick}
        className={`w-full py-2.5 rounded-lg text-xs font-bold border transition-colors ${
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
        I valori precompilati sono l’esempio della guida (ISEE prestazioni familiari 12.942,71 €,
        2 figli minorenni, entrambi i genitori lavoratori): sostituiscili con i tuoi dati. Non hai
        l’ISEE?{' '}
        <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">
          Stimalo con il simulatore ISEE
        </Link>
        . Decimali con la virgola; per le voci non presenti lascia 0.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
        <div>
          <span className={labelCls} id="assegno-anno-label">
            Anno di riferimento
          </span>
          <div className="flex gap-2" role="group" aria-labelledby="assegno-anno-label">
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
                {a === 2026 ? '2026 ufficiale INPS' : '2027 stima +3,2%'}
              </button>
            ))}
          </div>
          <span className={hintCls}>
            Il 2027 è una stima sull’indice provvisorio: la tabella ufficiale INPS arriva a fine
            gennaio 2027.
          </span>
        </div>
        {field(
          'isee',
          'ISEE prestazioni familiari (€)',
          'Il valore per Assegno unico, non l’ISEE ordinario',
          senzaIsee,
        )}
        {toggle(
          'assegno-senza-isee',
          'ISEE valido',
          senzaIsee,
          () => setSenzaIsee((v) => !v),
          'Senza ISEE: importi minimi',
          'Con ISEE valido',
          'Senza ISEE valido spettano gli importi minimi',
        )}
        {field('sotto1', 'Figli sotto 1 anno', 'Maggiorazione +50% a qualsiasi ISEE')}
        {field('da1a3', 'Figli da 1 a 3 anni', '+50% solo con 3 o più figli e ISEE entro la soglia massima')}
        {field('da4a17', 'Figli da 4 a 17 anni')}
        {field('da18a20', 'Figli da 18 a 20 anni', 'Solo con i requisiti di studio, lavoro o servizio civile')}
        {field('disabilitaMedia', 'Figli minorenni, disabilità media', 'Già conteggiati nelle fasce di età sopra')}
        {field('disabilitaGrave', 'Figli minorenni, disabilità grave', 'Già conteggiati nelle fasce di età sopra')}
        {field('disabilitaNonAuto', 'Figli minorenni, non autosufficienza', 'Già conteggiati nelle fasce di età sopra')}
        {toggle(
          'assegno-entrambi-lavorano',
          'Entrambi i genitori con reddito da lavoro',
          entrambiLavorano,
          () => setEntrambiLavorano((v) => !v),
          'Sì: maggiorazione per figlio minorenne',
          'No',
        )}
        {toggle(
          'assegno-madre-under21',
          'Madre con meno di 21 anni',
          madreUnder21,
          () => setMadreUnder21((v) => !v),
          'Sì: maggiorazione per figlio minorenne',
          'No',
        )}
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Simulazione non ufficiale: importi 2026 dalla tabella INPS (circolare n. 7 del 30 gennaio
          2026, Allegato 1); importi 2027 stimati con l’indice provvisorio +3,2% in attesa della
          circolare INPS. Non è una determinazione INPS: requisiti 18-20 anni, ripartizione tra
          genitori separati e decorrenze vanno verificati sul portale INPS o con un patronato.
        </span>
      </div>

      {errorMsg ? (
        <div id="assegno-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-4" aria-live="polite">
          <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
            <span className="text-xs uppercase font-bold tracking-wider">
              Assegno unico mensile stimato {result.anno}
              {result.anno === 2027 ? ' (stima)' : ''}
            </span>
            <div className="text-4xl font-extrabold mt-1">~{fmt(result.totaleMensile)} €</div>
            <p className="text-xs mt-2">
              {result.senzaIsee
                ? 'Calcolato sugli importi minimi, come senza ISEE valido.'
                : `Fascia ISEE applicata: importo per figlio minorenne ${fmt(result.importiFascia.minorenne)} €.`}{' '}
              Annuo indicativo: {fmt(result.totaleMensile * 12)} €.
            </p>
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
                textToCopy={`Assegno unico ${result.anno}${result.anno === 2027 ? ' (stima)' : ''} ~${fmt(result.totaleMensile)} € al mese`}
                label="Copia importo assegno unico"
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
