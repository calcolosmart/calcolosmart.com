import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Politica Editoriale: Metodo, Fonti e Correzioni',
  description:
    'Come CalcoloSmart realizza calcolatori e guide: fonti ufficiali, verifica delle formule, limiti delle simulazioni, aggiornamenti e segnalazione degli errori.',
  alternates: {
    canonical: 'https://calcolosmart.com/politica-editoriale/',
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ name: 'Politica Editoriale', url: '/politica-editoriale/' }]}
      />

      <header className="my-8 max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Politica editoriale
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          CalcoloSmart è un progetto editoriale gestito da DJK Grafica S.r.l.
          Questa pagina spiega come realizziamo calcolatori e guide, quali
          fonti utilizziamo, come verifichiamo i contenuti e come segnalare
          un errore.
        </p>
      </header>

      <div className="space-y-8 text-slate-700 leading-relaxed">
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Chi realizza i contenuti
          </h2>
          <p>
            Le guide sono pubblicate con l’attribuzione editoriale “Redazione
            CalcoloSmart”. La responsabilità editoriale del sito è di DJK
            Grafica S.r.l., gestore di CalcoloSmart.com (vedi{' '}
            <Link href="/chi-siamo/" className="text-blue-600 hover:underline">
              Chi Siamo
            </Link>
            ). Non attribuiamo ai contenuti firme o qualifiche professionali
            che non possiamo documentare: quando un tema richiede una
            valutazione professionale, la guida lo dichiara e rimanda alle
            fonti ufficiali o a un professionista abilitato.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Fonti utilizzate</h2>
          <p>
            Per i temi fiscali, previdenziali e amministrativi utilizziamo
            come riferimento le fonti istituzionali: Agenzia delle Entrate,
            INPS, ACI, Banca d’Italia e Banca Centrale Europea. Le guide
            collegano le pagine ufficiali pertinenti in modo che il lettore
            possa verificare parametri e regole alla fonte. I calcolatori non
            interrogano i sistemi degli enti: applicano le formule e le
            ipotesi descritte in ciascuna pagina.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Verifica di formule e parametri
          </h2>
          <p>
            Ogni strumento dichiara formula, ipotesi e limiti prima o subito
            dopo il calcolatore. Quando un parametro cambia (ad esempio
            scaglioni IRPEF o aliquote contributive), aggiorniamo la pagina
            interessata e la data di ultimo aggiornamento della guida. La
            data di aggiornamento indica una modifica sostanziale del
            contenuto, non una semplice ripubblicazione.
          </p>
          <p>
            Alcuni strumenti sono volutamente semplificati e sono etichettati
            come simulazioni non ufficiali: ad esempio il modello ISEE
            didattico, il bollo con coefficienti regionali semplificati e il
            codice fiscale limitato ai comuni presenti nell’elenco. In questi
            casi la pagina spiega che cosa il risultato non può sostituire.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Correzioni e segnalazioni
          </h2>
          <p>
            Se trovi un errore in una formula, un parametro non aggiornato o
            un’informazione inesatta, scrivi a{' '}
            <a
              href="mailto:info@calcolosmart.com"
              className="text-blue-600 hover:underline"
            >
              info@calcolosmart.com
            </a>{' '}
            indicando la pagina e il passaggio interessato. Verifichiamo la
            segnalazione rispetto alle fonti ufficiali e, se confermata,
            correggiamo il contenuto aggiornando la data della pagina. Per le
            richieste sulla protezione dei dati personali l’indirizzo è{' '}
            <a
              href="mailto:privacy@calcolosmart.com"
              className="text-blue-600 hover:underline"
            >
              privacy@calcolosmart.com
            </a>
            ; trovi entrambi anche nella pagina{' '}
            <Link href="/contatti/" className="text-blue-600 hover:underline">
              Contatti
            </Link>
            .
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Indipendenza e pubblicità
          </h2>
          <p>
            I risultati dei calcolatori non sono influenzati da inserzionisti
            o da rapporti commerciali. Se in futuro il sito ospiterà
            pubblicità, gli annunci saranno distinguibili dai contenuti
            editoriali e il trattamento dei dati per finalità pubblicitarie
            sarà descritto nella{' '}
            <Link
              href="/privacy-policy/"
              className="text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>{' '}
            e nella{' '}
            <Link
              href="/cookie-policy/"
              className="text-blue-600 hover:underline"
            >
              Cookie Policy
            </Link>
            , con gli strumenti di consenso previsti dalla normativa europea.
          </p>
        </section>
      </div>
    </div>
  );
}
