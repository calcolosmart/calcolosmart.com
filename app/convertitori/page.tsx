import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  ArrowLeftRight,
  CheckCircle2,
  Scale,
  BookOpen,
  Table as TableIcon,
  Award,
  HelpCircle,
  Globe2,
  Sparkles,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Convertitori di Unità di Misura Online: Peso, Lunghezza, Distanza, Temperatura e Volume | CalcoloSmart',
  description:
    'Convertitori online gratuiti di unità di misura: kg in libbre (lbs), cm in pollici (inches), km in miglia, gradi Celsius in Fahrenheit, litri in galloni e cambio valuta BCE.',
  alternates: {
    canonical: 'https://calcolosmart.com/convertitori/',
  },
};

export default function ConvertersPage() {
  const tools = TOOLS.filter((t) => t.category === 'convertitori');

  const faqs = [
    {
      question: 'Come garantite l’esattezza delle conversioni tra sistema metrico e imperiale?',
      answer:
        'Tutti i fattori di scala e le costanti di equivalenza impiegate nei nostri convertitori sono conformi ai parametri ufficiali ratificati dal Bureau International des Poids et Mesures (BIPM) e dall’International Yard and Pound Agreement del 1959. Le formule matematiche lavorano con precisione a virgola mobile a 64 bit e applicano costanti certificate: ad esempio, una libbra è fissata a esattamente 0,45359237 chilogrammi, mentre un pollice corrisponde esattamente a 2,54 centimetri.',
    },
    {
      question: 'Come si convertono i gradi Celsius in Fahrenheit e viceversa?',
      answer:
        'A differenza di peso e lunghezza che scalano in modo direttamente proporzionale a partire dallo zero comune, le scale termometriche Celsius e Fahrenheit possiedono punti di congelamento dell’acqua e passi termici differenti. Per convertire da Celsius a Fahrenheit si moltiplica per 1,8 (ovvero 9/5) e si sommano 32 gradi: °F = (°C × 1,8) + 32. Per il calcolo inverso da Fahrenheit a Celsius, si sottraggono prima 32 gradi e si divide il risultato per 1,8: °C = (°F - 32) / 1,8.',
    },
    {
      question: 'Qual è la differenza fondamentale tra gallone americano e gallone imperiale britannico?',
      answer:
        'Sebbene condividano la medesima denominazione storica anglosassone, i due galloni misurano volumi notevolmente diversi. Il gallone liquido statunitense (US Liquid Gallon) equivale per legge a 231 pollici cubici, pari a circa 3,78541 litri. Il gallone imperiale britannico (UK Imperial Gallon), codificato dal British Weights and Measures Act del 1824, è invece definito come il volume occupato da 10 libbre di acqua distillata e corrisponde a 4,54609 litri (circa il 20% in più rispetto a quello americano).',
    },
    {
      question: 'Qual è la differenza tra miglia terrestri e miglia nautiche marine?',
      answer:
        'Il miglio terrestre consuetudinario (Statute Mile) misura esattamente 1.609,344 metri (ovvero 5.280 piedi lineari) e viene utilizzato per la segnaletica stradale e i limiti di velocità negli Stati Uniti e nel Regno Unito. Il miglio nautico internazionale (Nautical Mile o NM) è invece una grandezza geodetica definita come la lunghezza di un minuto di arco di latitudine lungo il meridiano terrestre, fissata convenzionalmente a esattamente 1.852 metri, utilizzata per la navigazione aerea e marittima.',
    },
    {
      question: 'Come vengono aggiornati i tassi di cambio nel convertitore di valuta?',
      answer:
        'Il nostro convertitore di valuta recepisce quotidianamente i tassi di cambio ufficiali di riferimento (Euro Foreign Exchange Reference Rates) pubblicati dalla Banca Centrale Europea (BCE) intorno alle ore 16:00 CET di ogni giorno lavorativo. Questo assicura che il confronto monetario tra Euro, Dollaro USA, Sterlina Britannica, Franco Svizzero e Yen Giapponese sia costantemente allineato ai mercati finanziari internazionali senza l’applicazione di spread occulti.',
    },
    {
      question: 'Perché l’oncia per i metalli preziosi (Troy) è diversa dall’oncia alimentare?',
      answer:
        'Nel commercio al dettaglio internazionale si impiega l’oncia Avoirdupois ordinaria, pari a circa 28,3495 grammi, con sedici once per ogni libbra. Nel mercato finanziario dell’oro, dell’argento e del platino si adotta invece l’oncia Troy (derivata dalla fiera medievale di Troyes in Francia), che corrisponde a 31,1034768 grammi, con dodici once per ogni libbra troy. Confondere le due unità durante l’acquisto di lingotti o monete da investimento comporta una perdita di valore del 10%.',
    },
    {
      question: 'Come si calcola la diagonale di uno schermo TV da pollici a centimetri?',
      answer:
        'Le dimensioni commerciali degli schermi di televisori, monitor e smartphone vengono tradizionalmente espresse misurando la diagonale visibile del pannello in pollici (inches). Poiché un pollice equivale esattamente a 2,54 centimetri, è sufficiente moltiplicare il valore in pollici per 2,54. Ad esempio, uno schermo da 55 pollici possiede una diagonale di 139,7 centimetri, mentre un televisore da 65 pollici sviluppa una diagonale di 165,1 centimetri.',
    },
    {
      question: 'Il convertitore funziona anche per convertire le unità di misura in cucina estera?',
      answer:
        'Sì, il nostro convertitore è ideale per le ricette culinarie americane o anglosassoni che impiegano tazze (cups), once liquide (fluid ounces), once di peso e cucchiai (tablespoons). Il sistema esplicita la distinzione tra once di peso (massa) e once liquide (volume), consentendo a chiunque di pesare accuratamente farina, burro, latte e spezie con una normale bilancia da cucina italiana espressa in grammi e millilitri.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Convertitori di Unità', url: '/convertitori/' }]} />

      <header className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Metrologia Internazionale e Sistemi di Misura</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Convertitori di Unità di Misura Online: Formule, Tabelle e Standard BIPM
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Benvenuto nella sezione dedicata ai convertitori metrologici di precisione per la conversione rapida tra il Sistema Internazionale (metrico decimale) e i sistemi anglosassoni consuetudinari imperiali. Converti all’istante chilogrammi in libbre, centimetri in pollici, chilometri in miglia, temperature Celsius in Fahrenheit e litri in galloni con fattori di scala ufficiali.
        </p>
      </header>

      {/* Griglia Strumenti Convertitori */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-600" />
            I 6 Convertitori Metrologici Fondamentali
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

      {/* MONOGRAFIA 1: L'UNIFICAZIONE METRICA IN ITALIA DOPO IL 1861 */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-blue-600 shrink-0" />
          Dall’Anarchia dei Pesi Preunitari al Sistema Metrico Decimale in Italia
        </h2>
        <p className="leading-relaxed">
          Prima dell’Unificazione d’Italia nel 1861, la penisola italiana presentava una frammentazione metrologica caotica che paralizzava i commerci tra i vari stati preunitari. Ciascun ducato, granducato o regno utilizzava proprie unità di misura consuetudinarie, spesso con nomi identici ma valori fisici totalmente discordanti. A Firenze il <em>braccio fiorentino</em> misurava 58,36 centimetri, a Milano il <em>braccio milanese</em> valeva 59,49 centimetri, mentre a Venezia il <em>braccio da panno</em> raggiungeva i 68,34 centimetri.
        </p>
        <p className="leading-relaxed">
          La situazione era altrettanto disastrosa per la misurazione della massa e del volume dei cereali e del vino: a Genova il <em>rubbo</em> valeva 7,92 chilogrammi, nel Regno delle Due Sicilie il <em>tomolo</em> misurava 55,3 litri, mentre in Piemonte il <em>sacco</em> equivaleva a 115 litri. Subito dopo la proclamazione del Regno d&apos;Italia, il parlamento approvò la storica Legge 28 luglio 1861, n. 132, che impose per legge su tutto il territorio nazionale l’adozione esclusiva del Sistema Metrico Decimale nato dalla Rivoluzione Francese.
        </p>
        <p className="leading-relaxed">
          Furono istituite apposite commissioni per pubblicare le tavole di ragguaglio ufficiali tra le antiche unità locali e il chilogrammo, il metro e il litro. Quel gigantesco sforzo di razionalizzazione scientifica permise all&apos;Italia di entrare a pieno titolo tra i firmatari della Convenzione del Metro di Parigi del 20 maggio 1875, sancendo la nascita del Bureau International des Poids et Mesures (BIPM) che ancora oggi sovrintende agli standard fisici mondiali.
        </p>
      </section>

      {/* MONOGRAFIA 2: TABELLA DELLE CONVERSIONI FREQUENTI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Matrice Comparativa delle Grandezze Fisiche e dei Fattori di Conversione Ufficiali
        </h2>
        <p className="text-slate-600 leading-relaxed">
          La tabella seguente riassume le relazioni matematiche esatte tra le principali unità del Sistema Internazionale e i corrispondenti standard anglosassoni:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Grandezza Fisica</th>
                <th className="px-4 py-3 font-bold">Unità Sistema Internazionale (SI)</th>
                <th className="px-4 py-3 font-bold">Unità Anglosassone / Consuetudinaria</th>
                <th className="px-4 py-3 font-bold">Fattore Esatto di Conversione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Massa e Peso</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Chilogrammo (kg)</td>
                <td className="px-4 py-3">Libbra Avoirdupois (lb)</td>
                <td className="px-4 py-3 font-mono">1 lb = 0,45359237 kg</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Lunghezza Lineare</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Metro (m) / Centimetro (cm)</td>
                <td className="px-4 py-3">Pollice (in / &quot;) / Piede (ft)</td>
                <td className="px-4 py-3 font-mono">1 in = 2,54 cm; 1 ft = 30,48 cm</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Distanza Geografica</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Chilometro (km)</td>
                <td className="px-4 py-3">Miglio Terrestre / Miglio Nautico</td>
                <td className="px-4 py-3 font-mono">1 mi = 1,609344 km; 1 NM = 1,852 km</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Temperatura Termica</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Gradi Celsius (°C)</td>
                <td className="px-4 py-3">Gradi Fahrenheit (°F) / Kelvin (K)</td>
                <td className="px-4 py-3 font-mono">°F = (°C × 1,8) + 32; K = °C + 273,15</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Volume Liquido</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Litro (l / L)</td>
                <td className="px-4 py-3">Gallone Americano (US gal)</td>
                <td className="px-4 py-3 font-mono">1 US gal = 3,785411784 L</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Tasso di Cambio Valuta</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Euro (€ / EUR)</td>
                <td className="px-4 py-3">Dollaro USA ($ / USD) / GBP / CHF</td>
                <td className="px-4 py-3 font-mono">Tassi ufficiali giornalieri Banca Centrale Europea</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA 3: LA RIDEFINIZIONE DELLE COSTANTI DEL BIPM NEL 2019 */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Globe2 className="w-7 h-7 text-emerald-600 shrink-0" />
          La Rivoluzione Metrologica del 2019: Le Costanti Universali della Natura
        </h2>
        <p className="leading-relaxed">
          Il 20 maggio 2019 è entrata in vigore la più importante revisione del Sistema Internazionale di Unità di Misura dalla sua fondazione originaria. Fino a quel giorno, il chilogrammo standard era fisicamente definito da un manufatto materiale artificiale: un cilindro di platino-iridio forgiato nel 1889 e custodito sotto tre campane di vetro a vuoto nei sotterranei del BIPM a Sèvres, vicino a Parigi, noto con il nome di <em>Gran Kilo</em> (Grand K). Nonostante le massime precauzioni di conservazione, i confronti periodici avevano rivelato che il manufatto aveva perso circa 50 microgrammi di massa nell&apos;arco di un secolo rispetto alle sue copie conformi.
        </p>
        <p className="leading-relaxed">
          La 26ª Conferenza Generale dei Pesi e delle Misure ha deliberato di svincolare per sempre il chilogrammo e tutte le altre unità di base da qualsiasi manufatto umano deperibile. Oggi il chilogrammo è rigorosamente definito fissando il valore numerico esatto della <strong>costante di Planck (h)</strong> a 6,62607015 × 10⁻³⁴ J·s. Analogamente, il metro è legato alla velocità della luce nel vuoto (c = 299.792.458 m/s) e il secondo è vincolato alla frequenza di transizione iperfine dell&apos;atomo di Cesio 133.
        </p>
        <p className="leading-relaxed">
          Questa svolta epocale garantisce che le unità di misura siano universali, immutabili nel tempo e riproducibili in qualunque laboratorio scientifico sulla Terra o nello spazio senza dover dipendere da un campione fisico parigino. I nostri convertitori metrologici implementano fedelmente queste costanti universali, assicurando agli studenti, agli ingegneri e ai professionisti la massima fedeltà scientifica possibile.
        </p>
      </section>

      {/* MONOGRAFIA 4: METROLOGIA NELLA NAVIGAZIONE AEREA E MARITTIMA */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Scale className="w-7 h-7 text-teal-600 shrink-0" />
          Metrologia nella Navigazione Aerea e Marittima: Nodi, Piedi e Miglia Nautiche
        </h2>
        <p className="leading-relaxed">
          La navigazione aerea civile internazionale regolata dall’Organizzazione Internazionale dell’Aviazione Civile (ICAO) e la navigazione marittima adottano convenzioni metrologiche ibride consolidate nel corso di due secoli. Negli aerei commerciali, l’altitudine di crociera viene espressa inderogabilmente in piedi (feet), dove 1.000 piedi corrispondono esattamente a 304,8 metri lineari. Un pilota di linea che vola al livello FL360 (36.000 piedi) si trova a una quota geodetica effettiva di 10.972,8 metri sopra il livello medio del mare.
        </p>
        <p className="leading-relaxed">
          La velocità di aeromobili e navi mercantili viene quantificata in nodi nautici (knots), dove un nodo equivale esattamente a un miglio nautico percorso in un’ora (1 kt = 1,852 km/h). Questa unità di misura non è un retaggio arbitrario, ma si basa sulla geometria sferica del globo terrestre: navigare a un nodo lungo un meridiano significa percorrere esattamente un minuto di latitudine geografica ogni sessanta minuti di tempo solare.
        </p>
        <p className="leading-relaxed">
          Dover convertire rapidamente queste grandezze tra sistema metrico europeo e standard aviatori è fondamentale per ingegneri aeronautici, piloti e appassionati di meteorologia. I nostri strumenti offrono coefficienti di conversione istantanei per azzerare il rischio di malintesi di scala, prevenendo incidenti di navigazione che storicamente sono stati causati da banali errori di conversione tra libbre e chilogrammi di carburante.
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Domande Frequenti sulle Conversioni Metrologiche
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti sui Convertitori di Unità" />
      </section>
    </div>
  );
}
