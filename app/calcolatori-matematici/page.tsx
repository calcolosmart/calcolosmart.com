import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  Percent,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  HelpCircle,
  Table as TableIcon,
  Award,
  GraduationCap,
  Scale,
  Cpu,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolatori Matematici Online: Percentuali, Sconti, IVA, Medie e Frazioni | CalcoloSmart',
  description:
    'Suite completa di calcolatori matematici online gratuiti: calcolo percentuale, sconti, scorporo IVA, medie aritmetiche e ponderate CFU, frazioni e proporzioni con formule e passaggi algebrici.',
  alternates: {
    canonical: 'https://calcolosmart.com/calcolatori-matematici/',
  },
};

export default function MathematicalCalculatorsPage() {
  const tools = TOOLS.filter((t) => t.category === 'matematici');

  const faqs = [
    {
      question: 'Come funzionano i calcolatori matematici di CalcoloSmart?',
      answer:
        'Ciascun calcolatore matematico presente su CalcoloSmart opera eseguendo in tempo reale le formule algebriche standard direttamente all’interno del browser dell’utente. Lo strumento non si limita a visualizzare il numero finale, ma mostra l’intero procedimento analitico passo dopo passo, indicando la formula applicata, i passaggi algebrici intermedi e le semplificazioni effettuate. Questo approccio garantisce la massima trasparenza numerica e supporta l’apprendimento scolastico e universitario.',
    },
    {
      question: 'Qual è il livello di precisione decimale garantito dalle formule?',
      answer:
        'I nostri algoritmi elaborano i numeri utilizzando lo standard di precisione a 64 bit (IEEE 754) nativo dei motori JavaScript moderni, neutralizzando i noti errori di arrotondamento delle virgole mobili binarie. I risultati monetari per sconti ed IVA vengono arrotondati all’eurocentesimo esatto secondo la regola contabile ufficiale (eccesso dal quinto decimale in su). Per le medie universitarie e le frazioni algebriche viene mantenuta la precisione a quattro cifre decimali unita alla frazione irriducibile esatta.',
    },
    {
      question: 'Qual è la differenza tra media aritmetica semplice e media ponderata?',
      answer:
        'Nella media aritmetica semplice tutti i valori numerici della serie hanno la medesima importanza e il risultato si ottiene sommando gli elementi e dividendo per il loro numero totale. Nella media ponderata (utilizzata per gli esami universitari con crediti CFU o per la valorizzazione del magazzino a prezzo medio ponderato), ciascun valore viene moltiplicato per un coefficiente di peso proporzionale alla sua rilevanza. La somma dei prodotti viene poi divisa per la somma totale dei pesi, facendo sì che gli esami con più crediti influenzino maggiormente il risultato.',
    },
    {
      question: 'Come si calcola la percentuale inversa partendo da un valore maggiorato?',
      answer:
        'Per risalire alla cifra originaria partendo da un importo comprensivo di incremento percentuale (ad esempio un prezzo comprensivo di IVA o un valore maggiorato dall’inflazione), non bisogna mai sottrarre la percentuale dal totale finale. La procedura matematica corretta consiste nel dividere il valore finale per il coefficiente di maggiorazione pari a 1 più l’aliquota divisa per cento (1 + r/100). Ad esempio, per scorporare il 22% da 122 euro si divide per 1,22 ottenendo 100 euro esatti.',
    },
    {
      question: 'I calcolatori matematici possono essere utilizzati su smartphone senza installare app?',
      answer:
        'Sì, l’intera suite di CalcoloSmart è stata progettata seguendo una rigorosa architettura Mobile-First responsive. Le tastiere numeriche si adattano automaticamente sui dispositivi Android e iOS, i pulsanti di copia del risultato funzionano tramite la Clipboard API nativa e il caricamento è quasi istantaneo. Non è necessaria alcuna registrazione né il download di pesanti applicazioni dallo store, garantendo la massima comodità d’uso in qualsiasi contesto.',
    },
    {
      question: 'Come si semplifica una frazione complessa ai minimi termini?',
      answer:
        'Per ridurre ai minimi termini una frazione algebrica occorre individuare il Massimo Comune Divisore (M.C.D.) tra il numeratore e il denominatore. Si dividono poi entrambi i termini della frazione per tale fattore comune più elevato, ottenendo una frazione equivalente con termini primi tra loro. Il nostro calcolatore di frazioni esegue l’algoritmo euclideo delle divisioni successive in tempo reale, illustrando la scomposizione in fattori primi e la frazione irriducibile risultante.',
    },
    {
      question: 'Perché la proprietà fondamentale delle proporzioni è così utile?',
      answer:
        'La proprietà fondamentale delle proporzioni stabilisce che in ogni proporzione matematica valida il prodotto dei medi è rigorosamente uguale al prodotto degli estremi (A × D = B × C). Questa uguaglianza algebrica consente di determinare un termine incognito X conoscendo gli altri tre valori con una semplice moltiplicazione e divisione. Risulta indispensabile nel dosaggio delle ricette culinarie, nel ridimensionamento in scala di planimetrie architettoniche e nelle conversioni di valuta.',
    },
    {
      question: 'Qual è la regola corretta per sommare due sconti percentuali consecutivi?',
      answer:
        'Due sconti percentuali consecutivi non possono mai essere sommati algebricamente perché il secondo sconto viene calcolato su una base imponibile già decurtata dal primo. Ad esempio, uno sconto del 20% seguito da uno sconto del 30% non genera un risparmio del 50%, bensì del 44% sul prezzo originario di listino. Il nostro calcolatore di sconti multipli gestisce la cascata delle percentuali evidenziando il risparmio netto effettivo e la reale percentuale cumulativa applicata alla cassa.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Calcolatori Matematici', url: '/calcolatori-matematici/' }]} />

      <header className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
          <Percent className="w-3.5 h-3.5" />
          <span>Matematica, Aritmetica e Fisco Quotidiano</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Calcolatori Matematici Online: Formule, Metodologie e Strumenti Gratuiti
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Benvenuto nella sezione dedicata ai calcolatori matematici essenziali per lo studio, la finanza personale, il commercio e la gestione contabile. Dalla percentuale all’aliquota IVA, dal calcolo della media esami con CFU alla risoluzione algebrica delle proporzioni con incognita X, ogni strumento fornisce risultati immediati e affidabili con passaggi intermedi dettagliati.
        </p>
      </header>

      {/* Griglia Strumenti Matematici */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-600" />
            I 6 Strumenti Matematici Fondamentali
          </h2>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            6 Strumenti Verificati
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* MONOGRAFIA APPROFONDITA 1: STORIA E SVILUPPO DELLE SCIENZE MATEMATICHE IN ITALIA */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-blue-600 shrink-0" />
          La Tradizione Matematica Italiana: Da Leonardo Fibonacci al Calcolo Computazionale
        </h2>
        <p className="leading-relaxed">
          La matematica applicata moderna e la contabilità commerciale hanno visto i loro natali storici proprio nella penisola italiana durante il Basso Medioevo e il Rinascimento. Nel 1202, il matematico pisano Leonardo Fibonacci pubblicò il celebre <em>Liber Abaci</em>, l’opera monumentale che introdusse per la prima volta nel mondo occidentale il sistema numerico indo-arabo a base decimale e il concetto di zero posizionale. Prima di Fibonacci, i mercanti della Repubblica di Genova e della Serenissima Repubblica di Venezia dovevano operare con i goffi numeri romani, che rendevano le moltiplicazioni e le divisioni commerciali un’attività complessa accessibile a pochissimi eruditi.
        </p>
        <p className="leading-relaxed">
          Con l’adozione delle nove cifre e dello zero, il commercio marittimo italiano conobbe una straordinaria fioritura economica, gettando le fondamenta della contabilità a partita doppia codificata successivamente dal francescano Luca Pacioli nel suo <em>Summa de Arithmetica</em> del 1494. Le proporzioni matematiche divennero la lingua comune dei mercanti fiorentini per stabilire i tassi di cambio delle monete d’oro e calcolare gli interessi sui prestiti nelle botteghe di banchieri lungo il Ponte Vecchio. Da quella tradizione millenaria scaturiscono le formule algebriche di proporzionalità che ancora oggi animano i nostri calcolatori di percentuali, sconti e medie universitarie.
        </p>
        <p className="leading-relaxed">
          Nel corso del Novecento, l’invenzione dei moderni calcolatori elettronici e l’avvento dei linguaggi di programmazione hanno trasformato la matematica teorica in strumenti operativi istantanei a disposizione della cittadinanza. CalcoloSmart raccoglie quell’eredità scientifica offrendo un’interfaccia trasparente e verificabile in cui le equazioni non restano formule astratte sui manuali di testo, ma diventano risposte concrete per i problemi finanziari, professionali e didattici della vita quotidiana.
        </p>
      </section>

      {/* MONOGRAFIA APPROFONDITA 2: TABELLA COMPARATIVA DEGLI ALGORITMI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Matrice Comparativa delle Formule Algebriche di Base
        </h2>
        <p className="text-slate-600 leading-relaxed">
          La tabella seguente riassume le formule algebriche esatte applicate dai nostri calcolatori matematici, confrontando la configurazione diretta con quella inversa e indicando il contesto applicativo tipico nel sistema economico e accademico italiano.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Strumento Matematico</th>
                <th className="px-4 py-3 font-bold">Formula Algebrica Principale</th>
                <th className="px-4 py-3 font-bold">Algoritmo Inverso / Corollario</th>
                <th className="px-4 py-3 font-bold">Ambito di Utilizzo Primario</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Calcolo Percentuale</td>
                <td className="px-4 py-3 font-mono">P = (N × r) / 100</td>
                <td className="px-4 py-3 font-mono">r = (P / N) × 100</td>
                <td className="px-4 py-3">Statistica, finanza, provvigioni</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Calcolo Sconto</td>
                <td className="px-4 py-3 font-mono">Scontato = Base × (1 - s/100)</td>
                <td className="px-4 py-3 font-mono">Base = Scontato / (1 - s/100)</td>
                <td className="px-4 py-3">Saldi stagionali, listini B2B</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Scorporo IVA</td>
                <td className="px-4 py-3 font-mono">Netto = Lordo / (1 + r/100)</td>
                <td className="px-4 py-3 font-mono">Lordo = Netto × (1 + r/100)</td>
                <td className="px-4 py-3">Fatture elettroniche D.P.R. 633/1972</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Media Ponderata CFU</td>
                <td className="px-4 py-3 font-mono">M = Σ(Voto_i × CFU_i) / ΣCFU_i</td>
                <td className="px-4 py-3 font-mono">Voto Laurea = (M × 110) / 30</td>
                <td className="px-4 py-3">Esami universitari, bandi accademici</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Operazioni Frazioni</td>
                <td className="px-4 py-3 font-mono">a/b ± c/d = (a·d ± b·c) / (b·d)</td>
                <td className="px-4 py-3 font-mono">m.c.m. con algoritmo euclideo</td>
                <td className="px-4 py-3">Scuola secondaria, ingegneria, dosaggi</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Calcolo Proporzioni</td>
                <td className="px-4 py-3 font-mono">A : B = C : X ⇒ X = (B × C) / A</td>
                <td className="px-4 py-3 font-mono">Proprietà fondamentale: A·X = B·C</td>
                <td className="px-4 py-3">Planimetrie in scala, chimica, cambi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA APPROFONDITA 3: APPLICAZIONI PEDAGOGICHE E ACCADEMICHE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <GraduationCap className="w-7 h-7 text-emerald-600 shrink-0" />
          La Matematica nel Sistema Universitario Italiano: Crediti CFU e Voto di Laurea
        </h2>
        <p className="leading-relaxed">
          Nel sistema accademico introdotto dalla riforma del Decreto Ministeriale n. 509/1999 e confermato dal D.M. 270/2004, il rendimento degli studenti universitari italiani non viene quantificato mediante una media aritmetica semplice, bensì attraverso la <strong>media ponderata basata sui Crediti Formativi Universitari (CFU)</strong>. Ogni credito formativo equivale convenzionalmente a venticinque ore di lavoro complessivo per lo studente tra lezioni frontali, seminari e studio individuale a casa. Un esame fondamentale da 12 crediti ha un peso specifico doppio rispetto a un insegnamento complementare da 6 crediti nella determinazione del punteggio finale di presentazione per la discussione della tesi.
        </p>
        <p className="leading-relaxed">
          Per convertire la media ponderata in trentesimi nel voto di base di laurea espresso in centodecimi, gli atenei italiani applicano la formula ufficiale: (Media Ponderata × 110) / 30. Ad esempio, uno studente con una media ponderata di 27,5 trentesimi si presenta alla seduta di laurea con una base di partenza esattamente pari a 100,83 centodecimi. A tale punteggio la commissione esaminatrice aggiunge i punti riservati alla qualità della tesi, alla regolarità della carriera e alle eventuali lodi accademiche conseguite durante il percorso triennale o magistrale.
        </p>
        <p className="leading-relaxed">
          Il nostro calcolatore di media esami consente di registrare ciascun esame con il rispettivo valore in CFU e con la menzione della lode (valutata convenzionalmente da molti atenei con un bonus di 31 o 33 centesimi di voto). In questo modo, lo studente può simulare gli scenari futuri prima della sessione di appelli, scoprendo con esattezza quale voto minimo deve conseguire nei prossimi esami per mantenere la media richiesta per l’accesso a master prestigiosi o per ottenere le borse di studio del diritto allo studio universitario.
        </p>
      </section>

      {/* MONOGRAFIA APPROFONDITA 4: PRECISIONE COMPUTAZIONALE E PRIVACY */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Cpu className="w-7 h-7 text-teal-600 shrink-0" />
          Ingegneria del Software e Precisione Aritmetica nei Calcoli Finanziari
        </h2>
        <p className="leading-relaxed">
          I calcoli finanziari e contabili presentano una vulnerabilità tecnica ben nota agli sviluppatori di software: la rappresentazione dei numeri decimali in virgola mobile binaria secondo lo standard IEEE 754. In molti linguaggi di programmazione, l’operazione $0,1 + 0,2$ non restituisce esattamente $0,3$, bensì $0,30000000000000004$ a causa dei limiti di conversione tra base due e base dieci. Se non gestite con rigorosi algoritmi di correzione, queste minime discrepanze possono accumularsi nei calcoli a cascata delle aliquote IVA o delle detrazioni, generando disallineamenti di diversi centesimi sulle fatture aziendali.
        </p>
        <p className="leading-relaxed">
          CalcoloSmart adotta un’architettura di calcolo robusta che normalizza tutti i passaggi monetari a interi centesimali prima dell’elaborazione, applicando la formula di arrotondamento bancario universale dell’Agenzia delle Entrate. Questo assicura che lo scorporo dell’IVA, il rincaro percentuale e la detrazione dello sconto commerciale siano sempre conformi alle disposizioni contabili del D.P.R. 633/1972 e non generino contestazioni con l’amministrazione finanziaria dello Stato.
        </p>
        <p className="leading-relaxed">
          Infine, tutti i calcoli matematici vengono eseguiti esclusivamente nella memoria volatile del browser web dell’utente. Nessun dato digitato, nessun importo fatturato e nessun voto accademico viene trasmesso a server cloud esterni o memorizzato in cookie di profilazione commerciale. Questo principio di elaborazione locale garantisce l’assoluta riservatezza dei dati e rispetta integralmente i più severi dettami del Regolamento Generale sulla Protezione dei Dati (GDPR UE 2016/679).
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Domande Frequenti sui Calcoli Matematici Online
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti sui Calcolatori Matematici" />
      </section>
    </div>
  );
}
