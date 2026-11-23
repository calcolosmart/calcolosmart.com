'use client';

import React, { useState } from 'react';
import { compressPdf, downloadBlob } from '@/lib/calculations/pdf';
import { Minimize2, Upload, Download, Shield, RotateCcw } from 'lucide-react';

export function PdfCompressConverter() {
  const [file, setFile] = useState<{ name: string; buffer: ArrayBuffer; sizeKB: number } | null>(null);
  const [compressionResult, setCompressionResult] = useState<{
    compressedBytes: Uint8Array;
    originalKB: number;
    newKB: number;
    savedPercent: number;
  } | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files?.[0];
    if (!uploaded) return;

    try {
      setErrorMsg('');
      setCompressionResult(null);
      const buffer = await uploaded.arrayBuffer();
      setFile({
        name: uploaded.name,
        buffer,
        sizeKB: Math.round(uploaded.size / 1024),
      });
    } catch (err: any) {
      setErrorMsg(`Errore nel caricamento: ${err.message}`);
    }
  };

  const handleCompress = async () => {
    if (!file) return;

    try {
      setIsCompressing(true);
      setErrorMsg('');
      const res = await compressPdf(file.buffer);
      setCompressionResult({
        compressedBytes: res.compressedBytes,
        originalKB: Math.round(res.originalSize / 1024),
        newKB: Math.round(res.newSize / 1024),
        savedPercent: res.savedPercent,
      });
    } catch (err: any) {
      setErrorMsg(`Errore durante l'ottimizzazione: ${err.message}`);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDownload = () => {
    if (!compressionResult || !file) return;
    const blob = new Blob([compressionResult.compressedBytes as any], { type: 'application/pdf' });
    downloadBlob(blob, `ottimizzato_${file.name}`);
  };

  const handleReset = () => {
    setFile(null);
    setCompressionResult(null);
    setErrorMsg('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
        <Shield className="w-4 h-4 text-blue-600 shrink-0" />
        <span>Compressione protetta: il file viene compresso direttamente nella RAM del tuo browser senza invii al cloud.</span>
      </div>

      {!file ? (
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-8 text-center bg-slate-50/60 transition-colors">
          <input
            type="file"
            accept=".pdf"
            id="compress-pdf-input"
            onChange={handleFileUpload}
            className="sr-only"
          />
          <label htmlFor="compress-pdf-input" className="cursor-pointer flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Upload className="w-6 h-6" />
            </div>
            <span className="font-semibold text-slate-800 text-sm">
              Carica il file PDF pesante da ottimizzare
            </span>
            <span className="text-xs text-slate-500 mt-1">Nessun limite di dimensione</span>
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
            <div>
              <div className="font-semibold text-slate-800 text-sm">{file.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">
                Dimensione originale: <strong>{file.sizeKB} KB</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setCompressionResult(null);
              }}
              className="text-xs text-blue-600 hover:underline font-medium"
            >
              Cambia file
            </button>
          </div>

          {!compressionResult ? (
            <button
              type="button"
              disabled={isCompressing}
              onClick={handleCompress}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <Minimize2 className="w-4 h-4" />
              {isCompressing ? 'Compressione in corso...' : 'Comprimi ed Ottimizza PDF'}
            </button>
          ) : (
            <div className="p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-bold text-emerald-800 tracking-wider">
                    Compressione Completata!
                  </span>
                  <div className="text-3xl font-extrabold text-emerald-950 mt-1">
                    {compressionResult.newKB} KB{' '}
                    <span className="text-sm font-semibold text-emerald-700">
                      (era {compressionResult.originalKB} KB)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Spazio risparmiato: <strong>{compressionResult.savedPercent}%</strong> del peso originale.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Scarica PDF Ottimizzato
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg mt-4">
          {errorMsg}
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
