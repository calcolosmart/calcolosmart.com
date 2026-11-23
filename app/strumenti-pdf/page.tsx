import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  FileText,
  CheckCircle2,
  Lock,
  BookOpen,
  Table as TableIcon,
  Award,
  HelpCircle,
  ShieldCheck,
  Cpu,
  Layers,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Strumenti PDF Online Gratuiti e Sicuri: Unisci, Dividi, Comprimi e Converti | CalcoloSmart',
  description:
    'Strumenti PDF online gratuiti e riservati al 100%: unisci più PDF, dividi ed estrai pagine, comprimi le dimensioni del file, converti da Word a PDF e viceversa senza caricare file su server.',
  alternates: {
    canonical: 'https://calcolosmart.com/strumenti-pdf/',
  },
};

export default function PdfToolsPage() {
  const tools = TOOLS.filter((t) => t.category === 'strumenti-pdf');

  const faqs = [
    {
      question: 'Come garantite la sicurezza e la riservatezza dei miei file PDF?',
      answer:
        'A differenza della quasi totalità dei siti concorrenti che trasmettono i file PDF su server remoti per l’elaborazione, CalcoloSmart adotta un’architettura puramente Client-Side Zero-Knowledge. L’intero codice di manipolazione dei documenti (basato su standard moderni JavaScript e WebAssembly con librerie certificate come pdf-lib) viene eseguito in locale all’interno della sandbox del tuo browser web. Nessun byte del tuo documento lascia il tuo computer o smartphone né viaggia attraverso la rete.',
    },
    {
      question: 'Esiste un limite massimo alla dimensione dei file PDF caricabili?',
      answer:
        'Poiché l’elaborazione sfrutta unicamente la potenza di calcolo e la memoria RAM del tuo dispositivo personale, CalcoloSmart non impone limiti arbitrari di upload o code di attesa a pagamento. È possibile unire, dividere o comprimere documenti di decine o centinaia di megabyte con la massima fluidità consentita dal tuo browser web. L’assenza di trasferimenti di rete rende le operazioni quasi istantanee anche su documenti voluminosi con centinaia di pagine.',
    },
    {
      question: 'Cos’è il formato PDF/A richiesto dalla Pubblica Amministrazione italiana?',
      answer:
        'Il PDF/A è una versione standardizzata a livello internazionale (ISO 19005) progettata specificamente per l’archiviazione digitale a lungo termine dei documenti elettronici. Il formato vieta l’inclusione di elementi che potrebbero compromettere la leggibilità futura del file, quali caratteri tipografici non incorporati, collegamenti esterni a internet, codice eseguibile JavaScript o crittografia complessa. È il formato obbligatorio per il deposito telematico degli atti giudiziari e per i bandi della PA.',
    },
    {
      question: 'Come funziona la compressione dei PDF senza perdere leggibilità?',
      answer:
        'Il nostro strumento di compressione PDF analizza la struttura gerarchica interna del documento e rimuove metadati obsoleti, miniature duplicate di anteprima e oggetti orfani non referenziati. Contestualmente, ricomprime i flussi grafici vettoriali e le immagini raster ad alta risoluzione applicando algoritmi di ricampionamento bilanciati che riducono drasticamente il peso in megabyte preservando la perfetta nitidezza dei testi per la stampa o l’invio via email.',
    },
    {
      question: 'Posso riordinare liberamente le pagine prima di unire più file PDF?',
      answer:
        'Certamente, lo strumento Unisci PDF offre un’interfaccia interattiva drag-and-drop con anteprime visuali che consente di modificare la sequenza dei file o delle singole pagine prima di generare il documento finale. Puoi trascinare le pagine per posizionarle nell’ordine desiderato, eliminare pagine superflue o ruotare fogli scansionati capovolti con un semplice clic prima di scaricare il PDF combinato.',
    },
    {
      question: 'Gli strumenti PDF di CalcoloSmart funzionano anche senza connessione internet?',
      answer:
        'Sì, una volta aperta la pagina dello strumento nel tuo browser web, tutti gli asset di calcolo e le librerie WebAssembly rimangono caricati nella cache del dispositivo. Puoi disconnettere la connessione Wi-Fi o mettere il computer in modalità aereo e continuare a unire, dividere o comprimere i tuoi documenti in totale sicurezza. Questo rende CalcoloSmart lo strumento prediletto da studi legali, commercialisti e strutture sanitarie vincolati dal segreto professionale.',
    },
    {
      question: 'Come posso dividere un PDF pesante estraendo solo le pagine che mi interessano?',
      answer:
        'Accedendo allo strumento Dividi PDF, puoi specificare l’intervallo esatto di pagine da estrarre (ad esempio digitando 1-5, 8, 12-15) oppure richiedere la separazione automatica di ciascuna singola pagina in un file PDF autonomo. Il browser isola le pagine selezionate e genera un archivio pulito e leggero pronto per il download immediato in frazioni di secondo senza alterare il file sorgente originale.',
    },
    {
      question: 'I PDF convertiti mantengono la formattazione grafica e i caratteri originali?',
      answer:
        'Sì, la conversione da Word o testo a PDF preserva la gabbia d’impaginazione standard A4, i margini tipografici di sicurezza, i rientri di paragrafo e le gerarchie dei titoli, incorporando direttamente i glifi dei font all’interno del file binario. Il documento PDF generato risulta identico su qualsiasi sistema operativo (Windows, macOS, Linux, Android, iOS) e rispetta le specifiche di stampa professionale a 300 DPI.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Strumenti PDF', url: '/strumenti-pdf/' }]} />

      <header className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-semibold">
          <FileText className="w-3.5 h-3.5" />
          <span>Gestione Documentale e Privacy Client-Side</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Strumenti PDF Online Gratuiti e Sicuri: Privacy 100% Client-Side
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Benvenuto nella suite di utilità documentali per file PDF interamente eseguita all’interno del tuo browser. Unisci più PDF in un unico file, dividi ed estrai pagine singole, comprimi i megabyte senza perdita di qualità e converti documenti con la certezza che nessun file venga mai caricato sui nostri server.
        </p>
      </header>

      {/* Griglia Strumenti PDF */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-red-600" />
            I 6 Strumenti PDF Essenziali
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

      {/* MONOGRAFIA 1: LO STANDARD ISO 32000 E IL PDF/A NELLA PA ITALIANA */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-red-600 shrink-0" />
          Lo Standard ISO 32000 e il Ruolo del Formato PDF/A nell’Amministrazione Digitale
        </h2>
        <p className="leading-relaxed">
          Il Portable Document Format (PDF) è stato originariamente sviluppato da Adobe Systems all’inizio degli anni Novanta e successivamente donato alla collettività internazionale, divenendo uno standard aperto formalmente ratificato dall’International Organization for Standardization con la norma <strong>ISO 32000-1:2008</strong> e il successivo aggiornamento ISO 32000-2:2020. L’obiettivo architetturale del PDF era quello di consentire lo scambio universale di documenti preservandone fedelmente l’aspetto tipografico, la disposizione delle immagini e la formattazione dei testi, indipendentemente dal dispositivo hardware, dal sistema operativo o dal software utilizzato per la visualizzazione.
        </p>
        <p className="leading-relaxed">
          In Italia, con l’entrata in vigore del Codice dell’Amministrazione Digitale (CAD, Decreto Legislativo 7 marzo 2005, n. 82) e delle Linee Guida dell’Agenzia per l’Italia Digitale (AgID) sulla formazione e conservazione dei documenti informatici, il formato <strong>PDF/A (ISO 19005)</strong> è stato eletto a standard legale obbligatorio per la conservazione sostitutiva a lungo termine. I tribunali per il Processo Civile Telematico (PCT), l’Agenzia delle Entrate per la trasmissione dei bilanci societari e le stazioni appaltanti per i bandi pubblici richiedono rigorosamente documenti in formato PDF/A, al fine di garantire che il file conservi intatta la propria leggibilità semantica anche a distanza di decenni.
        </p>
        <p className="leading-relaxed">
          Il formato PDF/A impone restrizioni severe: tutti i caratteri tipografici devono essere fisicamente incorporati all’interno del file binario per evitare sostituzioni casuali di font; non è consentito l’uso di trasparenze grafiche avanzate non standardizzate, di collegamenti a risorse ipertestuali esterne volatili o di script interattivi che potrebbero introdurre vettori di attacco informatico. I nostri strumenti di generazione e conversione PDF rispettano questi rigidi vincoli strutturali, producendo documenti stabili e pienamente conformi alle linee guida AgID.
        </p>
      </section>

      {/* MONOGRAFIA 2: TABELLA COMPARATIVA DEGLI STRUMENTI PDF */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Matrice delle Funzionalità e Specifiche Tecniche della Suite PDF
        </h2>
        <p className="text-slate-600 leading-relaxed">
          La tabella seguente riassume le caratteristiche tecniche, gli algoritmi di elaborazione e i casi d’uso prevalenti per ciascuno dei sei strumenti PDF disponibili su CalcoloSmart:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Strumento PDF</th>
                <th className="px-4 py-3 font-bold">Motore di Elaborazione</th>
                <th className="px-4 py-3 font-bold">Livello di Privacy</th>
                <th className="px-4 py-3 font-bold">Caso d’Uso Principale nella PA o Azienda</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Unisci PDF</td>
                <td className="px-4 py-3 font-mono">pdf-lib / WebAssembly</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Fascicoli processuali telematici, contratti con allegati</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Dividi PDF</td>
                <td className="px-4 py-3 font-mono">DOM Memory Stream</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Separazione cedolini paga collettivi, estrazione visure</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Comprimi PDF</td>
                <td className="px-4 py-3 font-mono">FlateDecode / Deflate Stream</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Invio allegati via PEC (limite 30 MB) e portali pubblici</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Da Word a PDF</td>
                <td className="px-4 py-3 font-mono">Canvas Layout Engine</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Trasformazione relazioni tecniche, lettere formali A4</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Da PDF a Word</td>
                <td className="px-4 py-3 font-mono">Text Extraction Stream</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Recupero testo modificabile da contratti o capitolati</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Convertitore PDF</td>
                <td className="px-4 py-3 font-mono">Multi-Format Parser</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">100% Client-Side Locale</td>
                <td className="px-4 py-3">Ispezione metadati, controllo conformità e layout</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA 3: L'ARCHITETTURA ZERO-KNOWLEDGE E IL SEGRETO PROFESSIONALE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-7 h-7 text-emerald-600 shrink-0" />
          La Privacy Client-Side Zero-Knowledge a Tutela del Segreto Professionale
        </h2>
        <p className="leading-relaxed">
          Nel mondo dei servizi web gratuiti per la manipolazione di documenti PDF, la stragrande maggioranza dei portali concorrenti adotta un modello operativo centralizzato basato su server: quando l’utente seleziona un file, questo viene trasmesso tramite protocollo HTTP a una macchina remota situata spesso al di fuori dell’Unione Europea, elaborato in cloud e memorizzato temporaneamente su dischi rigidi condivisi. Questo paradigma espone i documenti a rischi gravissimi di intercettazione di rete, accessi non autorizzati da parte di amministratori di sistema terzi e violazioni dell’obbligo di riservatezza imposto dal GDPR (Regolamento UE 2016/679).
        </p>
        <p className="leading-relaxed">
          Per gli avvocati iscritti all’Albo, i commercialisti, i consulenti del lavoro e i medici chirurghi, il trattamento di atti giudiziari, dichiarazioni dei redditi o cartelle cliniche tramite server cloud non conformi costituisce una violazione deontologica del segreto professionale perseguibile civilmente e penalmente. CalcoloSmart risolve alla radice questa criticità adottando un’architettura puramente <strong>Client-Side Zero-Knowledge</strong>.
        </p>
        <p className="leading-relaxed">
          Grazie all’impiego di motori WebAssembly certificati e all’elaborazione in memoria volatile (RAM) locale del browser, i tuoi file non lasciano mai il perimetro del tuo personal computer o tablet. I nostri server web ospitano unicamente il codice JavaScript statico dell’applicazione e ignorano del tutto il contenuto dei documenti manipolati. Questa garanzia tecnologica nativa rende la nostra piattaforma la scelta d’elezione per studi legali e strutture sanitarie che esigono il massimo rigore nella tutela dei dati personali dei propri assistiti.
        </p>
      </section>

      {/* MONOGRAFIA 4: FIRMA DIGITALE QUALIFICATA E FORMATO PADES */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Lock className="w-7 h-7 text-indigo-600 shrink-0" />
          Firma Digitale Qualificata: Differenza tra Standard PAdES e Busta Crittografica CAdES
        </h2>
        <p className="leading-relaxed">
          Nell’ordinamento giuridico italiano ed europeo regolato dal Regolamento eIDAS (UE 910/2014) e dal CAD (D.Lgs. 82/2005), la sottoscrizione dei documenti informatici può avvenire secondo due formati primari: la firma <strong>PAdES (PDF Advanced Electronic Signatures)</strong> e la busta crittografica <strong>CAdES (CMS Advanced Electronic Signatures)</strong> con estensione .p7m. Il formato PAdES integra la firma digitale direttamente all’interno della struttura binaria del file PDF originario, consentendo di visualizzare e verificare il documento con un comune lettore PDF gratuito senza dover installare software dedicati di estrazione.
        </p>
        <p className="leading-relaxed">
          La firma PAdES presenta il vantaggio straordinario di mantenere inalterata l’estensione nativa .pdf del file, garantendo la compatibilità con i sistemi di posta elettronica certificata (PEC) e consentendo l’apposizione di un contrassegno grafico visuale (coccarda o timbro digitale con data e ora certa) direttamente sulla pagina desiderata del documento. La busta CAdES (.p7m) incapsula invece il file all’interno di un involucro cifrato esterno, rendendolo illeggibile ai destinatari privi di un lettore di firma qualificato.
        </p>
        <p className="leading-relaxed">
          Quando si uniscono o si comprimono documenti PDF destinati all’apposizione della firma digitale, è fondamentale che l’operazione di unione o compressione venga eseguita prima della firma stessa. Apporre una modifica strutturale a un documento già firmato digitalmente, infatti, altera l’hash crittografico di controllo (impronta SHA-256), invalidando irrimediabilmente la firma del sottoscrittore e privando l’atto della propria piena efficacia probatoria ai sensi dell’articolo 2702 del Codice Civile.
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-red-600" />
            Domande Frequenti sugli Strumenti PDF Online
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti sugli Strumenti PDF" />
      </section>
    </div>
  );
}
