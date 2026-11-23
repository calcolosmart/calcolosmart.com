'use client';

import React, { useState } from 'react';
import { mergePdfFiles, downloadBlob } from '@/lib/calculations/pdf';
import { Layers, Upload, Download, Trash2, ArrowUp, ArrowDown, Shield, RotateCcw } from 'lucide-react';

interface UploadedPdf {
  id: string;
  name: string;
  size: number;
  buffer: ArrayBuffer;
}

export function PdfMergeConverter() {
  const [files, setFiles] = useState<UploadedPdf[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected || selected.length === 0) return;

    setErrorMsg('');
    const newFiles: UploadedPdf[] = [];

    for (let i = 0; i < selected.length; i++) {
      const file = selected[i];
      if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
        setErrorMsg('Carica esclusivamente file in formato PDF.');
        continue;
      }
      const buffer = await file.arrayBuffer();
      newFiles.push({
        id: `${file.name}-${Date.now()}-${i}`,
        name: file.name,
        size: Math.round(file.size / 1024),
        buffer,
      });
    }

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const copy = [...files];
    const item = copy.splice(index, 1)[0];
    copy.splice(index - 1, 0, item);
    setFiles(copy);
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    const copy = [...files];
    const item = copy.splice(index, 1)[0];
    copy.splice(index + 1, 0, item);
    setFiles(copy);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setErrorMsg('Carica almeno due file PDF da unire.');
      return;
    }

    try {
      setIsMerging(true);
      setErrorMsg('');
      const buffers = files.map((f) => f.buffer);
      const mergedBytes = await mergePdfFiles(buffers);
      const blob = new Blob([mergedBytes as any], { type: 'application/pdf' });
      downloadBlob(blob, 'documento_unito_calcolosmart.pdf');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setErrorMsg(`Errore durante l'unione: ${err.message}`);
    } finally {
      setIsMerging(false);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setErrorMsg('');
    setSuccess(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
        <Shield className="w-4 h-4 text-blue-600 shrink-0" />
        <span>Massima sicurezza: i tuoi file PDF vengono uniti in locale nella memoria del tuo browser senza alcun invio al cloud.</span>
      </div>

      {/* Upload Box */}
      <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-8 text-center bg-slate-50/60 transition-colors mb-6">
        <input
          type="file"
          accept=".pdf"
          multiple
          id="merge-pdf-input"
          onChange={handleFileChange}
          className="sr-only"
        />
        <label htmlFor="merge-pdf-input" className="cursor-pointer flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <span className="font-semibold text-slate-800 text-sm">
            Seleziona più file PDF o trascinali qui
          </span>
          <span className="text-xs text-slate-500 mt-1">Puoi selezionare più file contemporaneamente</span>
        </label>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg mb-4">
          {errorMsg}
        </div>
      )}

      {/* Lista Documenti Caricati con ordinamento */}
      {files.length > 0 && (
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Sequenza dei file PDF ({files.length} documenti caricati)</span>
            <span>Usa le frecce per riordinare</span>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
            {files.map((file, idx) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="font-medium text-slate-800 text-sm line-clamp-1">
                      {file.name}
                    </div>
                    <div className="text-xs text-slate-400">{file.size} KB</div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    title="Sposta su"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(idx)}
                    disabled={idx === files.length - 1}
                    className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    title="Sposta giù"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 ml-2"
                    title="Rimuovi file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={isMerging}
            onClick={handleMerge}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2 mt-4"
          >
            <Download className="w-4 h-4" />
            {isMerging ? 'Unione in corso...' : 'Unisci e Scarica PDF Unificato'}
          </button>
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg animate-in fade-in">
          File PDF unito scaricato con successo!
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
