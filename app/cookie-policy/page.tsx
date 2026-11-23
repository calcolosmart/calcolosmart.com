import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy: Informativa Estesa sull’Uso dei Cookie | CalcoloSmart',
  description:
    'Informativa estesa sui cookie e tecnologie di tracciamento adottate da CalcoloSmart.com in conformità alle Linee Guida del Garante Privacy.',
  alternates: {
    canonical: 'https://calcolosmart.com/cookie-policy/',
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Cookie Policy', url: '/cookie-policy/' }]} />

      <header className="my-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Informativa sui Cookie (Cookie Policy)
        </h1>
        <p className="text-xs text-slate-500">
          Ultimo aggiornamento: 20 Ottobre 2026 &bull; Conforme alle Linee Guida Cookie e altri strumenti di tracciamento del Garante Privacy
        </p>
      </header>

      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">1. Che cosa sono i Cookie</h2>
          <p>
            I cookie sono stringhe di testo di piccole dimensioni che i siti web visitati dall&rsquo;utente inviano al suo terminale (computer, tablet, smartphone), dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla successiva visita del medesimo utente.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">2. Categorie di Cookie Utilizzati su CalcoloSmart</h2>
          <p>CalcoloSmart.com adotta un approccio improntato alla massima trasparenza e limitazione dei dati:</p>

          <div className="space-y-4 mt-3">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">A. Cookie Tecnici Strettamente Necessari (Esenzione Consenso)</h3>
              <p className="text-xs text-slate-600">
                Sono essenziali per il corretto funzionamento del sito, per mantenere lo stato di sessione, salvare la preferenza sul consenso cookie (<code>calcolosmart_cookie_consent</code> in localStorage) e permettere ai calcolatori di operare. Ai sensi dell&rsquo;art. 122 del Codice Privacy, questi cookie non richiedono il preventivo consenso dell&rsquo;utente.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">B. Cookie Analitici e Statistici (Previo Consenso)</h3>
              <p className="text-xs text-slate-600">
                Google Analytics viene caricato solo dopo il consenso ai cookie analitici. Può trattare dati tecnici e di utilizzo, inclusi identificatori online e informazioni sul dispositivo e sulle pagine visitate. La configurazione adottata può essere aggiornata in base alle impostazioni del servizio Google.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">C. Cookie di Profilazione e Pubblicitari</h3>
              <p className="text-xs text-slate-600">
                Al momento della verifica del codice, Google AdSense non risulta integrato nel sito e non sono installati cookie pubblicitari tramite AdSense. Se il servizio verrà attivato, Google e i suoi partner potranno utilizzare cookie, identificatori online, indirizzi IP o tecnologie analoghe per pubblicare, misurare e proteggere gli annunci e, secondo le impostazioni e le scelte di consenso applicabili, personalizzare la pubblicità. Le relative informazioni e opzioni saranno aggiornate prima dell’attivazione.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">3. Come Gestire e Revocare le Preferenze</h2>
          <p>
            Puoi modificare o revocare le tue preferenze sui cookie in qualsiasi momento cliccando sul link presente nel footer del sito (&ldquo;Gestisci preferenze cookie&rdquo;) oppure configurando direttamente le impostazioni di riservatezza del tuo browser web (Chrome, Safari, Firefox, Edge).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">3-bis. Servizi Google e pubblicità</h2>
          <p>
            Per informazioni sull’utilizzo dei dati da parte di Google quando i suoi servizi sono presenti su siti partner, consulta{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
              Come Google utilizza i dati quando utilizzi siti o app dei nostri partner
            </a>.
            {' '}Le preferenze sui cookie analitici possono essere modificate in qualsiasi momento tramite il link “Gestisci preferenze cookie” nel footer.
          </p>
          <p className="mt-2">
            Se verrà introdotto Google AdSense, le informazioni sui cookie e sui partner pubblicitari saranno integrate in questa informativa prima dell’attivazione. Per utenti nello Spazio economico europeo, nel Regno Unito e in Svizzera, gli annunci personalizzati richiedono l’utilizzo della piattaforma di gestione del consenso certificata da Google e integrata con il TCF IAB, secondo i requisiti applicabili.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">4. Contatti</h2>
          <p>
            Per maggiori informazioni sul trattamento dei dati personali consulta la nostra{' '}
            <Link href="/privacy-policy/" className="text-blue-600 hover:underline">
              Privacy Policy
            </Link>{' '}
            o scrivi a <strong>privacy@calcolosmart.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
