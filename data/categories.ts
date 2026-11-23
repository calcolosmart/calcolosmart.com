/**
 * CalcoloSmart.com - Categorie Strumenti
 */

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  iconName: string;
  color: string;
  toolCount: number;
}

export const CATEGORIES: Category[] = [
  {
    id: 'matematici',
    slug: 'calcolatori-matematici',
    name: 'Calcolatori Matematici',
    shortDescription: 'Percentuali, sconti, IVA, medie aritmetiche, frazioni e proporzioni veloci e affidabili.',
    metaTitle: 'Calcolatori Matematici Online Gratuiti | CalcoloSmart',
    metaDescription: 'Scopri i migliori calcolatori matematici online: calcolo percentuale, sconti, scorporo IVA, frazioni, proporzioni e media aritmetica con spiegazioni dettagliate.',
    iconName: 'Percent',
    color: 'from-blue-600 to-indigo-700',
    toolCount: 6,
  },
  {
    id: 'data-tempo',
    slug: 'calcolo-data-tempo',
    name: 'Data e Tempo',
    shortDescription: 'Calcola età esatta, giorni tra due date, scadenze contrattuali, giorni lavorativi e ore.',
    metaTitle: 'Calcolatori Data e Tempo Online | CalcoloSmart',
    metaDescription: 'Strumenti pratici per la gestione del tempo: calcola la tua età esatta, i giorni lavorativi con festività italiane, la differenza tra date e la somma delle ore.',
    iconName: 'Calendar',
    color: 'from-teal-600 to-emerald-700',
    toolCount: 6,
  },
  {
    id: 'convertitori',
    slug: 'convertitori',
    name: 'Convertitori di Unità',
    shortDescription: 'Conversioni istantanee di peso, lunghezza, distanza, temperatura, volume e valute estere.',
    metaTitle: 'Convertitori di Unità di Misura Online | CalcoloSmart',
    metaDescription: 'Converti velocemente chilogrammi in libbre, centimetri in pollici, chilometri in miglia, Celsius in Fahrenheit, litri in galloni e tassi di cambio valuta.',
    iconName: 'ArrowRightLeft',
    color: 'from-sky-600 to-blue-700',
    toolCount: 6,
  },
  {
    id: 'strumenti-pdf',
    slug: 'strumenti-pdf',
    name: 'Strumenti PDF Online',
    shortDescription: 'Unisci, dividi, comprimi e converti documenti PDF direttamente nel browser in piena privacy.',
    metaTitle: 'Strumenti PDF Online Gratuiti e Sicuri | CalcoloSmart',
    metaDescription: 'Gestisci i tuoi PDF in totale sicurezza nel tuo browser: unisci più file, estrai pagine, riduci le dimensioni e converti documenti senza inviare file a server terzi.',
    iconName: 'FileText',
    color: 'from-rose-600 to-red-700',
    toolCount: 6,
  },
  {
    id: 'italiani',
    slug: 'calcolatori-italiani',
    name: 'Calcolatori Italiani',
    shortDescription: 'Codice fiscale, bollo auto, stipendio netto mensile, TFR, simulatore ISEE e rata mutuo casa.',
    metaTitle: 'Calcolatori e Servizi Online per l’Italia | CalcoloSmart',
    metaDescription: 'Strumenti aggiornati per cittadini e contribuenti italiani: calcola codice fiscale, bollo auto con superbollo, stipendio netto con aliquote IRPEF, TFR e mutuo.',
    iconName: 'Landmark',
    color: 'from-amber-600 to-orange-700',
    toolCount: 6,
  },
];

export const categories = CATEGORIES;
