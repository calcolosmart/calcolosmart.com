'use client';

import React, { useState } from 'react';
import { Upload, Shield, RotateCcw, FileSearch } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

interface PdfMetadataInfo {
  fileName: string;
  title: string;
  author: string;
  pageCount: number;
}

export function PdfToWordConverter() {
  const [info, setInfo] = useState<PdfMetadataInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      setStatusMsg('');
      setInfo(null);

      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });

      setInfo({
        fileName: file.name,
        title: pdfDoc.getTitle() || 'Non specificato',
        author: pdfDoc.getAuthor() || 'Non specificato',
        pageCount: pdfDoc.getPageCount(),
      });
      setStatusMsg('Informazioni del PDF lette nel browser.');
    } catch {
      setStatusMsg('Impossibile leggere il file. Verifica che sia un PDF valido e non protetto.');
    } finally {
      setIsLoading(false);
      event.target.value = '';
    }
  };

  const handleReset = () => {
    setInfo(null);
    setStatusMsg('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-start gap-2 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
        <Shield className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <span>
          Il PDF selezionato viene letto nel browser. Questo strumento mostra solo
          alcuni metadati e il numero di pagine: non estrae il testo e non converte
          il documento in Word.
        </span>
      </div>

      <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-8 text-center bg-slate-50/60 transition-colors">
        <input
          type="file"
          accept="application/pdf,.pdf"
          id="pdf-info-input"
          onChange={handleFileUpload}
          className="sr-only"
        />
        <label htmlFor="pdf-info-input" className="cursor-pointer flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <span className="font-semibold text-slate-800 text-sm">
            Seleziona un file PDF
          </span>
          <span className="text-xs text-slate-500 mt-1">
            Legge nome file, titolo, autore e numero di pagine
          </span>
        </label>
      </div>

      {isLoading && (
        <p className="mt-4 text-sm text-slate-600" role="status">
          Lettura del documento in corso...
        </p>
      )}

      {statusMsg && !isLoading && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-lg" role="status">
          {statusMsg}
        </div>
      )}

      {info && (
        <section className="mt-5 p-5 bg-slate-50 border border-slate-200 rounded-xl" aria-label="Informazioni del PDF">
          <div className="flex items-center gap-2 mb-3">
            <FileSearch className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-slate-900 text-sm">Informazioni del documento</h3>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-slate-500">Nome file</dt>
              <dd className="font-semibold text-slate-800 break-all">{info.fileName}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Numero di pagine</dt>
              <dd className="font-semibold text-slate-800">{info.pageCount}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Titolo PDF</dt>
              <dd className="font-semibold text-slate-800 break-words">{info.title}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Autore PDF</dt>
              <dd className="font-semibold text-slate-800 break-words">{info.author}</dd>
            </div>
          </dl>
        </section>
      )}

      <div className="pt-4 border-t border-slate-100 flex justify-end mt-6">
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
