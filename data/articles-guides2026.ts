/**
 * CalcoloSmart.com - Guide 2026 riscritte con fonti ufficiali
 * (sostituiscono le versioni non pubblicate di articles-part3 per questi slug)
 */

import { Article } from './articles-types';

export const ARTICLES_GUIDES2026: Article[] = [
  {
    slug: 'aliquote-irpef-2026',
    title: 'Aliquote IRPEF 2026 e 2027: Scaglioni, Tabella ed Esempi',
    metaTitle: 'Aliquote IRPEF 2027: Scaglioni 23%, 33% fino a 55.000 € e 43%',
    metaDescription:
      'Scaglioni IRPEF 2027: 23% fino a 28.000 euro, 33% fino a 55.000, 43% oltre (L. 242/2026, solo 2027). Tabella 2026 e 2027, esempi: 52.500 € → 14.525 €, 60.000 € → 17.500 €.',
    excerpt:
      'Nel 2027 il secondo scaglione IRPEF si allunga fino a 55.000 euro (L. 242/2026): tabella 2026 e 2027, risparmio massimo 500 euro ed esempi numerici.',
    publishDate: '2026-12-17',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Calcolatore Stipendio Netto',
    content: `
## Gli scaglioni IRPEF nel 2027

Per il **solo periodo d’imposta 2027** la L. 242/2026, art. 1, comma 29, allunga il secondo scaglione: **23% fino a 28.000 euro, 33% oltre 28.000 e fino a 55.000 euro, 43% oltre 55.000 euro**. Nel 2026 il 33% finiva a 50.000 euro. Chi ha imponibile fino a 50.000 euro non risparmia nulla; il risparmio massimo è **500 euro l’anno** da 55.000 euro in su (10% sui 5.000 euro di scaglione in più). Esempi 2027: imponibile **35.000 euro → imposta lorda 8.750 euro** (come nel 2026); **52.500 euro → 14.525 euro** (nel 2026: 14.775 euro, risparmio 250 euro); **60.000 euro → 17.500 euro** (nel 2026: 18.000 euro, risparmio 500 euro). A 55.000 euro l’imposta cumulata è 15.350 euro. La detrazione per lavoro dipendente resta con azzeramento a 50.000 euro: il comma 29 non la modifica.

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
- **Imponibile 60.000 € (2026):** 13.700 € fino a 50.000 € + 43% di 10.000 € = **18.000 €**; nel 2027 sono **17.500 €** (15.350 € fino a 55.000 € + 43% di 5.000 €).

Il risparmio massimo del taglio dal 35% al 33% è di 440 € l’anno (2% dei 22.000 € del secondo scaglione) per chi ha un imponibile di almeno 50.000 €, con i correttivi previsti per i redditi più elevati.

## Aliquota marginale e aliquota media

L’aliquota marginale è quella applicata all’ultimo euro guadagnato (ad esempio 33% con imponibile di 35.000 €); l’aliquota media è il rapporto tra imposta e reddito (8.750 / 35.000 = 25%). Per valutare l’effetto di un aumento di stipendio conta l’aliquota marginale, insieme a contributi e detrazioni che si riducono al crescere del reddito.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — scheda “Aliquote e calcolo dell’Irpef”, aggiornata dopo la legge di Bilancio 2026.
- Legge 30 dicembre 2025, n. 199 (legge di Bilancio 2026), art. 1, comma 3; L. 242/2026, art. 1, comma 29 (secondo scaglione fino a 55.000 euro per il solo 2027).
- Per stimare il netto mensile a partire dalla RAL usa il nostro calcolatore stipendio netto, che applica questi scaglioni con le ipotesi dichiarate in pagina. Sulle mensilità aggiuntive gli scaglioni sono ragguagliati a mese e senza detrazioni: vedi la [guida alla tredicesima](/blog/tredicesima-come-si-calcola/).
`,
    faqs: [
      {
        question: 'Quali sono le aliquote IRPEF nel 2027?',
        answer:
          '23% fino a 28.000 euro, 33% oltre 28.000 e fino a 55.000 euro, 43% oltre 55.000 euro, per il solo 2027 (L. 242/2026, comma 29). Nel 2026 il 33% finiva a 50.000 euro; risparmio massimo 500 euro l’anno.',
      },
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
    metaTitle: 'Tredicesima 2027: Calcolo, Dodicesimi e Netto',
    metaDescription:
      'Come si calcola la tredicesima: lorda da RAL o mensile, dodicesimi, INPS 9,19%, IRPEF senza detrazioni, tabella netta per RAL e date di pagamento.',
    excerpt:
      'La tredicesima matura in dodicesimi e si tassa senza detrazioni: ecco formula, tabella del netto per RAL, esempi e quando viene pagata a dipendenti e pensionati.',
    publishDate: '2026-12-20',
    updatedDate: '2026-12-31',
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

Nel 2027 gli scaglioni mensili sull’imponibile sono (secondo scaglione annuo fino a 55.000 euro per il solo 2027, L. 242/2026, comma 29; nel 2026 finiva a 50.000 euro, cioè 4.166,67 euro al mese):

| Imponibile della tredicesima | Aliquota IRPEF |
| --- | --- |
| Fino a 2.333,33 € | 23% |
| Oltre 2.333,33 € e fino a 4.583,33 € | 33% sulla quota oltre 2.333,33 € |
| Oltre 4.583,33 € | 43% sulla quota oltre 4.583,33 € |

È questa assenza di detrazioni a rendere il netto della tredicesima più basso di una mensilità ordinaria a parità di lordo. Non è una tassazione speciale: con il conguaglio di fine anno l’IRPEF viene ricalcolata sul reddito complessivo applicando le detrazioni spettanti, e le eventuali differenze vengono regolate in busta paga.

Le **addizionali regionale e comunale non sono trattenute** sulla tredicesima: si determinano sul reddito complessivo in sede di conguaglio e si pagano a rate nell’anno successivo.

## Tabella: tredicesima netta stimata per RAL

Esempi con 13 mensilità, anno intero, contributi al 9,19% e scaglioni mensili 2027 senza detrazioni (fino a RAL 50.000 euro gli importi coincidono con il 2026). Puoi replicarli con il nostro [calcolatore tredicesima netta](/calcolo-tredicesima/).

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
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — aliquote e calcolo dell’IRPEF; L. 242/2026, comma 29, per lo scaglione 2027 fino a 55.000 euro.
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

La differenza tra rinnovare e non rinnovare vale quindi circa **372 euro al mese** per questa famiglia. Puoi replicare il calcolo con il [calcolatore assegno unico](/calcolo-assegno-unico/) e stimare il nuovo ISEE con il [simulatore ISEE](/calcolo-isee/); la [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/) elenca i documenti da preparare. Lo stesso ISEE rinnovato serve anche per il bonus asilo nido: stima il rimborso con il [calcolatore bonus asilo nido](/calcolo-bonus-asilo-nido/) e leggi le [scadenze del bonus nido 2027](/blog/bonus-asilo-nido-2027-importi-e-domanda/). Per un neonato lo stesso ISEE decide anche il [bonus nuovi nati da 1.000 euro](/calcolo-bonus-nuovi-nati/), da chiedere entro 120 giorni dalla nascita. Non usa invece l'ISEE il [bonus mamme lavoratrici](/calcolo-bonus-mamme/): 100 euro al mese nel 2027 sul reddito da lavoro della madre (60 euro nel 2026).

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
  {
    slug: 'bonus-asilo-nido-2027-importi-e-domanda',
    title: 'Bonus Asilo Nido 2027: Importi, ISEE Neutralizzato e Scadenze',
    metaTitle: 'Bonus Asilo Nido 2027: Importi, Domanda e Scadenze',
    metaDescription:
      'Bonus asilo nido 2026 e 2027: fino a 3.600 €/anno con ISEE neutralizzato fino a 40.000 €, minimo 1.500 €, domanda entro 31 dicembre 2026 e ricevute entro 30 aprile 2027.',
    excerpt:
      'Domanda 2026 entro il 31 dicembre, ricevute entro il 30 aprile 2027 e ISEE da rinnovare a gennaio: importi, neutralizzazione ed esempi del bonus nido.',
    publishDate: '2026-12-22',
    updatedDate: '2026-12-22',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-bonus-asilo-nido',
    relatedToolName: 'Calcolatore Bonus Asilo Nido',
    content: `
## Le scadenze da non perdere

Il bonus asilo nido rimborsa parte della retta di strutture educative autorizzate per bambini sotto i tre anni (art. 1, comma 355, L. 232/2016). Tre date contano adesso:

| Scadenza | Cosa fare |
| --- | --- |
| 31 dicembre 2026 | Ultimo giorno per presentare la domanda per le mensilità 2026 |
| Gennaio 2027 | Rinnova la DSU: da febbraio conta il nuovo ISEE, senza si scende al minimo |
| 30 aprile 2027 | Ultimo giorno per caricare le ricevute delle mensilità 2026, a pena di decadenza |

La domanda presentata dal 2026 resta valida fino ad **agosto dell’anno in cui il bambino compie tre anni**: chi l’ha già accolta non la ripresenta nel 2027, ma dovrà riselezionare le mensilità e caricare le ricevute quando l’INPS aprirà il servizio per la nuova annualità. La data di apertura 2027 non è ancora stata annunciata; nel 2026 il servizio è stato aperto il 31 marzo (messaggio INPS n. 1136/2026). Le regole sono nella circolare INPS n. 29 del 27 marzo 2026.

## Gli importi: fino a 3.600 euro per i nati dal 2024

L’importo dipende dalla data di nascita e dall’**ISEE per specifiche prestazioni familiari riferito al minore (ISEE minorenni), neutralizzato** degli importi di Assegno unico percepiti. Senza ISEE valido, o con ISEE difforme, spetta il minimo.

| Bambino | ISEE minorenni neutralizzato | Importo annuo | Rate (max 11) |
| --- | --- | --- | --- |
| Nato dal 1° gennaio 2024 | Fino a 40.000 € | 3.600 € | 10 × 327,27 € + 1 × 327,30 € |
| Nato dal 1° gennaio 2024 | Oltre 40.000 €, assente o difforme | 1.500 € | 10 × 136,37 € + 1 × 136,30 € |
| Nato prima del 2024 (solo 2026) | Fino a 25.000,99 € | 3.000 € | 10 × 272,73 € + 1 × 272,70 € |
| Nato prima del 2024 (solo 2026) | Da 25.001 a 40.000 € | 2.500 € | 10 × 227,27 € + 1 × 227,30 € |
| Nato prima del 2024 (solo 2026) | Oltre 40.000 €, assente o difforme | 1.500 € | 10 × 136,37 € + 1 × 136,30 € |

Il contributo è mensile, per un massimo di **11 mensilità per anno solare**, e non supera mai la **retta effettivamente pagata e documentata** con fattura o ricevuta e pagamento tracciabile. Per il 2027 questi sono gli importi della normativa vigente: le istruzioni INPS 2027 non sono ancora pubblicate e le fasce per i nati prima del 2024 non si applicheranno, perché quei bambini compiono tre anni nel 2026 e il contributo termina ad agosto 2026.

Puoi stimare il tuo rimborso con il [calcolatore bonus asilo nido](/calcolo-bonus-asilo-nido/), che applica fascia, rata mensile e tetto della retta. Se il bambino è nato dal 2025, verifica anche il [bonus nuovi nati da 1.000 euro](/calcolo-bonus-nuovi-nati/): stessa soglia ISEE di 40.000 euro, ma domanda entro 120 giorni dalla nascita e nessun importo minimo senza ISEE. E se la madre lavora, verifica anche il [bonus mamme lavoratrici](/calcolo-bonus-mamme/): non conta l'ISEE ma il suo reddito da lavoro, e per il 2026 la domanda scade il 31 dicembre 2026.

## Quale ISEE conta e la neutralizzazione dell’Assegno unico

Non conta l’ISEE ordinario: conta l’**ISEE per specifiche prestazioni familiari e per l’inclusione riferito al minore**, lo stesso dell’Assegno unico, con franchigia casa di 91.500 euro. Puoi stimarlo con il nostro [simulatore ISEE](/calcolo-isee/). Da questo valore l’INPS sottrae la quota di Assegno unico percepita rapportata al parametro della scala di equivalenza, così l’assegno non fa salire l’ISEE e non fa scendere il bonus:

**ISEE neutralizzato = ISEE prestazioni familiari − (Assegno unico percepito ÷ parametro scala di equivalenza)**

L’esempio della circolare INPS: ISEE di **41.000 euro**, Assegno unico percepito **3.100 euro**, parametro **3,10**. Si sottraggono 3.100 ÷ 3,10 = 1.000 euro e l’ISEE che conta diventa **40.000 euro**: per un bambino nato dal 2024 spettano quindi 3.600 euro invece del minimo di 1.500 euro. Il calcolatore include questo passaggio nell’aiuto avanzato; l’importo dell’assegno puoi verificarlo con il [calcolatore assegno unico](/calcolo-assegno-unico/).

## Gennaio e febbraio 2027: perché rinnovare la DSU subito

L’INPS calcola ogni mensilità con l’ISEE in corso di validità **l’ultimo giorno del mese precedente**. L’attestazione scade il 31 dicembre, quindi:

- per la mensilità di **gennaio 2027** conta l’ISEE valido al 31 dicembre 2026;
- da **febbraio 2027** serve la DSU rinnovata: senza, l’importo scende al minimo di 1.500 euro l’anno;
- un ISEE presentato dopo alza l’importo **solo per le mensilità successive**, senza arretrati per i mesi già pagati al minimo.

È lo stesso rinnovo che serve per l’Assegno unico, ma con una differenza importante: per l’assegno la DSU entro il 30 giugno 2027 fa recuperare gli arretrati da marzo, per il bonus nido no. Rinnovare a gennaio copre febbraio ed evita di perdere mesi alla fascia piena. Le scadenze dell’assegno sono nella [guida assegno unico 2027](/blog/assegno-unico-2027-importi-e-rinnovo-isee/) e i documenti DSU nella [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/).

## Esempi calcolati

È la famiglia dell’esempio del simulatore ISEE: ISEE per prestazioni familiari di **12.942,71 euro**, bambino nato dal 2024, fascia piena.

- **Retta 520 euro, 11 mensilità:** rimborso 327,27 euro al mese per 10 mesi più 327,30 euro di conguaglio = **3.600 euro l’anno**; costo residuo 192,73 euro al mese, 2.120 euro in totale.
- **Retta 280 euro, 10 mensilità:** la retta è sotto la rata massima e viene rimborsata per intero: **2.800 euro**, costo residuo zero.
- **Senza ISEE rinnovato, retta 520 euro, 11 mensilità:** minimo di **1.500 euro l’anno**. In questo esempio rinnovare la DSU in tempo vale **2.100 euro l’anno**.

## Domanda, strutture e ricevute

- **Chi presenta:** il genitore che paga la retta e fa parte del nucleo ISEE del bambino; una domanda per ciascun figlio, sul portale INPS o tramite patronato.
- **Strutture ammesse:** nidi e micronidi, sezioni primavera, spazi gioco e servizi educativi in contesto domiciliare, con regolare titolo abilitativo (D.Lgs. 65/2017, art. 2).
- **Documenti per ogni mensilità:** fattura, oppure ricevuta o avviso di pagamento dove non c’è obbligo di fatturazione, più il giustificativo del pagamento tracciabile.
- **Risorse finite:** i fondi sono assegnati in ordine di caricamento delle ricevute; presentare domanda e documenti presto conta.
- **Non cumulabile** con la detrazione IRPEF per le spese di frequenza degli asili nido sulle stesse rette: va scelta la misura più conveniente.

Il contributo per il supporto presso la propria abitazione, per i bambini che non possono frequentare il nido per gravi patologie croniche certificate, è erogato in un’unica soluzione e non è modellato dal simulatore.

## Errori comuni

- Usare l’ISEE ordinario invece di quello minorenni per prestazioni familiari.
- Dimenticare la neutralizzazione e pensare di essere sopra i 40.000 euro quando l’ISEE neutralizzato è sotto la soglia.
- Aspettare l’ultimo giorno per la domanda 2026 o caricare le ricevute dopo il 30 aprile 2027.
- Rinnovare la DSU a marzo pensando di recuperare febbraio: per il bonus nido non ci sono arretrati.
- Cumulare bonus e detrazione IRPEF sulle stesse rette.

## Fonti ufficiali

- [INPS](https://www.inps.it/) — scheda “Bonus asilo nido e forme di supporto presso la propria abitazione”; circolare n. 29 del 27 marzo 2026; messaggio n. 1136 del 31 marzo 2026 (apertura servizio 2026).
- Legge 11 dicembre 2016, n. 232, art. 1, comma 355 — istituzione e importi del contributo (testo su [Normattiva](https://www.normattiva.it/)).
- Decreto legislativo 13 aprile 2017, n. 65, art. 2 — categorie di strutture educative ammesse.
- Legge 30 dicembre 2025, n. 199, art. 1, comma 208 — ISEE per prestazioni familiari usato per il bonus nido dal 2026.
`,
    faqs: [
      {
        question: 'Entro quando va presentata la domanda bonus asilo nido per il 2026?',
        answer:
          'Entro il 31 dicembre 2026, sul portale INPS o tramite patronato. Le ricevute delle mensilità 2026 vanno caricate entro il 30 aprile 2027 a pena di decadenza.',
      },
      {
        question: 'Quanto spetta con ISEE fino a 40.000 euro?',
        answer:
          'Per i bambini nati dal 1° gennaio 2024 spettano fino a 3.600 euro l’anno in 11 rate, senza superare la retta documentata. Oltre i 40.000 euro di ISEE neutralizzato o senza ISEE valido il tetto è 1.500 euro.',
      },
      {
        question: 'Che cos’è l’ISEE neutralizzato?',
        answer:
          'È l’ISEE per prestazioni familiari riferito al minore al netto della quota di Assegno unico percepita divisa per il parametro della scala di equivalenza. Esempio INPS: 41.000 − (3.100 ÷ 3,10) = 40.000 euro.',
      },
      {
        question: 'Devo ripresentare la domanda nel 2027?',
        answer:
          'No, se la domanda presentata dal 2026 è accolta resta valida fino ad agosto dell’anno in cui il bambino compie tre anni. Nel 2027 dovrai riselezionare le mensilità e caricare le ricevute quando l’INPS aprirà il servizio; la DSU va comunque rinnovata a gennaio.',
      },
      {
        question: 'Cosa succede se rinnovo l’ISEE a marzo 2027?',
        answer:
          'Gennaio 2027 usa l’ISEE valido a fine dicembre 2026; febbraio senza DSU rinnovata scende al minimo e il nuovo ISEE vale solo per le mensilità successive, senza arretrati.',
      },
    ],
  },
  {
    slug: 'bonus-nuovi-nati-2027-importi-e-domanda',
    title: 'Bonus Nuovi Nati 2027: 1.000 Euro, ISEE e Scadenza 120 Giorni',
    metaTitle: 'Bonus Nuovi Nati 2027: Importo, Domanda e Scadenze',
    metaDescription:
      'Bonus nuovi nati: 1.000 € una tantum per figlio nato o adottato dal 2025 con ISEE neutralizzato fino a 40.000 €, domanda entro 120 giorni a pena di decadenza.',
    excerpt:
      '1.000 euro per figlio, soglia ISEE neutralizzato di 40.000 euro e 120 giorni per la domanda: regole, scadenze 2026–2027 ed esempi del bonus nuovi nati.',
    publishDate: '2026-12-23',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-bonus-nuovi-nati',
    relatedToolName: 'Calcolatore Bonus Nuovi Nati',
    content: `
## La regola in breve: 1.000 euro, una domanda per figlio, 120 giorni

Il bonus nuovi nati è un contributo di **1.000 euro una tantum** per ciascun minore **nato, adottato o in affidamento preadottivo dal 1° gennaio 2025** (art. 1, commi 206–208, L. 207/2024). Spetta al genitore con **ISEE per specifiche prestazioni familiari e per l’inclusione applicabile al minore non superiore a 40.000 euro**, neutralizzato degli importi di Assegno unico percepiti. La domanda è solo telematica — portale o app INPS, Contact Center, patronati — e va presentata **entro 120 giorni dalla nascita o dall’ingresso in famiglia, a pena di decadenza**: oltre il termine il diritto si perde.

| Evento | Scadenza domanda (120 giorni) |
| --- | --- |
| Nascita 1° settembre 2026 | 30 dicembre 2026 |
| Nascita 1° ottobre 2026 | 29 gennaio 2027 |
| Nascita 1° novembre 2026 | 1° marzo 2027 |
| Nascita 1° dicembre 2026 | 31 marzo 2027 |
| Nascita 15 dicembre 2026 | 14 aprile 2027 |
| Nascita 31 dicembre 2026 | 30 aprile 2027 |
| Nascita 1° gennaio 2027 | 1° maggio 2027 |
| Nascita 31 gennaio 2027 | 31 maggio 2027 |

Puoi verificare esito e scadenza esatta con il [calcolatore bonus nuovi nati](/calcolo-bonus-nuovi-nati/), che applica soglia, neutralizzazione e conteggio dei 120 giorni.

## Quale ISEE conta: prestazioni familiari, neutralizzato, senza minimo

Non conta l’ISEE ordinario: conta l’**ISEE per specifiche prestazioni familiari applicabile al minore**, lo stesso di Assegno unico e bonus asilo nido, con franchigia casa di 91.500 euro. Puoi stimarlo con il nostro [simulatore ISEE](/calcolo-isee/). Da questo valore l’INPS sottrae la quota di Assegno unico percepita rapportata al parametro della scala di equivalenza:

**ISEE neutralizzato = ISEE prestazioni familiari − (Assegno unico percepito ÷ parametro scala di equivalenza)**

L’esempio dell’INPS: ISEE di **41.000 euro**, Assegno unico percepito **3.100 euro**, parametro **3,10**. Si sottraggono 3.100 ÷ 3,10 = 1.000 euro e l’ISEE che conta diventa **40.000 euro**: dentro la soglia, bonus spettante. L’importo dell’assegno puoi verificarlo con il [calcolatore assegno unico](/calcolo-assegno-unico/).

Attenzione alla differenza con il bonus asilo nido: qui **non esiste un importo minimo**. Senza DSU e ISEE valido alla domanda — con il minore incluso nel nucleo — o con ISEE neutralizzato di 40.000,01 euro, il bonus è **zero**. La soglia è secca e la DSU va preparata prima della domanda, non dopo.

## Eventi di fine 2026 e gennaio 2027: la DSU da rinnovare

Chi nasce a dicembre 2026 ha la scadenza nel 2027, ma l’attestazione ISEE 2026 scade il **31 dicembre 2026**. A gennaio 2027 va quindi presentata la **nuova DSU includendo il neonato**, così l’ISEE applicabile al minore è aggiornato prima della domanda. È lo stesso rinnovo che serve per l’Assegno unico (DSU entro il 28 febbraio 2027 per mantenere l’importo corretto da marzo) e per il bonus asilo nido (da febbraio 2027 senza DSU si scende al minimo): le scadenze complete sono nella [guida assegno unico 2027](/blog/assegno-unico-2027-importi-e-rinnovo-isee/), nelle [scadenze del bonus nido 2027](/blog/bonus-asilo-nido-2027-importi-e-domanda/) e nella [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/). Il rimborso della retta si stima con il [calcolatore bonus asilo nido](/calcolo-bonus-asilo-nido/).

## 2027: cosa è legge e cosa è ancora proposta

La L. 207/2024 **non fissa una data di fine** per il bonus e lo finanzia con **360 milioni di euro annui dal 2026**: nel 2027 i 1.000 euro continuano secondo la normativa vigente, senza bisogno di proroga. Restano da pubblicare le **istruzioni INPS 2027** e la data di apertura del servizio: nel 2025 il servizio aprì il 17 aprile, nel 2026 il 14 aprile (messaggio n. 1268/2026, circolare n. 45 del 10 aprile 2026), e in entrambi i casi l’INPS concesse 120 giorni dall’apertura per gli eventi precedenti. È una prassi passata, **non una garanzia** per il 2027: con un evento a inizio 2027 prepara subito la DSU e controlla il messaggio INPS di apertura.

Nella **L. 242/2026** (legge di bilancio 2027, GU n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027) il bonus resta **1.000 euro**: l’emendamento che lo avrebbe portato a 1.500 euro (proposta 58.015 del 23 novembre 2026) **non è entrato nel testo definitivo**. La stessa legge istituisce il **Fondo “Valore nuovi nati”** (art. 1, commi 251–259): 100 euro l’anno dello Stato fino ai 18 anni (1.800 euro nominali) per i nati dal 1° gennaio 2027, esteso ad adottati e minori in affidamento preadottivo o familiare con provvedimento dal 1° gennaio 2027; l’INPS costituisce la posizione individuale entro 3 mesi, **senza domanda e senza ISEE**; genitori, parenti fino al 3° grado e affini fino al 2° possono aggiungere versamenti volontari con **detrazione IRPEF del 19% fino a 1.000 euro l’anno**. Decreto attuativo entro 180 giorni; il Fondo non è spendibile alla nascita.

## Esempi calcolati

È la famiglia dell’esempio del simulatore ISEE: ISEE per prestazioni familiari di **12.942,71 euro**.

- **Un figlio, nascita 15 dicembre 2026:** spettano **1.000 euro**, margine di 27.057,29 euro sotto la soglia; scadenza domanda **14 aprile 2027**.
- **Gemelli, stesso ISEE:** due domande, **2.000 euro**. Una sola domanda farebbe perdere metà del contributo.
- **ISEE 41.000 euro con neutralizzazione:** 41.000 − (3.100 ÷ 3,10) = **40.000 euro**, dentro la soglia: bonus spettante. Con ISEE neutralizzato di 40.500 euro, sopra la soglia di 500 euro: **zero**.
- **Senza ISEE valido:** **zero**, senza importo minimo. Presentare la DSU con il minore è la condizione per non perdere i 1.000 euro.

## Domanda, pagamento e cumulabilità

- **Chi presenta:** uno dei genitori; se non vivono insieme, quello che vive con il minore. Una domanda per ciascun figlio.
- **Requisiti:** residenza in Italia in via continuativa dall’evento alla domanda e requisiti di cittadinanza o permesso di soggiorno secondo la circolare INPS n. 45/2026.
- **Pagamento:** accredito su IBAN o bonifico domiciliato, in ordine cronologico delle domande accolte nei limiti delle risorse annue; il termine ordinario di lavorazione è 30 giorni (L. 241/1990), senza garanzia di tempi.
- **Cumulabile** con Assegno unico e bonus asilo nido; non concorre al reddito complessivo ai fini IRPEF.

## Errori comuni

- Aspettare oltre i 120 giorni dalla nascita: il diritto decade e non si recupera.
- Presentare la DSU senza includere il neonato: l’ISEE deve essere applicabile al minore dell’evento.
- Usare l’ISEE ordinario o dimenticare la neutralizzazione dell’Assegno unico.
- Una sola domanda per i gemelli.
- Pensare che senza ISEE spetti un minimo come per il bonus nido: qui il bonus è zero.
- Dare per scontati i 1.500 euro: erano una proposta di emendamento (58.015) non entrata nella L. 242/2026; l’importo vigente resta 1.000 euro.
- Confondere questo bonus con il [bonus mamme lavoratrici](/calcolo-bonus-mamme/): lì non conta l'ISEE ma il reddito da lavoro della madre, e nel 2027 sono 100 euro al mese (guida: [bonus mamme 2026–2027](/blog/bonus-mamme-2026-2027-importi-e-domanda/)).

## Fonti ufficiali

- [INPS](https://www.inps.it/) — scheda “Bonus nuovi nati”; circolare n. 45 del 10 aprile 2026 (eventi 2026); messaggio n. 1268 del 14 aprile 2026 (apertura servizio 2026); messaggio n. 102 del 12 gennaio 2026 (ISEE per prestazioni familiari).
- Legge 30 dicembre 2024, n. 207, art. 1, commi 206–208 — istituzione, importo e finanziamento del bonus (testo su [Normattiva](https://www.normattiva.it/)).
- Legge 30 dicembre 2025, n. 199, art. 1, comma 208 — ISEE per prestazioni familiari usato per il bonus dal 2026.
- L. 242/2026 (GU n. 302 del 30 dicembre 2026), art. 1, commi 251–259 (Fondo Valore nuovi nati), in vigore dal 1° gennaio 2027; decreto attuativo entro 180 giorni.
`,
    faqs: [
      {
        question: 'Entro quando va presentata la domanda bonus nuovi nati?',
        answer:
          'Entro 120 giorni dalla nascita o dall’ingresso in famiglia del minore, a pena di decadenza. Nascita il 31 dicembre 2026 → scadenza 30 aprile 2027; nascita il 1° gennaio 2027 → 1° maggio 2027.',
      },
      {
        question: 'Quanto spetta e con quale ISEE?',
        answer:
          '1.000 euro una tantum per figlio nato, adottato o in affidamento preadottivo dal 1° gennaio 2025, con ISEE per prestazioni familiari neutralizzato fino a 40.000 euro. Per i gemelli servono due domande: 2.000 euro.',
      },
      {
        question: 'Cosa succede senza ISEE valido?',
        answer:
          'Il bonus non spetta: a differenza del bonus asilo nido non esiste un importo minimo. Serve la DSU con il minore incluso e un ISEE neutralizzato entro 40.000 euro alla domanda.',
      },
      {
        question: 'Che cos’è l’ISEE neutralizzato?',
        answer:
          'È l’ISEE per prestazioni familiari applicabile al minore al netto della quota di Assegno unico percepita divisa per il parametro della scala di equivalenza. Esempio INPS: 41.000 − (3.100 ÷ 3,10) = 40.000 euro.',
      },
      {
        question: 'Il bonus vale anche per i nati nel 2027?',
        answer:
          'Sì, secondo la normativa vigente: la L. 207/2024 non fissa una data di fine e finanzia la misura con 360 milioni annui dal 2026. Le istruzioni INPS 2027 e l’apertura del servizio non sono ancora pubblicate; nella L. 242/2026 della legge di bilancio 2027 il bonus resta 1.000 euro (l’aumento a 1.500 era un emendamento non entrato nel testo) e compare il Fondo Valore nuovi nati, L. 242/2026 legge vigente dal 1° gennaio 2027.',
      },
    ],
  },

  {
    slug: 'bonus-mamme-2026-2027-importi-e-domanda',
    title: 'Bonus Mamme 2027: 100 Euro al Mese, Requisiti e Domanda',
    metaTitle: 'Bonus Mamme 2026 e 2027: Importi, Requisiti e Domanda INPS',
    metaDescription:
      'Bonus mamme lavoratrici: 100 €/mese nel 2027 secondo la L. 242/2026 (max 1.200 €), reddito da lavoro fino a 40.000 € con 2 figli; nel 2026 erano 60 €/mese con domanda chiusa il 31 dicembre 2026.',
    excerpt:
      'Nel 2027 il bonus mamme sale a 100 euro al mese (L. 242/2026): requisiti sul reddito da lavoro (non ISEE), eccezione esonero IVS 2026 per 3+ figli a tempo indeterminato e domanda 2027 in attesa di circolare INPS.',
    publishDate: '2026-12-24',
    updatedDate: '2027-01-02',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-bonus-mamme',
    relatedToolName: 'Calcolatore Bonus Mamme Lavoratrici',
    content: `
## Prima cosa: nel 2027 sono 100 euro al mese, la domanda 2026 è chiusa

Se sei una madre lavoratrice con almeno due figli, dal **1° gennaio 2027** il bonus è di **100 euro al mese** secondo la **L. 242/2026, art. 1, commi 247–250** (massimo **1.200 euro** l’anno, pagamento trimestrale), in attesa della circolare INPS con le date della domanda 2027. La domanda 2026 andava presentata **entro il 31 dicembre 2026** ed è chiusa: resta solo il termine del **31 gennaio 2027** se il requisito si è perfezionato nel mese di dicembre 2026. La domanda è solo telematica — servizio online INPS con SPID, CIE o CNS, Contact Center INPS o patronati — e non è automatica: senza domanda, l'INPS non paga. L'importo 2026 è di **60 euro per ciascun mese o frazione di mese lavorato**, fino a un massimo di **720 euro**, erogato dall'INPS **in unica soluzione a dicembre 2026** (da gennaio 2027 se l'istruttoria si chiude tardi). Puoi verificare subito se ti spetta e quanto con il [calcolatore bonus mamme](/calcolo-bonus-mamme/).

## Chi ha diritto nel 2026: figli, lavoro e reddito (non ISEE)

Le regole 2026 sono nella legge vigente (art. 1, comma 207, L. 199/2025, in continuità con l'art. 6 del D.L. 95/2025 convertito dalla L. 118/2025) e nelle istruzioni INPS: scheda "Nuovo Bonus mamme 2026", **circolare n. 106 del 16 ottobre 2026** e **messaggio n. 3343 del 20 ottobre 2026**.

- **Figli:** con **2 figli** il bonus spetta finché il figlio minore non compie **10 anni**; con **3 o più figli** finché il minore non compie **18 anni**.
- **Lavoro:** dipendenti pubbliche e private (a tempo determinato o indeterminato, con l'eccezione sotto) e autonome iscritte a gestioni previdenziali obbligatorie, incluse casse professionali e Gestione Separata. Il **lavoro domestico è escluso**.
- **Reddito:** conta il **reddito da lavoro annuo della madre**, non superiore a **40.000 euro** nel 2026. Non è l'ISEE, non è il reddito del nucleo e non include il reddito del partner: è la differenza principale rispetto ad [assegno unico](/calcolo-assegno-unico/), [bonus asilo nido](/calcolo-bonus-asilo-nido/) e [bonus nuovi nati](/calcolo-bonus-nuovi-nati/), che usano invece l'ISEE per prestazioni familiari stimabile con il [simulatore ISEE](/calcolo-isee/).
- **Importo:** 60 euro per mese o frazione di mese lavorato, massimo 720 euro, **non imponibile** e **irrilevante ai fini ISEE**.

La soglia di reddito è secca: a 40.000,00 euro il bonus spetta per intero, a 40.000,01 euro non spetta affatto.

## L'eccezione: 3 o più figli a tempo indeterminato ed esonero IVS

Nel 2026, con **3 o più figli e contratto a tempo indeterminato**, il bonus mamme **non spetta** per i mesi a tempo indeterminato: al suo posto vale l'**esonero contributivo IVS** del 100% della quota a carico della lavoratrice, fino a **3.000 euro l'anno** (art. 1, comma 180, L. 213/2023; circolare INPS n. 27/2024), in **scadenza il 31 dicembre 2026**. L'importo effettivo dell'esonero dipende dalla quota contributiva in busta paga e non si ricava dal solo reddito annuo: il nostro calcolatore lo segnala ma non lo stima. Con 2 figli, invece, il tempo indeterminato non è un ostacolo: il bonus spetta regolarmente.

## 2026 e 2027 a confronto: cosa è legge e cosa è in attesa

| Voce | 2026 — legge vigente | 2027 — L. 242/2026 |
| --- | --- | --- |
| Importo mensile | 60 € per mese o frazione | 100 € al mese, strutturale |
| Massimo annuo | 720 € | 1.200 € |
| Pagamento | Unica soluzione a dicembre 2026 | Trimestrale, massimo 300 € a trimestre |
| Limite di reddito da lavoro | 40.000 € per tutte | 40.000 € con 2 figli; limite rimosso con 3+ figli |
| 3+ figli a tempo indeterminato | Bonus escluso, esonero IVS fino a 3.000 €/anno | Ingresso nel bonus alla scadenza dell'esonero |
| Lavoro domestico | Escluso | Escluso secondo il testo |
| Scadenza domanda | 31 dicembre 2026 (31 gennaio 2027 solo se requisito perfezionato a dicembre 2026) | Date non ancora pubblicate |

Per il 2027 la **L. 242/2026, art. 1, commi 247–250**, in vigore dal 1° gennaio 2027, porta il bonus a **100 euro al mese** in modo strutturale per le madri con almeno 2 figli e reddito fino a 40.000 euro, massimo 1.200 euro l'anno, pagamento trimestrale, rimozione del limite di reddito per chi ha 3 o più figli, ingresso delle madri con 3 o più figli a tempo indeterminato e abrogazione dell'esonero parziale di cui ai commi 219–220 della L. 207/2024. Date e modalità della domanda 2027 in attesa di circolare INPS.

## Esempi calcolati

- **2 figli (minore di 7 anni), tempo indeterminato, reddito 35.000 euro, 12 mesi:** nel 2026 spettano 60 × 12 = **720 euro**, con margine di 5.000 euro sotto il limite; con 8 mesi lavorati, **480 euro**. Nel 2027 secondo la L. 242/2026: 100 × 12 = **1.200 euro**, 480 euro in più.
- **3 figli, tempo indeterminato, reddito 35.000 euro:** nel 2026 bonus **0 euro**, perché vale l'esonero IVS fino a 3.000 euro l'anno in scadenza il 31 dicembre 2026. Nel 2027 secondo la L. 242/2026: **1.200 euro** di bonus.
- **3 figli, autonoma, reddito 45.000 euro:** nel 2026 bonus **0 euro**, reddito sopra il limite di 5.000 euro. Nel 2027 secondo la L. 242/2026, con il limite rimosso per 3 o più figli: **1.200 euro**. Con 2 figli il limite di 40.000 euro resterebbe anche nel 2027.

Se sei dipendente e stai pianificando l’astensione dopo la maternità, stima anche i mesi all’80% e al 30% con il [calcolatore congedo parentale](/calcolo-congedo-parentale/) e la [guida congedo parentale 2027](/blog/congedo-parentale-2027-mesi-80-per-cento/). Puoi replicare i tre esempi e i tuoi dati con il [calcolatore bonus mamme](/calcolo-bonus-mamme/), che mostra motivo dell'esito, margine di reddito, giorni alla scadenza del 31 dicembre 2026 e confronto tra 2026 e 2027 in attesa di legge.

## Errori comuni

- **Confondere l'importo con i 40 euro del 2025:** nel 2026 sono 60 euro al mese; dal 2027 sono 100 euro (L. 242/2026).
- **Usare l'ISEE o il reddito familiare:** conta solo il reddito da lavoro della madre, limite 40.000 euro nel 2026.
- **Aspettare gennaio:** la domanda 2026 scade il 31 dicembre 2026; il 31 gennaio 2027 vale solo se il requisito si perfeziona a dicembre 2026.
- **Pensare che sia automatico o in busta paga:** serve la domanda all'INPS e il pagamento 2026 è in unica soluzione a dicembre.
- **Con 3 o più figli a tempo indeterminato, aspettarsi il bonus nel 2026:** vale l'esonero IVS, da verificare in busta paga.

## Fonti ufficiali

- [INPS — scheda "Nuovo Bonus mamme 2026"](https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.nuovo-bonus-mamme-2026.html) e [news INPS ottobre 2026](https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.10.nuovo-bonus-mamme-2026-aggiornamenti.html).
- [INPS — circolare n. 106 del 16 ottobre 2026](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.10.circolare-numero-106-del-16-10-2026_16394.html) e [messaggio n. 3343 del 20 ottobre 2026](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.10.messaggio-numero-3343-del-20-10-2026_16395.html) (apertura servizio e domanda entro il 31 dicembre 2026).
- Legge 30 dicembre 2025, n. 199, art. 1, comma 207 (bonus 2026); D.L. 95/2025, art. 6, convertito dalla L. 118/2025; legge 30 dicembre 2023, n. 213, art. 1, comma 180 (esonero IVS, scadenza 31 dicembre 2026) — testi su [Normattiva](https://www.normattiva.it/).
- [MEF — Principali misure della manovra 2027](https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/) e [Governo — Consiglio dei Ministri 28 ottobre 2026](https://www.governo.it/en/node/32973): 100 euro al mese strutturali secondo la L. 242/2026, commi 247–250; circolare INPS sulla domanda 2027 in attesa.
`,
    faqs: [
      {
        question: 'Entro quando va presentata la domanda bonus mamme 2026?',
        answer:
          'Entro il 31 dicembre 2026, tramite servizio online INPS con SPID, CIE o CNS, Contact Center o patronati. Il termine slitta al 31 gennaio 2027 solo se il requisito si perfeziona a dicembre 2026.',
      },
      {
        question: 'Quanto spetta nel 2026 e con quale reddito?',
        answer:
          '60 euro per ciascun mese o frazione di mese lavorato, massimo 720 euro, con reddito da lavoro annuo della madre fino a 40.000 euro. Conta il reddito da lavoro della madre, non l’ISEE.',
      },
      {
        question: 'Ho 3 figli e un contratto a tempo indeterminato: mi spetta il bonus nel 2026?',
        answer:
          'No, per i mesi a tempo indeterminato vale l’esonero contributivo IVS del 100% della quota a carico della lavoratrice, fino a 3.000 euro l’anno, in scadenza il 31 dicembre 2026. Secondo la L. 242/2026, dal 2027 anche queste madri entrano nel bonus.',
      },
      {
        question: 'Il bonus mamme 2027 da 100 euro è già legge?',
        answer:
          'Sì dal 1° gennaio 2027 (L. 242/2026, commi 247–250); date della domanda 2027 in attesa di circolare INPS.',
      },
      {
        question: 'Il lavoro domestico rientra nel bonus mamme?',
        answer:
          'No, il lavoro domestico è espressamente escluso, anche con reddito entro i 40.000 euro.',
      },
    ],
  },


  {
    slug: 'congedo-parentale-2027-mesi-80-per-cento',
    title: 'Congedo Parentale 2027: 4, 5 o 6 Mesi all’80% e il Confine del 31 Dicembre',
    metaTitle: 'Congedo Parentale 2027: Mesi all’80% e Requisiti',
    metaDescription:
      'Congedo parentale dipendenti: 3 mesi all’80% oggi, 4/5/6 nella L. 242/2026 2027 per chi finisce la maternità dopo il 31 dicembre 2026. Vincolo non trasferibile, esempi e domanda INPS.',
    excerpt:
      'La data di fine maternità decide i mesi all’80%: chi finisce dopo il 31 dicembre 2026 potrebbe averne 4, 5 o 6 secondo la L. 242/2026, ma serve anche l’altro genitore.',
    publishDate: '2026-12-25',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-congedo-parentale',
    relatedToolName: 'Calcolatore Congedo Parentale',
    content: `
## Prima cosa: la data che decide tutto

Secondo la **L. 242/2026, art. 1, comma 267**, in vigore dal 1° gennaio 2027, i mesi di congedo parentale pagati all'80% salgono da 3 a **4 per il primo figlio, 5 per il secondo e 6 dal terzo**, ma solo per i lavoratori dipendenti che **finiscono il congedo di maternità o paternità dopo il 31 dicembre 2026**. Chi finisce il 30 dicembre 2026 resta alle regole precedenti; chi finisce il 2 gennaio 2027 rientra nei mesi aggiuntivi. Circolare INPS in attesa. Puoi simulare entrambi i regimi con il [calcolatore congedo parentale](/calcolo-congedo-parentale/).

## Le regole vigenti oggi

- Durata: **10 mesi** per la coppia, **11** se il padre ne prende almeno 3; madre massimo 6, padre massimo 6 (7 se ne prende almeno 3); genitore solo 11. Fruibile entro i **14 anni** del figlio.
- Mesi pagati: **9** — 3 non trasferibili per genitore più 3 condivisi — al **30%** della retribuzione.
- Mesi all'80%: fino a **3 complessivi per la coppia**, solo dentro i mesi non trasferibili ed entro i **6 anni** del figlio. Sono 3 se la maternità/paternità è finita dopo il 31 dicembre 2024, 2 se dopo il 31 dicembre 2023, 1 se dopo il 31 dicembre 2022 (INPS circolare n. 95/2025).
- Oltre i 9 mesi pagati, il 30% spetta solo con reddito individuale inferiore a 2,5 volte il trattamento minimo (soglia provvisoria 2026: **19.885,13 euro**, circolare INPS n. 47/2026); altrimenti il congedo è non pagato.
- La circolare INPS n. 130 del 23 dicembre 2026 chiarisce il computo: per le frazioni, **30 giorni = 1 mese**, e ciascun genitore usa prima i propri mesi non trasferibili.

## 2026 contro 2027 secondo la L. 242/2026

| Figlio | Mesi all'80% oggi | Mesi all'80% 2027 secondo la L. 242/2026 | Mesi minimi dell'altro genitore |
| --- | --- | --- | --- |
| Primo | 3 | **4** | 1 |
| Secondo | 3 | **5** | 2 |
| Terzo e successivi | 3 | **6** | 3 |

Non aumentano né la durata totale del congedo né i 9 mesi pagati: alcuni mesi oggi al 30% verrebbero pagati all'80%.

## Il vincolo che molti riassunti saltano

L'indennità all'80% può stare **solo nei mesi non trasferibili**, massimo 3 per genitore, non nei 3 mesi condivisi della coppia (circolare INPS n. 130/2026). Quindi 4 mesi all'80% richiedono che l'altro genitore dipendente prenda almeno 1 dei propri mesi, 5 mesi ne richiedono 2 e 6 mesi ne richiedono 3. Se un genitore prende tutto il congedo, se l'altro non è dipendente o in caso di genitore solo, il tetto pratico può restare 3 mesi: testo definitivo e circolare INPS dovranno confermare questi casi.

## Esempi in euro

Con retribuzione di riferimento di **1.800 euro**: un mese all'80% vale **1.440 euro**, uno al 30% vale **540 euro**; ogni mese spostato dal 30% all'80% vale **900 euro** in più (ratei di tredicesima esclusi, integrazioni CCNL a parte).

- Primo figlio, maternità finita il 2 gennaio 2027, madre 3 mesi e padre 1: L. 242/2026 **4 × 1.440 = 5.760 euro**; regole vigenti 3 × 1.440 + 540 = **4.860 euro**.
- Secondo figlio con almeno 2 mesi dell'altro genitore: **5 × 1.440 = 7.200 euro**.
- Terzo figlio con almeno 3 mesi dell'altro genitore: **6 × 1.440 = 8.640 euro**.
- Maternità finita il 30 dicembre 2026: restano **3 mesi all'80% = 4.320 euro** per i soli mesi maggiorati.

## Domanda e tempi

La domanda va presentata all'INPS **prima** dell'inizio del periodo di congedo, online con SPID, CIE o CNS, tramite Contact Center o patronati; la domanda tardiva fa decorrere l'indennità solo dalla presentazione. Va anche dato preavviso al datore di lavoro secondo contratto e CCNL. Per gli autonomi la L. 242/2026, comma 268, prevede un voucher separato fino a **500 euro al mese per 3 mesi** nel 2027-2029 per baby-sitter o servizi educativi, con decreto attuativo ancora atteso.

## Errori da evitare

- Pensare che i mesi all'80% siano **per ciascun genitore**: sono complessivi per la coppia.
- Credere che nel 2027 ci siano **mesi di congedo in più**: cambia la percentuale, non la durata.
- Dare i mesi aggiuntivi a chi finisce maternità/paternità entro il 31 dicembre 2026: la L. 242/2026 li prevede solo per chi finisce dopo quella data.
- Confondere i limiti di età: **80% entro i 6 anni**, congedo e 30% entro i **14 anni**.

Prima del congedo parentale c'è la maternità obbligatoria: date e importi nel [calcolatore indennità maternità e paternità](/calcolo-indennita-maternita-paternita/) e nella [guida maternità e paternità 2027](/blog/indennita-maternita-paternita-2027-come-si-calcola/). Per le altre misure del primo anno vedi [bonus nuovi nati](/calcolo-bonus-nuovi-nati/), [bonus mamme lavoratrici](/calcolo-bonus-mamme/) con domanda 2026 entro il 31 dicembre, [assegno unico](/calcolo-assegno-unico/) e [bonus asilo nido](/calcolo-bonus-asilo-nido/).

## Fonti ufficiali

- [INPS — circolare n. 95 del 26 maggio 2025](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2025.05.circolare-numero-95-del-26-05-2025_14931.html) sui mesi indennizzati all'80%.
- INPS — circolare n. 130 del 23 dicembre 2026, computo e indennizzo dei periodi di congedo parentale; circolare n. 47/2026 per la soglia oltre i 9 mesi.
- D.Lgs. 26 marzo 2001, n. 151, artt. 32-34 ([Normattiva](https://www.normattiva.it/)).
- L. 242/2026, art. 1, commi 267-268 (GU n. 302 del 30 dicembre 2026): 4/5/6 mesi all'80% dal 1° gennaio 2027 per chi finisce maternità/paternità dopo il 31 dicembre 2026; circolare INPS in attesa.
`,
    faqs: [
      { question: 'Quanti mesi all’80% spettano oggi?', answer: 'Fino a 3 mesi complessivi per la coppia, dentro i mesi non trasferibili ed entro i 6 anni del figlio, se la maternità o paternità è finita dopo il 31 dicembre 2024.' },
      { question: 'Chi ha 4, 5 o 6 mesi all’80% nel 2027?', answer: 'Secondo la L. 242/2026, comma 267, i dipendenti che finiscono maternità o paternità dopo il 31 dicembre 2026: 4 mesi per il primo figlio, 5 per il secondo, 6 dal terzo.' },
      { question: 'Perché serve anche l’altro genitore per 5 o 6 mesi?', answer: 'Perché l’80% sta solo nei mesi non trasferibili, massimo 3 per genitore: 5 mesi richiedono almeno 2 mesi dell’altro genitore dipendente, 6 mesi ne richiedono 3.' },
      { question: 'Aumentano i mesi di congedo nel 2027?', answer: 'No, secondo la L. 242/2026 restano 10/11 mesi di durata e 9 mesi pagati: cambia solo la percentuale di alcuni mesi.' },
    ],
  },

  {
    slug: 'indennita-maternita-paternita-2027-come-si-calcola',
    title: 'Indennità Maternità e Paternità 2027: 5 Mesi all’80% e 10 Giorni al 100%',
    metaTitle: 'Indennità Maternità e Paternità 2027: Come si Calcola',
    metaDescription:
      'Maternità dipendenti 5 mesi all’80% con articolazioni 2+3, 1+4, 0+5 e date dalla data presunta parto; paternità obbligatorio 10/20 giorni al 100%. Esempi, certificati e fonti INPS.',
    excerpt:
      'Cinque mesi all’80% per la madre, dieci giorni al 100% per il padre: date, flessibilità e il confine del 31 dicembre 2026 per il congedo parentale.',
    publishDate: '2026-12-26',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '6 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-indennita-maternita-paternita',
    relatedToolName: 'Calcolatore Indennità Maternità e Paternità',
    content: `
## Le due indennità in breve

Per i lavoratori dipendenti la **maternità** dura **5 mesi** ed è indennizzata all'**80% della retribuzione media globale giornaliera** dell'ultimo periodo di paga prima del congedo (artt. 16-23 D.Lgs. 151/2001). Molti CCNL integrano fino al **100%**, ma è il contratto a dirlo, non l'INPS: nel [calcolatore maternità e paternità](/calcolo-indennita-maternita-paternita/) le due colonne sono separate.

Il **congedo di paternità obbligatorio** è di **10 giorni lavorativi al 100% della retribuzione**, **20 in caso di parto plurimo**, fruibili anche non consecutivi (non a ore) da **2 mesi prima della data presunta** del parto a **5 mesi dopo** la nascita, anche durante la maternità della madre (art. 27-bis). Spetta anche al genitore intenzionale dopo la sentenza Corte Costituzionale 115/2025. Autonomi e Gestione separata sono esclusi dalla paternità obbligatoria.

## Date: 2+3, 1+4 o 0+5

Di regola la maternità inizia **2 mesi prima** della data presunta e finisce **3 mesi dopo** il parto; il **giorno del parto è a sé** e si aggiunge ai 5 mesi. Con la **flessibilità** (art. 20) si può iniziare **1 mese prima** e finire **4 mesi dopo** (1+4), oppure prendere **tutti i 5 mesi dopo** il parto (0+5), con attestazione del medico specialista SSN o convenzionato e del medico competente che l'opzione non pregiudica salute di gestante e nascituro. La documentazione medica va **solo al datore di lavoro**, non all'INPS (circolare INPS 106/2022).

Con data presunta **15 marzo 2027** le date stimate sono:

| Articolazione | Inizio stimato | Fine stimata |
| --- | --- | --- |
| 2+3 ordinaria | 15/01/2027 | 15/06/2027 |
| 1+4 flessibilità | 15/02/2027 | 15/07/2027 |
| 0+5 dopo il parto | 15/03/2027 | 15/08/2027 |
| Finestra paternità | 15/01/2027 | 15/08/2027 |

Sono stime sulla data presunta: se il parto è **posticipato**, si aggiungono i giorni tra data presunta ed effettiva; se è **anticipato**, dopo il parto spettano 3 mesi più i giorni ante partum non goduti, anche oltre i 5 mesi totali. Il **parto gemellare non allunga** la maternità. L'**interdizione anticipata o prorogata** (ASL o Ispettorato, gravidanza a rischio o mansioni incompatibili) segue il provvedimento e non è in questo calcolo.

## Esempi in euro

- Madre con retribuzione di riferimento **1.800 euro**: indennità **1.440 euro al mese**, **7.200 euro** in 5 mesi; differenza vs retribuzione piena **360 euro al mese**. Con integrazione CCNL al 100%, se prevista: **9.000 euro**.
- Madre **2.500 euro**: **2.000 euro al mese**, **10.000 euro** totali. Madre **1.400 euro**: **1.120 euro al mese**, **5.600 euro** totali.
- Padre **1.800 euro**, 22 giorni lavorativi al mese: circa **81,82 euro al giorno**, **818,18 euro** per 10 giorni, **1.636,36 euro** per 20 giorni di parto plurimo. Padre **2.500 euro**: 10 giorni circa **1.136,36 euro**.

La stima giornaliera del padre divide la retribuzione mensile per i giorni lavorativi: l'indennità ufficiale usa la retribuzione media giornaliera con ratei, quindi il valore esatto può differire.

## Il confine del 31 dicembre 2026

La data di **fine maternità o paternità** decide anche il passo successivo: secondo la **L. 242/2026, comma 267, in vigore dal 1° gennaio 2027**, i mesi di [congedo parentale](/calcolo-congedo-parentale/) pagati all'80% salgono a 4, 5 o 6 solo per chi finisce maternità o paternità **dopo il 31 dicembre 2026**. Chi pianifica il parto a cavallo di fine anno dovrebbe calcolare entrambe le date con la [guida congedo parentale 2027](/blog/congedo-parentale-2027-mesi-80-per-cento/).

## Adozione, autonome e paternità alternativo

In **adozione o affidamento preadottivo** la maternità è **5 mesi dall'ingresso in famiglia** (in Italia per l'adozione internazionale); affidamento non preadottivo **3 mesi entro 5**. Il **congedo di paternità alternativo** spetta al padre in caso di morte, grave infermità o abbandono della madre o affidamento esclusivo, per tutto il congedo di maternità o la parte residua, all'80% più eventuale integrazione CCNL.

**Autonome e Gestione separata** hanno indennità all'80% su base diversa (retribuzione convenzionale o 1/365 del reddito) e senza obbligo di astensione: questa guida e il calcolatore sono per **dipendenti** e non calcolano quei casi.

## Domanda, comunicazione e prescrizione

La domanda di maternità va presentata all'INPS con il certificato di gravidanza e la data presunta; per la flessibilità le attestazioni mediche vanno al datore. Il padre comunica per iscritto al datore i giorni di paternità **almeno 5 giorni prima**, ove possibile rispetto alla data presunta. L'indennità si **prescrive dopo 1 anno** dalla fine del congedo: non aspettare l'ultimo mese per verificare busta paga e provvedimento.

Per le altre misure del primo anno vedi [bonus nuovi nati](/calcolo-bonus-nuovi-nati/) con scadenza di 120 giorni, [bonus mamme lavoratrici](/calcolo-bonus-mamme/), [assegno unico](/calcolo-assegno-unico/) e [bonus asilo nido](/calcolo-bonus-asilo-nido/).

## Errori da evitare

- Dare per scontata l'**integrazione CCNL al 100%**: l'INPS paga l'80%, il resto solo se il contratto lo prevede.
- Inviare i certificati di flessibilità **all'INPS**: dal 2022 vanno solo al datore.
- Pensare che i **gemelli allunghino la maternità**: resta 5 mesi, raddoppia solo la paternità.
- Confondere i **10 giorni di paternità** con il congedo parentale del padre: istituti diversi, percentuali diverse.

## Fonti ufficiali

- [INPS — Indennità per congedo di maternità e di paternità alternativo per dipendenti](https://www.INPS.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50586.indennit-per-congedo-di-maternit-e-di-paternit-alternativo-per-lavoratrici-e-lavoratori-dipendenti.html), scheda verificata il 26 dicembre 2026.
- INPS — Congedo di paternità obbligatorio: 10 giorni lavorativi, 20 per parto plurimo, indennità giornaliera 100%, finestra −2/+5 mesi, genitore intenzionale dopo Corte Costituzionale 115/2025 (messaggi INPS 2450/2025 e 3322/2025).
- D.Lgs. 26 marzo 2001, n. 151, artt. 16-29 ([Normattiva](https://www.normattiva.it/)); circolare INPS 106/2022 per la documentazione di flessibilità al solo datore.
`,
    faqs: [
      { question: 'Quanto spetta in maternità con retribuzione di 1.800 euro?', answer: 'Indennità INPS all’80%: 1.440 euro al mese, 7.200 euro in 5 mesi. Con integrazione CCNL al 100%, se prevista dal contratto, 9.000 euro totali.' },
      { question: 'Si può prendere tutta la maternità dopo il parto?', answer: 'Sì, opzione 0+5, oppure flessibilità 1+4, con attestazioni del medico specialista SSN o convenzionato e del medico competente, documentazione solo al datore (circolare INPS 106/2022).' },
      { question: 'Quanti giorni spettano al padre e quanto sono pagati?', answer: '10 giorni lavorativi al 100% della retribuzione, 20 per parto plurimo, da 2 mesi prima della data presunta a 5 mesi dopo il parto, anche non consecutivi e durante la maternità.' },
      { question: 'Il parto gemellare allunga la maternità?', answer: 'No, la durata resta 5 mesi; raddoppiano solo i giorni di paternità obbligatorio, da 10 a 20.' },
    ],
  },

  {
    slug: 'naspi-2027-importo-durata-e-domanda',
    title: 'NASpI 2027: Importo, Durata, Décalage e Domanda entro 68 Giorni',
    metaTitle: 'NASpI 2027: Importo, Durata e Domanda',
    metaDescription:
      'NASpI con valori ufficiali 2026 INPS (soglia 1.456,72 €, massimo 1.584,70 €) e stima 2027 etichettata: requisiti 13 settimane, durata metà settimane, décalage dal 6° mese, domanda entro 68 giorni.',
    excerpt:
      'Contratto che scade il 31 dicembre? Importo, durata, décalage e la scadenza dei 68 giorni per la domanda NASpI, con valori 2026 ufficiali e stima 2027 separata.',
    publishDate: '2026-12-27',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-naspi',
    relatedToolName: 'Calcolatore NASpI',
    content: `
## In breve, con le scadenze di gennaio

La **NASpI** è l'indennità mensile di disoccupazione INPS per i **dipendenti** che perdono involontariamente il lavoro. Se il contratto scade il **31 dicembre 2026**, la domanda va presentata entro **68 giorni**, cioè entro il **9 marzo 2027**, a pena di decadenza; presentandola entro l'**8° giorno** l'indennità decorre dall'8° giorno, altrimenti dal giorno dopo la domanda. Nel [calcolatore NASpI](/calcolo-naspi/) inserisci retribuzione media, settimane di contribuzione e data di cessazione e ottieni importo iniziale, durata, tabella mese per mese e scadenza.

I valori **2026 sono ufficiali** (circolare INPS 4/2026). I valori **2027 non sono ancora pubblicati**: la circolare con soglia e massimale rivalutati è attesa a **fine gennaio 2027**, come negli anni scorsi, quindi in questa guida e nel calcolatore il 2027 è solo una **stima etichettata** (+3,2% provvisorio), da sostituire con i valori ufficiali appena INPS li pubblica.

## Requisiti: 13 settimane e disoccupazione involontaria

Servono insieme (art. 3 D.Lgs. 22/2015):

- **disoccupazione involontaria**: licenziamento anche disciplinare, scadenza del contratto a termine, dimissioni per giusta causa, risoluzione consensuale in conciliazione;
- **stato di disoccupazione**: la domanda NASpI vale come dichiarazione di immediata disponibilità, restano gli impegni di politica attiva con il Centro per l'impiego;
- **almeno 13 settimane di contribuzione** contro la disoccupazione nei **4 anni precedenti**. Il vecchio requisito delle 30 giornate non esiste più dal 2022.

Attenzione alla **regola dimissioni 2025**: dal 1° gennaio 2025, chi si è dimesso volontariamente da un rapporto a **tempo indeterminato** nei **12 mesi precedenti** la nuova cessazione deve aver maturato **13 settimane di contribuzione dopo le dimissioni** (circolare INPS 98/2025). È il caso tipico di chi cambia lavoro e perde il nuovo posto dopo poche settimane.

## Importo: formula e valori 2026 ufficiali

La **retribuzione media mensile** è: imponibili previdenziali degli ultimi 4 anni ÷ settimane di contribuzione × **4,33**. Non è l'ultimo stipendio: con carriere discontinue può differire molto, controlla l'estratto conto contributivo.

Valori 2026, circolare INPS 4/2026 del 28 gennaio 2026:

- media fino a **1.456,72 €** → NASpI = **75%** della media;
- media sopra **1.456,72 €** → NASpI = **1.092,54 €** + **25%** della parte eccedente;
- massimo **1.584,70 € lordi al mese**, raggiunto con media intorno a 3.425 €.

| Retribuzione media mensile | NASpI lorda iniziale 2026 |
| --- | --- |
| 1.200,00 € | 900,00 € |
| 1.456,72 € (soglia) | 1.092,54 € |
| 1.800,00 € | 1.178,36 € |
| 2.500,00 € | 1.353,36 € |
| 4.000,00 € | 1.584,70 € (massimale) |

Gli importi sono **lordi**: la NASpI è soggetta a IRPEF, detrazioni e addizionali, quindi il netto in tasca è più basso e dipende dalla situazione personale. Per confrontare con lo stipendio usa il [calcolo stipendio netto](/calcolo-stipendio-netto/) e ricorda che la [tredicesima](/calcolo-tredicesima/) entra negli imponibili.

## Durata: metà delle settimane, massimo 104

La NASpI dura un numero di settimane pari alla **metà delle settimane di contribuzione** degli ultimi 4 anni, **meno** le settimane già indennizzate da precedenti prestazioni, con massimo **104 settimane** (24 mesi):

| Settimane di contribuzione | Durata NASpI |
| --- | --- |
| 13 (minimo) | 6,5 settimane, circa 45 giorni |
| 104 | 52 settimane, circa 12 mesi |
| 156 | 78 settimane, 546 giorni |
| 208 (massimo utile) | 104 settimane, circa 24 mesi |

## Décalage: −3% al mese dal 6° mese

Dal primo giorno del **6° mese** di fruizione l'importo si riduce del **3% ogni mese**, calcolato sull'importo del mese precedente, quindi in modo composto. Per chi ha almeno **55 anni alla domanda** la riduzione parte dall'**8° mese**. Si applica anche a chi parte dal massimale.

Esempio guida, media **1.800 €** e **156 settimane**, valori 2026, under 55:

| Mese | Importo mensile lordo |
| --- | --- |
| 1°–5° | 1.178,36 € |
| 6° | 1.143,01 € |
| 12° | 952,09 € |
| 18° | 793,07 € |
| Totale 78 settimane | circa 18.503 € lordi |

La tabella usa mesi di fruizione da 30 giorni con ultimo mese proporzionato (546 giorni = 18 mesi + 6 giorni); i pagamenti INPS reali seguono i giorni del mese, quindi il totale esatto può differire di poco.

## 2027: stima etichettata, circolare attesa a fine gennaio

Soglia e massimale si rivalutano ogni anno con l'indice ISTAT e INPS li comunica con circolare a fine gennaio (2026: circolare 4 del 28 gennaio; 2025: 29 gennaio). Al 27 dicembre 2026 la circolare 2027 **non è ancora uscita**. Applicando in via provvisoria il **+3,2%** di rivalutazione pensionistica decretato il 13 novembre 2026, la stima è: soglia circa **1.503,34 €**, massimale circa **1.635,41 €**, e con media 1.800 € importo iniziale circa **1.201,67 €**. Sono **stime**, non valori ufficiali: aggiorneremo calcolatore e guida appena INPS pubblica la circolare. Nella L. 242/2026 non risultano modifiche alla NASpI nelle verifiche effettuate.

## Anticipazione, nuovo lavoro e reddito presunto

Chi avvia un'**attività autonoma** può chiedere l'**anticipazione** della NASpI residua in un'unica soluzione; per le domande dal 1° gennaio 2026 è pagata in due rate, **70% + 30%** (messaggio INPS 1215/2026). Se durante la NASpI inizi un nuovo lavoro, l'indennità si riduce dell'**80% del reddito** e il **reddito presunto** va comunicato entro il **31 gennaio** via NASpI-Com (per il 2027 il 31 gennaio è domenica: invia entro venerdì 29 gennaio secondo la prassi degli anni scorsi). Cumulo, sospensione e decadenza non sono calcolati nel simulatore.

La NASpI percepita conta tra i **redditi ISEE**: se la famiglia chiede [assegno unico](/calcolo-assegno-unico/) o altri bonus, aggiorna la DSU con il [simulatore ISEE](/calcolo-isee/) come controllo. A fine rapporto spettano anche [TFR](/calcolo-tfr/) e ratei: non confonderli con l'indennità di disoccupazione.

## Errori da evitare

- Usare **l'ultimo stipendio** invece della media su 4 anni con coefficiente 4,33.
- Presentare domanda **dopo l'8° giorno** perdendo giorni di decorrenza, o oltre i **68 giorni** perdendo tutto.
- Dimenticare la **regola dimissioni 2025** dopo un cambio lavoro recente.
- Leggere gli importi **lordi** come netto, o la **stima 2027** come valore ufficiale.

## Fonti ufficiali

- INPS, circolare n. 4 del 28 gennaio 2026, paragrafo 6: retribuzione di riferimento 1.456,72 € e importo massimo NASpI 1.584,70 € per il 2026 ([INPS](https://www.inps.it/)).
- D.Lgs. 4 marzo 2015, n. 22, artt. 3-6: requisiti, calcolo, décalage, durata e domanda ([Normattiva](https://www.normattiva.it/)).
- INPS, circolare n. 98/2025: 13 settimane dopo dimissioni volontarie da tempo indeterminato; messaggio INPS 1215/2026: anticipazione 70% + 30% dal 2026.
- Rivalutazione provvisoria +3,2% da decreto 13 novembre 2026, usata solo per la stima 2027 etichettata in attesa della circolare INPS di fine gennaio 2027.
`,
    faqs: [
      { question: 'Quanto spetta di NASpI con retribuzione media di 1.800 euro?', answer: 'Nel 2026: 1.092,54 euro più il 25% di 343,28 euro = 1.178,36 euro lordi al mese iniziali, con décalage del 3% al mese dal 6° mese di fruizione.' },
      { question: 'Quanto dura la NASpI con 156 settimane di contributi?', answer: 'Metà delle settimane: 78 settimane, cioè 546 giorni, circa 18 mesi, se non hai settimane già indennizzate da sottrarre.' },
      { question: 'Entro quando va presentata la domanda se il contratto scade il 31 dicembre 2026?', answer: 'Entro 68 giorni, cioè entro il 9 marzo 2027, a pena di decadenza. Entro l’8° giorno la decorrenza è piena dall’8° giorno.' },
      { question: 'Quali sono i valori NASpI 2027?', answer: 'Non ancora ufficiali al 27 dicembre 2026: la circolare INPS è attesa a fine gennaio 2027. La stima +3,2% dà soglia circa 1.503,34 euro e massimale circa 1.635,41 euro.' },
      { question: 'Cosa succede se mi sono dimesso da un tempo indeterminato un anno fa?', answer: 'Dal 2025 servono 13 settimane di contribuzione maturate dopo le dimissioni volontarie se avvenute nei 12 mesi precedenti la nuova cessazione involontaria (circolare INPS 98/2025).' },
    ],
  },


  {
    slug: 'imu-2027-come-si-calcola-e-scadenze',
    title: 'IMU 2027: Come si Calcola, Aliquote del Comune e Scadenze',
    metaTitle: 'IMU 2027: Calcolo, Aliquote e Scadenze',
    metaDescription:
      'IMU 2027 spiegata: rendita × 1,05 × coefficiente, aliquote di legge MEF e margini comunali, prima casa esente e A/1-A/8-A/9 con detrazione 200 €, riduzioni, acconto 16 giugno e saldo 16 dicembre.',
    excerpt:
      'Seconda casa, pertinenze, comodato o canone concordato: formula IMU, dove trovare rendita e aliquota del Comune, esempi svolti e scadenze 2027.',
    publishDate: '2026-12-28',
    updatedDate: '2026-12-28',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-imu',
    relatedToolName: 'Calcolatore IMU',
    content: `
## In breve, con le scadenze 2027

L'**IMU** si paga sul possesso di fabbricati, aree fabbricabili e terreni agricoli (L. 160/2019, commi 738-783). L'**abitazione principale** non di lusso è **esente**; la **seconda casa** e gli altri immobili pagano in due rate: **acconto entro il 16 giugno 2027** (metà con le aliquote **2026**) e **saldo entro il 16 dicembre 2027** a conguaglio con le aliquote **2027**, oppure tutto in **unica soluzione entro il 16 giugno**. Nel [calcolatore IMU](/calcolo-imu/) inserisci rendita, categoria e aliquota del tuo Comune e ottieni base imponibile, imposta annua, acconto e saldo stimati.

Il punto che crea più errori: **l'aliquota vera la decide il Comune**. L'aliquota di legge per la seconda casa è **0,86%**, ma il Comune può arrivare a **1,06%** (1,14% con ex maggiorazione TASI): su una base di 134.400 euro sono **1.155,84 euro** contro **1.424,64 euro**. Verifica sempre la delibera del tuo Comune sul **Portale del federalismo fiscale**.

## Formula in quattro passaggi

1. **Rendita catastale** al 1° gennaio, dalla visura dell'Agenzia delle Entrate.
2. **Base imponibile** = rendita × **1,05** × **coefficiente** di categoria.
3. **Imposta** = base × **aliquota comunale** × **quota** di possesso × **mesi/12**.
4. **Detrazione e riduzioni**: 200 euro per abitazione principale A/1-A/8-A/9; base −50% comodato/inagibile; imposta al 75% canone concordato.

| Categorie | Coefficiente |
| --- | --- |
| A (escluso A/10), C/2, C/6, C/7 | 160 |
| Gruppo B, C/3, C/4, C/5 | 140 |
| A/10 e D/5 | 80 |
| Gruppo D (escluso D/5) | 65 |
| C/1 negozi | 55 |
| Terreni agricoli | reddito dominicale × 1,25 × 135 |

Il mese conta **per intero** se il possesso supera metà dei giorni del mese; quota e mesi riducono l'imposta in proporzione: stessa casa dell'esempio, quota 50% per 6 mesi, IMU **356,16 euro** invece di 1.424,64 euro.

## Aliquote di legge e margini comunali

Tabella del **MEF Dipartimento delle Finanze** (aliquote standard e margini di manovrabilità dei Comuni):

| Fattispecie | Aliquota di legge | Margine comunale |
| --- | --- | --- |
| Abitazione principale A/2-A/7 | Esente | Esente |
| Abitazione principale A/1, A/8, A/9 | 0,5% con detrazione 200 € | 0 – 0,6% (0,68% ex TASI) |
| Altri fabbricati e aree fabbricabili | 0,86% | 0 – 1,06% (1,14% ex TASI) |
| Gruppo D | 0,86% (0,76% allo Stato) | 0,76% – 1,06% (1,14% ex TASI) |
| Terreni agricoli | 0,76% | 0 – 1,06% |
| Fabbricati rurali strumentali | 0,1% | 0 – 0,1% |

Dal 2025 la delibera con le aliquote si redige con il **prospetto standardizzato** sul Portale del federalismo fiscale (commi 756-757) e le aliquote dell'anno vanno pubblicate entro il **28 ottobre** per il saldo di dicembre. Molti Comuni differenziano l'aliquota per fattispecie (seconda casa, pertinenze, locati, comodati): usa quella della tua fattispecie, non un valore generico.

## Prima casa esente, A/1-A/8-A/9 con detrazione

È abitazione principale l'immobile dove hai **residenza anagrafica e dimora abituale** (comma 741). Se la categoria è diversa da **A/1, A/8, A/9**, IMU **non dovuta**, pertinenze incluse fino a **una per categoria C/2, C/6, C/7**: la seconda cantina o il secondo box della stessa categoria pagano come altri fabbricati.

Per A/1, A/8 e A/9: aliquota di legge **0,5%** e **detrazione 200 euro** rapportata a quota e mesi. Esempio: A/8 con rendita **2.500 euro**, base 2.500 × 1,05 × 160 = **420.000 euro**, imposta 2.100 euro meno 200 euro = **1.900,00 euro** all'anno.

## Riduzioni: comodato, canone concordato, inagibile

- **Comodato a parenti in linea retta di 1° grado** (genitori-figli): base ridotta del **50%**, con contratto **registrato** e condizioni del comma 747 (tra cui: comodante con una sola abitazione in Italia, o una seconda nello stesso Comune; comodatario residente nell'immobile). Esclusi A/1, A/8, A/9. Esempio: A/3 rendita 600 euro allo 0,86%, base dimezzata **50.400 euro**, IMU **433,44 euro**.
- **Canone concordato** L. 431/1998: imposta ridotta al **75%** (comma 760). Esempio: rendita 700 euro, aliquota comunale 1,06%, imposta piena 1.246,56 euro, ridotta **934,92 euro**.
- **Fabbricati inagibili/inabitabili**: base ridotta del **50%** per il periodo dichiarato.

Negozio e terreno, per confronto: **C/1** rendita 1.500 euro, coefficiente 55, base **86.625 euro**, all'1,06% IMU **918,23 euro**. **Terreno agricolo** con reddito dominicale 200 euro: base 200 × 1,25 × 135 = **33.750 euro**, allo 0,76% IMU **256,50 euro** (salvo esenzioni montani e coltivatori diretti/IAP, non calcolate nel simulatore).

## Acconto e saldo: perché l'acconto usa l'anno prima

L'acconto del **16 giugno** è la metà di quanto dovuto con **aliquote e detrazione dell'anno precedente**, perché le aliquote nuove possono non essere ancora pubblicate; il saldo del **16 dicembre** è il **conguaglio** con le aliquote dell'anno in corso. Se il Comune alza l'aliquota nel 2027, l'acconto di giugno resta sulle aliquote 2026 e la differenza si paga a dicembre. Il simulatore divide l'imposta stimata metà e metà: usalo per l'ordine di grandezza e verifica gli importi F24 con Comune, CAF o professionista. Le aree fabbricabili, tassate sul **valore venale**, e il gruppo D con la **quota Stato** nel versamento restano fuori dal calcolo.

Casa e patrimonio immobiliare contano anche nella DSU: prima di chiedere bonus, controlla il [simulatore ISEE](/calcolo-isee/); se stai comprando, confronta la [rata del mutuo](/calcolo-rata-mutuo/) e le altre tasse annuali come il [bollo auto](/calcolo-bollo-auto/).

## Errori da evitare

- Usare l'**aliquota di legge 0,86%** senza verificare la delibera del Comune.
- Dimenticare la **rivalutazione del 5%** della rendita (× 1,05).
- Pagare l'**acconto** con le aliquote nuove invece che con quelle dell'anno precedente.
- Considerare esenti **tutte le pertinenze**: solo una per C/2, C/6, C/7 segue la prima casa.
- Applicare la riduzione **comodato** senza contratto registrato o su A/1, A/8, A/9.

## Fonti ufficiali

- L. 27 dicembre 2019, n. 160, art. 1 commi 738-783: presupposto, abitazione principale, base imponibile, aliquote, detrazione, riduzioni e versamento ([Normattiva](https://www.normattiva.it/)).
- MEF Dipartimento delle Finanze, pagina Aliquote IMU: aliquote di legge e margini comunali, prospetto sul Portale del federalismo fiscale dal 2025 ([Finanze](https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Imposta-municipale-propria-IMU/disciplina-del-tributo/aliquote)).
- Agenzia delle Entrate: visura catastale per rendita e categoria dell'immobile ([Agenzia delle Entrate](https://www.agenziaentrate.gov.it/)).
`,
    faqs: [
      { question: 'Quanto IMU pago per una seconda casa A/2 con rendita 800 euro?', answer: 'Base 134.400 euro (800 × 1,05 × 160). Con aliquota comunale 1,06% paghi 1.424,64 euro all’anno; con l’aliquota di legge 0,86% pagheresti 1.155,84 euro. Conta la delibera del tuo Comune.' },
      { question: 'La prima casa paga l’IMU nel 2027?', answer: 'No, se è abitazione principale in categoria diversa da A/1, A/8, A/9. Quelle tre categorie pagano con aliquota di legge 0,5% e detrazione di 200 euro.' },
      { question: 'Quando scadono acconto e saldo IMU 2027?', answer: 'Acconto entro il 16 giugno 2027 con aliquote 2026, saldo entro il 16 dicembre 2027 a conguaglio con aliquote 2027, oppure unica soluzione entro il 16 giugno.' },
      { question: 'Dove trovo l’aliquota IMU del mio Comune?', answer: 'Nella delibera comunale pubblicata sul Portale del federalismo fiscale con il prospetto standardizzato; le aliquote dell’anno vanno pubblicate entro il 28 ottobre.' },
      { question: 'Il comodato ai figli riduce l’IMU?', answer: 'Sì, base imponibile ridotta del 50% per comodato a parenti in linea retta di 1° grado con contratto registrato e condizioni del comma 747, esclusi A/1, A/8 e A/9.' },
    ],
  },

  {
    slug: 'assegno-di-inclusione-2027-requisiti-importo-e-rinnovo',
    title: 'Assegno di Inclusione 2027: Requisiti, Importo ADI e Rinnovo Senza Stop',
    metaTitle: 'Assegno di Inclusione 2027: Requisiti e Importo',
    metaDescription:
      'ADI 2027 secondo normativa vigente: ISEE entro 10.140 €, quota A 6.500 € × scala (8.190 € soli 67+), quota B affitto fino a 3.640 €, minimo 480 €/anno, rinnovo 18+12 senza mese di stop e prima mensilità al 50%.',
    excerpt:
      'Chi può chiedere l’ADI, come si calcolano scala, quota A e quota B, esempi INPS e svolti, DSU di gennaio e rinnovo senza mese di stop.',
    publishDate: '2026-12-29',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-assegno-inclusione',
    relatedToolName: 'Calcolatore Assegno di Inclusione',
    content: `
## In breve: ISEE entro 10.140 euro e componente fragile

L'**Assegno di Inclusione (ADI)** è il sostegno INPS per i nuclei in difficoltà in cui vive almeno un **minorenne**, una persona con **disabilità**, una persona di almeno **60 anni** o una persona in **condizione di svantaggio** inserita in un programma di cura certificato (D.L. 48/2023). Nel [calcolatore ADI](/calcolo-assegno-inclusione/) inserisci composizione del nucleo, reddito familiare, ISEE e affitto e ottieni scala, quota A, quota B e importo mensile simulato.

Gli importi qui sono secondo **normativa vigente al 29 dicembre 2026**: soglie della L. 207/2024 e rinnovi della L. 199/2025. Se la legge di bilancio 2027 modificherà requisiti o importi, andrà ricontrollato il testo in **Gazzetta Ufficiale** e le istruzioni INPS prima di dare per cambiate le cifre.

## Requisiti: devono esserci tutti insieme

- **Componente fragile** nel nucleo, come sopra.
- **ISEE** in corso di validità **non superiore a 10.140 euro**; con minorenni conta l'ISEE per prestazioni familiari e per l'inclusione, stimabile con il [simulatore ISEE](/calcolo-isee/).
- **Reddito familiare** inferiore a **6.500 euro × scala ADI**, oppure **8.190 euro × scala** se il nucleo è di sole persone di almeno 67 anni, o di over 67 con altri familiari tutti con disabilità grave o non autosufficienza. In **locazione** la soglia di accesso sale a **10.140 euro × scala** (messaggio INPS 595/2025).
- **Patrimonio immobiliare** entro **30.000 euro**, esclusa la casa di abitazione fino a 150.000 euro di valore IMU.
- **Patrimonio mobiliare** entro **6.000 euro** (un componente), **8.000** (due), **10.000** (tre o più), più 1.000 euro per figlio dal terzo, 5.000 euro per componente con disabilità e 7.500 euro per disabilità grave/non autosufficienza.
- **Cittadinanza e residenza**: 5 anni di residenza in Italia, ultimi 2 continuativi, anche per i componenti che rientrano nella scala.

Restano fuori dal simulatore veicoli, misure cautelari e condanne, dimissioni volontarie recenti, strutture a totale carico pubblico e le altre esclusioni di legge: vanno verificate con INPS, Patronato o CAF.

## Scala di equivalenza ADI

Non è la scala ISEE. Parte da **1** e aggiunge per gli **altri** componenti, ciascuno contato **una sola volta**:

| Componente oltre il primo | Aggiunta |
| --- | --- |
| Disabilità o non autosufficienza | +0,50 ciascuno |
| Almeno 60 anni | +0,40 ciascuno |
| Maggiorenne con carichi di cura | +0,40, uno solo |
| Grave disagio bio-psico-sociale certificato | +0,30 ciascuno |
| Primi due minorenni | +0,15 ciascuno |
| Minorenni dal terzo | +0,10 ciascuno |

Tetto **2,2**, elevato a **2,3** con disabilità grave o non autosufficienza. I carichi di cura spettano con minore di 3 anni nel nucleo, almeno 3 figli minorenni, o componenti con disabilità/non autosufficienza.

## Importo: quota A più quota B, minimo 480 euro

- **Quota A** = integrazione del reddito fino a **6.500 euro × scala** (8.190 euro nuclei over 67), meno il reddito familiare.
- **Quota B** = canone annuo con contratto **registrato**, fino a **3.640 euro** (1.950 euro nuclei over 67), come risulta dalla DSU.
- Totale annuo diviso **12 mensilità**, con **minimo 480 euro/anno** (40 euro/mese) se i requisiti ci sono, art. 3 comma 4 D.L. 48/2023.

Esempi ufficiali INPS, persona sola: reddito **zero** e affitto **4.500 euro** = **10.140 euro/anno, 845 euro/mese**; reddito **6.500 euro** e affitto **3.000 euro** = sola quota B, **250 euro/mese**; reddito **8.140 euro** e affitto **3.640 euro** = **303,33 euro/mese**. Il terzo caso mostra la soglia in locazione: sopra la quota A può spettare la sola quota affitto.

Esempio svolto: **genitore solo con figlio sotto i 3 anni**, scala 1 + 0,40 + 0,15 = **1,55**, soglia quota A **10.075 euro**. Reddito **4.000 euro**: quota A **6.075 euro**; affitto **4.800 euro** ma quota B al tetto **3.640 euro**. Totale **9.715 euro/anno, 809,58 euro/mese**. Coppia di soli over 67, scala **1,40**, reddito **9.000 euro**, niente affitto: soglia **11.466 euro**, ADI **2.466 euro/anno, 205,50 euro/mese**.

Attenzione al **reddito familiare ADI**: si calcola dai dati DSU con esclusioni e sommatorie proprie, non è lo stipendio lordo né la RAL. Per i figli confronta anche l'[assegno unico](/calcolo-assegno-unico/); chi perde il lavoro può valutare la [NASpI](/calcolo-naspi/), che è una misura diversa e conta poi nei redditi ISEE.

## Domanda, PAD e DSU di gennaio

Domanda telematica **INPS** (o tramite Patronato/CAF) e sottoscrizione del **Patto di attivazione digitale (PAD)**: l'ADI decorre dal **mese successivo** alla firma. L'ISEE scade il **31 dicembre**: a **gennaio** rinnova la **DSU** con la composizione aggiornata del nucleo, perché requisiti e importo si verificano sull'attestazione in corso di validità. La [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/) elenca documenti e franchigie.

## Rinnovo 18+12: niente mese di stop, prima mensilità al 50%

Durata massima **18 mesi continui**, rinnovabile per **12 mesi** con nuova domanda. Dal **2026** la L. 199/2025 ha eliminato il **mese di sospensione**: domanda di rinnovo dal **mese successivo all'ultimo pagamento**, senza buco economico, ma **prima mensilità del rinnovo al 50%** e poi importo pieno (messaggio INPS **640/2026**). Nell'esempio del genitore solo: mensile 809,58 euro, prima mensilità di rinnovo **404,79 euro**. Se la composizione del nucleo è cambiata serve un nuovo PAD e il beneficio riparte dalla sua firma.

## Errori da evitare

- Usare la **scala ISEE** invece della scala ADI.
- Contare **due volte** lo stesso componente o dare un'aggiunta anche al primo.
- Inserire **stipendio lordo** come reddito familiare ADI.
- Dimenticare la **DSU di gennaio**: ISEE scaduto, requisiti a rischio.
- Aspettare ancora il **mese di stop** prima del rinnovo: dal 2026 non c'è più.
- Confondere ADI con il **Supporto Formazione e Lavoro (SFL)**, misura diversa per chi non ha i requisiti ADI: qui non è calcolato.

## Fonti ufficiali

- D.L. 4 maggio 2023, n. 48, artt. 2-3, convertito L. 85/2023, soglie aggiornate L. 207/2024 e rinnovi L. 199/2025 ([Normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-05-04;48~art3)).
- INPS, scheda Assegno di Inclusione (ADI): requisiti economici, patrimoni e residenza ([INPS](http://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-di-inclusione-adi.html)).
- INPS, novità 2025 ADI e SFL: soglie 10.140/6.500/8.190 euro, quota affitto 3.640/1.950 euro ed esempi persona sola ([INPS](https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2025.02.assegno-di-inclusione-e-supporto-formazione-e-lavoro-le-novit-2025.html)).
- INPS, Assegno di Inclusione: le novità 2026, messaggio 640/2026 su rinnovi senza stop e prima mensilità al 50% ([INPS](https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.assegno-di-inclusione-le-novit-2026.html)).
`,
    faqs: [
      { question: 'Quale ISEE serve per l’ADI nel 2027?', answer: 'Secondo normativa vigente, ISEE in corso di validità non superiore a 10.140 euro; con minorenni conta l’ISEE per prestazioni familiari e per l’inclusione. A gennaio rinnova la DSU perché l’attestazione scade il 31 dicembre.' },
      { question: 'Quanto spetta di Assegno di Inclusione al mese?', answer: 'Dipende da scala, reddito e affitto: quota A fino a 6.500 euro × scala (8.190 euro soli 67+) meno reddito, più quota B affitto fino a 3.640 euro/anno, diviso 12. Esempio genitore solo con figlio piccolo: 809,58 euro/mese. Minimo 40 euro/mese se requisiti ok.' },
      { question: 'Il rinnovo ADI ha ancora il mese di stop?', answer: 'No. Dal 2026 domanda dal mese successivo all’ultimo pagamento, durata rinnovo 12 mesi e prima mensilità al 50% (L. 199/2025, messaggio INPS 640/2026).' },
      { question: 'Chi è in affitto può ricevere solo la quota B?', answer: 'Sì: in locazione la soglia reddito di accesso è 10.140 euro × scala, quindi sopra la soglia quota A può spettare la sola quota affitto, come nell’esempio INPS da 303,33 euro/mese.' },
      { question: 'ADI e SFL sono la stessa cosa?', answer: 'No. L’ADI è per nuclei con componente fragile; il Supporto Formazione e Lavoro è una misura diversa, qui non calcolata. Verifica su INPS quale misura spetta al tuo nucleo.' },
    ],
  },

  {
    slug: 'supporto-formazione-lavoro-2027-requisiti-importo-e-domanda',
    title: 'Supporto Formazione e Lavoro 2027: Requisiti SFL, 500 Euro e Domanda',
    metaTitle: 'Supporto Formazione e Lavoro 2027: Requisiti e Importo',
    metaDescription:
      'SFL 2027 secondo normativa vigente: indennità 500 €/mese (non 350 €), ISEE entro 10.140 €, reddito sotto 10.140 € × scala, max 12 mesi prorogabili a 24, domanda INPS e SIISL.',
    excerpt:
      'Chi può chiedere il Supporto per la Formazione e il Lavoro, requisiti economici aggiornati, totale per durata, proroga e passaggi di domanda su INPS e SIISL.',
    publishDate: '2026-12-30',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '7 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-supporto-formazione-lavoro',
    relatedToolName: 'Calcolatore Supporto Formazione e Lavoro',
    content: `
## In breve: 500 euro al mese, non 350 euro

Il **Supporto per la Formazione e il Lavoro (SFL)** è la misura di attivazione al lavoro per i singoli componenti dei nuclei familiari di età **18-59 anni** che **non hanno i requisiti per l'Assegno di Inclusione** (D.L. 48/2023). Dal **1° gennaio 2025** la L. 207/2024 ha alzato importo e soglie: indennità **500 euro al mese**, ISEE entro **10.140 euro**. Le pagine con **350 euro** e soglia reddito **6.000 euro** sono ferme alle regole vecchie. Nel [calcolatore SFL](/calcolo-supporto-formazione-lavoro/) verifichi requisiti e totale per la durata del percorso.

Gli importi qui sono secondo **normativa vigente al 31 dicembre 2026**. La L. 242/2026 non risulta modificare importo e soglie SFL: se le istruzioni INPS 2027 cambieranno le cifre, andranno ricontrollate lì.

## Requisiti: devono esserci tutti insieme

- **Età 18-59 anni** e **niente requisiti ADI**: se nel nucleo c'è un componente fragile valuta l'[Assegno di Inclusione](/calcolo-assegno-inclusione/). Eccezione: il componente di nucleo ADI che partecipa **volontariamente** ai percorsi e **non è calcolato nella scala ADI** può accedere al SFL.
- **ISEE** in corso di validità **non superiore a 10.140 euro**, stimabile con il [simulatore ISEE](/calcolo-isee/).
- **Reddito familiare inferiore a 10.140 euro × scala di equivalenza ISEE**: con scala 2,04 la soglia è **20.685,60 euro**.
- **Patrimonio immobiliare** entro **30.000 euro**, esclusa la casa di abitazione fino a 150.000 euro di valore IMU.
- **Patrimonio mobiliare inferiore a 6.000 euro** (un componente), **8.000** (due), **10.000** (tre o più), più 1.000 euro per minorenne dal terzo, 5.000 euro per componente con disabilità e 7.500 euro per disabilità grave/non autosufficienza.
- **Cittadinanza e residenza**: 5 anni in Italia, ultimi 2 continuativi.

Restano fuori dal simulatore veicoli di grossa cilindrata recenti, condanne e misure cautelari, dimissioni volontarie nei 12 mesi e le altre esclusioni: vanno verificate con INPS o Patronato. I requisiti devono restare **per tutta la durata**.

## Importo e durata: fisso, legato alla partecipazione

- **500 euro al mese** di indennità di partecipazione, bonifico mensile INPS.
- Solo con **effettiva partecipazione** a formazione, qualificazione, politiche attive, progetti utili alla collettività o servizio civile universale, e solo per la **durata del corso o dell'attività**, pena decadenza.
- Massimo **12 mensilità**: 12 × 500 = **6.000 euro**.
- **Proroga** di altre **12 mensilità** solo se a fine mese 12 un **corso di formazione è ancora in corso**, con aggiornamento del Patto di servizio: massimo **24 mesi, 12.000 euro**.

Esempi: persona sola, 34 anni, ISEE **7.500 euro**, reddito **6.000 euro**, scala **1**: soglia reddito **10.140 euro** rispettata, percorso di **8 mesi = 4.000 euro**. Nucleo di 3 componenti, scala **2,04**, reddito **19.000 euro**: sotto la soglia **20.685,60 euro**; con reddito **21.000 euro** sarebbe sopra e senza accesso.

| Durata pagata | Totale |
| --- | --- |
| 6 mesi | 3.000 € |
| 8 mesi | 4.000 € |
| 12 mesi | 6.000 € |
| 24 mesi con proroga | 12.000 € |

## Incompatibilità: niente NASpI insieme

Il SFL è **incompatibile** con ADI, Reddito e Pensione di Cittadinanza e con **ogni altro strumento pubblico** di integrazione o sostegno al reddito per la **disoccupazione involontaria**: chi riceve la [NASpI](/calcolo-naspi/) non può cumularla con il SFL. Valuta quale misura spetta prima di presentare domanda, perché la scelta sbagliata blocca l'altra.

## Domanda: INPS, SIISL e Patto di servizio

1. **Domanda online INPS** (o Contact Center/patronato) con **DID**, dichiarazione di immediata disponibilità.
2. **Registrazione SIISL** e **Patto di attivazione digitale (PAD)**, indicando almeno **3 agenzie per il lavoro**.
3. **Patto di servizio personalizzato** al Centro per l'impiego.
4. **Corso o attività** con partecipazione effettiva: da lì decorre l'indennità.

L'ISEE scade il **31 dicembre**: a **gennaio** rinnova la **DSU**, perché requisiti e accesso si verificano sull'attestazione in corso di validità. La [guida ISEE e DSU 2027](/blog/guida-pratica-calcolo-isee/) elenca documenti e franchigie. Per i **18-29 anni** senza obbligo scolastico assolto serve l'iscrizione ai cicli di istruzione per adulti o l'esenzione prevista. Variazioni di reddito, patrimonio e nucleo vanno **comunicate**.

## Errori da evitare

- Usare i vecchi **350 euro** e la soglia **6.000 euro**: superati dal 2025.
- Aspettare i 500 euro **senza partecipare** alle attività.
- Sommare SFL con **NASpI** o ADI fuori dall'eccezione componente non in scala.
- Dare la **proroga a 24 mesi** per automatica: serve il corso ancora in corso.
- Dimenticare la **DSU di gennaio**: ISEE scaduto, requisiti a rischio.

## Fonti ufficiali

- D.L. 4 maggio 2023, n. 48, convertito L. 85/2023, soglie e importo aggiornati L. 207/2024 ([Normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-05-04;48)).
- INPS, scheda Supporto per la Formazione e il Lavoro (SFL): 500 euro, ISEE e reddito 10.140 euro, patrimoni, proroga 12+12 ([INPS](https://www.Inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.supporto-per-la-formazione-e-il-lavoro-sfl-.html)).
- Ministero del Lavoro, Supporto per la formazione e il lavoro: destinatari 18-59, incompatibilità e percorso SIISL ([Ministero del Lavoro](https://www.lavoro.gov.it/temi-e-priorita/decreto-lavoro/pagine/supporto-formazione-e-lavoro)).
- INPS, circolare 29 agosto 2023, n. 77, istruzioni SFL richiamate dalla scheda.
`,
    faqs: [
      { question: 'Quanto spetta di SFL al mese nel 2027?', answer: 'Secondo normativa vigente, 500 euro al mese di indennità di partecipazione con effettiva partecipazione alle attività. I 350 euro sono il vecchio importo pre-2025.' },
      { question: 'Quale ISEE serve per il Supporto Formazione e Lavoro?', answer: 'ISEE in corso di validità non superiore a 10.140 euro e reddito familiare inferiore a 10.140 euro × scala di equivalenza ISEE. A gennaio rinnova la DSU.' },
      { question: 'Il SFL dura 12 o 24 mesi?', answer: 'Massimo 12 mensilità, prorogabili di altre 12 solo se a fine mese 12 un corso di formazione è ancora in corso e con Patto di servizio aggiornato: massimo 24 mesi, 12.000 euro.' },
      { question: 'SFL e NASpI sono cumulabili?', answer: 'No: il SFL è incompatibile con ogni altro strumento pubblico di sostegno al reddito per la disoccupazione involontaria, NASpI inclusa, oltre che con ADI e Reddito/Pensione di Cittadinanza.' },
      { question: 'Come si fa domanda SFL?', answer: 'Domanda online INPS con DID, registrazione SIISL, Patto di attivazione digitale con almeno 3 agenzie per il lavoro e Patto di servizio personalizzato al Centro per l’impiego, poi corso o attività con partecipazione effettiva.' },
    ],
  },

  {
    slug: 'regime-forfettario-2027-tasse-e-contributi',
    title: 'Regime Forfettario 2027: Tasse, Contributi INPS, Coefficienti e Soglia',
    metaTitle: 'Regime Forfettario 2027: Tasse e Contributi',
    metaDescription:
      'Come si calcolano imposta sostitutiva 15% o 5% e contributi INPS in forfettario: coefficienti 40-86%, esempi svolti, soglia 2027 100.000 € imposte e 85.000 € IVA (L. 242/2026).',
    excerpt:
      'Coefficienti di redditività, imposta 15% e 5%, contributi Gestione separata, artigiani e commercianti, riduzione 35% ed esempi svolti con le soglie 2027 della L. 242/2026.',
    publishDate: '2026-12-31',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-regime-forfettario',
    relatedToolName: 'Calcolatore Regime Forfettario',
    content: `
## In breve: reddito da coefficiente, non incassi meno spese

Nel **regime forfettario** (L. 190/2014, commi 54-89) il reddito è **incassi × coefficiente di redditività** dell'attività, dal **40%** all'**86%**. Da quel reddito si deducono i **contributi previdenziali obbligatori versati** e sul resto si paga l'**imposta sostitutiva del 15%**, o del **5%** per i primi cinque anni di un'attività davvero nuova. L'imposta sostituisce **IRPEF, addizionali e IRAP**; le **spese reali non sono deducibili**. Nel [calcolatore regime forfettario](/calcolo-regime-forfettario/) simuli imposta, contributi e netto prima delle spese.

Dal **1° gennaio 2027** valgono le nuove soglie della **L. 242/2026, art. 1, commi 30–31** (GU n. 302 del 30 dicembre 2026).

## Soglie di accesso e uscita dal 2027

- Accesso e permanenza con ricavi o compensi dell'anno precedente entro **100.000 euro** ai fini delle **imposte sui redditi** e delle addizionali, ragguagliati ad anno.
- Per l'**IVA** la soglia resta **85.000 euro**: tra 85.000 e 100.000 euro si conserva l'imposta sostitutiva ma con **obblighi IVA ordinari** dall'anno successivo.
- Uscita immediata nello stesso anno oltre **115.000 euro** per le imposte e oltre **100.000 euro** per l'IVA.
- Spese per dipendenti e collaboratori entro **20.000 euro lordi**.
- Cause di esclusione da verificare, inclusi redditi da lavoro dipendente o pensione oltre **35.000 euro**: limite elevato per il **solo 2027** dal comma 31, salvo cessazione del rapporto.

| Regola | Fino al 2026 | Dal 2027 (L. 242/2026) |
| --- | --- | --- |
| Soglia imposte sui redditi | 85.000 € | 100.000 € |
| Soglia IVA | 85.000 € | 85.000 € |
| Uscita immediata imposte | Oltre 100.000 € | Oltre 115.000 € |
| Uscita immediata IVA | Oltre 100.000 € | Oltre 100.000 € |

## Coefficienti di redditività per attività

Il coefficiente dipende dal gruppo **ATECO 2007** nell'allegato 4 della L. 190/2014:

| Attività | Coefficiente |
| --- | --- |
| Industrie alimentari, commercio, ambulante alimentare, alloggio e ristorazione | 40% |
| Commercio ambulante altri prodotti | 54% |
| Intermediari del commercio | 62% |
| Altre attività economiche | 67% |
| Professionali, scientifiche, tecniche, sanitarie, istruzione, finanziarie | 78% |
| Costruzioni e attività immobiliari | 86% |

Il codice ATECO va scelto sull'**attività effettiva**: a parità di incassi il coefficiente cambia il reddito più di qualsiasi altra voce. Se hai costi reali alti, confronta il netto forfettario con il regime ordinario prima di decidere; per il confronto con il lavoro dipendente usa il [simulatore stipendio netto](/calcolo-stipendio-netto/).

## Imposta sostitutiva 15% e 5%: condizioni

- **15%** ordinaria sull'imponibile: reddito forfettario meno contributi versati.
- **5%** per **anno di inizio + 4 successivi** solo se l'attività è **davvero nuova**: nessuna attività artistica, professionale o d'impresa nei **3 anni precedenti**, non **mera prosecuzione** di lavoro dipendente o autonomo e, proseguendo un'attività altrui, ricavi dell'anno precedente entro la soglia.

## Contributi INPS 2026: gestioni, minimale e riduzione 35%

Valori **2026** (circolari INPS 8/2026 e 14/2026); le circolari 2027 attese tra gennaio e febbraio possono rivalutare minimale e massimale:

- **Gestione separata** professionisti senza cassa: **26,07%** del reddito, o **24%** se pensionati o con altra copertura obbligatoria, fino al massimale di **122.295 euro**.
- **Artigiani 24%** e **commercianti 24,48%**, più un punto oltre **56.224 euro**, con **minimale di reddito 18.808 euro**: contributo fisso **4.521,36 euro** artigiani e **4.611,64 euro** commercianti, maternità di 7,44 euro inclusa, dovuto anche sotto il minimale.
- **Riduzione 35%** solo per **artigiani e commercianti** forfettari, su domanda INPS entro il **28 febbraio** se già in attività o subito dopo l'iscrizione se nuova: riduce i contributi IVS su minimale ed eccedenza, maternità dovuta per intero, con **meno contributi accreditati** per la pensione. Non esiste in Gestione separata.

## Esempi svolti

**Professionista, incassi 50.000 euro, coefficiente 78%, Gestione separata.** Reddito **39.000 euro**; contributi 26,07% = **10.167,30 euro**; imponibile **28.832,70 euro**; imposta 15% = **4.324,90 euro** (al 5% nuova attività **1.441,64 euro**); totale **14.492,20 euro**; netto prima delle spese **35.507,80 euro**.

**Altre attività, incassi 30.000 euro, coefficiente 67%.** Reddito **20.100 euro**; contributi **5.240,07 euro**; imposta **2.228,99 euro**; totale **7.469,06 euro**.

**Commerciante, incassi 60.000 euro, coefficiente 40%.** Reddito **24.000 euro**. Senza riduzione: contributi **5.882,64 euro**, imposta **2.717,60 euro**, totale **8.600,24 euro**. Con riduzione 35%: contributi **3.826,32 euro**, imposta **3.026,05 euro** (sale perché l'imponibile è più alto), totale **6.852,37 euro**.

**Artigiano sotto il minimale, incassi 20.000 euro, coefficiente 86%.** Reddito **17.200 euro**, sotto il minimale di 18.808 euro: contributo fisso **4.521,36 euro** comunque dovuto, imponibile **12.678,64 euro**, imposta **1.901,80 euro**.

## Errori da evitare

- Applicare il **15% a tutti gli incassi**: si applica all'imponibile dopo coefficiente e contributi versati.
- Usare ancora **85.000 euro** come soglia imposte nel 2027: dal 2027 è **100.000 euro**; 85.000 resta la soglia IVA.
- Dimenticare il **doppio binario IVA**: sopra 85.000 euro obblighi IVA ordinari anche restando forfettari per le imposte. Per scorporare l'IVA usa il [calcolo IVA](/calcolo-iva/).
- Chiedere la **riduzione 35%** in Gestione separata o darla per automatica: serve domanda e spetta solo ad artigiani e commercianti.
- Ignorare il **minimale**: artigiani e commercianti pagano il fisso anche con reddito forfettario basso.

## Fonti ufficiali

- L. 23 dicembre 2014, n. 190, art. 1 commi 54-89 e allegato 4 coefficienti ([Normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2014-12-23;190)).
- Agenzia delle Entrate, regime agevolato forfettario: requisiti, reddito e tassazione ([Agenzia delle Entrate](https://www.agenziaentrate.gov.it/)).
- INPS, circolare 3 febbraio 2026, n. 8: Gestione separata 26,07%/24%, massimale 122.295 euro ([INPS](https://www.inps.it/)).
- INPS, circolare 9 febbraio 2026, n. 14: artigiani 24%, commercianti 24,48%, minimale 18.808 euro ([INPS](https://www.inps.it/)).
- L. 242/2026 (GU n. 302 del 30 dicembre 2026), art. 1, commi 30-31: soglia forfettario 100.000 euro imposte, IVA 85.000 euro, uscita 115.000/100.000 euro, limite redditi dipendente 35.000 euro per il solo 2027.
`,
    faqs: [
      { question: 'Qual è la soglia del regime forfettario nel 2027?', answer: '100.000 euro per le imposte sui redditi e le addizionali, IVA ferma a 85.000 euro, uscita immediata oltre 115.000 euro imposte e 100.000 euro IVA (L. 242/2026, commi 30–31). Limite redditi da lavoro dipendente per l’accesso: 35.000 euro per il solo 2027.' },
      { question: 'Come si calcolano le tasse in forfettario?', answer: 'Reddito = incassi × coefficiente di redditività; imponibile = reddito meno contributi versati; imposta sostitutiva 15% o 5% nuova attività. Esempio professionista 50.000 euro al 78%: imposta 4.324,90 euro più contributi Gestione separata 10.167,30 euro.' },
      { question: 'I contributi INPS si pagano anche con reddito basso?', answer: 'In Gestione separata si paga in percentuale sul reddito. Artigiani e commercianti pagano comunque il contributo fisso sul minimale 2026 di 18.808 euro: 4.521,36 euro artigiani e 4.611,64 euro commercianti, prima dell’eventuale riduzione 35%.' },
      { question: 'La riduzione contributi 35% conviene sempre?', answer: 'Riduce i contributi IVS di artigiani e commercianti ma alza l’imponibile e quindi l’imposta, e accredita meno contributi per la pensione. Nell’esempio commerciante a 60.000 euro il totale scende da 8.600,24 a 6.852,37 euro: va valutata anche l’effetto pensionistico.' },
    ],
  },

  {
    slug: 'cedolare-secca-2027-aliquote-e-calcolo',
    title: 'Cedolare Secca 2027: Concordato al 5% e 1%, Negozio C/1 al 21% e 10%',
    metaTitle: 'Cedolare Secca 2027: Aliquote, Negozio C/1, Acconto e Calcolo',
    metaDescription:
      'Cedolare secca 2027 (L. 242/2026): canone concordato stipulato nel 2027 al 5%, 1% inquilino under 36, negozi C/1 fino a 200 mq al 21% o 10% nei capoluoghi di città metropolitana. Esempi, anti-abuso, acconto e saldo F24.',
    excerpt:
      'Dal 1° gennaio 2027 i concordati firmati nel 2027 pagano il 5% (1% under 36) fino al 2031 e i negozi C/1 entrano in cedolare: condizioni, esempi svolti e confronto con l’IRPEF ordinaria.',
    publishDate: '2027-01-02',
    updatedDate: '2027-01-02',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-cedolare-secca',
    relatedToolName: 'Calcolatore Cedolare Secca',
    content: `
## In breve: cosa cambia dal 1° gennaio 2027

La **legge di bilancio 2027** (L. 242/2026, art. 1, **commi 23-24**, Gazzetta Ufficiale n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027) introduce due novità temporanee sulla **cedolare secca**, entrambe legate ai contratti **stipulati nel 2027**:

- **Canone concordato** in comune qualificato: aliquota ridotta dal **10% al 5%** sui canoni dovuti dal **2027 al 2031**, e all'**1%** se alla stipula il conduttore ha **meno di 36 anni**. Vale anche per il **primo rinnovo**, sempre entro il 2031.
- **Negozio C/1** fino a **200 mq**: entra in cedolare al **21%**, ridotta al **10%** nei comuni **capoluogo di città metropolitana**.

Non cambia il resto: **canone libero 21%**, **affitti brevi 21%** su una unità e **26%** sulla seconda. Nel [calcolatore cedolare secca](/calcolo-cedolare-secca/) simuli aliquota, imposta annua, acconto/saldo e confronto con la tassazione ordinaria.

## La condizione chiave: stipula nel 2027

Conta la **data di firma**, non l'inizio della locazione:

| Caso | Aliquota concordato | Negozio C/1 |
| --- | --- | --- |
| Contratto stipulato nel 2027 | **5%** (1% under 36) fino al 2031 | **21%** (10% capoluogo città metropolitana) |
| Firmato a dicembre 2026, decorrenza 2027 | 10% | Cedolare non applicabile |
| Prorogato o rinnovato nel 2027 | 10% | Cedolare non applicabile |
| Contratto già in corso dal prima del 2027 | 10% | Cedolare non applicabile |

I contratti **prorogati o rinnovati nel 2027** sono espressamente esclusi dalle nuove aliquote (comma 23, n. 6). E vale la **clausola anti-abuso**: niente 5%/1% né cedolare C/1 se al **30 settembre 2026** era in corso un contratto **non scaduto** tra le stesse parti per lo stesso immobile, **interrotto prima della scadenza naturale** per rifarlo nel 2027; per i concordati l'esclusione copre anche il nuovo conduttore che al 30 settembre 2026 era **residente o domiciliato** nell'immobile o appartiene allo **stesso nucleo familiare** del precedente.

## Canone concordato: 5% e 1% fino al 2031

L'aliquota ridotta riguarda i contratti a canone concordato per i quali è prevista la cedolare al **10%** (comuni ad alta tensione abitativa e altri comuni qualificati). Fuori da quei comuni il concordato resta in cedolare ordinaria al **21%**.

**Esempio:** canone **800 euro al mese** = **9.600 euro l'anno** in comune qualificato.

- Stipulato prima del 2027 o prorogato nel 2027: **10% = 960 euro l'anno**.
- Stipulato nel 2027: **5% = 480 euro l'anno**, la metà.
- Stipulato nel 2027 con inquilino under 36: **1% = 96 euro l'anno**.

Lo stesso contratto concordato riduce anche l'**IMU al 75%**: stima l'imposta con il [calcolatore IMU](/calcolo-imu/) e leggi la [guida IMU 2027](/blog/imu-2027-come-si-calcola-e-scadenze/).

## Negozio C/1: 21% o 10% nei capoluoghi di città metropolitana

Per i contratti stipulati nel 2027 su unità in categoria **C/1** (negozi e botteghe) con superficie complessiva **fino a 200 mq**, pertinenze escluse e locate congiuntamente:

- **21%** in generale, **10%** nei capoluoghi di città metropolitana: Bari, Bologna, Cagliari, Catania, Firenze, Genova, Messina, Milano, Napoli, Palermo, Reggio Calabria, Roma, Torino, Venezia.
- Il conduttore deve usare l'immobile **esclusivamente** per un'**impresa commerciale, un'arte o una professione**; il locatore è una **persona fisica** fuori dall'esercizio di impresa, arte o professione.
- Uffici **A/10** e laboratori restano fuori: conta la categoria catastale, non l'insegna.

**Esempio:** negozio a **1.500 euro al mese** = **18.000 euro l'anno**, 120 mq, contratto 2027: **21% = 3.780 euro**; in capoluogo di città metropolitana **10% = 1.800 euro**. Oltre 200 mq, o con proroga/rinnovo 2027, la cedolare non si applica e resta l'IRPEF ordinaria. La legge non fissa per i C/1 un limite di anni come il 2031 dei concordati: durata del beneficio e contratto scaduto rifatto con lo stesso inquilino attendono **chiarimenti dell'Agenzia delle Entrate**.

## Affitti brevi e canone libero: nessuna novità

- **Canone libero** (es. 4+4): **21%** sul canone annuo.
- **Affitti brevi** fino a 30 giorni: **21%** su una unità a scelta, **26%** sulla seconda; dal 2026 oltre **2 appartamenti** l'anno l'attività si presume imprenditoriale. Esempio seconda unità: 9.600 × 26% = **2.496 euro**.

Se affitti come attività organizzata, confronta anche il [regime forfettario](/calcolo-regime-forfettario/) e la [guida forfettario 2027](/blog/regime-forfettario-2027-tasse-e-contributi/).

## Cedolare o IRPEF ordinaria: il confronto

La cedolare sostituisce **IRPEF, addizionali, imposta di registro e bollo** su contratto, proroghe e risoluzione; in cambio rinunci agli **aggiornamenti del canone**, incluso ISTAT — dal 2027 la rinuncia può stare in una **clausola del contratto registrato**, senza raccomandata (comma 24). Nessuna deduzione per agenzia, riparazioni o interessi del mutuo.

In tassazione ordinaria il canone entra nel reddito fondiario al **95%** (al **66,5%** per il concordato in comune qualificato) e si somma agli altri redditi, con scaglioni IRPEF 2027 del **23%** fino a 28.000 euro, **33%** fino a 55.000 euro solo per il 2027 e **43%** oltre.

**Esempio:** altro reddito **35.000 euro**, canone libero **9.600 euro**. Base ordinaria 9.120 euro al 33% marginale = **3.009,60 euro** di IRPEF, più addizionali stimate al 2% (**182,40 euro**) e metà imposta di registro (**96 euro**): totale **3.288 euro** contro **2.016 euro** di cedolare al 21%, risparmio **1.272 euro**. Con redditi bassi e detrazioni capienti l'ordinario può vincere: usa il confronto del calcolatore con il tuo altro reddito.

## Acconto, saldo e codici F24

Stesse scadenze dell'IRPEF (Agenzia delle Entrate):

- **Acconto 100%** dell'imposta dell'anno precedente, se sopra **51,65 euro**: unica soluzione entro il **30 novembre** sotto **257,52 euro**; altrimenti **40%** entro il **30 giugno** (30 luglio con +0,40%) e **60%** entro il **30 novembre**.
- **Saldo** entro il **30 giugno** successivo (+0,40% entro il 30 luglio).
- **Codici F24:** 1840 acconto prima rata, 1841 acconto seconda rata o unica soluzione, 1842 saldo.
- **Primo anno di opzione:** nessun acconto, manca la base dell'anno precedente; si paga solo il saldo.

## Errori da evitare

- Firmare a **dicembre 2026** pensando alla decorrenza 2027: le nuove aliquote richiedono **stipula nel 2027**.
- **Interrompere** il contratto in corso e rifarlo con lo stesso inquilino: la clausola **anti-abuso** esclude 5%/1% e cedolare C/1.
- Applicare il **5%** fuori dai **comuni qualificati**: lì il concordato paga il 21% ordinario.
- Dimenticare la **rinuncia agli aggiornamenti ISTAT** e scriverla nel contratto registrato.
- Per i negozi, superare i **200 mq** o locare a chi non usa il locale solo per **impresa, arte o professione**.

## Fonti ufficiali

- L. 30 dicembre 2026, n. 242, art. 1, commi 23-24 (GU n. 302 del 30 dicembre 2026, supplemento ordinario n. 48/L): concordato stipulato nel 2027 al 5%/1% fino al 2031, negozi C/1 fino a 200 mq al 21%/10%, anti-abuso 30 settembre 2026, rinuncia aggiornamenti in clausola.
- Agenzia delle Entrate, cedolare secca: opzione, acconto 100%, soglie 51,65/257,52 euro, codici F24 1840-1842 ([Agenzia delle Entrate](https://www.agenziaentrate.gov.it/)).
- Agenzia delle Entrate, locazioni brevi: 21%/26% e massimo 2 appartamenti dal 2026 ([Agenzia delle Entrate](https://www.agenziaentrate.gov.it/)).
`,
    faqs: [
      { question: 'Quanto pago di cedolare su un concordato da 800 euro al mese firmato nel 2027?', answer: 'Canone annuo 9.600 euro: al 5% paghi 480 euro l’anno sui canoni 2027-2031, primo rinnovo incluso; con inquilino under 36 alla stipula paghi l’1%, cioè 96 euro. Contratto precedente o prorogato nel 2027: 10%, 960 euro.' },
      { question: 'Il negozio C/1 può andare in cedolare secca nel 2027?', answer: 'Sì, solo con contratto stipulato nel 2027, superficie fino a 200 mq escluse le pertinenze, inquilino che usa il locale esclusivamente per impresa commerciale, arte o professione: 21%, ridotta al 10% nei capoluoghi di città metropolitana (L. 242/2026, comma 23).' },
      { question: 'Firmo a dicembre 2026 con decorrenza gennaio 2027: ho il 5%?', answer: 'No. Le aliquote 5%/1% e la cedolare C/1 valgono per i contratti stipulati nel 2027: conta la data di firma, non quella di inizio della locazione. Proroghe e rinnovi del 2027 sono esclusi.' },
      { question: 'Posso interrompere il contratto attuale e rifarlo nel 2027 per pagare meno?', answer: 'No: la clausola anti-abuso esclude le nuove aliquote se al 30 settembre 2026 era in corso un contratto non scaduto tra le stesse parti per lo stesso immobile, interrotto prima della scadenza naturale.' },
      { question: 'Come si pagano acconto e saldo della cedolare?', answer: 'Acconto 100% dell’imposta dell’anno precedente se sopra 51,65 euro (unica soluzione entro il 30 novembre sotto 257,52 euro; altrimenti 40% entro il 30 giugno e 60% entro il 30 novembre), saldo entro il 30 giugno successivo. Codici F24 1840, 1841, 1842. Primo anno di opzione: niente acconto.' },
    ],
  },

  {
    slug: 'bonus-sociale-bollette-2027-soglie-importi-e-dsu',
    title: 'Bonus Sociale Bollette 2027: Soglie ISEE, Importi ARERA e Rinnovo DSU',
    metaTitle: 'Bonus Sociale Bollette 2027: Importi Luce, Gas, TARI e Soglia 9.796',
    metaDescription:
      'Bonus sociale bollette 2027: ISEE ordinario entro 9.796 euro (20.000 con almeno 4 figli), luce fino a 288,35 euro, gas secondo zona e uso, acqua 50 litri, TARI -25% e teleriscaldamento. Importi ARERA 543/2026, DSU di gennaio e tempi di accredito.',
    excerpt:
      'A gennaio si rinnova la DSU: con ISEE ordinario entro 9.796 euro lo sconto su luce, gas, acqua, TARI e teleriscaldamento è automatico. Importi 2027 ARERA, esempi e trappole da evitare.',
    publishDate: '2027-01-02',
    updatedDate: '2027-01-02',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Fisco e Lavoro',
    relatedToolSlug: 'calcolo-bonus-sociale-bollette',
    relatedToolName: 'Calcolatore Bonus Sociale Bollette',
    content: `
## In breve: DSU a gennaio, sconto automatico

L'attestazione ISEE 2026 è **scaduta il 31 dicembre 2026**. Per il **bonus sociale bollette 2027** non serve nessuna domanda: presenti la **DSU** all'INPS, e se l'**ISEE ordinario** è entro **9.796 euro** — oppure entro **20.000 euro con almeno 4 figli a carico** — lo sconto su **luce, gas, acqua, rifiuti e teleriscaldamento** parte in automatico per **12 mesi** sulle forniture intestate a un componente del nucleo.

Le soglie sono quelle della **delibera ARERA 2/2026/R/com**, invariate nel 2027. Gli importi 2027 sono stati fissati dalla **delibera ARERA 543/2026/R/com del 30 dicembre 2026**. Nel [calcolatore bonus sociale bollette](/calcolo-bonus-sociale-bollette/) simuli esito e importi per servizio; prima della DSU puoi stimare l'ISEE con il [simulatore ISEE](/calcolo-isee/).

## Le soglie: ISEE ordinario, e 4 figli non è 4 componenti

| Nucleo | Soglia ISEE ordinario |
| --- | --- |
| Fino a 3 figli a carico | **9.796 euro** |
| Almeno 4 figli a carico | **20.000 euro** |

Due trappole:

- Conta l'**ISEE ordinario**, non l'ISEE per prestazioni familiari neutralizzato che vale per [assegno unico](/calcolo-assegno-unico/) e bonus nuovi nati.
- **4 componenti non significa 4 figli a carico**: la soglia di 20.000 euro richiede almeno 4 figli.

Condizioni sulla fornitura diretta: contratto **intestato a un componente del nucleo ISEE** (se in affitto è intestato al proprietario, niente bonus su quella fornitura: serve la voltura, e intanto verifica la [cedolare secca](/calcolo-cedolare-secca/) del contratto), **uso domestico** (acqua: domestico residente), fornitura **attiva o sospesa per morosità**. Un solo bonus per servizio per nucleo: più contratti non moltiplicano lo sconto.

## Bonus luce 2027: importi per componenti

Tabella 1 della delibera 543/2026/R/com, dal 1° gennaio al 31 dicembre 2027:

| Componenti | Importo annuo | Al giorno | Ogni 30 giorni |
| --- | --- | --- | --- |
| 1-2 | **200,75 euro** | 0,55 euro | 16,50 euro |
| 3-4 | **262,80 euro** | 0,72 euro | 21,60 euro |
| Oltre 4 | **288,35 euro** | 0,79 euro | 23,70 euro |

Lo sconto è a **compensazione giornaliera** uguale tutto l'anno. È circa il **30% della spesa dell'utente medio** imposte incluse, **non** il 30% della tua bolletta. Nel 2026 gli importi erano 146,00 / 186,15 / 204,40 euro.

## Bonus gas 2027: uso, zona climatica e trimestri

Solo **gas naturale di rete** (niente GPL o bombole), contatore fino a **G6**, uso cottura/acqua calda e/o riscaldamento. **Acqua calda e cottura**: **52,83 euro** l'anno fino a 4 componenti, **77,42 euro** oltre 4, uguale in tutte le zone. Con il riscaldamento conta la **zona climatica** del Comune, dalla A (più calda) alla F (più fredda):

| Zona | Solo riscaldamento fino a 4 / oltre 4 | Tutti gli usi fino a 4 / oltre 4 |
| --- | --- | --- |
| A e B | 86,00 / 93,24 euro | 127,02 / 159,77 euro |
| C | 110,67 / 127,00 euro | 151,68 / 190,78 euro |
| D | 150,69 / 174,29 euro | 190,78 / 238,07 euro |
| E | 174,55 / 199,09 euro | 238,27 / 238,31 euro |
| F | 174,59 / 199,15 euro | 239,22 / 238,35 euro |

Il credito gas è **stagionale**: tariffe giornaliere trimestrali alte in inverno, di pochi centesimi in estate, circa il **15% della spesa media** al netto delle imposte. Non aspettarti quote mensili uguali. Con **riscaldamento centralizzato/condominiale** non c'è sconto in bolletta: spetta un contributo una tantum con **bonifico domiciliato** intestato a chi ha presentato la DSU.

**Esempio:** nucleo di **4 componenti**, 2 figli, ISEE **8.500 euro**, zona **D**, gas tutti gli usi, TARI **320 euro**.

- Luce (3-4 componenti): **262,80 euro** l'anno.
- Gas zona D tutti gli usi: **190,78 euro** l'anno, a trimestri **99,90 / 18,20 / 7,36 / 65,32 euro**.
- **Totale luce+gas: 453,58 euro l'anno.**
- Famiglia numerosa, 6 componenti e 4 figli, ISEE 18.000 euro, zona E: luce **288,35** + gas **238,31** = **526,66 euro l'anno**.

## Acqua e TARI: litri gratuiti e sconto 25% l'anno dopo

**Bonus idrico:** **50 litri al giorno per componente** gratuiti su acquedotto, fognatura e depurazione. Nucleo di 4: **200 litri al giorno**, **73 metri cubi l'anno**. Il valore in euro dipende dalle **tariffe locali**: non esiste un importo nazionale.

**Bonus rifiuti:** sconto del **25% sulla TARI o tariffa corrispettiva dovuta** per l'anno di competenza dell'attestazione, una sola utenza domestica per nucleo intestata a un componente (non necessariamente residente), mai sopra la spesa effettiva. I tre anni vanno separati:

- **ISEE 2026** → sconto sulla TARI 2026 **erogato nel 2027**.
- **ISEE 2027** → sconto **erogato nel 2028**, di norma nel documento di riscossione emesso entro il **30 giugno**.

Nell'esempio: 25% × 320 = **80 euro**, erogati l'anno successivo, da non sommare al totale luce+gas dello stesso anno. Per la casa confronta anche l'[IMU](/calcolo-imu/).

## Teleriscaldamento: nuovo, primo accredito entro ottobre 2027

Stesse soglie ISEE. Gli importi 2027 (Tabella 4 ARERA) sono **uguali alle righe gas** riscaldamento e acqua calda+riscaldamento della tabella qui sopra. Il primo accredito arriva **entro ottobre 2027** e copre **2026 e gennaio-giugno 2027 insieme**: in bolletta per i clienti diretti, con bonifico per i condominiali (delibera 385/2026/R/tlr).

## Tempi: quando vedi lo sconto

- **Luce e gas:** circa **3-4 mesi** dopo l'attestazione ISEE sotto soglia, poi per **12 mesi**.
- **Acqua:** circa **6 mesi** dopo.
- **TARI:** l'**anno successivo** all'attestazione.
- **Teleriscaldamento:** primo accredito **entro ottobre 2027**.

In bolletta cerca la voce **bonus sociale**. Se manca, controlla in ordine: attestazione ISEE rilasciata ed entro soglia, intestatario componente del nucleo con nome e codice fiscale coincidenti, uso domestico, fornitura non centralizzata. Poi segnala al **venditore** e, se resta il problema, allo **Sportello per il consumatore ARERA 800 166 654**.

## Cosa non c'è più e cosa resta fuori soglia

- I **115 euro** erano un contributo straordinario **solo 2026** per i titolari del bonus elettrico al 21 febbraio 2026: **nel 2027 non si ripete**.
- Con ISEE fino a **25.000 euro** e senza bonus sociale, il venditore di luce **può** (non deve) riconoscere nel 2026-2027 un **contributo volontario** pari alla componente energia sui consumi del primo bimestre, se quel bimestre non supera **0,5 MWh** e i 12 mesi precedenti restano sotto **3 MWh** (massimo circa 60 euro). Non è un diritto.
- **Disagio fisico:** chi usa apparecchiature elettromedicali salvavita chiede il bonus al **Comune o CAF** con certificato ASL, **senza limite ISEE**: **204,40-649,70 euro** l'anno nel 2027 secondo consumo extra e potenza.

Le stesse famiglie a basso ISEE possono valutare [assegno di inclusione](/calcolo-assegno-inclusione/) e [supporto per la formazione e il lavoro](/calcolo-supporto-formazione-lavoro/).

## Fonti ufficiali

- ARERA, delibera 30 dicembre 2026, 543/2026/R/com: importi 2027 luce, gas, disagio fisico e teleriscaldamento, Tabelle 1-4 ([ARERA](https://www.arera.it/atti-e-provvedimenti/dettaglio/26/543-26)).
- ARERA, delibera 20 gennaio 2026, 2/2026/R/com: soglie ISEE 9.796 / 20.000 euro dal 1° gennaio 2026.
- ARERA, requisiti del bonus sociale per disagio economico: intestazione, uso domestico, gas fino a G6 ([ARERA](https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti)).
- ARERA, delibera 355/2025/R/rif e TUBR, chiarimenti 123/2026/R/rif: bonus rifiuti 25%, una utenza, erogazione l'anno successivo.
- ARERA, delibera 385/2026/R/tlr: bonus teleriscaldamento, primo accredito entro ottobre 2027.
- D.L. 21/2026, art. 1: contributo straordinario 115 euro solo 2026 e contributo volontario venditori fino a ISEE 25.000 euro.
`,
    faqs: [
      { question: 'Quanto vale il bonus sociale bollette 2027 per 4 persone?', answer: 'Esempio zona D, gas tutti gli usi, ISEE 8.500 euro: luce 262,80 euro più gas 190,78 euro = 453,58 euro l’anno, più acqua gratuita 200 litri al giorno e sconto TARI 25% erogato l’anno successivo.' },
      { question: 'Devo fare domanda per il bonus bollette 2027?', answer: 'No: DSU all’INPS e, con ISEE ordinario entro 9.796 euro (20.000 con almeno 4 figli a carico), lo sconto è automatico per 12 mesi sulle forniture intestate a un componente del nucleo. Domanda solo per il disagio fisico.' },
      { question: 'Quale ISEE conta per il bonus bollette?', answer: 'L’ISEE ordinario da DSU. Non l’ISEE per prestazioni familiari neutralizzato, che vale per assegno unico e bonus nuovi nati.' },
      { question: 'I 115 euro arrivano anche nel 2027?', answer: 'No: erano solo per il 2026, per i titolari del bonus elettrico al 21 febbraio 2026.' },
      { question: 'Quando arriva lo sconto dopo la DSU di gennaio?', answer: 'Luce e gas circa 3-4 mesi dopo l’attestazione sotto soglia, acqua circa 6 mesi, TARI l’anno successivo, teleriscaldamento entro ottobre 2027 per 2026 e primo semestre 2027.' },
    ],
  },
]
