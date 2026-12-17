import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Chi Siamo: DJK Grafica S.r.l. e il progetto',
  description:
    'Informazioni su CalcoloSmart, il gestore DJK Grafica S.r.l., le categorie di strumenti, il metodo editoriale e i limiti dei calcolatori.',
  alternates: {
    canonical: 'https://calcolosmart.com/chi-siamo/',
  },
};

export default function AboutPage() {
  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Chi Siamo', url: '/chi-siamo/' }]} />

      <header className="my-8 max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Chi siamo
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          CalcoloSmart è un progetto editoriale e di strumenti online in lingua italiana,
          gestito da DJK Grafica S.r.l. Il sito raccoglie calcolatori, convertitori,
          strumenti PDF e guide pratiche per alcune attività quotidiane.
        </p>
      </header>

      <div className="space-y-8 text-slate-700 leading-relaxed">
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Il progetto</h2>
          <p>
            Gli strumenti sono organizzati in cinque aree: calcoli matematici,
            data e tempo, conversioni, strumenti PDF e calcolatori italiani.
            Ogni pagina presenta la funzione disponibile e, dove pertinente,
            una spiegazione delle formule e dei principali limiti.
          </p>
          <p>
            Il sito è gratuito e non richiede la creazione di un account per
            utilizzare i calcolatori. Le pagine e gli strumenti sono sviluppati
            e mantenuti per offrire funzioni di utilità generale; non sono
            servizi ufficiali di enti pubblici, istituzioni fiscali o banche.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Come sono realizzati gli strumenti</h2>
          <p>
            I calcoli vengono eseguiti nel browser usando i dati inseriti
            dall’utente. Gli strumenti PDF elaborano i file selezionati nel
            browser e non li inviano a un servizio applicativo di conversione
            gestito da CalcoloSmart. Il sito può comunque trattare dati tecnici
            necessari alla normale navigazione; Google Analytics viene caricato
            solo dopo il consenso ai cookie analitici.
          </p>
          <p>
            Le funzioni non sono tutte equivalenti a software professionali.
            In particolare, alcune pagine generano PDF da testo semplice,
            leggono solo metadati, oppure offrono un’ottimizzazione strutturale
            che non garantisce la riduzione delle dimensioni. Le singole pagine
            descrivono cosa è possibile fare e cosa non è supportato.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Guide, fonti e aggiornamenti</h2>
          <p>
            Le guide sono pubblicate con l’attribuzione editoriale “Redazione
            CalcoloSmart”. Quando un argomento dipende da norme, tariffe o
            parametri variabili, le pagine possono indicare fonti istituzionali
            utili per verificare le informazioni. La citazione di un ente non
            implica che l’ente abbia approvato, certificato o revisionato lo
            strumento.
          </p>
          <p>
            Norme, aliquote, tariffe regionali e criteri di accesso alle
            prestazioni possono cambiare. Le date e i parametri riportati nelle
            guide vanno confrontati con le fonti ufficiali aggiornate prima di
            utilizzare un risultato per dichiarazioni, pagamenti o altre
            decisioni. I calcolatori fiscali, retributivi, previdenziali,
            ISEE e finanziari forniscono stime e non sostituiscono conteggi
            ufficiali o consulenze professionali.
          </p>
          <p>
            Fonti ufficiali di riferimento per le verifiche: INPS
            (inps.it) per ISEE, TFR e contributi; Agenzia delle Entrate
            (agenziaentrate.gov.it) per codice fiscale e imposte; ACI
            (aci.it) per bollo e superbollo; Banca d’Italia
            (bancaditalia.it) per mutui e credito; Banca Centrale Europea
            per i tassi di cambio di riferimento. Le guide riportano data di
            pubblicazione e di aggiornamento; l’attribuzione editoriale è
            della Redazione CalcoloSmart, gestita da DJK Grafica S.r.l.
          </p>
          <p>
            Le segnalazioni di errori, refusi o informazioni da aggiornare
            possono essere inviate tramite la pagina <Link href="/contatti/" className="text-blue-600 hover:underline">Contatti</Link>.
          </p>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Società che gestisce il sito</h2>
          <address className="not-italic">
            <strong>DJK Grafica S.r.l.</strong><br />
            Via Salaria 256<br />
            00015 Monterotondo (RM), Italia<br />
            P. IVA IT01101190575
          </address>
          <p>
            Per informazioni generali: <a href="mailto:info@calcolosmart.com" className="text-blue-600 hover:underline">info@calcolosmart.com</a>.
            {' '}Per richieste relative alla protezione dei dati: <a href="mailto:privacy@calcolosmart.com" className="text-blue-600 hover:underline">privacy@calcolosmart.com</a>.
          </p>
          <p>
            Puoi consultare anche la <Link href="/privacy-policy/" className="text-blue-600 hover:underline">Privacy Policy</Link>,
            {' '}la <Link href="/cookie-policy/" className="text-blue-600 hover:underline">Cookie Policy</Link>
            {' '}e il <Link href="/disclaimer/" className="text-blue-600 hover:underline">Disclaimer</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
