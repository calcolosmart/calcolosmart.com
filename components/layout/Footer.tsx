'use client';

import React from 'react';
import Link from 'next/link';
import { Calculator, Heart, Shield, Lock, ExternalLink } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { TOOLS } from '@/data/tools';

export function Footer() {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);

  const triggerCookieSettings = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('openCookieSettings'));
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Calculator className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Calcolo<span className="text-blue-400">Smart</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 pr-6">
              CalcoloSmart.com è un sito indipendente in lingua italiana con calcolatori, convertitori e strumenti PDF gratuiti. Le guide descrivono i metodi utilizzati e le principali limitazioni; per decisioni fiscali o finanziarie è opportuno verificare i parametri aggiornati presso le fonti ufficiali.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Gli strumenti PDF elaborano i file nel browser; consulta le informative per i dettagli sui dati tecnici e analitici.</span>
            </div>
          </div>

          {/* Categorie Col */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Categorie
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${cat.slug}/`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/calcolatori/"
                  className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1"
                >
                  Tutti i calcolatori →
                </Link>
              </li>
            </ul>
          </div>

          {/* Strumenti Più Usati */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              I Più Utilizzati
            </h4>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="hover:text-white transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informazioni Legali e Trasparenza */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Informazioni e Note
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/chi-siamo/" className="hover:text-white transition-colors">
                  Chi Siamo
                </Link>
              </li>
              <li>
                <Link href="/contatti/" className="hover:text-white transition-colors">
                  Contatti e Assistenza
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy (GDPR)
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy/" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/termini-e-condizioni/" className="hover:text-white transition-colors">
                  Termini e Condizioni
                </Link>
              </li>
              <li>
                <Link href="/disclaimer/" className="hover:text-white transition-colors">
                  Disclaimer e Fonti Ufficiali
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={triggerCookieSettings}
                  className="text-xs text-slate-400 hover:text-blue-400 underline transition-colors inline-flex items-center gap-1"
                >
                  <Lock className="w-3 h-3" />
                  Gestisci preferenze cookie
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-300">DJK Grafica S.r.l.</strong>
          {' '}— P. IVA IT01101190575 — Via Salaria 256, 00015 Monterotondo (RM), Italia.
          <span className="block mt-1">Gestore di CalcoloSmart.com.</span>
        </div>

        {/* Disclaimer sintetico in calce */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
          <p className="mb-3">
            <strong>Avvertenza Legale e Fiscale:</strong> I calcolatori, le formule e i risultati forniti da CalcoloSmart.com hanno scopo puramente informativo ed educativo. I risultati fiscali e finanziari (tra cui bollo auto, stipendio netto, TFR, ISEE e mutuo) sono stime basate sulle ipotesi e sui parametri descritti nelle singole pagine. Norme e tariffe possono cambiare: verifica sempre le fonti ufficiali e non utilizzare le simulazioni come conteggi o comunicazioni degli enti competenti.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-slate-400">
            <div>
              &copy; {new Date().getFullYear()} CalcoloSmart.com — Tutti i diritti riservati.
            </div>
            <div className="flex items-center gap-4">
              <Link href="/blog/" className="hover:text-white transition-colors">
                Blog e Guide
              </Link>
              <span>•</span>
              <Link href="/disclaimer/" className="hover:text-white transition-colors">
                Disclaimer
              </Link>
              <span>•</span>
              <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
