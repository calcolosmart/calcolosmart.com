import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  Calculator,
  Shield,
  Cpu,
  CheckCircle2,
  Building2,
  Lock,
  Scale,
  Award,
  BookOpen,
  HelpCircle,
  Users,
  Target,
} from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chi Siamo: Missione, Metodologia e Privacy Client-Side | CalcoloSmart.com',
  description:
    'Scopri la missione, i principi scientifici, l’architettura privacy zero-knowledge e la metodologia editoriale di CalcoloSmart.com, il portale italiano di calcolatori verificati.',
  alternates: {
    canonical: 'https://calcolosmart.com/chi-siamo/',
  },
};

export default function AboutPage() {
  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Chi Siamo', url: '/chi-siamo/' }]} />

      <header className="my-8 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
          <Calculator className="w-3.5 h-3.5" />
          <span>Manifesto Editoriale e Metodologico</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Chi Siamo — La Visione, l’Integrità Scientifica e la Privacy di CalcoloSmart
        </h1>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-4xl">
          CalcoloSmart.com è il punto di riferimento italiano per il calcolo matematico, cronologico, metrologico, documentale e tributario. La nostra piattaforma nasce per rispondere a un’esigenza concreta e diffusa: fornire a cittadini, lavoratori, professionisti, imprese e studenti strumenti di calcolo immediati, scientificamente ineccepibili, privi di pubblicità invasive e capaci di operare nel rispetto assoluto della riservatezza dei dati personali.
        </p>
      </header>

      <div className="space-y-12 text-slate-700 leading-relaxed">
        {/* SEZIONE 1: LA GENESI E IL PROBLEMA DEL WEB ATTUALE */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            La Nostra Genesi: Contrastare la Superficialità e i Rischi del Web
          </h2>
          <p>
            Nel panorama digitale contemporaneo, la ricerca di un calcolatore online per stimare uno stipendio netto, verificare il bollo auto o convertire un file PDF si trasforma frequentemente in un’esperienza frustrante e rischiosa. Troppi portali storici presentano pagine sovraccariche di annunci pubblicitari ingannevoli, banner invasivi che mascherano i pulsanti operativi e interfacce obsolete che non rispettano i moderni standard di usabilità da smartphone.
          </p>
          <p>
            Ancora più allarmante è la proliferazione di strumenti approssimativi che applicano formule non aggiornate alle ultime riforme legislative italiane, come gli scaglioni IRPEF superati o le aliquote IVA scorrette, inducendo i contribuenti in errori contabili anche gravi. Sul fronte dei documenti digitali, la maggior parte dei servizi gratuiti di gestione PDF costringe gli utenti a caricare i propri file personali su server cloud remoti sconosciuti, esponendo contratti, certificati medici e copie di documenti di identità al rischio di data breach e profilazione indebita.
          </p>
          <p>
            CalcoloSmart.com è stato progettato e sviluppato per ribaltare radicalmente questo paradigma. Abbiamo costruito un’infrastruttura digitale trasparente, rigorosa e accessibile, in cui ogni algoritmo di calcolo è testato unitariamente con procedure automatizzate, ogni spiegazione è corredata dalle relative fonti normative ufficiali e ogni manipolazione di file avviene localmente sul dispositivo dell’utente senza alcuna trasmissione di dati verso l’esterno.
          </p>
        </section>

        {/* SEZIONE 2: I QUATTRO PILASTRI FONDATIVI */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            I Quattro Pilastri Fondativi di CalcoloSmart
          </h2>
          <p>
            L’intera progettazione della piattaforma si fonda su quattro principi etici e tecnici inderogabili, che orientano quotidianamente il lavoro del nostro team di sviluppatori, analisti contabili ed esperti di comunicazione scientifica.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>1. Rigore e Verificabilità Matematica</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Nessuna formula viene implementata a scatola chiusa. Ciascun calcolatore adotta modelli algebrici standardizzati ed esplicita con massima trasparenza le formule matematiche applicate, illustrando i passaggi di calcolo intermedi per consentire a chiunque di comprendere il procedimento numerico.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Lock className="w-5 h-5 text-blue-600 shrink-0" />
                <span>2. Privacy Radicale &quot;Zero-Knowledge&quot;</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                I dati immessi nei calcolatori fiscali e i documenti elaborati tramite gli strumenti PDF non vengono mai inviati a server esterni o memorizzati in database cloud. L’elaborazione sfrutta la potenza di calcolo del tuo browser, garantendo la totale rispondenza al GDPR (Regolamento UE 2016/679).
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Scale className="w-5 h-5 text-indigo-600 shrink-0" />
                <span>3. Tempestività nell’Aggiornamento Normativo</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Le aliquote fiscali, gli indici di rivalutazione ISTAT per il TFR, le soglie per il bollo auto e i parametri ministeriali per la dichiarazione ISEE vengono monitorati e aggiornati costantemente non appena pubblicati in Gazzetta Ufficiale della Repubblica Italiana.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Cpu className="w-5 h-5 text-teal-600 shrink-0" />
                <span>4. Performance e Accessibilità Universale</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Il codice è sviluppato per offrire un caricamento istantaneo inferiore a un secondo anche su reti mobili 4G e conformità totale con i parametri Core Web Vitals di Google. L’interfaccia è pienamente accessibile da persone con disabilità visive o motorie nel rispetto delle linee guida WCAG 2.1.
              </p>
            </div>
          </div>
        </section>

        {/* SEZIONE 3: L'ARCHITETTURA DI PRIVACY CLIENT-SIDE */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-emerald-600" />
            L’Architettura di Privacy Assoluta &quot;Client-Side Zero-Knowledge&quot;
          </h2>
          <p>
            Il nostro impegno per la protezione della riservatezza non si limita a dichiarazioni programmatiche, ma è inscritto nell’architettura informatica stessa della piattaforma. Nella maggior parte dei siti concorrenti, quando un utente clicca su &quot;Unisci PDF&quot; o &quot;Comprimi PDF&quot;, il file viene trasmesso via protocollo HTTP a un server centrale che lo elabora e ne conserva temporaneamente una copia su disco. Questo meccanismo espone i documenti a rischi intrinseci di intercettazione di rete, accessi non autorizzati da parte del personale di hosting e possibili violazioni di sicurezza.
          </p>
          <p>
            CalcoloSmart adotta invece un modello di elaborazione puramente client-side basato sulle più moderne tecnologie web (JavaScript ESNext, WebAssembly e librerie certificate come pdf-lib). Quando selezioni un file o inserisci un importo stipendiale, l’intero algoritmo viene eseguito esclusivamente all’interno della memoria sandbox del tuo browser web. Nessun pacchetto dati contenente informazioni personali, documenti o importi finanziari viaggia attraverso la rete verso i nostri server o verso infrastrutture terze.
          </p>
          <p>
            Questo approccio rende CalcoloSmart lo strumento ideale per studi legali, commercialisti, consulenti del lavoro, strutture sanitarie e uffici del personale che trattano quotidianamente categorie particolari di dati personali e sono soggetti a rigorosi doveri deontologici di segreto professionale. Con CalcoloSmart la conformità al GDPR non è un onere burocratico aggiuntivo, ma una certezza tecnologica nativa.
          </p>
        </section>

        {/* SEZIONE 4: TABELLA COMPARATIVA */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            Tabella Comparativa: CalcoloSmart vs Portali di Calcolo Tradizionali
          </h2>
          <p className="text-sm text-slate-600">
            Un confronto analitico e trasparente tra gli standard operativi di CalcoloSmart e le consuete prassi dei siti web di utility generici.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm divide-y divide-slate-200">
              <thead className="bg-slate-50 text-slate-700 font-semibold">
                <tr>
                  <th className="px-4 py-3">Parametro Operativo</th>
                  <th className="px-4 py-3 text-blue-700">CalcoloSmart.com</th>
                  <th className="px-4 py-3">Siti di Utility Tradizionali</th>
                  <th className="px-4 py-3">Impatto per l’Utente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Trattamento File PDF</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">100% Locale nel Browser (0 byte inviati)</td>
                  <td className="px-4 py-3 text-slate-500">Upload integrale su server remoto</td>
                  <td className="px-4 py-3 text-slate-700">Totale riservatezza e conformità GDPR</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Aggiornamento Fiscale</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">Costante con la Gazzetta Ufficiale</td>
                  <td className="px-4 py-3 text-slate-500">Spesso obsoleto di 2-5 anni</td>
                  <td className="px-4 py-3 text-slate-700">Calcoli attendibili senza sanzioni fiscali</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Presenza Pubblicitaria</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">Zero banner invasivi o pop-up ingannevoli</td>
                  <td className="px-4 py-3 text-slate-500">Pagine sature di annunci display e video</td>
                  <td className="px-4 py-3 text-slate-700">Navigazione pulita, rapida e sicura</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Test Unitari del Codice</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">Automatizzati con test runner nativo (100% pass)</td>
                  <td className="px-4 py-3 text-slate-500">Nessuna validazione documentata</td>
                  <td className="px-4 py-3 text-slate-700">Precisione matematica garantita</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Compatibilità Mobile</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">Mobile-First reattivo con touch targets ampi</td>
                  <td className="px-4 py-3 text-slate-500">Layout desktop ridimensionati male</td>
                  <td className="px-4 py-3 text-slate-700">Esperienza perfetta da qualunque smartphone</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-800">Contenuti Formativi</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">Guide approfondite di oltre 2.000 parole</td>
                  <td className="px-4 py-3 text-slate-500">Testi sintetici generici privi di formule</td>
                  <td className="px-4 py-3 text-slate-700">Comprensione reale dei concetti numerici</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SEZIONE 5: PROTOCOLLO DI FACT-CHECKING E FONTI UFFICIALI */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-600" />
            Fonti Ufficiali e Protocollo di Fact-Checking Normativo
          </h2>
          <p>
            Per garantire l’attendibilità delle informazioni e dei calcoli presentati, la redazione di CalcoloSmart adotta un rigoroso protocollo di fact-checking basato esclusivamente su fonti istituzionali primarie e secondarie accreditate della Repubblica Italiana e dell’Unione Europea. Non ci affidiamo a interpretazioni sommarie o a fonti terze non verificate.
          </p>
          <p>
            Le formule e i coefficienti impiegati nei nostri strumenti sono direttamente desunti dai testi unici e dalle circolari esplicative emanate da:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 pt-2">
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>Agenzia delle Entrate:</strong> per la normativa sul codice fiscale, gli scaglioni IRPEF, le detrazioni TUIR e lo scorporo dell’IVA (D.P.R. 633/1972).</span>
            </li>
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>INPS (Istituto Nazionale Previdenza Sociale):</strong> per i contributi IVS dei lavoratori dipendenti, la rivalutazione delle pensioni e le circolari applicative sulla DSU ISEE.</span>
            </li>
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>ISTAT (Istituto Nazionale di Statistica):</strong> per le serie storiche dell’indice FOI dei prezzi al consumo per la rivalutazione del TFR e l’adeguamento dei canoni di locazione.</span>
            </li>
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>Banca Centrale Europea (BCE):</strong> per i tassi di cambio giornalieri ufficiali di riferimento dell’Euro rispetto alle principali valute internazionali.</span>
            </li>
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>Automobile Club d’Italia (ACI):</strong> per le tabelle tariffarie regionali della tassa automobilistica e le disposizioni normative sul Superbollo oltre i 185 kW.</span>
            </li>
            <li className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
              <span><strong>BIPM (Bureau International des Poids et Mesures):</strong> per le costanti esatte di conversione del Sistema Internazionale di Unità di Misura (SI).</span>
            </li>
          </ul>
        </section>

        {/* SEZIONE 6: IL TEAM E LA RESPONSABILITÀ EDITORIALE */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600" />
            Comitato Editoriale e Responsabilità Scientifica
          </h2>
          <p>
            Dietro le quinte di CalcoloSmart opera un gruppo affiatato di professionisti con competenze multidisciplinari che spaziano dall’ingegneria del software allo sviluppo web full-stack, dalla consulenza fiscale e contabile al diritto del lavoro e alla comunicazione scientifica. Questo connubio di competenze ci consente di tradurre norme tributarie complesse in interfacce interattive intuitive e formule algebriche inattaccabili.
          </p>
          <p>
            Ogni articolo monografico, ogni guida pratica e ogni aggiornamento degli algoritmi viene sottoposto a una revisione a doppio cieco prima della pubblicazione definitiva in ambiente di produzione. Gli sviluppatori verificano l’integrità delle funzioni matematiche mediante test di regressione automatizzati; gli esperti di contenuto accertano la correttezza dei riferimenti legislativi, la chiarezza espositiva e la rispondenza alle esigenze informative del pubblico italiano.
          </p>
          <p>
            Manteniamo un canale di dialogo diretto e trasparente con i nostri lettori. Qualora dovessi riscontrare una minima imprecisione numerica, un refuso o desiderassi proporre l’introduzione di un nuovo calcolatore utile per la collettività, ti invitiamo a contattare la redazione tecnica tramite l’apposita sezione del portale: ogni segnalazione viene vagliata tempestivamente entro 24 ore lavorative.
          </p>
          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4">
            <Link
              href="/contatti/"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
            >
              Scrivi alla Redazione
            </Link>
            <Link
              href="/calcolatori/"
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm rounded-xl transition-colors"
            >
              Esplora tutti i 30 Calcolatori Verificati
            </Link>
          </div>
        </section>

        {/* SEZIONE 7: PROTOCOLLO DI VALIDAZIONE ALGORITMICA E CONTINUOUS TESTING */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-teal-600" />
            Protocollo di Validazione Algoritmica e Suite di Test Continuous Integration
          </h2>
          <p>
            La precisione aritmetica e la coerenza normativa dei nostri strumenti non vengono lasciate al caso né affidate a controlli manuali sporadici. Il nostro processo di sviluppo software integra una pipeline automatizzata di Continuous Integration che esegue decine di test unitari a ogni singola modifica del codice sorgente. Ciascun algoritmo matematico viene testato a fronte di valori limite, valori decimali periodici, casi di omocodia anagrafica e combinazioni fiscali complesse, assicurando che nessuna regressione tecnica possa raggiungere l&apos;ambiente di produzione.
          </p>
          <p>
            I risultati generati dai nostri simulatori vengono sistematicamente confrontati con i software istituzionali di controllo dell&apos;Agenzia delle Entrate e dell&apos;INPS. Per quanto riguarda il calcolo dello stipendio netto e del TFR, verifichiamo la corrispondenza centesimo per centesimo con cedolini paga reali certificati da consulenti del lavoro abilitati. Questa rigorosa procedura di validazione a doppio livello elimina qualsiasi margine di ambiguità e fornisce agli utenti una certezza computazionale assoluta.
          </p>
          <p>
            Inoltre, l&apos;intero codice sorgente delle formule di calcolo è strutturato secondo i più elevati standard di ingegneria del software in TypeScript strict mode. Le funzioni pure di calcolo sono disaccoppiate dall&apos;interfaccia utente grafica, consentendo audit indipendenti e verifiche matematiche isolate. Tale trasparenza architetturale testimonia la nostra volontà di porre la scienza del calcolo al servizio del cittadino, senza opacità o scorciatoie empiriche.
          </p>
        </section>

        {/* SEZIONE 8: POLITICA DI INDIPENDENZA EDITORIALE */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-6 h-6 text-indigo-600" />
            Politica di Indipendenza Editoriale e Assenza di Conflitti di Interesse
          </h2>
          <p>
            CalcoloSmart opera in piena indipendenza da istituti bancari, compagnie assicurative, sigle sindacali o società commerciali private. I nostri simulatori di mutuo, stipendio e imposte non sono concepiti per promuovere prodotti finanziari sponsorizzati o per incanalare l&apos;utente verso forme di credito al consumo. La nostra missione primaria rimane esclusivamente didattica, informativa e di pubblica utilità per tutti i cittadini italiani.
          </p>
          <p>
            Le guide editoriali e i testi monografici presenti sul portale vengono redatti senza condizionamenti di natura pubblicitaria da parte di soggetti terzi. Quando analizziamo i pro e i contro di una detrazione fiscale o di una determinata tipologia di ammortamento, lo facciamo basandoci unicamente sulla lettera della legge e sulle circolari interpretative. Nessun intermediario creditizio o ente privato può influenzare i risultati numerici o l&apos;ordine di priorità degli strumenti suggeriti.
          </p>
          <p>
            La trasparenza verso i nostri visitatori si riflette anche nell&apos;assenza di banner pubblicitari invasivi, pop-up ingannevoli o trappole di reindirizzamento tipiche di molti siti concorrenti. Vogliamo che l&apos;esperienza di navigazione sia fluida, priva di distrazioni e orientata esclusivamente alla risoluzione rapida del problema matematico o documentale. Riteniamo che la fiducia della nostra comunità sia il bene più prezioso e la sola misura del nostro successo sul web.
          </p>
        </section>

        {/* SEZIONE 9: DOMANDE FREQUENTI SULLA MISSIONE DI CALCOLOSMART */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Domande Frequenti sulla Piattaforma e sulla Metodologia
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                I servizi e i calcolatori di CalcoloSmart.com sono davvero gratuiti al 100%?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sì, tutti i 30 calcolatori, gli strumenti per documenti PDF e le guide editoriali presenti su CalcoloSmart sono e rimarranno completamente gratuiti per chiunque. Non richiediamo la registrazione di un account, non imponiamo abbonamenti periodici né limitazioni sul numero di calcoli giornalieri effettuabili. Riteniamo che l’accesso a strumenti di utilità quotidiana debba essere universale e privo di ostacoli economici.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Come garantite che i miei documenti PDF non vengano letti o conservati?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                La garanzia scaturisce dall’architettura tecnica stessa del nostro software: gli script di manipolazione PDF operano all’interno del browser locale grazie a tecnologie WebAssembly. Il codice JavaScript non invia alcuna chiamata HTTP di caricamento file verso i nostri server o server terzi. Puoi verificare tu stesso questa proprietà disconnettendo temporaneamente la connessione Internet dopo aver caricato la pagina: gli strumenti continueranno a funzionare regolarmente in locale.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                I risultati dei calcolatori fiscali hanno valore legale vincolante?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                I calcoli forniti da CalcoloSmart hanno finalità informative, orientative e didattiche di elevatissima accuratezza matematica. Tuttavia, poiché la situazione tributaria individuale può essere influenzata da casistiche particolari, regimi speciali, detrazioni personali o conguagli pregressi, le simulazioni non sostituiscono in alcun caso il parere professionale o l’asseverazione ufficiale di un commercialista abilitato o di un consulente del lavoro.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Con quale frequenza vengono aggiornati gli indici e le formule?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Il nostro team monitora quotidianamente le pubblicazioni della Gazzetta Ufficiale, le circolari dell’Agenzia delle Entrate, i comunicati ISTAT e le decisioni di politica monetaria della BCE. Ogni volta che interviene una variazione normativa o un adeguamento di aliquote, gli algoritmi di calcolo e le tabelle di riferimento vengono aggiornati e rivalidati con la nostra suite di test automatizzati entro poche ore dalla vigenza formale della norma.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Come posso suggerire una nuova funzionalità o un calcolatore non ancora presente?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Accogliamo costantemente le proposte di nuovi calcolatori avanzate da professionisti, studenti e cittadini. Puoi inviare la tua idea dettagliata tramite il modulo di contatto specificando le formule applicate, i riferimenti di legge e i casi d&apos;uso tipici. Il nostro comitato editoriale valuterà la fattibilità tecnica e l&apos;interesse per la collettività, inserendo lo strumento nella roadmap di sviluppo prioritario.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Perché CalcoloSmart non richiede la creazione di un account o la registrazione via email?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                La scelta di non implementare sistemi di autenticazione o registrazione obbligatoria è un caposaldo della nostra filosofia di privacy by design. Riteniamo che chiunque debba poter calcolare il proprio stipendio netto, scorporare una fattura o unire due file PDF senza dover cedere il proprio indirizzo email o altri dati anagrafici. Eliminando la registrazione, azzeriamo alla radice il rischio di fughe di dati o ricezione di comunicazioni di spam non richieste.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Quali garanzie offrite sulla precisione del generatore di codice fiscale in caso di omocodia?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Il nostro generatore implementa fedelmente le regole stabilite dal Decreto Ministeriale del 23 dicembre 1976 e successive modifiche. L&apos;algoritmo calcola con assoluta esattezza il codice standard e include la tabella ufficiale di sostituzione delle cifre numeriche con caratteri alfabetici prevista per i casi di omocodia. Tuttavia, poiché l&apos;attribuzione del codice fiscale omocodico definitivo è prerogativa esclusiva dell&apos;Anagrafe Tributaria, lo strumento segnala chiaramente che solo la tessera emessa dal Ministero dell&apos;Economia e delle Finanze ha valore legale.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                CalcoloSmart funziona anche su tablet e smartphone senza connessione costante?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Certamente, l&apos;intera applicazione è progettata seguendo i principi del responsive web design e dell&apos;elaborazione locale. Una volta che la pagina web di un calcolatore è stata caricata nella memoria del browser, le operazioni matematiche e le conversioni possono essere eseguite anche in modalità offline. Questo rende il portale uno strumento prezioso anche per chi lavora in mobilità o in cantieri e sedi prive di copertura di rete affidabile.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
