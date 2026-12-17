'use client';

import React, { useState } from 'react';
import { splitPdfPages, getPdfInfo, downloadBlob } from '@/lib/calculations/pdf';
import { Scissors, Upload, Download, Shield, RotateCcw } from 'lucide-react';

export function PdfSplitConverter() {
  const [file, setFile] = useState<{ name: string; buffer: ArrayBuffer; totalPages: number } | null>(null);
  const [pageRange, setPageRange] = useState<string>('1');
  const [isSplitting, setIsSplitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files?.[0];
    if (!uploaded) return;

    try {
      setErrorMsg('');
      const buffer = await uploaded.arrayBuffer();
      const info = await getPdfInfo(buffer, uploaded.name);
      setFile({
        name: uploaded.name,
        buffer,
        totalPages: info.pageCount,
      });
      setPageRange(`1-${Math.min(info.pageCount, 3)}`);
    } catch (err: any) {
      setErrorMsg(`Errore nella lettura del PDF: ${err.message}`);
    }
  };

  const parsePageNumbers = (str: string, maxPages: number): number[] => {
    const pages = new Set<number>();
    const parts = str.split(',').map((p) => p.trim());

    for (const part of parts) {
      if (part.includes('-')) {
        const [startStr, endStr] = part.split('-').map((s) => s.trim());
        const start = parseInt(startStr, 10);
        const end = parseInt(endStr, 10);
        if (!isNaN(start) && !isNaN(end)) {
          for (let p = Math.max(1, start); p <= Math.min(maxPages, end); p++) {
            pages.add(p);
          }
        }
      } else {
        const p = parseInt(part, 10);
        if (!isNaN(p) && p >= 1 && p <= maxPages) {
          pages.add(p);
        }
      }
    }

    return Array.from(pages).sort((a, b) => a - b);
  };

  const handleSplit = async () => {
    if (!file) {
      setErrorMsg('Carica prima un file PDF da dividere.');
      return;
    }

    const pagesToExtract = parsePageNumbers(pageRange, file.totalPages);
    if (pagesToExtract.length === 0) {
      setErrorMsg(`Inserisci un intervallo valido tra 1 e ${file.totalPages}.`);
      return;
    }

    try {
      setIsSplitting(true);
      setErrorMsg('');
      const splitBytes = await splitPdfPages(file.buffer, pagesToExtract);
      const blob = new Blob([splitBytes as any], { type: 'application/pdf' });
      downloadBlob(blob, `estratto_${file.name}`);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setErrorMsg(`Errore durante l'estrazione: ${err.message}`);
    } finally {
      setIsSplitting(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPageRange('1');
    setErrorMsg('');
    setSuccess(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
        <Shield className="w-4 h-4 text-blue-600 shrink-0" />
        <span>Divisione locale nel tuo browser: nessun file viene trasferito a server esterni.</span>
      </div>

      {!file ? (
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-8 text-center bg-slate-50/60 transition-colors">
          <input
            type="file"
            accept=".pdf"
            id="split-pdf-input"
            onChange={handleFileUpload}
            className="sr-only"
          />
          <label htmlFor="split-pdf-input" className="cursor-pointer flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Upload className="w-6 h-6" />
            </div>
            <span className="font-semibold text-slate-800 text-sm">
              Carica il file PDF da dividere o separare
            </span>
            <span className="text-xs text-slate-500 mt-1">Seleziona un singolo file PDF</span>
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
            <div>
              <div className="font-semibold text-slate-800 text-sm">{file.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">
                Pagine totali nel documento: <strong>{file.totalPages}</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFile(null)}
              className="text-xs text-blue-600 hover:underline font-medium"
            >
              Cambia file
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="pdfsplitconverter-pagine-o-intervalli-da-estrarre-es-1-3-5-8-1">
              Pagine o Intervalli da Estrarre (es. 1, 3, 5-8)
            </label>
            <input id="pdfsplitconverter-pagine-o-intervalli-da-estrarre-es-1-3-5-8-1" aria-label="Pagine o Intervalli da Estrarre (es. 1, 3, 5-8)"
              type="text"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              placeholder={`Es. 1-${Math.min(file.totalPages, 3)}`}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">
              Usa la virgola per pagine singole e il trattino per intervalli (tra 1 e {file.totalPages}).
            </span>
          </div>

          <button
            type="button"
            disabled={isSplitting}
            onClick={handleSplit}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            {isSplitting ? 'Estrazione in corso...' : 'Estrai e Scarica Pagine Selezionate'}
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg mt-4">
          {errorMsg}
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg mt-4 animate-in fade-in">
          Pagine estratte e scaricate con successo in un nuovo file PDF!
        </div>
      )}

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
