'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Settings, Check, X } from 'lucide-react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  decided: boolean;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
  decided: false,
};

export function CookieConsent() {
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Read stored consent asynchronously to avoid synchronous setState during effect mount
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem('calcolosmart_cookie_consent');
        if (stored) {
          setPreferences(JSON.parse(stored));
        } else {
          setIsVisible(true);
        }
      } catch {
        setIsVisible(true);
      }
    }, 0);

    const handleOpen = () => {
      setShowModal(true);
    };

    window.addEventListener('openCookieSettings', handleOpen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('openCookieSettings', handleOpen);
    };
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem('calcolosmart_cookie_consent', JSON.stringify(prefs));
    } catch {}
    setPreferences(prefs);
    setIsVisible(false);
    setShowModal(false);
  };

  const acceptAll = () => {
    savePreferences({
      essential: true,
      analytics: true,
      marketing: true,
      decided: true,
    });
  };

  const rejectNonEssential = () => {
    savePreferences({
      essential: true,
      analytics: false,
      marketing: false,
      decided: true,
    });
  };

  if (!isVisible && !showModal) return null;

  return (
    <>
      {/* Banner standard in basso */}
      {isVisible && !showModal && (
        <aside
          role="region"
          aria-label="Informativa sui Cookie"
          className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                  Rispettiamo la tua Privacy e i tuoi Dati
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Utilizziamo cookie tecnici essenziali per garantire il funzionamento dei calcolatori e, previo tuo consenso, cookie analitici anonimizzati per migliorare l&rsquo;esperienza di navigazione. Puoi accettare tutti i cookie, rifiutare quelli non essenziali o personalizzare le tue scelte. Per maggiori dettagli consulta la nostra{' '}
                <Link href="/cookie-policy/" className="text-blue-600 hover:underline">
                  Cookie Policy
                </Link>{' '}
                e la{' '}
                <Link href="/privacy-policy/" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors"
              >
                Rifiuta Non Essenziali
              </button>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5"
              >
                <Settings className="w-3.5 h-3.5" />
                Personalizza
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs"
              >
                Accetta Tutti
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Modal di personalizzazione */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-lg">
                  Preferenze di Tracciamento e Cookie
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-900">Cookie Tecnici Essenziali</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                    Sempre Attivi
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Necessari per consentire la navigazione del sito, la memorizzazione delle impostazioni dei calcolatori e il consenso privacy.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-900">Cookie Analitici Anonimizzati</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) =>
                        setPreferences({ ...preferences, analytics: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ci aiutano a comprendere in forma aggregata quali calcolatori sono più utilizzati per migliorarne le funzionalità.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-900">Cookie di Personalizzazione Pubblicitaria</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={(e) =>
                        setPreferences({ ...preferences, marketing: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Utilizzati per mostrare annunci pertinenti se abilitati. Al momento nessun cookie pubblicitario di terze parti è attivo.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Rifiuta Non Essenziali
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ ...preferences, decided: true })}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs"
              >
                Salva Preferenze
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
