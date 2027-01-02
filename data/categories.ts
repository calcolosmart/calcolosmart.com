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
    metaTitle: 'Calcolatori Matematici Online Gratuiti',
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
    metaTitle: 'Calcolatori Data e Tempo Online',
    metaDescription: 'Strumenti pratici per la gestione del tempo: calcola la tua età esatta, i giorni lavorativi con festività italiane, la differenza tra date e la somma delle ore.',
    iconName: 'Calendar',
    color: 'from-teal-600 to-emerald-700',
    toolCount: 6,
  },
  {
    id: 'convertitori',
    slug: 'convertitori',
    name: 'Convertitori di Unità',
    shortDescription: 'Conversioni di unità fisiche e calcolo valutario dimostrativo con tassi statici di esempio.',
    metaTitle: 'Convertitori di Unità di Misura Online',
    metaDescription: 'Converti unità di peso, lunghezza, distanza, temperatura e volume. Il convertitore valuta usa tassi statici di esempio non aggiornati in tempo reale.',
    iconName: 'ArrowRightLeft',
    color: 'from-sky-600 to-blue-700',
    toolCount: 6,
  },
  {
    id: 'strumenti-pdf',
    slug: 'strumenti-pdf',
    name: 'Strumenti PDF Online',
    shortDescription: 'Crea PDF da testo, leggi metadati, unisci file, estrai pagine e ottimizza la struttura PDF nel browser.',
    metaTitle: 'Strumenti PDF Online: Creare, Unire, Dividere e Ottimizzare',
    metaDescription: 'Crea PDF da testo, leggi le informazioni dei file, unisci documenti, estrai pagine e ottimizza la struttura di un PDF nel browser. Le funzioni e i limiti sono descritti nelle singole pagine.',
    iconName: 'FileText',
    color: 'from-rose-600 to-red-700',
    toolCount: 6,
  },
  {
    id: 'italiani',
    slug: 'calcolatori-italiani',
    name: 'Calcolatori Italiani',
    shortDescription: 'Codice fiscale, bollo auto, stipendio netto, tredicesima, TFR, ISEE, assegno unico, bonus asilo nido, bonus nuovi nati, bonus mamme lavoratrici, congedo parentale, indennità maternità e paternità, NASpI, IMU, assegno di inclusione, supporto formazione e lavoro, regime forfettario, cedolare secca, bonus sociale bollette e rata mutuo casa.',
    metaTitle: 'Calcolatori e Servizi Online per l’Italia',
    metaDescription: 'Strumenti informativi per codice fiscale, bollo auto, stipendio netto, tredicesima, TFR, ISEE ordinario e familiare, assegno unico, bonus asilo nido, bonus nuovi nati, bonus mamme lavoratrici, congedo parentale, indennità maternità e paternità, NASpI, IMU, assegno di inclusione, supporto formazione e lavoro, regime forfettario, cedolare secca, bonus sociale bollette e rata del mutuo. I risultati non sono certificazioni ufficiali.',
    iconName: 'Landmark',
    color: 'from-amber-600 to-orange-700',
    toolCount: 20,
  },
];

export const categories = CATEGORIES;
