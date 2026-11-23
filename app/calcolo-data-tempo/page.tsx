import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  Table as TableIcon,
  Award,
  HelpCircle,
  Scale,
  Sparkles,
} from 'lucide-react';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolo Data e Tempo Online: Giorni tra Date, Lavorativi, Età e Ore | CalcoloSmart',
  description:
    'Calcolatori di data e tempo online: calcolo giorni tra due date, festività e giorni lavorativi in Italia (Pasquetta), calcolo età esatta, ore di lavoro e scadenze legali.',
  alternates: {
    canonical: 'https://calcolosmart.com/calcolo-data-tempo/',
  },
};

export default function DateTimeCalculatorsPage() {
  const tools = TOOLS.filter((t) => t.category === 'data-tempo');

  const faqs = [
    {
      question: 'Come calcolano i giorni tra date i calcolatori di CalcoloSmart?',
      answer:
        'I nostri calcolatori temporali operano convertendo ciascuna data del calendario gregoriano nel rispettivo numero seriale di millisecondi UTC, sottraendo i timestamp ed effettuando la divisione per 86.400.000 millisecondi (la durata esatta di un giorno solare medio). L’algoritmo tiene conto in modo automatico degli anni bisestili (compreso il 29 febbraio) e neutralizza le oscillazioni di un’ora derivanti dal passaggio semestrale tra ora solare invernale e ora legale estiva (Daylight Saving Time).',
    },
    {
      question: 'Come vengono calcolati i giorni lavorativi feriali in Italia?',
      answer:
        'Il calcolatore dei giorni lavorativi itera giorno per giorno l’intervallo temporale prescelto escludendo innanzitutto i sabati e le domeniche (per le settimane a 5 giorni feriali). Successivamente controlla se la data coincide con una delle 11 festività nazionali italiane fisse sancite dalla Legge 260/1949 o con il Lunedì dell’Angelo (Pasquetta). La data di Pasquetta viene calcolata per qualunque anno mediante l’algoritmo astronomico computistico di Jean Meeus e Spencer Butcher.',
    },
    {
      question: 'Come si applica la regola giuridica "dies a quo non computatur in termino"?',
      answer:
        'L’art. 2963 del Codice Civile e l’art. 155 del Codice di Procedura Civile stabiliscono che nel computo dei termini legali e processuali a giorni non si calcola mai il giorno iniziale in cui si è verificata la notifica o l’evento generatore (dies a quo). Il conteggio scatta a partire dal giorno successivo, mentre il giorno finale di scadenza (dies ad quem) viene incluso nel termine fino alle ore 23:59.',
    },
    {
      question: 'Cosa accade se un termine contrattuale o legale scade di sabato o domenica?',
      answer:
        'Ai sensi dell’art. 155, comma 4 del Codice di Procedura Civile (come integrato per il sabato dalla Legge 69/2009), se il giorno di scadenza di un termine è festivo o cade di sabato, la scadenza è prorogata di diritto al primo giorno seguente non festivo (il lunedì successivo). Il nostro calcolatore di scadenze include l’opzione per verificare automaticamente se la data di arrivo richiede la proroga feriale di legge.',
    },
    {
      question: 'Come si convertono i minuti lavorativi in ore decimali per il calcolo del compenso?',
      answer:
        'Poiché le ore seguono il sistema sessagesimale (60 minuti) mentre la moneta segue il sistema decimale a base 100, per calcolare il compenso lordo è necessario convertire i minuti in frazione decimale dividendo il numero dei minuti per 60. Ad esempio, 30 minuti equivalgono a 30/60 = 0,50 ore; 45 minuti equivalgono a 45/60 = 0,75 ore. Lavorare 8 ore e 45 minuti significa quindi moltiplicare la tariffa oraria per 8,75.',
    },
    {
      question: 'Cos’è la sospensione feriale dei termini processuali nel mese di agosto?',
      answer:
        'La Legge 7 ottobre 1969, n. 742 (modificata dal D.L. 132/2014) prevede che il decorso dei termini processuali relativi alle giurisdizioni ordinarie e amministrative sia sospeso di diritto dal 1° al 31 agosto di ogni anno. Se il termine comincia a decorrere prima del 1° agosto, il conteggio si interrompe per l’intero mese e riprende a decorrere dal 1° settembre. Fanno eccezione le cause alimentari, i procedimenti cautelari urgenti e le cause di lavoro.',
    },
    {
      question: 'Come viene determinato se un anno è bisestile nel calendario gregoriano?',
      answer:
        'Secondo la regola istituita da Papa Gregorio XIII nel 1582, un anno solare è bisestile se il suo numero è divisibile per 4, a meno che non sia un anno secolare terminante con 00. Gli anni secolari sono bisestili solo se divisibili per 400. Per questa ragione, l’anno 2000 è stato bisestile (divisibile per 400), mentre il 1900 non lo è stato e il 2100 non sarà un anno bisestile.',
    },
    {
      question: 'Come influisce il cambio tra ora solare e ora legale sul conteggio delle ore lavorate?',
      answer:
        'Nella notte di passaggio tra ora solare e legale a marzo gli orologi vengono spostati in avanti di un’ora (la giornata dura 23 ore), mentre a ottobre l’orologio torna indietro di un’ora (la giornata dura 25 ore). Per i turnisti notturni che prestano servizio a cavallo delle due di notte, i Contratti Collettivi Nazionali stabiliscono l’effettiva retribuzione delle ore di presenza fisica attestate dal marcatempo badge, compensando l’ora in più autunnale con la maggiorazione per straordinario notturno.',
    },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ name: 'Calcolo Data e Tempo', url: '/calcolo-data-tempo/' }]} />

      <header className="max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold">
          <Calendar className="w-3.5 h-3.5" />
          <span>Cronometria, Calendari e Termini di Legge</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Calcolo Data e Tempo Online: Calendario Italiano, Festività e Scadenze
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Benvenuto nella sezione dedicata ai calcolatori temporali per la gestione delle scadenze legali, il conteggio dei giorni lavorativi effettivi, il calcolo dell’età anagrafica e la quantificazione delle ore lavorate. Tutti gli algoritmi rispettano il calendario gregoriano ufficiale e il codice civile italiano.
        </p>
      </header>

      {/* Griglia Strumenti Data e Tempo */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-teal-600" />
            I 6 Strumenti Cronologici di Precisione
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

      {/* MONOGRAFIA 1: LA RIFORMA GREGORIANA DEL CALENDARIO */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-7 h-7 text-teal-600 shrink-0" />
          La Riforma Gregoriana del 1582: La Nascita del Calendario Moderno a Roma
        </h2>
        <p className="leading-relaxed">
          Il sistema di misurazione del tempo civile adottato oggi dalla quasi totalità delle nazioni del mondo affonda le proprie radici a Roma, nella celebre bolla papale <em>Inter gravissimas</em> promulgata da Papa Gregorio XIII il 24 febbraio 1582. Fino a quella data, l’Europa seguiva il calendario giuliano introdotto da Giulio Cesare nel 46 a.C., il quale assumeva una durata dell’anno solare tropico pari a esattamente 365 giorni e 6 ore. Tuttavia, la reale rivoluzione astronomica della Terra attorno al Sole dura circa 365 giorni, 5 ore, 48 minuti e 46 secondi: una discrepanza apparentemente minima di circa 11 minuti all’anno.
        </p>
        <p className="leading-relaxed">
          Nel corso di sedici secoli, quel ritardo accumulato aveva sfasato il calendario civile di oltre dieci giorni rispetto agli equinozi celesti, minacciando di spostare la data della Pasqua cristiana verso i mesi estivi. Per correggere l’errore astronomico, il pontefice, supportato dai calcoli dell’astronomo calabrese Luigi Lilio e del matematico gesuita Cristoforo Clavio, ordinò la cancellazione di dieci giorni solari dal computo della storia: giovedì 4 ottobre 1582 fu seguito direttamente da venerdì 15 ottobre 1582.
        </p>
        <p className="leading-relaxed">
          Per evitare che il disallineamento si ripetesse nei secoli futuri, la riforma gregoriana modificò la regola degli anni bisestili: vennero soppressi come bisestili gli anni secolari non divisibili per 400. In virtù di questo geniale correttivo, il calendario gregoriano accumula un errore di appena un giorno ogni 3.323 anni solari, costituendo la spina dorsale computistica di tutti i nostri calcolatori di intervalli temporali e date di scadenza.
        </p>
      </section>

      {/* MONOGRAFIA 2: TABELLA DELLE 11 FESTIVITÀ NAZIONALI ITALIANE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <TableIcon className="w-7 h-7 text-indigo-600 shrink-0" />
          Tavola Sinottica delle Festività Nazionali della Repubblica Italiana
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Il nostro calcolatore di giorni lavorativi tiene conto in modo automatico delle undici festività civili e religiose statutarie fissate dalla Legge 27 maggio 1949, n. 260 e successive modifiche, integrate dalla Pasquetta mobile:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                <th className="px-4 py-3 font-bold">Data sul Calendario</th>
                <th className="px-4 py-3 font-bold">Denominazione Ufficiale della Festività</th>
                <th className="px-4 py-3 font-bold">Tipologia Normativa</th>
                <th className="px-4 py-3 font-bold">Riferimento di Legge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">1 Gennaio</td>
                <td className="px-4 py-3">Capodanno / Primo dell&apos;Anno</td>
                <td className="px-4 py-3">Festività Civile e Religiosa</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">6 Gennaio</td>
                <td className="px-4 py-3">Epifania del Signore</td>
                <td className="px-4 py-3">Festività Religiosa Concordataria</td>
                <td className="px-4 py-3">D.P.R. 792/1985</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">Mobile (Marzo/Aprile)</td>
                <td className="px-4 py-3">Lunedì dell&apos;Angelo (Pasquetta)</td>
                <td className="px-4 py-3">Festività Religiosa Mobile</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">25 Aprile</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Festa della Liberazione Nazionale</td>
                <td className="px-4 py-3">Festa Nazionale dello Stato</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">1 Maggio</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Festa del Lavoro e dei Lavoratori</td>
                <td className="px-4 py-3">Festa Nazionale dello Stato</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">2 Giugno</td>
                <td className="px-4 py-3 font-semibold text-blue-700">Festa Nazionale della Repubblica</td>
                <td className="px-4 py-3">Festa Nazionale Principale</td>
                <td className="px-4 py-3">Legge 336/2000</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">15 Agosto</td>
                <td className="px-4 py-3">Assunzione di Maria Vergine (Ferragosto)</td>
                <td className="px-4 py-3">Festività Religiosa e Civile</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">1 Novembre</td>
                <td className="px-4 py-3">Tutti i Santi (Ognissanti)</td>
                <td className="px-4 py-3">Festività Religiosa Concordataria</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">8 Dicembre</td>
                <td className="px-4 py-3">Immacolata Concezione</td>
                <td className="px-4 py-3">Festività Religiosa Concordataria</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">25 Dicembre</td>
                <td className="px-4 py-3">Natale del Signore</td>
                <td className="px-4 py-3">Festività Religiosa Concordataria</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">26 Dicembre</td>
                <td className="px-4 py-3">Santo Stefano Protomartire</td>
                <td className="px-4 py-3">Festività Religiosa Concordataria</td>
                <td className="px-4 py-3">Legge 260/1949</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* MONOGRAFIA 3: LA DISCIPLINA GIURIDICA DEI TERMINI LEGALI */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Scale className="w-7 h-7 text-indigo-600 shrink-0" />
          La Disciplina del Computo del Tempo nel Diritto Civile Italiano
        </h2>
        <p className="leading-relaxed">
          Il computo dei termini di scadenza nel diritto civile, commerciale e processuale italiano è governato da principi tassativi enunciati dall’articolo 2963 del Codice Civile e dall’articolo 155 del Codice di Procedura Civile. La regola fondamentale del diritto romano <em>dies a quo non computatur in termino</em> sancisce che non si deve conteggiare il giorno iniziale in cui si è verificato l’evento o la notifica dell’atto giudiziario. Il primo giorno utile di decorrenza del termine coincide inderogabilmente con il giorno successivo, proteggendo il destinatario dalla perdita di preziose ore lavorative nel giorno stesso della comunicazione.
        </p>
        <p className="leading-relaxed">
          Al contrario, il giorno finale di scadenza (<em>dies ad quem</em>) viene computato per intero fino alla mezzanotte delle ore 23:59. Se il giorno finale di scadenza coincide con una domenica, con una delle undici festività nazionali o con un sabato (in virtù della parificazione al giorno festivo sancita dalla Legge 18 giugno 2009, n. 69), la scadenza è prorogata di diritto al primo giorno seguente non festivo. Tale proroga automatica garantisce la piena fruibilità dei servizi postali, bancari e degli uffici giudiziari senza penalizzazioni formali per il cittadino.
        </p>
        <p className="leading-relaxed">
          Nei rapporti contrattuali tra imprese o nelle compravendite commerciali, il computo dei termini espressi a mesi o ad anni (ad esempio una garanzia biennale o un canone di locazione semestrale) segue il criterio della scadenza nel giorno corrispondente del mese di arrivo (termine <em>ex die ad diem</em>). Qualora nel mese di scadenza manchi il giorno corrispondente (come il 31 aprile o il 29 febbraio negli anni non bisestili), la legge stabilisce che il termine si compia con lo spirare dell’ultimo giorno solare di quel mese.
        </p>
      </section>

      {/* MONOGRAFIA 4: METROLOGIA ORARIA E GESTIONE AZIENDALE */}
      <section className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Clock className="w-7 h-7 text-emerald-600 shrink-0" />
          Metrologia Oraria nel Lavoro Dipendente e Turnistica Notturna
        </h2>
        <p className="leading-relaxed">
          La gestione oraria del personale dipendente regolata dal Decreto Legislativo 8 aprile 2003, n. 66 (che recepisce le direttive dell’Unione Europea sull’orario di lavoro) impone precisi obblighi di rendicontazione dei tempi di servizio effettivo. L’orario normale di lavoro è fissato convenzionalmente in quaranta ore settimanali, con un limite massimo invalicabile di quarantotto ore medie comprendenti il lavoro straordinario. Il lavoratore ha inoltre diritto inderogabile a undici ore di riposo consecutivo ogni ventiquattro ore e a un riposo settimanale di almeno ventiquattro ore consecutive ogni sette giorni.
        </p>
        <p className="leading-relaxed">
          Nelle buste paga e nei software gestionali di rilevazione delle presenze, le ore e i minuti registrati dal marcatempo badge (sistema sessagesimale a base 60) vengono convertiti in ore decimali centesimali (a base 100). Tale passaggio è indispensabile per moltiplicare linearmente il tempo lavorato per la paga oraria tabellare pattuita nel Contratto Collettivo Nazionale. Ad esempio, una timbratura di 7 ore e 36 minuti corrisponde esattamente a 7,60 ore decimali ($36 / 60 = 0,60$), mentre 8 ore e 15 minuti equivalgono a 8,25 ore.
        </p>
        <p className="leading-relaxed">
          Il nostro calcolatore di ore lavorate include la deduzione automatica della pausa pranzo obbligatoria (prevista per legge per turni superiori a sei ore continuative) e la valorizzazione del supplemento di straordinario diurno o notturno. Questo consente sia ai lavoratori sia agli uffici del personale di verificare la conformità dei cedolini paga prima dell’elaborazione finale di fine mese, prevenendo vertenze sindacali ed errori contabili.
        </p>
      </section>

      {/* Sezione FAQ con Schema.org */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-teal-600" />
            Domande Frequenti su Data, Festività e Calendari
          </h2>
        </div>
        <FaqAccordion faqs={faqs} title="Domande Frequenti sul Calcolo Data e Tempo" />
      </section>
    </div>
  );
}
