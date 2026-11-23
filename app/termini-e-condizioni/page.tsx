import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Termini e Condizioni d’Uso del Servizio | CalcoloSmart',
  description:
    'Condizioni generali di utilizzo dei servizi, calcolatori e contenuti digitali offerti da CalcoloSmart.com.',
  alternates: {
    canonical: 'https://calcolosmart.com/termini-e-condizioni/',
  },
};

export default function TermsPage() {
  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Termini e Condizioni', url: '/termini-e-condizioni/' }]} />

      <header className="my-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Termini e Condizioni di Utilizzo
        </h1>
        <p className="text-xs text-slate-500">
          Data di efficacia: 23 Novembre 2026 &bull; Si invita l&rsquo;utente a leggere attentamente i seguenti termini prima di utilizzare i nostri servizi online.
        </p>
      </header>

      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">1. Oggetto e Ambito di Applicazione</h2>
          <p>
            I presenti Termini e Condizioni disciplinano l’accesso e l’utilizzo del sito web <strong>https://calcolosmart.com</strong> e dei relativi calcolatori, convertitori, strumenti PDF e contenuti editoriali, forniti a titolo gratuito. Il sito è gestito da <strong>DJK Grafica S.r.l.</strong>, P. IVA <strong>IT01101190575</strong>, Via Salaria 256, 00015 Monterotondo (RM), Italia.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">2. Natura Informativa dei Servizi</h2>
          <p>
            Tutti i contenuti, le formule, gli algoritmi e i risultati numerici generati dai calcolatori di CalcoloSmart.com hanno carattere meramente orientativo ed educativo. In nessun caso i risultati devono essere considerati pareri professionali, legali, tributari, contabili o finanziari. Per decisioni rilevanti si raccomanda di consultare professionisti abilitati o fonti ufficiali della Pubblica Amministrazione.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">3. Proprietà Intellettuale e Marchi</h2>
          <p>
            I testi editoriali, il codice sorgente, l&rsquo;architettura informatica, il logo e il design visivo di CalcoloSmart.com sono protetti dalla normativa vigente in materia di diritto d&rsquo;autore (Legge 22 aprile 1941 n. 633 e successive modifiche) e proprietà intellettuale. È vietata la riproduzione sistematica o lo scraping automatizzato non autorizzato per fini commerciali.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">4. Limitazione di Responsabilità</h2>
          <p>
            CalcoloSmart compie ogni ragionevole sforzo per assicurare l&rsquo;accuratezza dei calcoli e la disponibilità continua del portale. Tuttavia, il sito non garantisce che i servizi siano esenti da interruzioni tecniche o errori e declina qualsiasi responsabilità per danni diretti, indiretti o consequenziali derivanti dall&rsquo;utilizzo o dal mancato utilizzo dei risultati ottenuti.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">5. Modifiche ai Termini</h2>
          <p>
            Ci riserviamo il diritto di aggiornare i presenti termini in qualsiasi momento per adeguarli a novità legislative o miglioramenti tecnici. L&rsquo;uso continuativo del sito costituisce accettazione tacita dei termini modificati.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">6. Contatti</h2>
          <p>
            Per richieste relative all’utilizzo del sito è possibile scrivere a{' '}
            <a href="mailto:info@calcolosmart.com" className="text-blue-600 hover:underline">info@calcolosmart.com</a>.
            Il gestore del sito è DJK Grafica S.r.l., P. IVA IT01101190575, Via Salaria 256, 00015 Monterotondo (RM), Italia. Per le richieste sulla protezione dei dati consulta la Privacy Policy o scrivi a privacy@calcolosmart.com.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">7. Legge Applicabile e Giurisdizione</h2>
          <p>
            I presenti Termini sono regolati dalla legge italiana. Per qualsiasi controversia inerente l&rsquo;interpretazione o esecuzione dei presenti termini sarà competente in via esclusiva il Foro designato dalla legge italiana.
          </p>
        </section>
      </div>
    </div>
  );
}
