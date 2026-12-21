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
- Per stimare il netto mensile a partire dalla RAL usa il nostro calcolatore stipendio netto, che applica questi scaglioni con le ipotesi dichiarate in pagina. Sulle mensilità aggiuntive gli scaglioni sono ragguagliati a mese e senza detrazioni: vedi la [guida alla tredicesima](/blog/tredicesima-come-si-calcola/).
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
- Il nostro calcolatore stipendio netto applica questa detrazione su base annua intera, con le ipotesi dichiarate in pagina. La detrazione non si applica invece sulla tredicesima: lo spiega la [guida alla tredicesima](/blog/tredicesima-come-si-calcola/).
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
- Il nostro calcolatore stipendio netto applica l’aliquota ordinaria del 9,19% con le ipotesi dichiarate in pagina. La stessa aliquota è usata nel [calcolo della tredicesima netta](/calcolo-tredicesima/).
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
- Anche la tredicesima si riproporziona ai mesi e all’orario: vedi [come si calcola la tredicesima](/blog/tredicesima-come-si-calcola/).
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
  {
    slug: 'tredicesima-come-si-calcola',
    title: 'Tredicesima: Come si Calcola, Quando Arriva e Perché il Netto è più Basso',
    metaTitle: 'Tredicesima 2026: Calcolo, Dodicesimi e Netto',
    metaDescription:
      'Come si calcola la tredicesima: lorda da RAL o mensile, dodicesimi, INPS 9,19%, IRPEF senza detrazioni, tabella netta per RAL e date di pagamento.',
    excerpt:
      'La tredicesima matura in dodicesimi e si tassa senza detrazioni: ecco formula, tabella del netto per RAL, esempi e quando viene pagata a dipendenti e pensionati.',
    publishDate: '2026-12-20',
    updatedDate: '2026-12-20',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-tredicesima',
    relatedToolName: 'Calcolatore Tredicesima Netta',
    content: `
## Che cos’è la tredicesima e a chi spetta

La tredicesima è una mensilità aggiuntiva di retribuzione prevista dai contratti collettivi per i lavoratori dipendenti e, con regole proprie, per i pensionati. Per un anno intero di servizio è pari alla retribuzione mensile lorda ordinaria; se il rapporto è iniziato o cessato in corso d’anno, matura in proporzione ai mesi lavorati.

Dalla RAL la lorda si ricava dividendo per il numero di mensilità del contratto: con RAL di 35.000 euro e 13 mensilità, la tredicesima lorda di un anno intero è 35.000 / 13 = **2.692,31 euro**. Con 14 mensilità la stessa RAL dà una mensilità più bassa, perché l’annuo è ripartito su più pagamenti.

## I dodicesimi: maturazione mese per mese

La tredicesima matura in **dodicesimi**: ogni mese di servizio vale un dodicesimo della mensilità. Chi è assunto a settembre matura quattro dodicesimi (settembre-dicembre); chi cessa a giugno riceve sei dodicesimi con l’ultima busta paga. In molti contratti una frazione di mese superiore a 15 giorni conta come mese intero.

Alcune assenze riducono la maturazione (aspettativa non retribuita, sciopero), altre sono coperte da integrazioni dell’INPS o del datore secondo il CCNL, come maternità, malattia e infortunio entro i limiti contrattuali. Per il tuo caso fanno fede il contratto collettivo e il cedolino.

## Le trattenute: INPS e IRPEF senza detrazioni

Sulla lorda si pagano prima i contributi previdenziali a carico del lavoratore, ordinariamente il **9,19%** (aliquota che può variare per settore e contratto). Sull’imponibile residuo il datore applica la ritenuta IRPEF prevista dall’art. 23, comma 2, lettera b), del DPR 600/1973 per le mensilità aggiuntive: scaglioni annui ragguagliati a mese e **nessuna detrazione** da lavoro dipendente o per familiari a carico.

Nel 2026 gli scaglioni mensili sull’imponibile sono:

| Imponibile della tredicesima | Aliquota IRPEF |
| --- | --- |
| Fino a 2.333,33 € | 23% |
| Oltre 2.333,33 € e fino a 4.166,67 € | 33% sulla quota oltre 2.333,33 € |
| Oltre 4.166,67 € | 43% sulla quota oltre 4.166,67 € |

È questa assenza di detrazioni a rendere il netto della tredicesima più basso di una mensilità ordinaria a parità di lordo. Non è una tassazione speciale: con il conguaglio di fine anno l’IRPEF viene ricalcolata sul reddito complessivo applicando le detrazioni spettanti, e le eventuali differenze vengono regolate in busta paga.

Le **addizionali regionale e comunale non sono trattenute** sulla tredicesima: si determinano sul reddito complessivo in sede di conguaglio e si pagano a rate nell’anno successivo.

## Tabella: tredicesima netta stimata per RAL

Esempi con 13 mensilità, anno intero, contributi al 9,19% e scaglioni mensili 2026 senza detrazioni. Puoi replicarli con il nostro [calcolatore tredicesima netta](/calcolo-tredicesima/).

| RAL | Lorda | INPS | Imponibile | IRPEF | Netta stimata |
| --- | --- | --- | --- | --- | --- |
| 20.000 € | 1.538,46 € | 141,38 € | 1.397,08 € | 321,33 € | 1.075,75 € |
| 25.000 € | 1.923,08 € | 176,73 € | 1.746,35 € | 401,66 € | 1.344,69 € |
| 30.000 € | 2.307,69 € | 212,08 € | 2.095,62 € | 481,99 € | 1.613,62 € |
| 35.000 € | 2.692,31 € | 247,42 € | 2.444,88 € | 573,48 € | 1.871,41 € |
| 40.000 € | 3.076,92 € | 282,77 € | 2.794,15 € | 688,74 € | 2.105,42 € |
| 50.000 € | 3.846,15 € | 353,46 € | 3.492,69 € | 919,26 € | 2.573,44 € |

Due esempi rapidi: con mensile lordo di 2.000 euro e anno intero la netta stimata è **1.398,47 euro**; con gli stessi 2.000 euro ma solo 9 mesi maturati, la lorda scende a 1.500 euro e la netta stimata a **1.048,86 euro**.

## Quando viene pagata

- **Dipendenti privati:** di solito con la busta paga di dicembre, entro i termini del CCNL (spesso entro il 24 dicembre).
- **Dipendenti pubblici (NoiPA):** a metà dicembre, con date che variano per comparto.
- **Pensionati INPS:** con la rata di dicembre.

Le date esatte dipendono da contratto e amministrazione: verifica sempre il cedolino o il cedolino pensione.

## E la quattordicesima?

Dove il CCNL la prevede, la quattordicesima segue la stessa logica: maturazione in dodicesimi, contributi INPS e ritenuta IRPEF senza detrazioni, con pagamento di solito a giugno o luglio. Cambiano periodo di maturazione e mese di erogazione, non il metodo di calcolo.

## Fonti ufficiali

- Art. 23, comma 2, lettera b), DPR 29 settembre 1973, n. 600 — ritenute sulle mensilità aggiuntive (testo su [Normattiva](https://www.normattiva.it/)).
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — aliquote e calcolo dell’IRPEF, detrazioni per lavoro dipendente.
- [INPS](https://www.inps.it/) — aliquote contributive dei lavoratori dipendenti e tredicesima dei pensionati.
- Per la stima personalizzata usa il [calcolatore tredicesima netta](/calcolo-tredicesima/) e confrontalo con il [calcolo dello stipendio netto](/calcolo-stipendio-netto/).
`,
    faqs: [
      {
        question: 'Come si calcola la tredicesima lorda dalla RAL?',
        answer:
          'Si divide la RAL per il numero di mensilità del contratto (13 o 14). Con RAL di 35.000 euro e 13 mensilità la lorda di un anno intero è 2.692,31 euro; per periodi inferiori all’anno si applicano i dodicesimi maturati.',
      },
      {
        question: 'Perché il netto della tredicesima è più basso dello stipendio?',
        answer:
          'Perché sulle mensilità aggiuntive non si applicano le detrazioni da lavoro dipendente e per familiari a carico (art. 23 DPR 600/1973). Il conguaglio di fine anno ricalcola l’imposta complessiva con le detrazioni spettanti.',
      },
      {
        question: 'Sulla tredicesima si pagano addizionali regionale e comunale?',
        answer:
          'Non vengono trattenute sulla tredicesima: si determinano sul reddito complessivo in sede di conguaglio e si pagano a rate nell’anno successivo.',
      },
      {
        question: 'Quanti dodicesimi spettano se sono stato assunto a settembre?',
        answer:
          'Quattro dodicesimi (settembre, ottobre, novembre e dicembre), salvo diverse previsioni del CCNL sulle frazioni di mese: una frazione superiore a 15 giorni conta di solito come mese intero.',
      },
    ],
  },
  {
    slug: 'assegno-unico-2027-importi-e-rinnovo-isee',
    title: 'Assegno Unico 2027: Importi Stimati, Scadenze ISEE ed Esempi',
    metaTitle: 'Assegno Unico 2027: Importi, Rinnovo ISEE ed Esempi',
    metaDescription:
      'Assegno unico 2027: importi stimati con indice +3,2%, tabella 2026 INPS, rinnovo ISEE entro 28 febbraio e arretrati entro 30 giugno. Esempi calcolati.',
    excerpt:
      'ISEE in scadenza il 31 dicembre: ecco importi 2026 ufficiali, stima 2027, scadenze del 28 febbraio e 30 giugno ed esempi con due figli.',
    publishDate: '2026-12-21',
    updatedDate: '2026-12-21',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-assegno-unico',
    relatedToolName: 'Calcolatore Assegno Unico',
    content: `
## La scadenza che conta: ISEE entro il 28 febbraio 2027

Ogni attestazione ISEE scade il **31 dicembre**. Per l’assegno unico la domanda già accolta resta valida e non va ripresentata: va rinnovata solo la DSU per il nuovo ISEE, che dal 2026 è quello **per specifiche prestazioni familiari e per l’inclusione**, con franchigia casa di 91.500 euro. Puoi stimarlo con il nostro [simulatore ISEE](/calcolo-isee/).

| Quando presenti la DSU 2027 | Cosa succede all’assegno |
| --- | --- |
| Entro il 28 febbraio 2027 | Da marzo l’importo è calcolato sul nuovo ISEE, senza interruzioni |
| A marzo senza DSU | Da marzo arrivano gli importi minimi |
| Entro il 30 giugno 2027 | Recuperi anche gli arretrati da marzo |
| Dopo il 30 giugno 2027 | Importo corretto solo dalla presentazione, senza arretrati da marzo |

Le mensilità di gennaio e febbraio 2027 sono pagate con l’ISEE valido al 31 dicembre 2026. Da marzo 2027 conta il nuovo ISEE: è per questo che la DSU di gennaio o febbraio evita il crollo ai minimi.

## Importi 2026 ufficiali e stima 2027

Gli importi 2026 sono quelli della tabella INPS (circolare n. 7 del 30 gennaio 2026, Allegato 1), rivalutati dell’1,4%. Per il 2027 l’indice provvisorio è **+3,2%** (decreto MEF-Lavoro 13 novembre 2026, Gazzetta Ufficiale n. 274 del 24 novembre 2026): i valori 2027 qui sotto sono una **stima** con lo stesso arrotondamento, in attesa della circolare INPS di fine gennaio 2027.

| Voce mensile | 2026 (INPS) | 2027 (stima) |
| --- | --- | --- |
| Soglia ISEE per l’importo massimo | 17.468,51 € | 18.027,50 € |
| Soglia oltre la quale spetta il minimo | 46.582,71 € | 48.073,36 € |
| Figlio minorenne, massimo / minimo | 203,80 / 58,30 € | 210,30 / 60,20 € |
| Figlio 18-20 anni, massimo / minimo | 99,10 / 29,10 € | 102,30 / 30,00 € |
| Dal terzo figlio in poi, per figlio | 99,10 / 17,40 € | 102,30 / 18,00 € |
| Entrambi i genitori lavoratori, per minorenne | 34,90 / 0 € | 36,00 / 0 € |
| Nuclei con quattro o più figli | 150,00 € | 150,00 € |

Fra le due soglie l’importo scende fascia per fascia, in circa 250 fasce ISEE larghe circa 116 euro nel 2026. Alcune righe della tabella 2026:

| ISEE prestazioni familiari | Minorenne | 18-20 anni | Dal terzo figlio | Entrambi lavoratori |
| --- | --- | --- | --- | --- |
| Fino a 17.468,51 € | 203,80 € | 99,10 € | 99,10 € | 34,90 € |
| 20.000 € | 191,00 € | 92,90 € | 91,80 € | 31,80 € |
| 25.000 € | 165,90 € | 80,80 € | 77,80 € | 25,90 € |
| 30.000 € | 140,90 € | 68,90 € | 63,80 € | 19,90 € |
| Oltre 46.582,71 € o senza ISEE | 58,30 € | 29,10 € | 17,40 € | 0 € |

## Le maggiorazioni

- **Figli sotto 1 anno:** +50% dell’importo base, a qualsiasi ISEE.
- **Figli da 1 a 3 anni:** +50% solo nei nuclei con almeno tre figli e ISEE entro la soglia massima.
- **Dal terzo figlio in poi:** maggiorazione di fascia per ciascun figlio successivo al secondo; con quattro o più figli si aggiungono 150 euro fissi al mese.
- **Disabilità dei figli minorenni:** importi fissi 2026 di 99,10 euro (media), 110,60 euro (grave) e 122,30 euro (non autosufficienza), uguali in tutte le fasce. Per i figli con disabilità l’assegno spetta senza limiti di età.
- **Madre con meno di 21 anni:** +23,30 euro per figlio minorenne nel 2026.
- **Entrambi i genitori con reddito da lavoro:** maggiorazione di fascia per ciascun figlio minorenne, fino a zero alla soglia massima o senza ISEE.

## Esempio: due figli minorenni, entrambi i genitori lavoratori

È la famiglia dell’esempio del simulatore ISEE: ISEE per prestazioni familiari di **12.942,71 euro**, sotto la soglia per gli importi pieni.

- **2026:** 2 × (203,80 + 34,90) = **477,40 euro al mese**.
- **2027 stimato, con ISEE rinnovato:** 2 × (210,30 + 36,00) = **492,60 euro al mese**.
- **2027 senza rinnovo ISEE:** da marzo 2 × 60,20 = **120,40 euro al mese**, finché non presenti la DSU; con DSU entro il 30 giugno 2027 recuperi gli arretrati da marzo.

La differenza tra rinnovare e non rinnovare vale quindi circa **372 euro al mese** per questa famiglia. Puoi replicare il calcolo con il [calcolatore assegno unico](/calcolo-assegno-unico/) e stimare il nuovo ISEE con il [simulatore ISEE](/calcolo-isee/); la [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/) elenca i documenti da preparare.

Secondo esempio, fascia intermedia: ISEE di 25.000 euro, due figli minorenni, entrambi i genitori lavoratori. Nel 2026: 2 × (165,90 + 25,90) = **383,60 euro al mese**.

## Cosa non cambia nel 2027

La domanda già accolta resta valida; vanno comunicate solo le variazioni (nascita, figlio che compie 18 o 21 anni, cambio di lavoro dei genitori, separazione con ripartizione 50/50). Per i figli da 18 a 20 anni servono i requisiti previsti (studio, formazione, lavoro con reddito limitato, servizio civile o ricerca attiva di lavoro). L’importo ufficiale è determinato dall’INPS: il simulatore è una stima con le fasce e le maggiorazioni principali.

## Fonti ufficiali

- [INPS](https://www.inps.it/) — circolare n. 7 del 30 gennaio 2026 e Allegato 1 con la tabella degli importi 2026; scheda “Assegno unico e universale per i figli a carico”.
- Decreto legislativo 29 dicembre 2021, n. 230, art. 4 — importi, maggiorazioni e rivalutazione annuale (testo su [Normattiva](https://www.normattiva.it/)).
- Decreto MEF-Lavoro 13 novembre 2026, Gazzetta Ufficiale n. 274 del 24 novembre 2026 — indice provvisorio +3,2% dal 1° gennaio 2027, base della stima 2027.
- Legge 30 dicembre 2025, n. 199, art. 1, comma 208 — ISEE per prestazioni familiari usato per l’assegno unico dal 2026.
`,
    faqs: [
      {
        question: 'Entro quando devo rinnovare l’ISEE per l’assegno unico 2027?',
        answer:
          'La DSU 2027 entro il 28 febbraio 2027 mantiene l’importo corretto da marzo. Senza DSU da marzo arrivano i minimi; presentandola entro il 30 giugno 2027 recuperi gli arretrati da marzo.',
      },
      {
        question: 'Quanto aumenta l’assegno unico nel 2027?',
        answer:
          'La stima con l’indice provvisorio +3,2% porta il massimo per figlio minorenne da 203,80 a circa 210,30 euro e il minimo da 58,30 a circa 60,20 euro. Gli importi ufficiali arriveranno con la circolare INPS di fine gennaio 2027.',
      },
      {
        question: 'Devo ripresentare la domanda di assegno unico?',
        answer:
          'No, se è già accolta resta valida. Va rinnovata solo la DSU per il nuovo ISEE e vanno comunicate le variazioni delle condizioni familiari.',
      },
      {
        question: 'Quale ISEE usa l’INPS per l’assegno unico dal 2026?',
        answer:
          'L’ISEE per specifiche prestazioni familiari e per l’inclusione, con franchigia casa di 91.500 euro (120.000 nei capoluoghi metropolitani), non l’ISEE ordinario.',
      },
    ],
  },
];
