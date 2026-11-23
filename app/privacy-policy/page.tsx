import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Shield } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy: Informativa sul Trattamento dei Dati Personali (GDPR)',
  description:
    'Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR) di CalcoloSmart.com.',
  alternates: {
    canonical: 'https://calcolosmart.com/privacy-policy/',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Privacy Policy', url: '/privacy-policy/' }]} />

      <header className="my-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Informativa sulla Privacy (Privacy Policy)
        </h1>
        <p className="text-xs text-slate-500">
          Ultimo aggiornamento: 23 Novembre 2026 &bull; Informativa relativa al Regolamento Generale sulla Protezione dei Dati (GDPR - Regolamento UE 2016/679)
        </p>
      </header>

      <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">1. Titolare del Trattamento</h2>
          <p>
            Il titolare del trattamento dei dati personali raccolti attraverso il sito <strong>https://calcolosmart.com</strong> è il soggetto che gestisce il portale (di seguito “CalcoloSmart” o “il Titolare”). Per richieste relative alla privacy è possibile scrivere a <strong>privacy@calcolosmart.com</strong>. L’identità legale e l’indirizzo postale del titolare devono essere completati dal gestore del sito prima della pubblicazione definitiva di questa informativa.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">2. Tipologia di Dati Trattati</h2>
          <p>Durante la navigazione su CalcoloSmart possono essere trattate le seguenti categorie di dati:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li><strong>Dati tecnici e di navigazione:</strong> indirizzo IP e informazioni tecniche trasmesse dal browser e dal dispositivo, pagine visitate, data e ora di accesso e dati diagnostici. Se l’utente presta il consenso ai cookie analitici, Google Analytics può inoltre raccogliere dati di utilizzo e identificatori online secondo le impostazioni del servizio.</li>
            <li><strong>Dati forniti volontariamente dall’utente:</strong> indirizzo email e gli eventuali dati inseriti nei messaggi inviati volontariamente a info@calcolosmart.com o privacy@calcolosmart.com.</li>
            <li><strong>Dati inseriti nei calcolatori:</strong> numeri, date, parametri fiscali o file PDF caricati per la conversione.</li>
          </ul>
        </section>

        <section className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950">
          <h3 className="font-bold text-sm mb-1 flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-600" />
            Elaborazione Dati Client-Side e Sicurezza dei File PDF
          </h3>
          <p className="text-xs">
            Desideriamo sottolineare con la massima trasparenza che <strong>i documenti PDF caricati e i valori immessi nei nostri calcolatori NON vengono trasmessi né archiviati su server remoti</strong>. Tutte le elaborazioni matematiche e la manipolazione dei file PDF (unione, divisione, compressione) avvengono in tempo reale all’interno della memoria temporanea del browser web del tuo dispositivo.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">3. Finalità e Base Giuridica del Trattamento</h2>
          <p>Il trattamento dei dati personali persegue unicamente le seguenti finalità:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Consentire la corretta fruizione dei calcolatori e il funzionamento tecnico del sito (base giuridica: esecuzione di un servizio richiesto dall’interessato).</li>
            <li>Rispondere alle email e alle richieste inviate volontariamente dagli utenti (base giuridica da valutare in relazione al tipo di richiesta).</li>
            <li>Adempiere a obblighi normativi o di sicurezza informatica.</li>
            <li>Misurare il traffico e l’utilizzo del sito tramite Google Analytics esclusivamente dopo il consenso dell’utente, quando richiesto.</li>
            <li>In caso di futura attivazione di Google AdSense, gestire la pubblicazione degli annunci e le relative misurazioni e prevenzioni delle frodi, nel rispetto delle informative e delle scelte di consenso applicabili.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">4. Periodo di Conservazione dei Dati</h2>
          <p>
            Le email e i messaggi ricevuti vengono conservati per il tempo strettamente necessario a gestire la richiesta dell’utente e comunque non oltre 12 mesi dalla risoluzione. I dati tecnici dei calcolatori non vengono conservati in quanto elaborati in tempo reale sul terminale utente.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">5. Diritti dell’Interessato (GDPR artt. 15-22)</h2>
          <p>
            In ogni momento, gli utenti possono esercitare i diritti previsti dagli articoli da 15 a 22 del GDPR, tra cui: diritto di accesso ai propri dati personali, rettifica o cancellazione (diritto all’oblio), limitazione del trattamento, opposizione al trattamento e revoca del consenso prestato. Le richieste vanno indirizzate a <strong>privacy@calcolosmart.com</strong>.
          </p>
          <p className="mt-2">
            Gli interessati hanno inoltre il diritto di proporre reclamo all’Autorità Garante per la Protezione dei Dati Personali (Piazza Venezia 11, 00187 Roma - garanteprivacy.it).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">6. Cookie e Tracciamento</h2>
          <p>
            Per informazioni dettagliate sui cookie utilizzati e per gestire le tue preferenze in qualunque momento, consulta la nostra{' '}
            <Link href="/cookie-policy/" className="text-blue-600 hover:underline">
              Cookie Policy
            </Link>.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">7. Google Analytics e Pubblicità di Terze Parti</h2>
          <p>
            Google Analytics è configurato per essere caricato solo dopo che l’utente ha espresso il consenso ai cookie analitici tramite il pannello del sito. La scelta può essere modificata o revocata in qualsiasi momento dal collegamento “Gestisci preferenze cookie” nel piè di pagina. I dati trattati da Google sono soggetti anche alle informative e alle condizioni di Google.
          </p>
          <p className="mt-2">
            Il sito può in futuro aderire a Google AdSense. Quando gli annunci saranno attivati, Google e i suoi partner pubblicitari potranno utilizzare cookie, identificatori online, indirizzi IP o tecnologie analoghe per pubblicare, misurare e limitare la frequenza degli annunci, prevenire frodi e, secondo le scelte dell’utente e le impostazioni applicabili, personalizzare la pubblicità. Gli annunci non sono attualmente integrati nel codice del sito esaminato.
          </p>
          <p className="mt-2">
            Per maggiori informazioni sulle modalità con cui Google utilizza i dati dei siti o delle app che usano i suoi servizi, consulta{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
              Come Google utilizza i dati quando utilizzi siti o app dei nostri partner
            </a>
            {' '}e l’Informativa sulla privacy di Google.
          </p>
          <p className="mt-2">
            Per gli utenti nello Spazio economico europeo, nel Regno Unito e in Svizzera, l’eventuale pubblicazione di annunci personalizzati sarà subordinata all’implementazione di una piattaforma di gestione del consenso certificata da Google e integrata con il Transparency and Consent Framework (TCF) IAB, ove richiesto dalle regole di Google. Le preferenze raccolte dall’attuale banner non vengono presentate come consenso pubblicitario valido per AdSense.
          </p>
        </section>
      </div>
    </div>
  );
}
