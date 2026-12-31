/**
 * CalcoloSmart.com - Articoli Blog Monografici Approfonditi (Parte 1: Articoli 1-4)
 * Guide editoriali per gli strumenti matematici, fiscali e pratici.
 */

import { Article } from './articles-types';

export const ARTICLES_PART1: Article[] = [
  // -------------------------------------------------------------------------
  // ARTICOLO 1: COME CALCOLARE LA PERCENTUALE
  // -------------------------------------------------------------------------
  {
    slug: 'come-calcolare-percentuale',
    title: 'Come Calcolare una Percentuale: Guida Completa con Formule, Variazione e Percentuale Inversa',
    metaTitle: 'Come Calcolare la Percentuale: Guida Completa con Formule ed Esempi',
    metaDescription: 'Guida definitiva al calcolo percentuale: formula diretta, calcolo inverso, aumento e riduzione percentuale, scorporo e trucchi veloci a mente con esempi reali.',
    excerpt: 'Dalla spesa al supermercato alle statistiche aziendali, dai tassi di interesse dei mutui al rincaro delle bollette: padroneggia ogni sfaccettatura del calcolo percentuale con spiegazioni algebriche ed esempi pratici passo dopo passo.',
    publishDate: '2026-01-15',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '15 min',
    category: 'Matematica Pratica',
    relatedToolSlug: 'calcolo-percentuale',
    relatedToolName: 'Calcolatore Percentuale',
    content: `
## Introduzione Generale al Concetto di Percentuale

Il calcolo della percentuale rappresenta uno degli strumenti matematici più utilizzati in assoluto nella vita personale, scolastica e professionale di ogni cittadino. Che si tratti di valutare lo sconto effettivo su un capo di abbigliamento durante i saldi stagionali, di verificare l’adeguamento contrattuale del proprio stipendio o di comprendere l’indice di inflazione comunicato mensilmente dall’ISTAT, saper padroneggiare le percentuali consente di prendere decisioni informate e di evitare trappole cognitive diffuse. La parola percentuale affonda le proprie origini storiche nella locuzione latina per centum, che significa letteralmente per ogni cento unità di riferimento.

In termini matematici rigorosi, una percentuale non è altro che una frazione avente come denominatore fisso il numero cento. Affermare che il venticinque per cento degli studenti universitari studia all’estero equivale esattamente a dire che venticinque persone su cento hanno intrapreso un percorso di mobilità internazionale. Questa standardizzazione su base centesimale permette di confrontare tra loro grandezze e campioni statistici di dimensioni totalmente eterogenee, riconducendoli a un parametro di scala universale immediatamente comprensibile.

Nel corso di questa guida monografica esamineremo dettagliatamente tutte le configurazioni del calcolo percentuale: la formula diretta per estrarre una quota da un totale, la variazione percentuale (incremento o decremento relativo), il calcolo inverso per determinare la base imponibile originaria e le differenze sostanziali tra punti percentuali e percentuali relative.

---

## 1. La Formula Fondamentale del Calcolo Percentuale Diretto

La configurazione più frequente riguarda la determinazione del valore numerico parziale corrispondente a una data percentuale di una quantità complessiva nota. La formula algebrica ufficiale scaturisce dalla proporzione matematica standard della regola del tre semplice:

**Quota cercata (P) = (Totale base (N) × Tasso percentuale (r)) / 100**

Questa formula esprime una relazione di proporzionalità diretta: al crescere del tasso percentuale r, cresce linearmente la quota parziale P. Nell'uso quotidiano con la calcolatrice o con i fogli di calcolo elettronici, la divisione per cento viene solitamente anticipata trasformando il tasso percentuale in numero decimale puro. Ad esempio, calcolare il venti per cento di un importo equivale a moltiplicare direttamente per zero virgola venti (0,20).

### Esempio Pratico Guidato del Calcolo Diretto

Supponiamo di voler calcolare il 15% di provvigione commerciale su una vendita immobiliare conclusa al valore di 240.000 euro. Il primo passaggio consiste nel moltiplicare la base complessiva (240.000) per il tasso percentuale concordato (15), ottenendo il prodotto intermedio di 3.600.000. Il secondo passaggio richiede di dividere questo valore per 100, ricavando esattamente 36.000 euro di compenso.

In alternativa, applicando il moltiplicatore decimale rapido, è sufficiente impostare l’operazione 240.000 × 0,15 = 36.000. Questo metodo del coefficiente decimale è particolarmente raccomandato nei contesti contabili aziendali poiché riduce al minimo il numero di digitazioni numeriche e velocizza l'elaborazione dei dati all'interno delle formule matriciali.

---

## 2. Come Calcolare la Variazione Percentuale: Incremento e Decremento

Comprendere se un fenomeno economico o demografico è cresciuto o diminuito nel tempo richiede di calcolare la variazione percentuale relativa. Tale indicatore mette a confronto il valore registrato al termine del periodo (valore finale) con la grandezza presente all'inizio dell'osservazione (valore iniziale). La formula canonica approvata dagli istituti nazionali di statistica è la seguente:

**Variazione % = ((Valore finale − Valore iniziale) / Valore iniziale) × 100**

Se il valore finale supera quello di partenza, il numeratore risulterà positivo indicando un incremento percentuale effettivo. Al contrario, se il valore finale è inferiore a quello iniziale, la differenza algebrica sarà negativa a testimonianza di una contrazione percentuale o decrescita. È fondamentale ricordare che la divisione va sempre operata rispetto al valore iniziale di partenza e mai rispetto a quello finale, costituendo quest'ultimo uno degli errori più frequenti commessi da analisti inesperti.

### Tabella Comparativa degli Scenari di Variazione Percentuale

| Valore Iniziale | Valore Finale | Differenza Assoluta | Formula di Calcolo | Variazione Percentuale |
| :--- | :--- | :--- | :--- | :--- |
| € 120,00 | € 150,00 | + € 30,00 | ((150 - 120) / 120) × 100 | + 25,00% (Incremento) |
| € 200,00 | € 140,00 | - € 60,00 | ((140 - 200) / 200) × 100 | - 30,00% (Decremento) |
| 1.500 visitatori | 2.250 visitatori | + 750 visitatori | ((2250 - 1500) / 1500) × 100 | + 50,00% (Crescita) |
| 85 kg | 76,5 kg | - 8,5 kg | ((76,5 - 85) / 85) × 100 | - 10,00% (Perdita di peso) |
| € 50,00 | € 100,00 | + € 50,00 | ((100 - 50) / 50) × 100 | + 100,00% (Raddoppio) |

---

## 3. Il Calcolo Percentuale Inverso: Risalire al Totale di Partenza

Una delle sfide matematiche più insidiose per commercianti, contabili e consumatori è il calcolo percentuale inverso. Questa operazione si rende necessaria quando si conosce il valore finale (spesso già scontato o maggiorato di un'imposta) e la percentuale applicata, ma si ignora l'importo originario di partenza. Un classico esempio è lo scorporo dell'IVA su uno scontrino fiscale o la determinazione del prezzo pieno di un abito acquistato a saldo.

Quando il valore noto è il risultato di un aumento percentuale di tasso r, la formula algebrica per ricavare la base iniziale N è:

**N = Valore finale / (1 + r / 100)**

Se invece il valore finale è scaturito dall'applicazione di uno sconto o riduzione percentuale di tasso s, la relazione si inverte nel modo seguente:

**N = Valore scontato / (1 − s / 100)**

Non è mai corretto applicare la percentuale di sconto al valore finale per risalire al punto di partenza. Se un prodotto scontato del 20% costa 80 euro, aggiungere il 20% a 80 euro porta a 96 euro e non ai 100 euro originari, poiché la base imponibile su cui opera il 20% è cambiata.

---

## 4. Punti Percentuali vs Variazione Percentuale: Una Distinzione Cruciale

Nel dibattito giornalistico, politico ed economico si assiste frequentemente a una grave confusione lessicale tra punti percentuali e variazione percentuale. I punti percentuali quantificano la differenza aritmetica secca tra due tassi percentuali, mentre la variazione percentuale misura la crescita o decrescita relativa di un tasso rispetto al suo valore originario.

Immaginiamo che il tasso di disoccupazione nazionale passi dal 4% al 5% della forza lavoro attiva nel giro di un biennio. Dal punto di vista assoluto, la disoccupazione è salita di esattamente un punto percentuale (5 meno 4 uguale a 1). Tuttavia, calcolando la variazione percentuale relativa ((5 − 4) / 4) × 100, scopriamo che la disoccupazione è aumentata di ben il 25% rispetto al periodo precedente. Confondere queste due definizioni altera drasticamente la percezione della portata dei fenomeni socio-economici.

Anche la Banca Centrale Europea formula le proprie decisioni di politica monetaria esprimendo i rialzi dei tassi di interesse in punti base (dove 100 punti base equivalgono esattamente a 1 punto percentuale). Ciò garantisce che gli operatori dei mercati finanziari non confondano un incremento marginale dei saggi con una variazione esponenziale del costo del denaro.

---

## 5. Strategie di Calcolo Mentale delle Percentuali Senza Calcolatrice

Padroneggiare alcune semplici scorciatoie matematiche permette di calcolare le percentuali più comuni in frazioni di secondo senza ricorrere allo smartphone. La mente umana lavora per semplificazioni visive e scomposizioni modulari, basate su frazioni unitarie facilmente memorizzabili.

La prima regola aurea riguarda il calcolo del 10%: basta spostare la virgola decimale a sinistra di una posizione (il 10% di 450 euro è 45 euro). Una volta noto il 10%, calcolare il 5% richiede soltanto di dimezzare tale valore (la metà di 45 è 22,50 euro), mentre per ottenere il 20% è sufficiente raddoppiarlo (45 per due dà 90 euro).

Un’altra proprietà algebrica poco nota ma straordinariamente potente è la reversibilità della percentuale: **x% di y = y% di x**. Se calcolare l’8% di 75 euro a mente può sembrare complesso, calcolare il 75% di 8 euro risulta immediato, poiché il 75% corrisponde ai tre quarti di una cifra. I tre quarti di 8 sono pari a 6, pertanto l’8% di 75 euro è esattamente 6 euro.

---

## 6. Errori Concettuali Frequenti da Evitare nel Calcolo Percentuale

Anche professionisti esperti possono cadere in trappole logiche quando manipolano serie temporali e combinazioni di percentuali. L'errore più comune in assoluto consiste nel sommare percentuali consecutive che agiscono su basi imponibili differenti.

Durante la stagione delle promozioni commerciali, molti negozi pubblicizzano uno sconto del 20% a cui si aggiunge un ulteriore sconto del 30% alla cassa. Il consumatore è naturalmente portato a credere di beneficiare di uno sconto totale del 50%, ma la realtà matematica è ben diversa. Il secondo sconto si applica infatti sul prezzo già ribassato dal primo, determinando uno sconto complessivo effettivo pari a solo il 44% del prezzo di listino.

Un altro errore classico riguarda l'asimmetria delle percentuali di perdita e guadagno nei mercati finanziari. Se un titolo azionario perde il 50% del proprio valore durante una crisi economica, per ritornare alla quotazione iniziale non basterà un successivo rimbalzo del 50%, bensì servirà una crescita del 100%. Quando il capitale si dimezza, la base imponibile per la ripresa si riduce della metà, richiedendo una performance percentuale doppia per pareggiare le perdite pregresse.

## Fonti e riferimenti

- [ISTAT](https://www.istat.it/) — indici dei prezzi e statistiche ufficiali citate come contesto per variazioni percentuali e inflazione.
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — per l’applicazione delle percentuali in ambito fiscale (aliquote, detrazioni e imposte).
`,
    faqs: [
      {
        question: 'Come si calcola la percentuale di sconto su un prezzo già ribassato?',
        answer: 'Per calcolare la percentuale di sconto effettiva applicata su un prezzo di listino, occorre prima sottrarre il prezzo finale scontato dal prezzo originario pieno per determinare il risparmio assoluto in euro. Successivamente, dividi questo risparmio per il prezzo originario di listino e moltiplica il risultato per cento. Se un capo costava 80 euro ed è venduto a 60 euro, il risparmio è di 20 euro: dividendo 20 per 80 si ottiene 0,25, che moltiplicato per cento equivale a uno sconto del 25% esatto.',
      },
      {
        question: 'Perché due sconti del 20% e del 30% non fanno uno sconto del 50%?',
        answer: 'Due sconti percentuali consecutivi non possono essere sommati algebricamente perché il secondo sconto viene calcolato su una base imponibile già decurtata dal primo sconto. Se un articolo costa 100 euro, il primo sconto del 20% porta il prezzo a 80 euro. Il secondo sconto del 30% si applica sugli 80 euro residui, sottraendo 24 euro e portando il prezzo a 56 euro. Lo sconto effettivo totale è quindi del 44% e non del 50%.',
      },
      {
        question: 'Come si calcola la variazione percentuale in caso di numeri negativi?',
        answer: 'Quando il valore iniziale di una grandezza è negativo (come nel caso del saldo di bilancio di un’azienda in perdita), la formula convenzionale della variazione percentuale richiede di porre al denominatore il valore assoluto della base. La formula modificata diventa ((Valore Finale - Valore Iniziale) / |Valore Iniziale|) × 100. In questo modo si preserva la corretta interpretazione economica dell’incremento o decremento relativo.',
      },
      {
        question: 'Cosa significa un rendimento percentuale composto annuo (CAGR)?',
        answer: 'Il Compound Annual Growth Rate (CAGR) è il tasso di crescita percentuale annuo costante che descrive la progressione di un investimento o di un indicatore su un arco temporale pluriennale a interesse composto. A differenza della media aritmetica semplice dei rendimenti annuali, il CAGR tiene conto della capitalizzazione dei profitti e dell’asimmetria delle perdite pregresse, fornendo la reale redditività annualizzata dell’operazione.',
      },
      {
        question: 'Come si trasforma una frazione qualsiasi in un valore percentuale?',
        answer: 'Per trasformare una qualsiasi frazione matematica in un valore percentuale espresso su base cento, è sufficiente eseguire la divisione tra il numeratore e il denominatore per ottenere il corrispondente numero decimale. Una volta ottenuto questo valore, moltiplica il numero decimale per 100 e aggiungi il simbolo percentuale. Ad esempio, la frazione 3/8 genera il quoziente decimale 0,375, che moltiplicato per cento restituisce esattamente il 37,50%.',
      },
      {
        question: 'Qual è la differenza fondamentale tra percentuale e proporzione?',
        answer: 'La proporzione è un’uguaglianza algebrica formale stabilita tra due o più rapporti numerici generici nella forma A : B = C : D. La percentuale è un caso particolare e standardizzato di proporzione in cui uno dei termini conseguenti è fissato convenzionalmente al valore di cento. Esprimere un rapporto sotto forma di percentuale consente di comunicare la magnitudine di un fenomeno a chiunque senza dover specificare la dimensione assoluta del campione di partenza.',
      },
      {
        question: 'Come si calcola l’incidenza percentuale di una voce sul budget complessivo?',
        answer: 'Per quantificare l’incidenza percentuale di una specifica voce di spesa rispetto al budget totale, dividi l’importo della singola voce per il totale complessivo delle risorse stanziate e moltiplica il quoziente per cento. Se per le spese di marketing sono stati spesi 12.000 euro su un budget annuale d’impresa pari a 80.000 euro, dividendo 12.000 per 80.000 si ottiene 0,15. Moltiplicando per cento si scopre che il marketing assorbe esattamente il 15% delle risorse aziendali.',
      },
      {
        question: 'Cosa si intende per base imponibile nel calcolo percentuale commerciale?',
        answer: 'La base imponibile rappresenta la grandezza finanziaria o quantitativa originaria sulla quale deve essere applicata l’aliquota percentuale per quantificare l’imposta o il margine di profitto. Nelle transazioni commerciali essa coincide con il prezzo netto del bene al netto delle imposte indirette. Calcolare un’imposta su una base errata (ad esempio applicando l’aliquota IVA al totale già comprensivo di tributo) genera un errore contabile sanzionato dalla normativa tributaria vigente.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // ARTICOLO 2: COME FUNZIONA LO SCORPORO IVA
  // -------------------------------------------------------------------------
  {
    slug: 'come-funziona-lo-scorporo-iva',
    title: 'Scorporo IVA: Formula, Esempi e Regimi Speciali',
    metaTitle: 'Scorporo IVA: Formula ed Esempi per il 22%, 10%, 5% e 4%',
    metaDescription: 'Come scorporare l’IVA da un importo lordo: formula, esempi matematici e differenze tra reverse charge e split payment.',
    excerpt: 'Impara a ricavare l’imponibile e l’IVA inclusa in un prezzo lordo. La guida spiega la formula e chiarisce i limiti dei calcoli puramente matematici.',
    publishDate: '2026-01-20',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Fisco e Contabilità',
    relatedToolSlug: 'calcolo-iva',
    relatedToolName: 'Calcolo IVA e scorporo',
    content: `
## Che cosa significa scorporare l'IVA

Scorporare l'IVA significa separare l'imposta dal prezzo totale che già la comprende. Se conosci il prezzo lordo e l'aliquota applicabile, puoi ricavare la base imponibile e la quota d'imposta con una semplice operazione matematica.

La formula non determina da sola quale aliquota debba essere applicata, se l'imposta sia detraibile o se l'operazione ricada in un regime speciale. Questi aspetti dipendono dalla natura del bene o del servizio, dalle parti coinvolte e dalla disciplina fiscale.

## 1. La formula dello scorporo

Se il prezzo lordo include un'aliquota IVA pari a r per cento, la base imponibile è:

Prezzo netto = Prezzo lordo / (1 + r / 100)

La quota IVA si ottiene sottraendo il netto dal lordo:

IVA inclusa = Prezzo lordo - Prezzo netto

La formula è il reciproco dell'operazione con cui si aggiunge l'IVA a un imponibile. Non si deve calcolare l'aliquota sul prezzo lordo, perché il lordo contiene già l'imposta.

## 2. Esempi numerici

### Esempio con aliquota del 22%

Un prodotto costa 122 euro IVA inclusa e si assume che l'aliquota applicabile sia il 22%.

- Prezzo netto: 122 / 1,22 = 100 euro.
- IVA compresa: 122 - 100 = 22 euro.

### Esempio con aliquota del 10%

Un servizio costa 143 euro IVA inclusa e si assume che l'aliquota applicabile sia il 10%.

- Prezzo netto: 143 / 1,10 = 130 euro.
- IVA compresa: 143 - 130 = 13 euro.

Questi esempi illustrano soltanto il calcolo. Non stabiliscono se la spesa sia deducibile ai fini delle imposte dirette o se l'IVA possa essere detratta. La detraibilità dipende da regole ulteriori e dalla natura dell'operazione.

## 3. Le aliquote IVA italiane

L'aliquota ordinaria è pari al 22%. Sono inoltre previste aliquote ridotte del 10%, 5% e 4% per le categorie di beni e servizi individuate dalla normativa. Non è corretto scegliere l'aliquota soltanto in base alla descrizione commerciale del prodotto: occorre verificare la classificazione fiscale, eventuali condizioni e le disposizioni vigenti.

Le aliquote ridotte si applicano solo alle operazioni che rientrano nelle specifiche voci normative. Alcuni beni o servizi possono essere esenti, non imponibili, fuori campo o assoggettati a regimi particolari: in tali casi la formula ordinaria di scorporo potrebbe non essere quella appropriata.

## 4. Arrotondamenti e documenti fiscali

Nei calcoli monetari gli importi sono normalmente espressi al centesimo di euro. In fattura, nei corrispettivi e nei riepiloghi IVA occorre però rispettare le regole tecniche e fiscali applicabili al documento e alla specifica operazione. Il risultato può dipendere dal fatto che il calcolo sia effettuato per riga, per aliquota o sul totale.

Il calcolatore CalcoloSmart mostra un risultato matematico arrotondato a due decimali. Non sostituisce un software di fatturazione elettronica e non determina le regole di arrotondamento da applicare a una fattura complessa o a una liquidazione IVA.

## 5. Reverse charge e split payment: regimi diversi

Il reverse charge (inversione contabile) si applica soltanto alle operazioni e ai settori previsti dalla legge. In queste situazioni gli obblighi di assolvimento dell'imposta sono trasferiti al cessionario o committente secondo le regole pertinenti. Non tutte le operazioni tra imprese di Stati membri UE rientrano automaticamente nello stesso regime: occorre verificare la tipologia di bene o servizio, lo status delle parti e gli adempimenti documentali.

Lo split payment (scissione dei pagamenti) riguarda le operazioni effettuate nei confronti delle pubbliche amministrazioni e degli altri soggetti individuati dalla normativa. Il fornitore espone l'IVA in fattura, ma il versamento segue le modalità previste per il soggetto destinatario. Dal 1° luglio 2025 il meccanismo non si applica più alle operazioni nei confronti delle società quotate nell'indice FTSE MIB, secondo le modifiche introdotte all'articolo 17-ter del DPR 633/1972. La disciplina continua a riguardare le altre categorie di soggetti che rientrano nei requisiti di legge.

Reverse charge e split payment non sono sinonimi e non devono essere confusi. La codifica della fattura elettronica dipende dal regime applicabile e dalle specifiche tecniche in vigore. Per compilare una fattura o gestire la detrazione consulta le istruzioni ufficiali dell'Agenzia delle Entrate o un professionista.

## 6. Limiti del calcolatore CalcoloSmart

Il calcolatore prende un importo lordo e un'aliquota selezionata dall'utente e applica la formula matematica dello scorporo. Non identifica autonomamente il trattamento fiscale di un bene o servizio, non verifica la detraibilità dell'imposta e non stabilisce se si applichi reverse charge, split payment, esenzione o non imponibilità.

Prima di utilizzare il risultato in fattura, contabilità o dichiarazione, controlla l'aliquota e il trattamento fiscale applicabili alla tua operazione.

## Domande frequenti

### Come si ricava l'IVA da un prezzo lordo?

Dividi il prezzo lordo per 1 più l'aliquota espressa in forma decimale. Sottrai poi l'imponibile così ottenuto dal prezzo lordo.

### Le aliquote 22%, 10%, 5% e 4% coprono tutte le operazioni?

Sono le aliquote principali previste dal sistema IVA italiano, ma esistono anche operazioni esenti, non imponibili, fuori campo e regimi speciali. La categoria dell'operazione va verificata prima di utilizzare la formula.

### L'IVA scorporata è sempre detraibile?

No. La detraibilità dipende dalla natura della spesa, dal soggetto che la sostiene e dalle condizioni previste dalla normativa. Il calcolatore determina soltanto la quota matematica inclusa nel lordo.

### Reverse charge e split payment sono lo stesso regime?

No. Sono regimi diversi, con presupposti, soggetti e modalità di compilazione della fattura differenti. Verifica sempre la disciplina applicabile alla specifica operazione.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — aliquote IVA, reverse charge e split payment: verifica sempre l’aliquota applicabile alla specifica operazione.
- D.P.R. 633/1972 (decreto IVA) per la disciplina generale dell’imposta.
`,
    faqs: [
      {
        question: 'Qual è la formula per scorporare l’IVA?',
        answer: 'Prezzo netto = prezzo lordo / (1 + aliquota / 100). L’IVA inclusa è la differenza tra prezzo lordo e prezzo netto.',
      },
      {
        question: 'Quando si applica il reverse charge?',
        answer: 'Solo alle operazioni e ai settori previsti dalla legge; non a tutte le transazioni tra imprese o a tutti gli acquisti UE.',
      },
      {
        question: 'Lo split payment si applica ancora alle società FTSE MIB?',
        answer: 'No. Dal 1° luglio 2025 il regime è stato escluso per le operazioni nei confronti delle società quotate nell’indice FTSE MIB.',
      },
    ],
  },


  {
    slug: 'guida-completa-codice-fiscale',
    title: 'Codice Fiscale Italiano: Struttura, Regole di Calcolo e Verifica',
    metaTitle: 'Codice Fiscale: Struttura, Algoritmo e Verifica Ufficiale',
    metaDescription: 'Guida al codice fiscale italiano: caratteri anagrafici, codice catastale, carattere di controllo, omocodia e verifica presso l’Agenzia delle Entrate.',
    excerpt: 'Scopri come si compone il codice fiscale standard e perché il calcolo matematico non equivale alla verifica del codice effettivamente attribuito.',
    publishDate: '2026-01-25',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Normativa e Documenti',
    relatedToolSlug: 'generatore-codice-fiscale',
    relatedToolName: 'Calcolo Codice Fiscale (Comuni Selezionati)',
    content: `
## Che cos'è il codice fiscale

Il codice fiscale è un identificativo alfanumerico utilizzato nei rapporti con la pubblica amministrazione e in numerose attività amministrative e fiscali. Il codice ordinario delle persone fisiche è composto da sedici caratteri ottenuti applicando regole di codifica ai dati anagrafici.

La composizione standard segue le regole previste dal decreto ministeriale 23 dicembre 1976 e dalle successive disposizioni. Il codice contiene informazioni codificate relative a cognome, nome, anno e mese di nascita, giorno e sesso anagrafico e luogo di nascita, oltre a un carattere finale di controllo.

## 1. Cognome e nome

I primi sei caratteri vengono ricavati da cognome e nome. In via generale si considerano prima le consonanti e successivamente le vocali, seguendo un ordine stabilito dalle regole ministeriali. Se i caratteri del nome o del cognome non sono sufficienti, si utilizzano le lettere di riempimento previste.

Per i nomi con quattro o più consonanti si applica una regola specifica di selezione della prima, della terza e della quarta consonante. Per questo il codice non si ottiene semplicemente prendendo le prime tre lettere del nome e del cognome.

## 2. Data di nascita e sesso anagrafico

Dopo i sei caratteri iniziali vengono codificati l'anno, il mese e il giorno di nascita. L'anno è rappresentato con le ultime due cifre; il mese è indicato da una lettera secondo la tabella ministeriale. Il giorno è codificato in modo differente in base al sesso anagrafico riportato nei dati di nascita: per il sesso femminile vengono aggiunti quaranta al giorno del mese.

Questa parte rappresenta una codifica amministrativa dei dati anagrafici e non costituisce una valutazione biologica o un'identificazione autonoma della persona.

## 3. Luogo di nascita e codice catastale

I quattro caratteri successivi identificano il comune italiano o lo Stato estero di nascita tramite il codice previsto dalle tabelle ufficiali. Il codice catastale del luogo di nascita può cambiare in seguito a variazioni amministrative e va ricavato dalla tabella corrispondente, non soltanto dal nome digitato.

Il generatore CalcoloSmart contiene un elenco di 86 comuni italiani selezionati. Non include tutti i comuni italiani, i comuni soppressi, ogni variazione storica o i luoghi di nascita esteri. Se il comune non compare nell'elenco, non scegliere un comune simile: consulta una fonte ufficiale.

## 4. Carattere di controllo

Il sedicesimo carattere è una lettera di controllo calcolata a partire dai primi quindici caratteri. Alle posizioni pari e dispari vengono assegnati valori secondo le tabelle ministeriali; la somma viene convertita in una lettera tramite il resto della divisione per ventisei.

Il carattere di controllo permette di individuare alcuni errori formali di trascrizione. Non dimostra però che il codice sia stato attribuito dall'Anagrafe Tributaria o che i dati anagrafici corrispondano a quelli registrati.

## 5. Omocodia

Può verificarsi una omocodia quando persone diverse producono la stessa sequenza ordinaria a partire dai dati anagrafici. In questi casi l'Agenzia delle Entrate attribuisce un codice differenziato sostituendo alcune cifre con lettere secondo una tabella e ricalcolando il carattere di controllo.

Il procedimento di sostituzione e l'attribuzione del codice omocodico competono all'Amministrazione finanziaria. Un generatore locale che applica soltanto l'algoritmo ordinario non può sapere se esiste un'altra persona con lo stesso codice e non può prevedere il codice effettivamente attribuito.

## 6. Come verificare un codice fiscale

Per verificare l'esistenza e la corrispondenza tra un codice fiscale e i dati anagrafici è disponibile il [servizio ufficiale di verifica dell'Agenzia delle Entrate](https://telemanagrafici.agenziaentrate.gov.it/VerificaCF/Scegli.jsp). Il servizio confronta i dati inseriti con quelli registrati nell'Anagrafe Tributaria.

La verifica ufficiale è distinta dal semplice calcolo matematico. Per documenti, contratti, pratiche amministrative o fiscali utilizza il codice effettivamente attribuito e riportato nei documenti ufficiali.

## Limiti del generatore CalcoloSmart

Il generatore del sito costruisce il codice fiscale standard a partire dai dati immessi e da uno degli 86 comuni presenti nell'elenco. Non consulta l'Anagrafe Tributaria, non supporta tutti i luoghi di nascita, non attribuisce codici a enti o persone nate all'estero e non gestisce casi di omocodia. Il risultato è teorico e non è un certificato.

## Domande frequenti

### Il codice fiscale generato dal sito è ufficiale?

No. Il sito calcola una sequenza standard teorica e non interroga l'Anagrafe Tributaria. Per verificare un codice usa il servizio dell'Agenzia delle Entrate.

### Il generatore supporta tutti i comuni italiani?

No. L'elenco integrato contiene 86 comuni selezionati. Se il luogo di nascita non compare, consulta il servizio ufficiale.

### Che cos'è l'omocodia?

È il caso in cui persone diverse condividano la stessa sequenza di codice fiscale ordinario. L'Agenzia delle Entrate risolve il caso attribuendo un codice differenziato secondo la procedura prevista.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — codice fiscale, richiesta e verifica del codice.
- [Servizio di verifica del codice fiscale](https://telemanagrafici.agenziaentrate.gov.it/VerificaCF/Scegli.jsp) dell’Agenzia delle Entrate per controllare un codice già attribuito.
`,
    faqs: [
      {
        question: 'Come si verifica l’esistenza di un codice fiscale?',
        answer: 'L’Agenzia delle Entrate mette a disposizione un servizio online che confronta il codice e i dati anagrafici con l’Anagrafe Tributaria.',
      },
      {
        question: 'Il carattere finale certifica che il codice è registrato?',
        answer: 'No. Verifica soltanto la coerenza formale della sequenza secondo l’algoritmo di controllo.',
      },
      {
        question: 'Il generatore CalcoloSmart gestisce i casi di omocodia?',
        answer: 'No. L’attribuzione dei codici omocodici è competenza dell’Agenzia delle Entrate.',
      },
    ],
  },


  {
    slug: 'come-calcolare-bollo-auto-superbollo',
    title: 'Bollo Auto 2027: Esenzione fino a 80 kW, Superbollo a 200 kW e Tariffe',
    metaTitle: 'Bollo Auto 2027: Esenzione 80 kW e Superbollo 200 kW',
    metaDescription: 'Bollo auto 2027: esenzione L. 242/2026 per un veicolo assicurato fino a 80 kW a persona fisica, superbollo oltre 200 kW nel solo 2027, tariffe regionali e verifiche ACI.',
    excerpt: 'Dal 2027 esenzione bollo fino a 80 kW per un veicolo assicurato a persona fisica e superbollo oltre 200 kW: requisiti, esempi e verifiche ACI.',
    publishDate: '2026-02-01',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '8 min',
    category: 'Tasse e Veicoli',
    relatedToolSlug: 'calcolo-bollo-auto',
    relatedToolName: 'Stima indicativa bollo auto',
    content: `
## Novità 2027: esenzione fino a 80 kW

Dal 2027 la **L. 242/2026, art. 1, commi 5–13** esenta dal bollo **un solo veicolo regolarmente assicurato per persona fisica**, per le scadenze ordinarie dal 1° gennaio 2027. Per le autovetture: alimentazione a **benzina o gasolio, anche ibrida**, potenza **fino a 80 kW**; con più auto agevolabili conta la **meno potente**, poi quella con bollo più basso, poi l'ordine di targa. I motocicli a benzina sono esenti solo se non hai un'auto fino a 80 kW; i ciclomotori solo senza esenzione auto o moto. Nelle **Regioni a statuto speciale** e nelle province autonome di Trento e Bolzano serve l'**accordo con lo Stato** (comma 11). Nel testo non è prevista una domanda: gli enti usano i dati PRA/ANTA e assicurativi. Esempi: 75 kW benzina unico veicolo assicurato con scadenza 2027 → **0 euro**; 85 kW, società o seconda auto più potente → si paga; scadenza ordinaria a dicembre 2026 → si paga anche pagando in ritardo nel 2027. Verifica sempre sul [calcolatore bollo auto](/calcolo-bollo-auto/) e sul portale ACI prima di non pagare.

Separatamente, i commi 14–18 prevedono un **contributo INPS fino a 385,71 euro l'anno** per nuclei con più di tre figli e un'auto da 6–9 posti fino a 133 kW, con decreto attuativo entro 30 giorni: non è l'esenzione e non è modellato nel calcolatore.

## Bollo auto: un tributo con tariffe regionali

Il bollo auto, o tassa automobilistica, è un tributo legato al possesso del veicolo. L'importo dipende da dati come potenza in kW, categoria, classe ambientale e regole deliberate dalla Regione o Provincia autonoma competente. Per questo non esiste una sola tabella tariffaria nazionale che consenta di calcolare con precisione l'importo di ogni veicolo in tutte le Regioni.

Per il calcolo effettivo è necessario utilizzare il servizio ufficiale ACI o il portale tributi della Regione competente. Questi servizi possono tenere conto di caratteristiche del veicolo, esenzioni, riduzioni, scadenze e altre informazioni non presenti in un calcolatore generale.

## 1. Dati da controllare sulla carta di circolazione

Tra i dati utili rientrano:
- la potenza del motore espressa in kilowatt (kW), riportata nel campo P.2;
- la classe ambientale del veicolo;
- la categoria e la tipologia del mezzo;
- la Regione competente e le eventuali agevolazioni applicabili.

La relazione tra cavalli vapore e kilowatt è approssimativamente:

**1 kW = 1,35962 CV**

Per il pagamento e per i conteggi ufficiali fa fede la potenza indicata nei documenti del veicolo, non una conversione approssimata da CV.

## 2. Perché le tariffe regionali non vanno generalizzate

Le Regioni possono prevedere tariffe, maggiorazioni, esenzioni e agevolazioni differenti. Anche le regole per veicoli elettrici, ibridi, GPL, metano, storici o intestati a persone con disabilità possono dipendere dalla disciplina regionale e dalla specifica categoria del mezzo.

Una tabella con valori medi per kW può essere utile per un esercizio, ma non sostituisce la tariffa effettivamente applicabile. Il simulatore CalcoloSmart contiene coefficienti di riferimento semplificati per alcune Regioni e usa un valore predefinito per le altre; non copre tutte le tariffe e le agevolazioni vigenti. Il suo risultato è quindi soltanto orientativo.

## 3. Superbollo: soglia nazionale e riduzioni per anzianità

Il Superbollo è un'addizionale erariale distinta dal bollo regionale. La misura ordinaria è 20 euro per ogni kW che eccede 185 kW, ma per le scadenze ordinarie del **solo 2027** la soglia sale in via sperimentale a **200 kW** (L. 242/2026, comma 147); dal 2028 torna a 185 kW salvo proroga. Esempi 2027 senza riduzioni: 200 kW → 0 euro; 210 kW → 10 × 20 = 200 euro, contro i 500 euro della soglia ordinaria.

L'Automobile Club d'Italia descrive queste riduzioni in base all'anzianità del veicolo:
- dopo cinque anni dalla data di costruzione, il Superbollo è ridotto al 60% dell'importo ordinario;
- dopo dieci anni, è ridotto al 30%;
- dopo quindici anni, è ridotto al 15%;
- decorsi venti anni, non è più dovuto.

I periodi decorrono dal 1° gennaio dell'anno successivo a quello di costruzione. Se la data di costruzione non è disponibile, si applicano i criteri sostitutivi indicati dall'ACI. La semplice età in anni inserita in un simulatore può non coincidere con la data legale da cui decorre la riduzione.

## 4. Esenzioni, riduzioni e scadenze

Le agevolazioni per veicoli elettrici e ibridi, le esenzioni per persone con disabilità, gli sconti per domiciliazione e le regole per veicoli storici non sono uniformi per tutte le Regioni e per tutte le categorie. Anche la scadenza del pagamento può dipendere dalla situazione del veicolo e dalla normativa territoriale.

Prima di pagare, verifica l'importo dovuto sul servizio ufficiale, la scadenza applicabile al tuo veicolo, la presenza di eventuali esenzioni o agevolazioni e il canale di pagamento richiesto per il Superbollo.

## 5. Limiti del calcolatore CalcoloSmart

Il calcolatore disponibile sul sito non consulta in tempo reale gli archivi ACI o le banche dati regionali. Usa una selezione di coefficienti indicativi e non gestisce tutte le agevolazioni. Per le Regioni non configurate applica un valore predefinito che può essere diverso dalla tariffa locale.

Il risultato non è un avviso di pagamento né una certificazione dell'importo dovuto. Per il conteggio definitivo consulta il [servizio ACI](https://www.aci.it/servizi/bollo-auto.html) o il portale tributi della tua Regione.

## Domande frequenti

### Il Superbollo si applica a tutta la potenza del veicolo?

No. Si calcola sulla potenza che eccede la soglia: 200 kW per le scadenze ordinarie del 2027, 185 kW negli altri anni, con le riduzioni per anzianità.

### Quando scattano le riduzioni del Superbollo?

I periodi decorrono dal 1° gennaio dell'anno successivo a quello di costruzione. Le riduzioni sono previste dopo cinque, dieci e quindici anni; il tributo non è più dovuto dopo venti anni.

### Il calcolatore fornisce il bollo effettivo di ogni Regione?

No. Usa coefficienti di riferimento semplificati per alcune Regioni e un valore predefinito per le altre. Per l'importo effettivo occorre verificare il portale ACI o quello regionale.

## Fonti ufficiali

- L. 242/2026, art. 1, commi 5–18 (esenzione e contributo famiglie numerose) e comma 147 (superbollo 200 kW nel 2027), GU n. 302 del 30 dicembre 2026.
- [ACI — Bollo auto](https://www.aci.it/servizi/bollo-auto.html) — calcolo e pagamento della tassa automobilistica.
- Portali tributi delle Regioni e Province autonome per tariffe, esenzioni e agevolazioni locali.
`,
    faqs: [
      {
        question: 'Chi è esente dal bollo auto dal 2027?',
        answer: 'Una persona fisica per un solo veicolo regolarmente assicurato: autovettura a benzina o gasolio, anche ibrida, fino a 80 kW, la meno potente se ne ha più di una (L. 242/2026, commi 5–13), per scadenze ordinarie dal 1° gennaio 2027. Regioni a statuto speciale e province autonome previo accordo.',
      },
      {
        question: 'Qual è la soglia del superbollo nel 2027?',
        answer: '200 kW per le scadenze ordinarie del solo 2027 (L. 242/2026, comma 147), 20 euro per kW eccedente prima delle riduzioni. Negli altri anni la soglia ordinaria è 185 kW.',
      },
      {
        question: 'Le riduzioni dipendono dall’anno di immatricolazione?',
        answer: 'I periodi decorrono dal 1° gennaio dell’anno successivo a quello di costruzione; l’ACI indica criteri sostitutivi se tale data non è disponibile.',
      },
      {
        question: 'Il calcolatore CalcoloSmart fornisce l’importo ufficiale?',
        answer: 'No. È un calcolo orientativo con parametri regionali semplificati, da verificare sul portale ACI o regionale.',
      },
    ],
  },


];
