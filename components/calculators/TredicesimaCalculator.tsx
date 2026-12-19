'use client';

import React, { useState } from 'react';
import { calcolaTredicesima } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, Landmark } from 'lucide-react';

const fmt = (n: number) =>
  n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function parseItalianNumber(value: string): number | null {
  const normalized = value.trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  if (normalized === '') return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function TredicesimaCalculator() {
  const [mode, setMode] = useState<'ral' | 'mensile'>('ral');
  const [amount, setAmount] = useState<string>('35000');
  const [mensilita, setMensilita] = useState<13 | 14>(13);
  const [mesiMaturati, setMesiMaturati] = useState<number>(12);

  const handleReset = () => {
    setMode('ral');
    setAmount('35000');
    setMensilita(13);
    setMesiMaturati(12);
  };

  const parsedAmount = parseItalianNumber(amount);
  let result: ReturnType<typeof calcolaTredicesima> | null = null;
  let errorMsg = '';
  if (parsedAmount === null) {
    errorMsg =
      mode === 'ral'
        ? 'Inserisci la RAL annua lorda: il campo vuoto non vale zero.'
        : 'Inserisci la retribuzione mensile lorda: il campo vuoto non vale zero.';
  } else {
    try {
      result = calcolaTredicesima(
        mode === 'ral'
          ? { ral: parsedAmount, mensilita, mesiMaturati }
          : { retribuzioneMensileLorda: parsedAmount, mesiMaturati },
      );
    } catch (err: any) {
      errorMsg = err.message;
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="sm:col-span-2">
          <span className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" id="tredicesima-mode-label">
            Partenza dal lordo
          </span>
          <div className="flex gap-2 mb-2" role="group" aria-labelledby="tredicesima-mode-label">
            <button
              type="button"
              aria-pressed={mode === 'ral'}
              onClick={() => { setMode('ral'); setAmount('35000'); }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                mode === 'ral' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Dalla RAL annua
            </button>
            <button
              type="button"
              aria-pressed={mode === 'mensile'}
              onClick={() => { setMode('mensile'); setAmount('2000'); }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                mode === 'mensile' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Dal mensile lordo
            </button>
          </div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="tredicesima-amount">
            {mode === 'ral' ? 'Retribuzione Annua Lorda (RAL)' : 'Retribuzione mensile lorda'}
          </label>
          <div className="relative">
            <input
              id="tredicesima-amount"
              type="text"
              inputMode="decimal"
              value={amount}
              aria-invalid={errorMsg !== ''}
              aria-describedby={errorMsg ? 'tredicesima-error' : undefined}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full text-xl font-bold px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="absolute right-3.5 top-2.5 text-slate-400 font-bold">€</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Valore di esempio: sostituiscilo con il tuo. Decimali con la virgola (es. 2.692,31).
          </span>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" id="tredicesima-mensilita-label">
            Mensilità del contratto
          </span>
          <div className="flex gap-2" role="group" aria-labelledby="tredicesima-mensilita-label">
            {([13, 14] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mensilita === m}
                disabled={mode === 'mensile'}
                onClick={() => setMensilita(m)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors disabled:opacity-40 ${
                  mensilita === m ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {m} mensilità
              </button>
            ))}
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            {mode === 'ral' ? 'La lorda è RAL / mensilità.' : 'Non serve partendo dal mensile.'}
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="tredicesima-mesi">
            Mesi maturati (dodicesimi)
          </label>
          <select
            id="tredicesima-mesi"
            value={mesiMaturati}
            onChange={(e) => setMesiMaturati(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                {m} {m === 1 ? 'mese' : 'mesi'} su 12
              </option>
            ))}
          </select>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            12 se hai lavorato tutto l’anno.
          </span>
        </div>
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg">
        Stima indicativa 2026: contributi INPS ipotizzati al 9,19% e IRPEF sulle mensilità aggiuntive
        (art. 23 DPR 600/1973) con scaglioni mensili e senza detrazioni. Le addizionali regionale e
        comunale non sono trattenute sulla tredicesima: si regolano con il conguaglio. Non è un cedolino.
      </div>

      {errorMsg ? (
        <div id="tredicesima-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : result ? (
        <div className="space-y-6" aria-live="polite">
          <div className="p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-emerald-800 tracking-wider">
                  Tredicesima netta stimata ({result.mesiMaturati}/12)
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold text-emerald-950 mt-1">
                  ~{fmt(result.tredicesimaNetta)} €
                </div>
                <p className="text-sm text-emerald-800 mt-2 font-medium">
                  Lorda: <strong>{fmt(result.tredicesimaLorda)} €</strong> · trattenute complessive{' '}
                  {result.aliquotaMedia.toLocaleString('it-IT', { minimumFractionDigits: 2 })}% della lorda
                </p>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <CopyButton textToCopy={`${fmt(result.tredicesimaNetta)} €`} label="Copia Tredicesima Netta" />
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-slate-500" />
              Scomposizione delle trattenute
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Tredicesima lorda</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.tredicesimaLorda)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Contributi INPS (9,19%)</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">-{fmt(result.contributiInps)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">Imponibile IRPEF</span>
                <span className="text-base font-bold text-slate-900 mt-0.5 block">{fmt(result.imponibileIrpef)} €</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 block">IRPEF senza detrazioni</span>
                <span className="text-base font-bold text-rose-700 mt-0.5 block">-{fmt(result.irpefTrattenuta)} €</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Il netto è più basso di una mensilità ordinaria perché sulla tredicesima non si applicano le
              detrazioni da lavoro dipendente e per familiari a carico.
            </p>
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
