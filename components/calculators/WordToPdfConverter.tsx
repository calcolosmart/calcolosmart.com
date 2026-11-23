'use client';

import React, { useState } from 'react';
import { createPdfFromText, downloadBlob } from '@/lib/calculations/pdf';
import { FileSpreadsheet, Download, Shield, RotateCcw } from 'lucide-react';

export function WordToPdfConverter() {
  const [docTitle, setDocTitle] = useState<string>('Documento di Testo');
  const [textContent, setTextContent] = useState<string>(
    'OGGETTO: Conversione documento da testo / Word a PDF standard.\n\nGentile Utente,\ncon questo strumento puoi convertire qualsiasi testo, preventivo, lettera formale o appunto in un documento PDF A4 impaginato e pronto per la stampa o l’invio via email.\n\nIl processo avviene interamente sul tuo dispositivo, garantendo la riservatezza e la conformità al GDPR.'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleConvert = async () => {
    try {
      setIsProcessing(true);
      const bytes = await createPdfFromText(docTitle, textContent);
      const blob = new Blob([bytes as any], { type: 'application/pdf' });
      downloadBlob(blob, `${docTitle.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'documento'}.pdf`);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (e) {
      alert('Errore durante la conversione in PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setDocTitle('Documento di Testo');
    setTextContent('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6 p-3 bg-emerald-50 border border-emerald-100 rounded-lg text-xs text-emerald-900">
        <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Elaborazione riservata nel tuo browser: i tuoi testi non vengono inviati su server terzi.</span>
      </div>

      <div className="space-y-5 mb-6">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Titolo dell&rsquo;Intestazione
          </label>
          <input
            type="text"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1.5">
            Corpo del Documento (Incolla da Word o digita)
          </label>
          <textarea
            rows={8}
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            placeholder="Incolla qui il contenuto del tuo documento..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <button
          type="button"
          disabled={isProcessing}
          onClick={handleConvert}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          {isProcessing ? 'Conversione in corso...' : 'Converti e Scarica PDF'}
        </button>

        {success && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg animate-in fade-in">
            File PDF scaricato correttamente sul tuo dispositivo!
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
