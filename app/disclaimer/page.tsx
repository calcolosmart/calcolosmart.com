import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { AlertCircle, Landmark, ExternalLink, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer Legale, Fiscale e Fonti Ufficiali | CalcoloSmart',
  description:
    'Dichiarazione di non responsabilità legale e fonti ufficiali di riferimento per i calcoli tributari, fiscali e finanziari di CalcoloSmart.com.',
  alternates: {
    canonical: 'https://calcolosmart.com/disclaimer/',
  },
};

export default function DisclaimerPage() {
  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Disclaimer e Fonti Ufficiali', url: '/disclaimer/' }]} />

      <header className="my-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Disclaimer Legale e Fonti Ufficiali
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Trasparenza, accuratezza delle fonti e limiti di responsabilità dei calcolatori online di CalcoloSmart.com.
        </p>
      </header>

      <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="bg-amber-50/80 p-6 rounded-2xl border border-amber-200">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-amber-950 mb-1">
                Avvertenza Generale sui Calcoli Fiscali e Finanziari
              </h2>
              <p className="text-xs text-amber-900 leading-relaxed">
                CalcoloSmart.com è un portale indipendente di strumenti e calcolatori ad accesso libero e <strong>non rappresenta in alcun modo un servizio ufficiale del Governo Italiano o della Pubblica Amministrazione</strong>. I risultati ottenuti (inclusi calcoli di codice fiscale, bollo auto, stipendio netto, TFR, simulazione ISEE e rata mutuo) sono stime basate su formule ordinarie e non hanno valore legale vincolante né costituiscono certificazione ufficiale.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Fonti Ufficiali di Riferimento per l&rsquo;Italia
          </h2>
          <p>
            Le seguenti istituzioni sono fonti utili da consultare per verificare le materie trattate. La loro citazione non significa che ogni calcolatore sia certificato, aggiornato in tempo reale o validato dall’ente indicato:
          </p>

          <ul className="space-y-3 pt-2">
            <li className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <Landmark className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block">Agenzia delle Entrate</strong>
                <span className="text-xs text-slate-600">
                  Per le aliquote IVA (D.P.R. 633/1972), l’algoritmo ministeriale del Codice Fiscale (D.M. 23/12/1976) e gli scaglioni IRPEF aggiornati dalla Riforma Fiscale (D.Lgs. 216/2023).
                </span>
              </div>
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <Landmark className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block">INPS (Istituto Nazionale Previdenza Sociale)</strong>
                <span className="text-xs text-slate-600">
                  Per le aliquote contributive IVS a carico del lavoratore dipendente e i criteri della DSU per l’ISEE ordinario (D.P.C.M. 159/2013).
                </span>
              </div>
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <Landmark className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block">ACI (Automobile Club d’Italia) e Portali Regionali</strong>
                <span className="text-xs text-slate-600">
                  Per le tariffe base e regionali della tassa automobilistica e le fasce di potenza per il Superbollo erariale (D.L. 201/2011).
                </span>
              </div>
            </li>

            <li className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <Landmark className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block">Banca Centrale Europea (BCE)</strong>
                <span className="text-xs text-slate-600">
                  Per consultare i tassi di cambio ufficiali di riferimento. Il convertitore valuta attualmente presente su CalcoloSmart usa valori statici di esempio e non scarica le quotazioni BCE.
                </span>
              </div>
            </li>
          </ul>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            Esclusioni Specifiche per Settore
          </h2>
          <div className="space-y-3 text-xs text-slate-600">
            <p>
              <strong>Omocodia Codice Fiscale:</strong> Il generatore calcola il codice secondo la regola standard. In caso di individui con dati anagrafici identici, l’Agenzia delle Entrate attribuisce un codice speciale con caratteri sostitutivi che solo l’anagrafe tributaria ufficiale può certificare.
            </p>
            <p>
              <strong>Mutui e Finanziamenti:</strong> La rata calcolata riflette il piano ad ammortamento alla francese a tasso fisso sul capitale. Il costo totale effettivo (TAEG) include spese di istruttoria, perizia e assicurazioni che variano per ogni singolo istituto bancario.
            </p>
            <p>
              <strong>Strumenti PDF:</strong> La manipolazione dei file PDF dipende dalle specifiche del documento originale (font incorporati, protezioni DRM, qualità delle scansioni).
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
