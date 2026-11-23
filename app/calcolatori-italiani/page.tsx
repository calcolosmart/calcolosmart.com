import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  Landmark,
  CheckCircle2,
  Scale,
  BookOpen,
  Table as TableIcon,
  Award,
  HelpCircle,
  Building2,
  Coins,
  ShieldCheck,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolatori Fiscali e Finanziari Italiani Online: Codice Fiscale, Bollo Auto, Stipendio Netto e TFR | CalcoloSmart',
  description:
    'Suite completa di calcolatori fiscali e normativi per l’Italia: generatore di codice fiscale con omocodia, calcolo bollo auto e superbollo ACI, stipendio netto da RAL, TFR, simulatore ISEE e mutuo casa.',
  alternates: {
    canonical: 'https://calcolosmart.com/calcolatori-italiani/',
  },
};

export default function ItalianCalculatorsPage() {
  const tools = TOOLS.filter((t) => t.category === 'italiani');

  const faqs = [
    {
      question: 'Come garantite la conformità dei calcolatori fiscali alle leggi italiane?',
      answer:
        'Tutti gli algoritmi dei nostri calcolatori fiscali derivano direttamente dai testi unici vigenti nella Repubblica Italiana: il TUIR (D.P.R. 917/1986) per l’IRPEF, l’art. 2120 del Codice Civile per il TFR, le circolari dell’Agenzia delle Entrate per il codice fiscale e i tariffari regionali ACI per la tassa automobilistica. Il nostro comitato di redazione monitora costantemente la Gazzetta Ufficiale e aggiorna immediatamente le formule algebriche a ogni legge di bilancio.',
    },
    {
      question: 'Come si calcola la nuova IRPEF a tre scaglioni sullo stipendio?',
      answer:
        'A decorrere dalla riforma tributaria attuata con il D.Lgs. 216/2023, l’imposta sul reddito delle persone fisiche si articola su tre aliquote progressive: il 23% per i redditi imponibili fino a 28.000 euro, il 35% per la fascia compresa tra 28.000,01 e 50.000 euro, e il 43% per la quota eccedente i 50.000 euro annui. L’imposta lorda scaturita viene poi decurtata delle detrazioni per lavoro dipendente spettanti ai sensi dell’art. 13 del TUIR.',
    },
    {
      question: 'Come viene rivalutato il TFR maturato in azienda secondo gli indici ISTAT?',
      answer:
        'Ai sensi dell’art. 2120 del Codice Civile, il fondo TFR accantonato al 31 dicembre dell’anno precedente deve essere rivalutato con un coefficiente misto pari a un tasso fisso dell’1,50% maggiorato del 75% dell’incremento dell’indice ISTAT dei prezzi al consumo per famiglie di operai e impiegati (FOI). Sull’importo monetario scaturito da tale rivalutazione finanziaria il datore di lavoro applica un’imposta sostitutiva alla fonte pari al 17%.',
    },
    {
      question: 'Come posso sapere quanto pagherò di Superbollo per un’auto potente?',
      answer:
        'Il Superbollo erariale (D.L. 201/2011) colpisce le autovetture con potenza termica superiore a 185 kilowatt (circa 251 cavalli vapore) e ammonta a 20 euro per ogni singolo kW eccedente tale soglia. L’imposta si riduce progressivamente con l’anzianità del veicolo: dopo 5 anni scende a 12 euro/kW, dopo 10 anni a 6 euro/kW, dopo 15 anni a 3 euro/kW e si azzera del tutto al compimento del ventesimo anno dall’immatricolazione.',
    },
    {
      question: 'I risultati dei calcolatori fiscali hanno valore legale vincolante?',
      answer:
        'I nostri simulatori forniscono risposte di elevatissima accuratezza matematica e normativa basate su modelli certificati. Tuttavia, poiché la situazione tributaria individuale può essere influenzata da regimi speciali, detrazioni personali per carichi familiari, deduzioni previdenziali o crediti d’imposta pregressi, i calcoli hanno valore puramente indicativo e orientativo e non sostituiscono il parere professionale o l’asseverazione di un commercialista abilitato.',
    },
    {
      question: 'Come incide l’Assegno Unico INPS sul calcolo dello stipendio netto in busta paga?',
      answer:
        'A seguito dell’istituzione dell’Assegno Unico e Universale per i figli a carico (D.Lgs. 230/2021), le storiche detrazioni fiscali per figli fino a 21 anni e gli Assegni al Nucleo Familiare (ANF) sono stati definitivamente soppressi dal cedolino paga. L’importo del sussidio viene ora liquidato direttamente dall’INPS con accredito sul conto corrente del genitore e non concorre alla formazione del reddito imponibile IRPEF.',
    },
    {
      question: 'Come viene calcolato l’algoritmo dell’ammortamento alla francese per i mutui casa?',
      answer:
        'L’ammortamento alla francese a rata costante posticipata calcola una rata mensile immutabile applicando la formula della rendita finanziaria attuariale. All’inizio del piano, poiché il debito residuo è elevato, la rata è composta prevalentemente da quota interessi e da una piccola quota capitale. Man mano che il debito residuo decresce, la quota interessi cala progressivamente e la quota capitale rimborsata cresce geometricamente fino ad azzerare il finanziamento.',
    },
    {
      question: 'Come posso verificare se il mio codice fiscale è corretto ed esistente?',
      answer:
        'Il nostro generatore di codice fiscale calcola la sequenza ufficiale a 16 caratteri implementando il Decreto Ministeriale del 23 dicembre 1976 e il carattere di controllo CIN. Per verificare se il codice risulta regolarmente registrato nell’Anagrafe Tributaria dello Stato, è possibile utilizzare il servizio di verifica gratuita reso disponibile dall’Agenzia delle Entrate, che convalida la corrispondenza univoca tra i caratteri e l’archivio centrale dei cittadini.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Calcolatori Italiani', url: '/calcolatori-italiani/' }]} />

      <header className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold">
          <Landmark className="w-3.5 h-3.5" />
          <span>Fisco, Previdenza e Diritto Italiano</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Calcolatori Fiscali e Finanziari Italiani: Normativa, Aliquote e Tutele
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Benvenuto nella sezione dedicata ai calcolatori specifici per il sistema legislativo, tributario e previdenziale della Repubblica Italiana. Dalla generazione del codice fiscale anagrafico al calcolo del bollo auto e superbollo ACI, dalla stima dello stipendio netto alla liquidazione del TFR e alla simulazione del mutuo prima casa.
        </p>
      </header>

      {/* Griglia Strumenti Fiscali Italiani */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-emerald-600" />
            I 6 Calcolatori Istituzionali di Riferimento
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

      {/* MONOGRAFIA 1: L'ARTICOLO 53 DELLA COSTITUZIONE E IL SISTEMA TRIBUTARIO */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-emerald-600 shrink-0" />
          I Fondamenti Costituzionali del Fisco Italiano: Capacità Contributiva e Progressività
        </h2>
        <p className="leading-relaxed">
          L’ordinamento tributario della Repubblica Italiana trova la propria pietra angolare nell’<strong>articolo 53 della Costituzione</strong>, il quale sancisce due principi cardine inderogabili: <em>«Tutti sono tenuti a concorrere alle spese pubbliche in ragione della loro capacità contributiva. Il sistema tributario è informato a criteri di progressività»</em>. La capacità contributiva esprime l’idoneità economica oggettiva del singolo cittadino a privarsi di una quota della propria ricchezza per finanziare la sanità pubblica, l’istruzione, la sicurezza nazionale e i servizi sociali essenziali dello Stato.
        </p>
        <p className="leading-relaxed">
          Il criterio di progressività differenzia nettamente l’imposta sul reddito delle persone fisiche (IRPEF) dalle imposte proporzionali a tariffa fissa (come la flat tax dei forfettari o le accise sui carburanti). Con la progressività, l’aliquota media d’imposta cresce all’aumentare del reddito imponibile complessivo dichiarato, facendo sì che i cittadini con redditi più cospicui contribuiscano al bilancio statale con una quota percentualmente più elevata delle proprie entrate. Questo meccanismo redistributivo riduce le disuguaglianze sociali e attua l’obbligo di solidarietà economica enunciato dall’articolo 2 della Costituzione.
        </p>
        <p className="leading-relaxed">
          I nostri calcolatori fiscali traducono fedelmente questi precetti costituzionali all’interno di algoritmi algebrici verificabili. Sia nella quantificazione dello stipendio netto che nella simulazione dell’indicatore ISEE, la complessità delle no-tax area, delle detrazioni per lavoro dipendente ex art. 13 TUIR e delle scale di equivalenza viene gestita con la massima trasparenza numerica a tutela dei diritti del contribuente.
        </p>
      </section>

      {/* MONOGRAFIA 2: TABELLA DELLE FONTI ISTITUZIONALI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Quadro Normativo e Fonti Istituzionali dei Calcolatori Fiscali
        </h2>
        <p className="text-slate-600 leading-relaxed">
          La tabella seguente riassume le fonti legislative primarie, gli enti regolatori statali e i coefficienti applicati per ciascun calcolatore della categoria:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Calcolatore Fiscale</th>
                <th className="px-4 py-3 font-bold">Ente Istituzionale di Riferimento</th>
                <th className="px-4 py-3 font-bold">Fonte Legislativa Primaria</th>
                <th className="px-4 py-3 font-bold">Parametri Chiave Applicati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Codice Fiscale</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Agenzia delle Entrate</td>
                <td className="px-4 py-3">D.M. 23 dicembre 1976 / D.P.R. 605/1973</td>
                <td className="px-4 py-3 font-mono">16 caratteri, codici Belfiore, tabella omocodie</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Bollo Auto & Superbollo</td>
                <td className="px-4 py-3 font-semibold text-blue-700">ACI / Regioni / MEF</td>
                <td className="px-4 py-3">D.Lgs. 504/1992 / Art. 16 D.L. 201/2011</td>
                <td className="px-4 py-3 font-mono">kW potenza, classe Euro, 20 €/kW oltre 185 kW</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Calcolo TFR</td>
                <td className="px-4 py-3 font-semibold text-blue-700">INPS / ISTAT</td>
                <td className="px-4 py-3">Art. 2120 Codice Civile / L. 297/1982</td>
                <td className="px-4 py-3 font-mono">RAL / 13,5; rivalutazione 1,5% + 75% FOI; imposta 17%</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Stipendio Netto</td>
                <td className="px-4 py-3 font-semibold text-blue-700">MEF / INPS / Agenzia Entrate</td>
                <td className="px-4 py-3">D.P.R. 917/1986 (TUIR) / D.Lgs. 216/2023</td>
                <td className="px-4 py-3 font-mono">INPS 9,19%, scaglioni IRPEF 23-35-43%, detrazioni art. 13</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Simulatore ISEE</td>
                <td className="px-4 py-3 font-semibold text-blue-700">INPS / Ministero del Lavoro</td>
                <td className="px-4 py-3">D.P.C.M. 159/2013 / D.Lgs. 109/1998</td>
                <td className="px-4 py-3 font-mono">ISR + 20% ISP / scala equivalenza; franchigia 52.500 €</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Rata Mutuo</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Banca d&apos;Italia / BCE</td>
                <td className="px-4 py-3">D.Lgs. 385/1993 (TUB) / L. 40/2007 (Bersani)</td>
                <td className="px-4 py-3 font-mono">Ammortamento francese rata costante, TAEG, surroga</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA 3: IL MODELLO PREVIDENZIALE E LE DETRAZIONI DEL TUIR */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Building2 className="w-7 h-7 text-emerald-600 shrink-0" />
          Il Sistema Previdenziale INPS e la Gestione delle Detrazioni Fiscali
        </h2>
        <p className="leading-relaxed">
          Il sistema pensionistico e previdenziale della Repubblica Italiana è fondato sul modello a ripartizione gestito dall’Istituto Nazionale della Previdenza Sociale (INPS). In tale modello, i contributi IVS obbligatori versati dai lavoratori attivi e dalle imprese non vengono accantonati in conti patrimoniali individuali capitalizzati, ma servono a finanziare direttamente l’erogazione degli assegni pensionistici correnti della generazione a riposo. Questo patto intergenerazionale rende indispensabile per ogni cittadino verificare la regolarità del proprio estratto conto contributivo e comprendere le trattenute applicate in busta paga.
        </p>
        <p className="leading-relaxed">
          Dal punto di vista dell’imposizione fiscale, il Testo Unico delle Imposte sui Redditi (TUIR) garantisce la piena deducibilità dei contributi previdenziali obbligatori versati all’INPS ai sensi dell’articolo 10. Ciò significa che lo Stato applica l’IRPEF unicamente sul reddito netto rimanente, evitando una doppia imposizione fiscale sui versamenti pensionistici. A tale beneficio si affiancano le detrazioni per lavoro dipendente e per oneri sostenuti (spese sanitarie, interessi passivi sui mutui prima casa ed erogazioni liberali), che riducono l’IRPEF netta fino a consentire a milioni di famiglie di rimanere nella no-tax area protetta.
        </p>
        <p className="leading-relaxed">
          I nostri calcolatori fiscali offrono una simulazione fedele e affidabile che riproduce fedelmente i flussi contabili dei software ufficiali dell’Agenzia delle Entrate e dell’INPS. Grazie a questa trasparenza computazionale, lavoratori, pensionati e partite IVA possono pianificare con serenità le proprie scadenze tributarie, prevenendo brutte sorprese in sede di dichiarazione 730 o Modello Redditi Persone Fisiche.
        </p>
      </section>

      {/* MONOGRAFIA 4: LO STATUTO DEI DIRITTI DEL CONTRIBUENTE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Scale className="w-7 h-7 text-indigo-600 shrink-0" />
          Lo Statuto dei Diritti del Contribuente e la Certezza del Diritto Tributario
        </h2>
        <p className="leading-relaxed">
          Il rapporto tra cittadino contribuente e fisco statale è stato profondamente riformato dalla <strong>Legge 27 luglio 2000, n. 212</strong> (lo Statuto dei Diritti del Contribuente), che ha recepito i principi di chiarezza, leale collaborazione e buona fede nell’azione amministrativa. L’articolo 3 sancisce il principio fondamentale della non retroattività delle norme tributarie: le nuove imposte o l’innalzamento di aliquote possono applicarsi esclusivamente a fatti e redditi verificatisi successivamente alla data di entrata in vigore della legge, impedendo prelievi arbitrari su periodi d’imposta già chiusi.
        </p>
        <p className="leading-relaxed">
          Un altro presidio insostituibile a favore del cittadino è il principio di tutela dell’affidamento e della buona fede enunciato dall’articolo 10. Se un contribuente compie un errore formale nel calcolo di un tributo o nell’interpretazione di una norma ambigua conformandosi a indicazioni precedentemente fornite dall’amministrazione finanziaria con circolari o risoluzioni, non possono essergli irrogate sanzioni né richiesti interessi moratori. Inoltre, le sanzioni amministrative pecuniarie non si applicano mai quando la violazione deriva da obiettive condizioni di incertezza sulla portata della norma.
        </p>
        <p className="leading-relaxed">
          CalcoloSmart sposa integralmente lo spirito di trasparenza dello Statuto del Contribuente: i nostri simulatori mettono a disposizione di chiunque gli strumenti algebrici necessari per verificare la correttezza delle pretese impositive dello Stato, contrastando il disorientamento burocratico e promuovendo una cittadinanza attiva consapevole dei propri doveri fiscali e dei propri diritti economici.
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-emerald-600" />
            Domande Frequenti sul Fisco e sulla Previdenza Italiana
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti sui Calcolatori Fiscali Italiani" />
      </section>
    </div>
  );
}
