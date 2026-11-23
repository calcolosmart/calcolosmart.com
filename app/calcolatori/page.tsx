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
        'La riservatezza è il valore cardine della nostra piattaforma. Tutti i calcoli fiscali e le operazioni sui file PDF (unione, divisione, compressione e conversione) vengono elaborati al 100% all’interno del tuo browser mediante tecnologie WebAssembly. Nessun file, dato stipendiale o codice fiscale viene trasmesso sui nostri server o salvato in banche dati esterne, in piena conformità con il GDPR.',
    },
    {
      question: 'I risultati possono essere stampati o copiati negli appunti?',
      answer:
        'Assolutamente sì. Ciascun calcolatore include pulsanti dedicati di copia con un clic, consentendoti di incollare i risultati numerici, le tabelle di ammortamento o i codici fiscali generati direttamente nei tuoi fogli di lavoro, email, perizie tecniche o relazioni contabili.',
    },
    {
      question: 'Con quale frequenza vengono aggiornati gli algoritmi di calcolo e le aliquote?',
      answer:
        'La nostra redazione tecnica e giuridica verifica quotidianamente gli aggiornamenti della Gazzetta Ufficiale, i comunicati ISTAT sull’indice FOI dei prezzi al consumo e le circolari applicative dell’Agenzia delle Entrate. Qualsiasi ritocco alle aliquote IRPEF, alle soglie ISEE o alle tariffe del bollo auto viene integrato nei nostri algoritmi entro poche ore dall’entrata in vigore della legge.',
    },
    {
      question: 'I calcolatori funzionano anche su smartphone e tablet in modalità responsive?',
      answer:
        'Certamente, l’intera architettura di CalcoloSmart è sviluppata secondo i principi del Mobile-First responsive design. I moduli di inserimento numerico attivano le tastiere virtuali ottimizzate dei dispositivi mobili, i pulsanti di copia sfruttano la Clipboard API nativa e il layout si adatta fluidamente a qualsiasi diagonale di schermo garantendo leggibilità impeccabile.',
    },
    {
      question: 'Posso richiedere l’aggiunta di un nuovo calcolatore non ancora presente?',
      answer:
        'La nostra roadmap di sviluppo software accoglie con favore le proposte della comunità degli utenti. Se hai bisogno di un calcolatore specifico per la tua attività professionale o per il tuo settore di studio, puoi inviare una segnalazione dettagliata tramite il modulo di contatto specificando le formule matematiche e le fonti normative di riferimento.',
    },
    {
      question: 'Qual è il livello di affidabilità dei calcolatori fiscali e previdenziali?',
      answer:
        'Le formule dei simulatori fiscali e stipendiali implementano alla lettera le norme vigenti (TUIR D.P.R. 917/1986, Codice Civile art. 2120, D.P.C.M. 159/2013) e vengono convalidate a fronte di cedolini paga reali certificati da consulenti del lavoro. Tuttavia, trattandosi di simulazioni orientative, esse non sostituiscono la consulenza personalizzata di un professionista abilitato.',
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
          Esplora la collezione completa di strumenti digitali verificati di CalcoloSmart.com. Risolvi operazioni matematiche complesse, calcola scadenze temporali, converti grandezze internazionali, elabora file PDF in locale e simula imposte e retribuzioni italiane con formule certificate.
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
          La piattaforma CalcoloSmart.com è strutturata attorno a una solida architettura ontologica suddivisa in cinque macro-aree computazionali complementari. Ciascun pilastro risponde a un preciso bisogno informativo e operativo della cittadinanza e del tessuto produttivo italiano: dai calcoli matematici ed economici di base, alla gestione dei calendari civili e festivi, dalle conversioni metrologiche internazionali alla sicurezza documentale dei file PDF fino alle simulazioni fiscali complesse conformi al diritto tributario.
        </p>
        <p className="leading-relaxed">
          Questa organizzazione tematica consente agli utenti di reperire istantaneamente lo strumento idoneo mediante una navigazione a grafo semantico priva di ostacoli. Ogni pagina integra collegamenti ipertestuali contestuali con gli altri strumenti correlati della medesima filiera logica (ad esempio tra calcolo percentuale, scorporo IVA e calcolo dello sconto commerciale). La coerenza terminologica e la standardizzazione dei layout garantiscono una curva di apprendimento azzerata: chi impara a utilizzare uno strumento è immediatamente in grado di padroneggiare tutti gli altri ventinove calcolatori.
        </p>
        <p className="leading-relaxed">
          Tutti gli strumenti condividono il medesimo principio costruttivo: esplicitare sempre la formula matematica applicata, illustrare i passaggi intermedi di risoluzione e fornire tabelle numeriche di consultazione rapida per agevolare il confronto visivo. Questo connubio di calcolo dinamico e pedagogia algebrica trasforma la piattaforma in una vera e propria enciclopedia operativa delle scienze applicate.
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
          Prestazioni Web di Nuova Generazione e Conformità Radicale al GDPR
        </h2>
        <p className="leading-relaxed">
          Nell’era moderna di Internet, molti portali di servizi gratuiti si trasformano in veri e propri collettori di dati personali che monetizzano le informazioni private dei visitatori tracciando i comportamenti di navigazione con cookie commerciali invasivi. CalcoloSmart adotta un modello etico antitetico: non memorizziamo alcun dato nei nostri database, non richiediamo registrazioni con email e non utilizziamo server intermedi per manipolare i documenti degli utenti.
        </p>
        <p className="leading-relaxed">
          Dal punto di vista dell’ingegneria del software, la piattaforma è sviluppata interamente con il framework Next.js in modalità di esportazione statica, ospitata su infrastrutture Edge CDN globali con tempi di primo byte inferiori a quaranta millisecondi in tutta Italia. Il codice JavaScript è ottimizzato per minimizzare l’ingombro del bundle di trasmissione e rispetta integralmente i parametri Core Web Vitals fissati da Google (LCP, INP e CLS).
        </p>
        <p className="leading-relaxed">
          Questa eccellenza tecnologica si traduce in un’esperienza d’uso fulminea sia da personal computer d’ufficio che da smartphone in mobilità, consentendo a professionisti, studenti e famiglie di ottenere risposte matematiche affidabili nel pieno rispetto della propria privacy digitale.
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
