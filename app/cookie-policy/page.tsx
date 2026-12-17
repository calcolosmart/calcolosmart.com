import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy: Informativa Estesa sull’Uso dei Cookie',
  description:
    'Informativa estesa sui cookie e sulle tecnologie di tracciamento utilizzate da CalcoloSmart.com.',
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
          Ultimo aggiornamento: 23 Novembre 2026 &bull; Informativa sulle Linee Guida Cookie e altri strumenti di tracciamento del Garante Privacy
        </p>
      </header>

      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">Titolare del sito</h2>
          <p>
            Il sito è gestito da <strong>DJK Grafica S.r.l.</strong>, P. IVA <strong>IT01101190575</strong>, Via Salaria 256, 00015 Monterotondo (RM), Italia. Per informazioni è possibile scrivere a <strong>privacy@calcolosmart.com</strong>.
          </p>
        </section>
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
                Il sito memorizza nel localStorage del browser la scelta relativa ai cookie analitici usando la chiave <code>calcolosmart_cookie_consent</code>. Questa voce è una preferenza salvata nello spazio di archiviazione locale del browser, non un cookie HTTP. L’hosting e le risorse tecniche possono utilizzare ulteriori tecnologie strettamente necessarie al caricamento e alla sicurezza del servizio.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">B. Cookie Analitici e Statistici (Previo Consenso)</h3>
              <p className="text-xs text-slate-600">
                Google Analytics 4 viene caricato solo dopo che l’utente ha selezionato il consenso analitico. In base alla configurazione del servizio, Google Analytics può impostare cookie come <code>_ga</code> e <code>_ga_*</code> e trattare informazioni sul dispositivo, sulla navigazione, sulle pagine visitate e identificatori online. L’utente può rifiutare o revocare il consenso attraverso il pannello delle preferenze.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-1">C. Cookie di Profilazione e Pubblicitari</h3>
              <p className="text-xs text-slate-600">
                Al momento della verifica del codice, il sito pubblica soltanto il file ads.txt e il meta tag di verifica dell’account Google AdSense: lo script pubblicitario non è caricato, non vengono mostrati annunci e non vengono installati cookie pubblicitari. Quando il servizio sarà attivato, Google e altri fornitori terzi potranno utilizzare cookie, web beacon, indirizzi IP o altri identificatori per pubblicare, misurare e proteggere gli annunci. Le tecnologie pubblicitarie possono consentire la selezione di annunci in base alle visite precedenti dell’utente a questo sito o ad altri siti, nel rispetto delle scelte di consenso applicabili. Prima dell’attivazione saranno aggiornati l’elenco dei fornitori effettivi e i relativi collegamenti.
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
            {' '}Le preferenze sui cookie analitici possono essere modificate in qualsiasi momento tramite il link “Gestisci preferenze cookie” nel footer. La rinuncia agli annunci personalizzati Google può essere gestita anche tramite <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Impostazioni annunci Google</a>.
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
            o scrivi a <strong>privacy@calcolosmart.com</strong>. Il titolare è DJK Grafica S.r.l., Via Salaria 256, 00015 Monterotondo (RM), Italia.
          </p>
        </section>
      </div>
    </div>
  );
}
