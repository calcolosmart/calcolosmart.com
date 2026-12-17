'use client';

import React, { useState, useMemo } from 'react';
import { generaCodiceFiscale } from '@/lib/calculations/italian-tax';
import { COMUNI_PRINCIPALI } from '@/data/comuni-italiani';
import { CopyButton } from '@/components/tools/CopyButton';
import { IdCard, RotateCcw, ShieldAlert } from 'lucide-react';

export function CodiceFiscaleGenerator() {
  const [nome, setNome] = useState<string>('Mario');
  const [cognome, setCognome] = useState<string>('Rossi');
  const [dataNascita, setDataNascita] = useState<string>('1985-05-15');
  const [sesso, setSesso] = useState<'M' | 'F'>('M');
  const [comuneSearch, setComuneSearch] = useState<string>('Roma');
  const [codiceComune, setCodiceComune] = useState<string>('H501');

  const filteredComuni = useMemo(() => {
    const q = comuneSearch.toLowerCase().trim();
    if (!q) return COMUNI_PRINCIPALI.slice(0, 10);
    return COMUNI_PRINCIPALI.filter(
      (c) => c.nome.toLowerCase().includes(q) || c.provincia.toLowerCase().includes(q)
    ).slice(0, 15);
  }, [comuneSearch]);

  const handleSelectComune = (nomeComune: string, codice: string) => {
    setComuneSearch(nomeComune);
    setCodiceComune(codice);
  };

  const handleReset = () => {
    setNome('Mario');
    setCognome('Rossi');
    setDataNascita('1985-05-15');
    setSesso('M');
    setComuneSearch('Roma');
    setCodiceComune('H501');
  };

  let cfResult: any = null;
  let errorMsg = '';
  try {
    cfResult = generaCodiceFiscale({
      nome,
      cognome,
      dataNascita,
      sesso,
      codiceComune,
    });
  } catch (err: any) {
    errorMsg = err.message;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="codicefiscalegenerator-cognome-1">
            Cognome
          </label>
          <input id="codicefiscalegenerator-cognome-1" aria-label="Cognome"
            type="text"
            value={cognome}
            onChange={(e) => setCognome(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="codicefiscalegenerator-nome-2">
            Nome
          </label>
          <input id="codicefiscalegenerator-nome-2" aria-label="Nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Sesso Anagrafico
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSesso('M')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                sesso === 'M'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Maschio (M)
            </button>
            <button
              type="button"
              onClick={() => setSesso('F')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold border transition-colors ${
                sesso === 'F'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Femmina (F)
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="codicefiscalegenerator-data-di-nascita-3">
            Data di Nascita
          </label>
          <input id="codicefiscalegenerator-data-di-nascita-3" aria-label="Data di Nascita"
            type="date"
            value={dataNascita}
            onChange={(e) => setDataNascita(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="relative">
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="codicefiscalegenerator-comune-di-nascita-4">
            Comune di Nascita
          </label>
          <input id="codicefiscalegenerator-comune-di-nascita-4" aria-label="Comune di Nascita"
            type="text"
            value={comuneSearch}
            onChange={(e) => {
              setComuneSearch(e.target.value);
              setCodiceComune('');
            }}
            placeholder="Cerca comune (es. Milano, Napoli)..."
            className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
          {filteredComuni.length > 0 && comuneSearch && !codiceComune && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-40 overflow-y-auto z-20 text-xs">
              {filteredComuni.map((c) => (
                <button
                  key={c.codiceCatastale}
                  type="button"
                  onClick={() => handleSelectComune(c.nome, c.codiceCatastale)}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50 flex justify-between items-center"
                >
                  <span className="font-medium text-slate-800">{c.nome} ({c.provincia})</span>
                  <span className="font-mono text-slate-400">{c.codiceCatastale}</span>
                </button>
              ))}
            </div>
          )}
          {comuneSearch.trim() && !codiceComune && filteredComuni.length === 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-amber-200 rounded-lg shadow-lg z-20 p-3 text-xs text-amber-900">
              Nessun comune presente nell’elenco attuale. Non selezionare un comune diverso: usa il servizio dell’Agenzia delle Entrate per verificare il codice corretto.
            </div>
          )}
        </div>
      </div>

      <div className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
        L’elenco disponibile comprende {COMUNI_PRINCIPALI.length} comuni selezionati e non copre tutti i comuni italiani o i luoghi di nascita esteri. Seleziona un comune dai suggerimenti prima di generare il codice. Il risultato è un codice standard teorico: non verifica l’iscrizione all’Anagrafe Tributaria e non determina eventuali omocodie.
      </div>

      {errorMsg ? (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">
          {errorMsg}
        </div>
      ) : cfResult ? (
        <div className="space-y-4">
          <div className="p-6 bg-blue-50/80 border border-blue-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-blue-700 tracking-wider">
                  Codice fiscale standard teorico
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-widest text-blue-950 font-mono mt-1">
                  {cfResult.codiceFiscale}
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-slate-600 mt-2 font-mono">
                  <span>Cognome: <strong>{cfResult.dettagli.cognomeCodice}</strong></span>
                  <span>Nome: <strong>{cfResult.dettagli.nomeCodice}</strong></span>
                  <span>Anno/Mese/Giorno: <strong>{cfResult.dettagli.annoMeseGiorno}</strong></span>
                  <span>Comune: <strong>{cfResult.dettagli.codiceComune}</strong></span>
                  <span>CIN: <strong>{cfResult.dettagli.carattereControllo}</strong></span>
                </div>
              </div>
              <CopyButton textToCopy={cfResult.codiceFiscale} label="Copia Codice" />
            </div>
          </div>

          <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{cfResult.disclaimer}</span>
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
