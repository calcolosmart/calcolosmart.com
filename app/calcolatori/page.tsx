import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS } from '@/data/tools';
import { CATEGORIES } from '@/data/categories';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SearchBar } from '@/components/tools/SearchBar';
import {
  Calculator,
  ArrowRight,
  BookOpen,
  ShieldCheck,
  HelpCircle,
  Table as TableIcon,
  Award,
  Layers,
  Cpu,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Tutti i 30 Calcolatori e Strumenti Online Gratuiti | CalcoloSmart.com',
  description:
    'Elenco completo di tutti i 30 calcolatori, convertitori e strumenti PDF gratuiti di CalcoloSmart.com per percentuali, fisco, date, pesi, misure e finanza personale.',
  alternates: {
    canonical: 'https://calcolosmart.com/calcolatori/',
  },
};

export default function AllCalculatorsPage() {
  const faqs = [
    {
      question: 'Come posso trovare rapidamente il calcolatore di cui ho bisogno?',
      answer:
        'Puoi utilizzare la barra di ricerca intelligente posizionata nella parte superiore della pagina, che filtra istantaneamente i 30 strumenti in base al nome, alla parola chiave o all’ambito applicativo (ad esempio digitando "bollo", "percentuale", "stipendio" o "pdf"). In alternativa, puoi scorrere la pagina suddivisa per le 5 macro-aree tematiche (Matematici, Data e Tempo, Convertitori, Strumenti PDF e Calcolatori Italiani).',
    },
    {
      question: 'Tutti i 30 calcolatori sono gratuiti e senza registrazione?',
      answer:
        'Sì, l’intera suite di 30 calcolatori e utilities di CalcoloSmart.com è accessibile in modo totalmente gratuito, illimitato e privo di qualunque richiesta di registrazione o abbonamento. Il nostro obiettivo è abbattere le barriere di accesso agli strumenti di utilità quotidiana, garantendo la massima rapidità e trasparenza a studenti, cittadini, lavoratori e professionisti.',
    },
    {
      question: 'I miei dati personali e i miei documenti sono al sicuro su CalcoloSmart?',
      answer:
        'Le operazioni sui file PDF offerte in questa pagina vengono eseguite nel browser e non richiedono il caricamento del documento su un server applicativo di CalcoloSmart. Il sito tratta comunque dati tecnici di navigazione e, solo previo consenso, dati analitici. Per conoscere le categorie di dati e le relative scelte consulta la Privacy Policy e la Cookie Policy.',
    },
    {
      question: 'I risultati possono essere stampati o copiati negli appunti?',
      answer:
        'Assolutamente sì. Ciascun calcolatore include pulsanti dedicati di copia con un clic, consentendoti di incollare i risultati numerici, le tabelle di ammortamento o i codici fiscali generati direttamente nei tuoi fogli di lavoro, email, perizie tecniche o relazioni contabili.',
    },
    {
      question: 'Con quale frequenza vengono aggiornati gli algoritmi di calcolo e le aliquote?',
      answer:
        'Le guide indicano le fonti di riferimento; verifica la data di aggiornamento della singola pagina e consulta le disposizioni ufficiali più recenti prima di usare un risultato per una dichiarazione o un pagamento.',
    },
    {
      question: 'I calcolatori funzionano anche su smartphone e tablet in modalità responsive?',
      answer:
        'Certamente, l’intera architettura di CalcoloSmart è sviluppata secondo i principi del Mobile-First responsive design. I moduli di inserimento numerico attivano le tastiere virtuali ottimizzate dei dispositivi mobili, i pulsanti di copia sfruttano la Clipboard API nativa e il layout si adatta fluidamente a qualsiasi diagonale di schermo garantendo leggibilità impeccabile.',
    },
    {
      question: 'Posso richiedere l’aggiunta di un nuovo calcolatore non ancora presente?',
      answer:
        'La nostra roadmap di sviluppo software accoglie con favore le proposte della comunità degli utenti. Se hai bisogno di un calcolatore specifico per la tua attività professionale o per il tuo settore di studio, puoi inviare una segnalazione tramite l’indirizzo email indicato nella pagina Contatti.',
    },
    {
      question: 'Qual è il livello di affidabilità dei calcolatori fiscali e previdenziali?',
      answer:
        'I simulatori applicano le formule e i parametri descritti nelle rispettive guide, ma non possono rappresentare ogni situazione personale, territoriale o contrattuale. I risultati sono stime orientative: confrontali con le fonti istituzionali aggiornate o chiedi assistenza a un professionista per decisioni individuali.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Tutti i Calcolatori', url: '/calcolatori/' }]} />

      <header className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
          <Calculator className="w-3.5 h-3.5" />
          <span>Indice Ufficiale della Piattaforma</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Tutti i 30 Calcolatori e Strumenti Online Gratuiti
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Esplora i calcolatori, i convertitori e gli strumenti PDF di CalcoloSmart.com. Risolvi operazioni matematiche, calcola scadenze, converti unità di misura, crea PDF da testo e simula alcuni importi fiscali e retributivi italiani.
        </p>

        {/* Barra di Ricerca Integrata */}
        <div className="pt-4 max-w-xl mx-auto">
          <SearchBar />
        </div>
      </header>

      {/* Elenco per Categoria dei 30 Strumenti */}
      <div className="space-y-16">
        {CATEGORIES.map((cat) => {
          const categoryTools = TOOLS.filter((t) => t.category === cat.id);
          return (
            <section key={cat.id} id={cat.slug} className="space-y-6 scroll-mt-20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    {cat.name}
                  </h2>
                  <p className="text-slate-600 text-sm mt-1">
                    {cat.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/${cat.slug}/`}
                  className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 shrink-0 self-start sm:self-auto"
                >
                  Visualizza categoria completa <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* MONOGRAFIA 1: LA TASSONOMIA DIGITALE DEI CINQUE PILASTRI COMPUTAZIONALI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Layers className="w-7 h-7 text-blue-600 shrink-0" />
          La Tassonomia di CalcoloSmart: I Cinque Pilastri Computazionali
        </h2>
        <p className="leading-relaxed">
          CalcoloSmart.com organizza gli strumenti in cinque categorie: calcoli matematici, date e tempo, conversioni, strumenti PDF e calcolatori italiani. Ogni categoria raccoglie funzioni correlate e pagine di approfondimento per aiutare il lettore a individuare lo strumento più adatto.
        </p>
        <p className="leading-relaxed">
          Le pagine includono collegamenti ad altri strumenti e alle relative guide. La barra di ricerca e le categorie consentono di esplorare il catalogo; le modalità di utilizzo possono variare a seconda della funzione.
        </p>
        <p className="leading-relaxed">
          Le pagine dei calcolatori descrivono le formule, i parametri e i limiti pertinenti allo strumento. Il livello di dettaglio varia a seconda dell’argomento e non tutti gli strumenti richiedono una formula o una tabella.
        </p>
      </section>

      {/* MONOGRAFIA 2: TABELLA RIEPILOGATIVA DEI 30 CALCOLATORI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Catalogo Completo dei 30 Calcolatori: Funzionalità e Ambiti Applicativi
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Il prospetto seguente elenca in ordine sistematico i trenta strumenti attivi sulla piattaforma con l’indicazione delle grandezze di input richieste e dell’output analitico generato:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Nome dello Strumento</th>
                <th className="px-4 py-3 font-bold">Categoria Tematica</th>
                <th className="px-4 py-3 font-bold">Variabili di Ingresso (Input)</th>
                <th className="px-4 py-3 font-bold">Risultato Elaborato (Output)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {TOOLS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-900">
                    <Link href={`/${t.slug}/`} className="text-blue-600 hover:underline">
                      {t.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{t.categoryName}</td>
                  <td className="px-4 py-3 text-slate-600">{t.primaryKeyword}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-800">{t.shortDescription}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA 3: SICUREZZA, PERFORMANCE E PRIVACY ZERO-KNOWLEDGE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Cpu className="w-7 h-7 text-teal-600 shrink-0" />
          Architettura del sito e trattamento dei dati
        </h2>
        <p className="leading-relaxed">
          Il sito non richiede la creazione di un account per utilizzare i calcolatori. Gli strumenti PDF sono eseguiti nel browser e non richiedono il caricamento dei file su un servizio applicativo di CalcoloSmart. La navigazione genera comunque richieste tecniche e, se viene prestato il consenso, Google Analytics può raccogliere dati analitici come descritto nelle informative Privacy e Cookie.
        </p>
        <p className="leading-relaxed">
          Il progetto utilizza Next.js e un’interfaccia responsive. Le prestazioni effettive dipendono dal dispositivo, dalla connessione e dalle condizioni di rete; non vengono dichiarati tempi di caricamento o punteggi Core Web Vitals non verificati.
        </p>
        <p className="leading-relaxed">
          Le funzioni disponibili sono pensate per essere consultate sia da computer sia da dispositivi mobili. I risultati restano stime e le informative spiegano quali dati tecnici e analitici possono essere trattati durante la navigazione.
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Domande Frequenti sulla Piattaforma CalcoloSmart
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti su CalcoloSmart" />
      </section>
    </div>
  );
}
