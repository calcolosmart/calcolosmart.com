/**
 * CalcoloSmart.com - Guide 2026 riscritte con fonti ufficiali
 * (sostituiscono le versioni non pubblicate di articles-part3 per questi slug)
 */

import { Article } from './articles-types';

export const ARTICLES_GUIDES2026: Article[] = [
  {
    slug: 'aliquote-irpef-2026',
    title: 'Aliquote IRPEF 2026: Scaglioni, Tabella ed Esempi di Calcolo',
    metaTitle: 'Aliquote IRPEF 2026: Scaglioni 23%, 33% e 43%',
    metaDescription:
      'Scaglioni IRPEF 2026: 23% fino a 28.000 euro, 33% fino a 50.000, 43% oltre. Tabella, formula per scaglione ed esempi con imposta lorda.',
    excerpt:
      'Dal 2026 la seconda aliquota IRPEF scende dal 35% al 33%: ecco la tabella degli scaglioni, come si calcola l’imposta lorda e tre esempi numerici.',
    publishDate: '2026-12-17',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Calcolatore Stipendio Netto',
    content: `
## Gli scaglioni IRPEF nel 2026

Per il periodo d’imposta 2026 l’IRPEF si calcola con tre scaglioni di reddito imponibile. La legge di Bilancio 2026 (legge 30 dicembre 2025, n. 199) ha ridotto l’aliquota del secondo scaglione dal 35% al 33%; primo e terzo scaglione restano invariati.

| Reddito imponibile annuo | Aliquota | Imposta lorda sullo scaglione |
| --- | --- | --- |
| Fino a 28.000 € | 23% | 23% del reddito (max 6.440 €) |
| Oltre 28.000 € e fino a 50.000 € | 33% | 6.440 € + 33% della parte oltre 28.000 € |
| Oltre 50.000 € | 43% | 13.700 € + 43% della parte oltre 50.000 € |

L’aliquota si applica solo alla parte di reddito compresa nello scaglione, non all’intero reddito: superare una soglia non fa perdere il vantaggio degli scaglioni inferiori.

## Che cos’è il reddito imponibile

Per un lavoratore dipendente il reddito imponibile ai fini IRPEF è, in prima approssimazione, la retribuzione lorda annua (RAL) meno i contributi previdenziali a carico del lavoratore, che sono deducibili. Dall’imposta lorda così calcolata si sottraggono poi le detrazioni spettanti (ad esempio quella per lavoro dipendente) per ottenere l’IRPEF netta, a cui si aggiungono le addizionali regionale e comunale.

## Esempi di imposta lorda

- **Imponibile 20.000 €:** tutto nel primo scaglione. Imposta lorda = 20.000 × 23% = **4.600 €**.
- **Imponibile 35.000 €:** 6.440 € sul primo scaglione + 33% di 7.000 € = 6.440 + 2.310 = **8.750 €**. Con la vecchia aliquota del 35% sarebbero stati 8.890 €: il taglio vale 140 € a questo livello di reddito.
- **Imponibile 60.000 €:** 13.700 € fino a 50.000 € + 43% di 10.000 € = 13.700 + 4.300 = **18.000 €**.

Il risparmio massimo del taglio dal 35% al 33% è di 440 € l’anno (2% dei 22.000 € del secondo scaglione) per chi ha un imponibile di almeno 50.000 €, con i correttivi previsti per i redditi più elevati.

## Aliquota marginale e aliquota media

L’aliquota marginale è quella applicata all’ultimo euro guadagnato (ad esempio 33% con imponibile di 35.000 €); l’aliquota media è il rapporto tra imposta e reddito (8.750 / 35.000 = 25%). Per valutare l’effetto di un aumento di stipendio conta l’aliquota marginale, insieme a contributi e detrazioni che si riducono al crescere del reddito.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — scheda “Aliquote e calcolo dell’Irpef”, aggiornata dopo la legge di Bilancio 2026.
- Legge 30 dicembre 2025, n. 199 (legge di Bilancio 2026), art. 1, comma 3.
- Per stimare il netto mensile a partire dalla RAL usa il nostro calcolatore stipendio netto, che applica questi scaglioni con le ipotesi dichiarate in pagina.
`,
    faqs: [
      {
        question: 'Quali sono le aliquote IRPEF nel 2026?',
        answer:
          '23% fino a 28.000 euro di reddito imponibile, 33% oltre 28.000 e fino a 50.000 euro, 43% oltre 50.000 euro. La seconda aliquota è scesa dal 35% al 33% con la legge di Bilancio 2026.',
      },
      {
        question: 'Se supero i 28.000 euro pago il 33% su tutto il reddito?',
        answer:
          'No. Il 33% si applica solo alla parte di reddito oltre 28.000 euro; la parte fino a 28.000 euro resta tassata al 23%.',
      },
      {
        question: 'Gli scaglioni si applicano alla RAL?',
        answer:
          'Si applicano al reddito imponibile: per i dipendenti, in genere la RAL meno i contributi previdenziali a carico del lavoratore. Dall’imposta lorda si sottraggono poi le detrazioni.',
      },
    ],
  },
  {
    slug: 'detrazioni-lavoro-dipendente-2026',
    title: 'Detrazioni Lavoro Dipendente 2026: Tabella, Formula ed Esempi',
    metaTitle: 'Detrazioni Lavoro Dipendente 2026: Tabella e Formula',
    metaDescription:
      'Detrazione per lavoro dipendente 2026 (art. 13 TUIR): 1.955 euro fino a 15.000 euro di reddito, formula decrescente fino a 50.000, maggiorazione di 65 euro.',
    excerpt:
      'Come funziona la detrazione per lavoro dipendente nel 2026: importi per fascia di reddito, formula di calcolo, maggiorazione di 65 euro ed esempi.',
    publishDate: '2026-12-17',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Calcolatore Stipendio Netto',
    content: `
## Che cos’è la detrazione per lavoro dipendente

La detrazione per lavoro dipendente (art. 13 del TUIR) riduce l’IRPEF lorda di chi percepisce redditi da lavoro dipendente e assimilati. Spetta in misura piena ai redditi più bassi e diminuisce al crescere del reddito complessivo, fino ad azzerarsi a 50.000 euro. È rapportata al periodo di lavoro nell’anno: chi lavora solo alcuni mesi ne fruisce in proporzione ai giorni lavorati.

## Tabella 2026 per fascia di reddito

| Reddito complessivo annuo | Detrazione annua |
| --- | --- |
| Fino a 15.000 € | 1.955 € |
| Oltre 15.000 € e fino a 28.000 € | 1.910 € + 1.190 € × (28.000 − reddito) / 13.000 |
| Oltre 28.000 € e fino a 50.000 € | 1.910 € × (50.000 − reddito) / 22.000 |
| Oltre 50.000 € | 0 € |

Per redditi complessivi oltre 25.000 e fino a 35.000 euro la detrazione è aumentata di **65 euro**. La detrazione non può superare l’imposta lorda: l’eccedenza non viene rimborsata.

## Esempi di calcolo

- **Reddito 12.000 €:** detrazione piena di **1.955 €**. L’IRPEF lorda è 2.760 € (23% di 12.000), quindi l’imposta netta prima delle addizionali scende a 805 €.
- **Reddito 20.000 €:** 1.910 + 1.190 × (8.000 / 13.000) = 1.910 + 732 = **2.642 €** circa.
- **Reddito 30.000 €:** 1.910 × (20.000 / 22.000) = 1.736 €, più la maggiorazione di 65 € = **1.801 €** circa.
- **Reddito 45.000 €:** 1.910 × (5.000 / 22.000) = **434 €** circa.

## No tax area

Grazie alla detrazione, i redditi da lavoro dipendente fino a circa 8.500 euro risultano di fatto esenti da IRPEF: l’imposta lorda (23% di 8.500 = 1.955 €) è interamente assorbita dalla detrazione. È la cosiddetta “no tax area” per i dipendenti.

## Detrazione, trattamento integrativo e taglio del cuneo

La detrazione ex art. 13 si cumula, alle condizioni previste, con il trattamento integrativo e con le misure di riduzione del cuneo fiscale per i redditi medio-bassi (somma esente e ulteriore detrazione). Requisiti e importi dipendono dal reddito complessivo e vanno verificati sulle pagine ufficiali, perché cambiano con le leggi di bilancio.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — detrazioni per lavoro dipendente e trattamento integrativo.
- Art. 13 del TUIR (D.P.R. 917/1986) per importi e formula.
- Il nostro calcolatore stipendio netto applica questa detrazione su base annua intera, con le ipotesi dichiarate in pagina.
`,
    faqs: [
      {
        question: 'Quanto vale la detrazione per lavoro dipendente nel 2026?',
        answer:
          '1.955 euro per redditi fino a 15.000 euro, poi decrescente con la formula dell’art. 13 TUIR fino ad azzerarsi a 50.000 euro, con una maggiorazione di 65 euro tra 25.000 e 35.000 euro.',
      },
      {
        question: 'La detrazione spetta anche per pochi mesi di lavoro?',
        answer:
          'Sì, ma è rapportata al periodo di lavoro nell’anno: viene riconosciuta in proporzione ai giorni lavorati.',
      },
      {
        question: 'Che cos’è la no tax area per i dipendenti?',
        answer:
          'È la soglia, intorno a 8.500 euro di reddito, fino alla quale la detrazione assorbe interamente l’IRPEF lorda, rendendo il reddito di fatto esente.',
      },
    ],
  },
  {
    slug: 'contributi-inps-busta-paga-2026',
    title: 'Contributi INPS in Busta Paga 2026: Aliquota del Lavoratore ed Esempi',
    metaTitle: 'Contributi INPS Busta Paga 2026: 9,19% a Carico del Lavoratore',
    metaDescription:
      'Contributi INPS a carico del lavoratore dipendente nel 2026: aliquota ordinaria 9,19%, aliquota aggiuntiva, massimale, apprendisti ed esempi in busta paga.',
    excerpt:
      'Quanto trattiene l’INPS dalla busta paga nel 2026: aliquota ordinaria del 9,19%, casi particolari, massimale contributivo ed esempi numerici.',
    publishDate: '2026-12-17',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Calcolatore Stipendio Netto',
    content: `
## L’aliquota ordinaria a carico del lavoratore

Per la generalità dei lavoratori dipendenti l’aliquota contributiva IVS (invalidità, vecchiaia e superstiti) a carico del lavoratore è il **9,19%** della retribuzione imponibile previdenziale. È la trattenuta che in busta paga compare come contributi INPS a carico del dipendente; la quota a carico del datore di lavoro è separata e più elevata, e non riduce lo stipendio netto.

I contributi a carico del lavoratore sono deducibili dal reddito ai fini IRPEF: l’imposta si calcola quindi sulla retribuzione al netto di questa trattenuta.

## Esempi

- **RAL 25.000 €:** contributi = 25.000 × 9,19% = **2.297,50 €** l’anno, circa 191 € al mese su 12 mensilità. Imponibile IRPEF indicativo: 22.702,50 €.
- **RAL 35.000 €:** contributi = **3.216,50 €** l’anno. Imponibile IRPEF indicativo: 31.783,50 €.
- **RAL 18.000 €:** contributi = **1.654,20 €** l’anno.

## Aliquota aggiuntiva e massimale

Sulla parte di retribuzione che supera una soglia annua rivalutata ogni anno (la cosiddetta prima fascia di retribuzione pensionabile) si applica un’aliquota aggiuntiva dell’**1%** a carico del lavoratore. Per gli iscritti alle gestioni previdenziali dopo il 1995 esiste inoltre un massimale annuo della base contributiva, rivalutato annualmente: oltre quel tetto non si versano contributi IVS. Gli importi aggiornati delle soglie sono pubblicati dall’INPS a inizio anno.

## Casi particolari

- **Apprendisti:** l’aliquota a carico del lavoratore è ridotta (in genere 5,84%) per tutta la durata del contratto di apprendistato, salvo diverse previsioni.
- **Esoneri e taglio del cuneo:** negli ultimi anni le leggi di bilancio hanno introdotto misure di riduzione del cuneo fiscale per i redditi medio-bassi (somma esente e ulteriore detrazione). Non riducono l’aliquota INPS in busta paga, ma aumentano il netto: requisiti e importi vanno verificati sulle fonti ufficiali per l’anno in corso.
- **Categorie specifiche:** dirigenti, giornalisti, lavoratori dello spettacolo e altri settori possono avere aliquote o massimali diversi.

## Come leggere la trattenuta in busta paga

In cedolino cerca l’imponibile previdenziale del mese e la percentuale applicata: moltiplicando i due valori ottieni la trattenuta del mese. Su base annua, per un dipendente standard senza esoneri, il totale deve avvicinarsi al 9,19% della RAL, con l’eventuale 1% aggiuntivo sulla parte oltre la prima fascia.

## Fonti ufficiali

- [INPS](https://www.inps.it/) — aliquote contributive, massimali e circolari annuali per lavoratori dipendenti.
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — deducibilità dei contributi e calcolo IRPEF.
- Il nostro calcolatore stipendio netto applica l’aliquota ordinaria del 9,19% con le ipotesi dichiarate in pagina.
`,
    faqs: [
      {
        question: 'Qual è l’aliquota INPS a carico del lavoratore nel 2026?',
        answer:
          'Per la generalità dei dipendenti è il 9,19% della retribuzione imponibile, più un’aliquota aggiuntiva dell’1% sulla parte oltre la prima fascia di retribuzione pensionabile.',
      },
      {
        question: 'I contributi INPS riducono l’IRPEF?',
        answer:
          'Sì: i contributi a carico del lavoratore sono deducibili, quindi l’IRPEF si calcola sulla retribuzione al netto della trattenuta INPS.',
      },
      {
        question: 'Gli apprendisti pagano la stessa aliquota?',
        answer:
          'No: per gli apprendisti l’aliquota a carico del lavoratore è in genere ridotta al 5,84% per la durata del contratto.',
      },
    ],
  },
  {
    slug: 'stipendio-netto-part-time',
    title: 'Stipendio Netto Part-Time: Come si Calcola con Esempi',
    metaTitle: 'Stipendio Netto Part-Time: Calcolo ed Esempi 2026',
    metaDescription:
      'Come si calcola lo stipendio netto part-time: riproporzionamento della RAL, contributi INPS, IRPEF e detrazioni, con esempi al 50% e al 75%.',
    excerpt:
      'Il netto part-time non è semplicemente metà del netto full-time: ecco come si riproporzionano RAL, contributi, IRPEF e detrazioni, con esempi numerici.',
    publishDate: '2026-12-17',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Calcolatore Stipendio Netto',
    content: `
## Il principio: si riproporziona la RAL, non il netto

Nel part-time la retribuzione è riproporzionata in base all’orario ridotto rispetto al tempo pieno dello stesso livello e contratto: un part-time al 50% percepisce il 50% della RAL full-time, uno al 75% il 75%. Contributi INPS, IRPEF e detrazioni si calcolano poi sulla RAL ridotta con le stesse regole del tempo pieno.

Per questo il netto part-time è in genere **più della metà** del netto full-time corrispondente: con un reddito più basso si resta nello scaglione IRPEF del 23%, la detrazione per lavoro dipendente è più alta e l’aliquota media scende.

## Esempio: livello con RAL full-time di 30.000 €

Ipotesi semplificate, coerenti con il nostro calcolatore: contributi INPS 9,19%, scaglioni IRPEF 2026 (23/33/43%), detrazione lavoro dipendente art. 13 TUIR, addizionali regionale e comunale stimate al 2,53% complessivo, 13 mensilità.

| Orario | RAL | Contributi INPS | Netto annuo stimato | Netto mensile (13 mensilità) |
| --- | --- | --- | --- | --- |
| 100% | 30.000 € | 2.757 € | circa 22.330 € | circa 1.718 € |
| 75% | 22.500 € | 2.068 € | circa 17.820 € | circa 1.371 € |
| 50% | 15.000 € | 1.379 € | circa 12.100 € | circa 931 € |

Nota il rapporto: al 50% dell’orario il netto mensile stimato (circa 931 €) è più della metà del netto full-time (circa 1.718 €), proprio per la minore pressione fiscale e contributiva in termini relativi. I valori sono stime: addizionali locali, detrazioni per familiari, trattamento integrativo e misure sul cuneo fiscale possono spostare il risultato.

## Elementi da verificare nel contratto

- **Percentuale e tipo di part-time:** orizzontale (meno ore ogni giorno), verticale (alcuni giorni a tempo pieno) o misto. La retribuzione annua riproporzionata è la stessa a parità di percentuale, ma cambiano ferie, permessi e tredicesima in busta paga mese per mese.
- **Maggiorazioni:** le ore supplementari e il lavoro straordinario nel part-time seguono le regole del CCNL applicato.
- **Contributi e pensione:** i contributi si versano sulla retribuzione effettiva; ai fini pensionistici contano settimane accreditate e retribuzione, con regole specifiche per il part-time verticale.
- **Detrazioni:** spettano in base al reddito complessivo annuo, non alla percentuale di orario: un part-time con altri redditi può avere detrazioni inferiori.

## Come stimare il tuo netto

Prendi la RAL full-time del tuo livello, moltiplicala per la percentuale di part-time e inserisci il risultato nel calcolatore stipendio netto: otterrai una stima coerente con le ipotesi dichiarate. Confrontala poi con il primo cedolino, verificando imponibile previdenziale, detrazioni applicate e addizionali.

## Fonti ufficiali

- [INPS](https://www.inps.it/) — contributi e accredito pensionistico per il lavoro part-time.
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — scaglioni IRPEF e detrazioni per lavoro dipendente.
`,
    faqs: [
      {
        question: 'Lo stipendio netto part-time è metà del netto full-time?',
        answer:
          'No: si riproporziona la RAL lorda, poi si applicano contributi, IRPEF e detrazioni sul reddito ridotto. Con aliquote medie più basse, il netto al 50% è in genere più della metà del netto full-time.',
      },
      {
        question: 'Le detrazioni cambiano con il part-time?',
        answer:
          'Dipendono dal reddito complessivo annuo, non dalla percentuale di orario: con una RAL ridotta la detrazione per lavoro dipendente è di solito più alta.',
      },
      {
        question: 'Come stimo il netto di un part-time al 75%?',
        answer:
          'Moltiplica la RAL full-time per 0,75 e applica contributi INPS (9,19%), scaglioni IRPEF e detrazioni, ad esempio con il nostro calcolatore stipendio netto.',
      },
    ],
  },
];
