'use client';

import React, { useState } from 'react';
import { createPdfFromText, getPdfInfo, downloadBlob } from '@/lib/calculations/pdf';
import { FileCheck, Download, Upload, Shield, RotateCcw } from 'lucide-react';

export function PdfConverter() {
  const [docTitle, setDocTitle] = useState<string>('Documento di Testo');
  const [docBody, setDocBody] = useState<string>(
    'Inserisci qui il testo da impaginare in un semplice documento PDF A4. Il contenuto viene elaborato nel browser.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // Per ispezione PDF
  const [inspectedInfo, setInspectedInfo] = useState<{ name: string; size: number; pageCount: number } | null>(null);

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      setStatusMsg('');
      const bytes = await createPdfFromText(docTitle, docBody);
      const blob = new Blob([bytes as any], { type: 'application/pdf' });
      downloadBlob(blob, `${docTitle.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'documento'}.pdf`);
      setStatusMsg('Documento PDF generato e scaricato con successo!');
    } catch (err: any) {
      setStatusMsg(`Errore: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const arrayBuffer = await file.arrayBuffer();
      const info = await getPdfInfo(arrayBuffer, file.name);
      setInspectedInfo({
        name: info.name,
        size: Math.round(info.size / 1024),
        pageCount: info.pageCount,
      });
    } catch (err: any) {
      setStatusMsg(`Errore durante la lettura del PDF: ${err.message}`);
    }
  };

  const handleReset = () => {
    setDocTitle('Documento di Testo');
    setDocBody('');
    setStatusMsg('');
    setInspectedInfo(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
        <Shield className="w-4 h-4 text-blue-600 shrink-0" />
        <span>Crea un PDF A4 da testo semplice oppure leggi nome, dimensione e numero di pagine di un PDF esistente.</span>
      </div>

      <div className="space-y-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="pdfconverter-titolo-del-documento-pdf-1">
            Titolo del Documento PDF
          </label>
          <input id="pdfconverter-titolo-del-documento-pdf-1" aria-label="Titolo del Documento PDF"
            type="text"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5" htmlFor="pdfconverter-testo-e-paragrafi-del-documento-2">
            Testo e Paragrafi del Documento
          </label>
          <textarea id="pdfconverter-testo-e-paragrafi-del-documento-2" aria-label="Testo e Paragrafi del Documento"
            rows={6}
            value={docBody}
            onChange={(e) => setDocBody(e.target.value)}
            placeholder="Scrivi o incolla qui il testo da convertire in documento PDF..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerate}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            {isGenerating ? 'Generazione in corso...' : 'Genera e Scarica PDF'}
          </button>

          {/* Ispezione file PDF opzionale */}
          <div className="relative">
            <input
              type="file"
              accept=".pdf"
              id="inspect-pdf"
              onChange={handleFileUpload}
              className="sr-only"
            />
            <label
              htmlFor="inspect-pdf"
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors"
            >
              <Upload className="w-4 h-4 text-slate-500" />
              Ispeziona un PDF esistente
            </label>
          </div>
        </div>

        {statusMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg">
            {statusMsg}
          </div>
        )}

        {inspectedInfo && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <span className="font-semibold text-slate-800 block">Informazioni PDF Ispezionato:</span>
            <div>Nome: <strong>{inspectedInfo.name}</strong></div>
            <div>Numero Pagine Totali: <strong>{inspectedInfo.pageCount}</strong></div>
            <div>Dimensione: <strong>{inspectedInfo.size} KB</strong></div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-slate-100 flex justify-end">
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
