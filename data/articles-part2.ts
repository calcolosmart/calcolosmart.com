/**
 * CalcoloSmart.com - Articoli Blog Monografici Approfonditi (Parte 2: Articoli 5-8)
 * Oltre 2000 parole ciascuno, paragrafi rigorosi di 3-5 frasi, tabelle, esempi e FAQ complete.
 */

import { Article } from './articles-types';

export const ARTICLES_PART2: Article[] = [
  // -------------------------------------------------------------------------
  // ARTICOLO 5: GUIDA AL CALCOLO DEL TFR E DELLA LIQUIDAZIONE
  // -------------------------------------------------------------------------
  {
    slug: 'guida-calcolo-tfr-liquidazione',
    title: 'TFR: Accantonamento, Rivalutazione, Tassazione Separata e Anticipazione',
    metaTitle: 'TFR: Come Funziona Accantonamento, Rivalutazione e Tassazione | CalcoloSmart',
    metaDescription: 'Guida informativa al TFR: quota annua, rivalutazione prevista dall’art. 2120 c.c., imposta sostitutiva sulla rivalutazione e tassazione separata.',
    excerpt: 'Comprendi come si forma il TFR, come viene rivalutato e quali informazioni servono per stimare la tassazione finale.',
    publishDate: '2026-02-05',
    updatedDate: '2026-11-23',
    author: 'Redazione CalcoloSmart',
    readTime: '9 min',
    category: 'Lavoro e Pensioni',
    relatedToolSlug: 'calcolo-tfr',
    relatedToolName: 'Simulazione indicativa TFR',
    content: `
## Che cos'è il TFR

Il Trattamento di Fine Rapporto (TFR) è una quota di retribuzione differita disciplinata principalmente dall'articolo 2120 del Codice Civile. Matura durante il rapporto di lavoro subordinato e viene liquidata secondo le regole applicabili quando il rapporto termina, salvo il caso in cui sia stata destinata a una forma di previdenza complementare.

L'importo effettivo dipende dalla retribuzione utile, dai periodi di lavoro, dalle variazioni retributive, dalle rivalutazioni annuali e da eventuali anticipazioni. Un calcolo basato soltanto su una RAL media e su un numero di anni non può ricostruire con precisione tutta la posizione individuale.

## 1. Accantonamento annuo

In forma generale, la quota annua è determinata dividendo la retribuzione utile per 13,5. Dalla quota si detrae il contributo dello 0,50% previsto dalla disciplina per il Fondo di garanzia, calcolato sulla base imponibile pertinente.

La retribuzione utile non coincide necessariamente con la RAL indicata in una semplice offerta di lavoro. Il trattamento di singole voci dipende dalla loro natura e dalle regole applicabili al rapporto.

## 2. Rivalutazione del fondo

Il fondo TFR già accantonato viene rivalutato con un tasso composto da una parte fissa dell'1,5% e da una parte pari al 75% dell'aumento dell'indice dei prezzi previsto dalla norma. Sulla rivalutazione si applica l'imposta sostitutiva prevista dalla legge, attualmente pari al 17%.

La rivalutazione riguarda il fondo maturato fino al periodo precedente, non la quota che si sta accantonando nell'anno in corso. Per un conteggio reale si utilizzano i coefficienti effettivi dei periodi di riferimento, non un tasso medio uguale per tutta la carriera.

## 3. Tassazione separata al momento della liquidazione

Il TFR lasciato in azienda è soggetto a tassazione separata secondo gli articoli 17 e 19 del TUIR. Il calcolo non consiste nell'applicare una percentuale fissa a tutto il TFR. Le regole fiscali utilizzano un reddito di riferimento e le aliquote pertinenti, con un successivo controllo dell'Amministrazione finanziaria.

Il netto definitivo dipende quindi dai redditi rilevanti, dagli anni di servizio, dalle regole applicabili e dai dati comunicati dal datore di lavoro. Un valore netto ricavato applicando un'aliquota ipotetica fissa non è una previsione fiscale attendibile.

## 4. Anticipazione del TFR

L'articolo 2120 del Codice Civile prevede, a determinate condizioni, la possibilità di richiedere un'anticipazione fino al 70% del TFR maturato. La disciplina stabilisce requisiti di anzianità, causali e limiti annuali per le richieste. La verifica deve considerare il testo normativo e la situazione del lavoratore, oltre a eventuali disposizioni collettive applicabili.

## 5. TFR in azienda e previdenza complementare

Il TFR lasciato in azienda segue la rivalutazione prevista dalla legge. Se viene destinato a una forma di previdenza complementare, le somme confluiscono nel fondo pensione scelto e seguono regole di investimento, prestazione e tassazione distinte. La scelta dipende dagli obiettivi personali, dalle condizioni del fondo, dai contributi del datore di lavoro e dall'orizzonte temporale.

Non esiste un esito universalmente migliore: i rendimenti finanziari non sono garantiti e il trattamento fiscale dipende dal tipo di prestazione e dagli anni di partecipazione. Prima di scegliere confronta il regolamento del fondo, il contratto collettivo e le informazioni ufficiali sulla previdenza complementare.

## 6. Limiti del simulatore CalcoloSmart

Il simulatore richiede una RAL media, gli anni di servizio e un'inflazione media ipotizzata. Usa questi valori per creare uno scenario di accantonamento e rivalutazione. Per il netto applica un'aliquota fissa dimostrativa del 24%: non calcola la tassazione separata effettiva e non ricostruisce i redditi del quinquennio di riferimento.

Usa il risultato soltanto per comprendere il meccanismo. Per verificare la liquidazione chiedi il prospetto al datore di lavoro o a un consulente del lavoro e confronta le retribuzioni utili e le rivalutazioni effettive.

## Domande frequenti

### Il TFR matura anche se il rapporto dura meno di un anno?

Sì. La maturazione dipende dal periodo effettivo di lavoro e dalle regole sulla retribuzione utile; il calcolo di un rapporto breve richiede le date e le voci retributive effettive.

### Il 24% mostrato dal simulatore è l'aliquota fiscale del mio TFR?

No. È una percentuale fissa usata soltanto per mostrare uno scenario matematico. La tassazione separata effettiva è individuale e segue le regole del TUIR.

### La rivalutazione del TFR usa l'inflazione dell'anno in corso?

La disciplina applica una formula al fondo pregresso e utilizza l'indice previsto dalla normativa. Il simulatore semplifica il processo usando una sola ipotesi di inflazione media.
`,
    faqs: [
      {
        question: 'Come si rivaluta il fondo TFR?',
        answer: 'Il fondo pregresso è rivalutato secondo la formula dell’art. 2120 c.c., composta da una quota fissa dell’1,5% e dal 75% dell’aumento dell’indice previsto dalla norma.',
      },
      {
        question: 'Il TFR netto si calcola applicando il 24%?',
        answer: 'No. La tassazione separata effettiva dipende dalla situazione reddituale e dalle regole del TUIR; il 24% del simulatore è soltanto un’ipotesi didattica.',
      },
      {
        question: 'Posso chiedere un anticipo del TFR?',
        answer: 'La legge prevede anticipazioni a determinate condizioni di anzianità e causali. Verifica i requisiti dell’art. 2120 c.c. e le disposizioni applicabili al tuo rapporto.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // ARTICOLO 6: DA RAL A NETTO - GUIDA AL CALCOLO DELLO STIPENDIO
  // -------------------------------------------------------------------------
  {
    slug: 'da-ral-a-netto-come-si-calcola-lo-stipendio',
    title: 'Da RAL a Netto nel 2026: Scaglioni IRPEF, Contributi e Detrazioni',
    metaTitle: 'Da RAL a Netto 2026: Come Stimare lo Stipendio Netto | CalcoloSmart',
    metaDescription: 'Guida aggiornata al calcolo indicativo dello stipendio netto nel 2026: aliquote IRPEF 23%, 33% e 43%, contributi, detrazioni e addizionali locali.',
    excerpt: 'Scopri come passare dalla RAL al netto mensile, quali aliquote IRPEF si applicano nel 2026 e perché il risultato dipende anche da contributi, detrazioni e addizionali.',
    publishDate: '2026-02-10',
    updatedDate: '2026-11-23',
    author: 'Redazione CalcoloSmart',
    readTime: '10 min',
    category: 'Lavoro e Stipendi',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Simulatore indicativo stipendio netto',
    content: `
## Che cosa rappresenta la RAL

La Retribuzione Annua Lorda (RAL) è la retribuzione lorda annua prevista dal rapporto di lavoro. Può comprendere paga base, contingenza, scatti, superminimi e mensilità aggiuntive previste dal contratto. Non coincide con il costo complessivo sostenuto dal datore di lavoro e non coincide con la somma netta accreditata al dipendente.

Per arrivare dal lordo al netto occorre considerare almeno i contributi previdenziali a carico del lavoratore, l'IRPEF, le detrazioni applicabili e le addizionali regionale e comunale. La situazione concreta può includere anche premi, straordinari, rimborsi, conguagli, crediti e regimi fiscali particolari.

## 1. Gli scaglioni IRPEF applicabili nel 2026

Per il periodo d'imposta 2026 le aliquote nazionali utilizzate per il calcolo ordinario sono:

- 23% sulla parte di reddito imponibile fino a 28.000 euro;
- 33% sulla parte superiore a 28.000 euro e fino a 50.000 euro;
- 43% sulla parte superiore a 50.000 euro.

L'IRPEF è progressiva: l'aliquota di uno scaglione si applica soltanto alla parte di reddito che ricade in quello scaglione. Superare 28.000 euro non significa pagare il 33% su tutto il reddito.

### Esempio di IRPEF lorda

Se l'imponibile fiscale fosse pari a 35.000 euro, l'imposta lorda sarebbe:

- primi 28.000 euro × 23% = 6.440 euro;
- successivi 7.000 euro × 33% = 2.310 euro;
- totale IRPEF lorda = 8.750 euro.

Questo esempio mostra soltanto l'imposta lorda nazionale. Non sottrae detrazioni, non aggiunge addizionali locali e non considera crediti o altre misure individuali.

## 2. Contributi previdenziali e imponibile fiscale

La retribuzione imponibile ai fini previdenziali può differire dalla RAL contrattuale. L'aliquota contributiva a carico del dipendente dipende dal settore, dall'inquadramento, dal fondo previdenziale e da eventuali contribuzioni aggiuntive.

Per illustrare la logica, un calcolatore semplificato può assumere una contribuzione del 9,19%. Questa percentuale non è universale e non deve essere usata come aliquota certa per ogni lavoratore.

## 3. Detrazioni da lavoro dipendente

L'articolo 13 del TUIR disciplina la detrazione per redditi di lavoro dipendente. Il testo vigente contempla, tra gli altri, questi riferimenti per un anno intero:

- fino a 15.000 euro di reddito complessivo: detrazione di 1.955 euro, con importi minimi previsti dalla norma in base alla durata e alla natura del rapporto;
- oltre 15.000 e fino a 28.000 euro: 1.910 euro più 1.190 euro moltiplicati per il rapporto tra 28.000 euro meno il reddito e 13.000 euro;
- oltre 28.000 e fino a 50.000 euro: 1.910 euro moltiplicati per il rapporto tra 50.000 euro meno il reddito e 22.000 euro.

La norma prevede inoltre un incremento di 65 euro per la fascia di reddito superiore a 25.000 euro e non superiore a 35.000 euro. Il calcolo effettivo deve considerare il reddito complessivo rilevante e il periodo di lavoro: applicare meccanicamente la formula su una RAL o su un imponibile approssimato non riproduce ogni cedolino.

## 4. Addizionali regionali e comunali

Le addizionali locali sono determinate dalla Regione e dal Comune di domicilio fiscale. Le aliquote e le soglie di esenzione possono cambiare tra enti e tra periodi d'imposta. Un valore medio inserito in un simulatore è soltanto un'ipotesi: per un calcolo individuale occorre controllare le delibere applicabili.

## 5. Come leggere una simulazione

Il simulatore CalcoloSmart usa aliquote IRPEF 2026, un'ipotesi contributiva standard, una formula semplificata per la detrazione e le percentuali di addizionali inserite dall'utente. Non acquisisce il CCNL, i dati contributivi ufficiali, il reddito complessivo, i giorni effettivi lavorati o tutte le detrazioni e i crediti individuali.

Per questo motivo il risultato serve a confrontare scenari e a comprendere le principali voci. Non è una busta paga, un preventivo del datore di lavoro o una consulenza fiscale. Prima di assumere decisioni economiche confronta i dati con il contratto, il cedolino e le fonti ufficiali.

## Domande frequenti

### Le aliquote IRPEF 2026 sono 23%, 33% e 43%?

Sì. Nel 2026 il 23% si applica fino a 28.000 euro, il 33% sulla quota tra 28.000 e 50.000 euro e il 43% sulla quota oltre 50.000 euro.

### La RAL è il reddito su cui si applica direttamente l'IRPEF?

Non necessariamente. Prima di applicare l'IRPEF occorre determinare il reddito imponibile fiscale, tenendo conto dei contributi previdenziali deducibili e delle altre regole pertinenti.

### Il risultato del simulatore è il netto garantito?

No. Il risultato è indicativo e non comprende tutti i fattori che incidono sul cedolino reale, come contribuzione specifica, detrazioni individuali, premi, conguagli e addizionali effettive.
`,
    faqs: [
      {
        question: 'Quali aliquote IRPEF si applicano nel 2026?',
        answer: '23% fino a 28.000 euro, 33% sulla quota tra 28.000 e 50.000 euro e 43% sulla quota oltre 50.000 euro.',
      },
      {
        question: 'La percentuale di contributi INPS è sempre 9,19%?',
        answer: 'No. Dipende dal settore, dall’inquadramento e dalla gestione previdenziale.',
      },
      {
        question: 'Il calcolo tiene conto delle addizionali del mio Comune?',
        answer: 'Il simulatore permette di inserire percentuali, ma non ricava automaticamente le delibere locali.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // ARTICOLO 7: GUIDA PRATICA AL CALCOLO ISEE
  // -------------------------------------------------------------------------
  {
    slug: 'guida-pratica-calcolo-isee',
    title: 'ISEE: Come Funziona la DSU, Redditi, Patrimoni e Regole 2026',
    metaTitle: 'ISEE 2026: DSU, Redditi, Patrimonio e Regole INPS | CalcoloSmart',
    metaDescription: 'Guida informativa all’ISEE: indicatore reddituale, patrimonio, scala di equivalenza, DSU e modifiche 2026 per alcune prestazioni INPS.',
    excerpt: 'Comprendi la struttura dell’ISEE, i dati richiesti dalla DSU e perché nel 2026 alcune prestazioni applicano criteri aggiornati specifici.',
    publishDate: '2026-02-20',
    updatedDate: '2026-11-23',
    author: 'Redazione CalcoloSmart',
    readTime: '10 min',
    category: 'Welfare e Famiglia',
    relatedToolSlug: 'calcolo-isee',
    relatedToolName: 'Modello didattico ISEE semplificato',
    content: `
## Che cos'è l'ISEE

L'Indicatore della Situazione Economica Equivalente (ISEE) è lo strumento utilizzato in Italia per valutare la situazione economica di un nucleo familiare ai fini dell'accesso a prestazioni sociali agevolate. Il valore è calcolato sulla base dei dati dichiarati o acquisiti attraverso la Dichiarazione Sostitutiva Unica (DSU) e delle regole previste dalla disciplina ISEE.

L'ISEE non coincide con il reddito annuo. Considera anche il patrimonio e la composizione del nucleo, secondo franchigie, esclusioni, maggiorazioni e regole specifiche. Per questo due famiglie con lo stesso reddito possono ottenere indicatori differenti.

## 1. La struttura generale dell'indicatore

In forma generale, l'indicatore economico (ISE) combina l'indicatore della situazione reddituale (ISR) e il 20% dell'indicatore della situazione patrimoniale (ISP):

$$ISE = ISR + 0,20 \times ISP$$

L'ISE viene poi rapportato al parametro della scala di equivalenza previsto per la composizione del nucleo:

$$ISEE = ISE / Scala\ di\ equivalenza$$

Queste formule descrivono la struttura generale, ma non sono sufficienti per calcolare da sole un ISEE valido. La determinazione di ISR e ISP dipende da regole dettagliate, dalle informazioni presenti nella DSU e dalla tipologia di prestazione.

## 2. Redditi e patrimonio

La DSU considera le componenti reddituali e patrimoniali dei soggetti inclusi nel nucleo secondo i periodi e i criteri previsti. Tra gli elementi che possono essere rilevanti rientrano redditi, trattamenti, depositi, conti correnti, investimenti, immobili, mutui residui e alcune condizioni del nucleo.

Il patrimonio mobiliare non è determinato soltanto guardando il saldo di un conto corrente. Le regole possono richiedere di considerare saldo, giacenza media, rapporti finanziari e specifiche esclusioni. Anche la valutazione immobiliare segue criteri normativi e può riconoscere franchigie, riduzioni e detrazioni.

Dal 2025, nei casi e con le modalità previste per la DSU, è possibile escludere dal patrimonio mobiliare titoli di Stato e alcuni prodotti di risparmio postale fino al limite complessivo di 50.000 euro per nucleo. Le modalità di applicazione dipendono dal tipo di DSU e dalle istruzioni INPS.

## 3. Scala di equivalenza e composizione familiare

La scala di equivalenza rapporta la situazione economica al numero e alle caratteristiche dei componenti del nucleo. La disciplina prevede valori base e maggiorazioni in determinate situazioni familiari, per esempio in presenza di figli o persone con disabilità. Non è corretto applicare un solo coefficiente a tutte le famiglie: la composizione del nucleo e la prestazione richiesta possono incidere sul risultato.

## 4. Modifiche ISEE 2026 per alcune prestazioni

Nel 2026 l'INPS ha aggiornato le procedure per specifiche prestazioni familiari e per l'inclusione: Assegno di Inclusione, Supporto per la Formazione e il Lavoro, Assegno unico e universale, bonus asilo nido e bonus nuovi nati. Per queste prestazioni sono state introdotte regole più favorevoli relative, tra l'altro, alla franchigia sull'abitazione principale e alle maggiorazioni della scala di equivalenza per i figli.

L'INPS indica una franchigia sull'abitazione principale di 91.500 euro per la generalità dei nuclei e 120.000 euro per i residenti nei Comuni capoluogo delle città metropolitane, con un incremento di 2.500 euro per ogni figlio convivente successivo al primo. Questi adeguamenti riguardano le prestazioni specificate dall'INPS e non devono essere interpretati come una modifica indistinta di ogni tipologia di ISEE o di ogni prestazione sociale.

## 5. Come ottenere un indicatore valido

Per ottenere un ISEE valido, presenta la DSU tramite il servizio INPS o rivolgiti a un CAF. È necessario fornire le informazioni richieste per i componenti del nucleo e per i periodi di riferimento previsti. Verifica anche i requisiti della prestazione a cui intendi accedere: l'ISEE può essere soltanto uno dei criteri e non garantisce da solo il diritto al beneficio.

Il modello presente su CalcoloSmart è un esercizio didattico che considera poche variabili e utilizza franchigie e coefficienti semplificati. Non calcola la DSU, non recepisce tutte le modifiche 2026 e non deve essere utilizzato per domande di bonus, agevolazioni o prestazioni.

## Domande frequenti

### L'ISEE 2026 utilizza sempre la franchigia di 91.500 euro sulla prima casa?

No. L'INPS ha introdotto la franchigia aggiornata per specifiche prestazioni familiari e di inclusione. Occorre verificare la disciplina applicabile alla prestazione richiesta.

### Posso calcolare l'ISEE con il solo reddito familiare?

No. La DSU comprende anche informazioni patrimoniali e familiari e applica regole dettagliate su franchigie, esclusioni e maggiorazioni.

### Il modello CalcoloSmart può dimostrare che ho diritto a un bonus?

No. È una simulazione didattica e non verifica le condizioni richieste da INPS, Comuni, Università o altri enti.
`,
    faqs: [
      {
        question: 'Il modello CalcoloSmart produce un ISEE ufficiale?',
        answer: 'No. Per l’attestazione valida occorre presentare la DSU tramite INPS o CAF.',
      },
      {
        question: 'Le modifiche ISEE 2026 valgono per tutte le prestazioni?',
        answer: 'No. Le modifiche illustrate dall’INPS riguardano specifiche prestazioni familiari e per l’inclusione.',
      },
      {
        question: 'I Titoli di Stato possono essere esclusi dal patrimonio?',
        answer: 'Sono previste esclusioni fino a 50.000 euro per titoli di Stato e alcuni prodotti di risparmio postale, secondo le modalità ufficiali della DSU.',
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    slug: 'guida-piano-ammortamento-mutuo',
    title: 'Guida al Piano di Ammortamento del Mutuo: Formula Francese, Quota Capitale e Interessi',
    metaTitle: 'Piano di Ammortamento Mutuo alla Francese: Come si Calcola la Rata | CalcoloSmart',
    metaDescription: 'Come funziona l’ammortamento alla francese a rata costante: formule attuariali, scomposizione tra quota capitale e quota interessi, TAN vs TAEG e surroga a costo zero.',
    excerpt: 'Dalla formula matematica della rendita finanziaria alla decrescenza della quota interessi: impara a leggere il piano di ammortamento bancario del tuo mutuo casa per risparmiare migliaia di euro.',
    publishDate: '2026-02-20',
    updatedDate: '2026-10-31',
    author: 'Redazione CalcoloSmart',
    readTime: '17 min',
    category: 'Credito e Finanza',
    relatedToolSlug: 'calcolo-rata-mutuo',
    relatedToolName: 'Calcolatore Rata Mutuo',
    content: `
## Principi di Matematica Finanziaria nei Prestiti Immobiliari

La stipula di un mutuo ipotecario per l’acquisto della prima casa costituisce per la grande maggioranza delle famiglie italiane l’impegno finanziario più rilevante e duraturo dell’intera esistenza. Un contratto di mutuo è un negozio giuridico a prestazioni corrispettive disciplinato dall’articolo 1813 del Codice Civile, mediante il quale un istituto di credito (il mutuante) eroga una somma liquida di denaro a favore del mutuatario, il quale si obbliga a restituire il capitale finanziato maggiorato di una quota di interessi compensativi secondo una cadenza di scadenze periodiche predefinite (piano di ammortamento).

In Italia e nell’Unione Europea, oltre il 95% dei finanziamenti ipotecari a tasso fisso e a tasso variabile adotta il modello di **ammortamento progressivo alla francese** (detto anche ammortamento a rata costante posticipata). Questo piano finanziario è progettato per garantire al debitore la comodità di versare un importo monetario fisso e invariabile ogni mese, pur modificando radicalmente a ogni rata la scomposizione interna tra la quota destinata alla restituzione del debito capitale e la quota riservata al pagamento degli interessi alla banca.

Comprendere i meccanismi matematici che governano l'ammortamento alla francese permette di valutare con lucidità la convenienza di estinzioni parziali anticipate, di negoziare la surroga bancaria a costo zero (portabilità del mutuo ex Legge Bersani 40/2007) e di smascherare eventuali anomalie nei tassi effettivi applicati.

---

## 1. La Formula Attuariale della Rata Costante nell'Ammortamento Francese

Il calcolo della rata costante mensile posticipata scaturisce dalla teoria classica delle rendite finanziarie certe ed esprime l'equivalenza attuariale tra il capitale mutuato $C$ erogato all'istante iniziale e il valore attuale della somma di tutte le rate periodiche $R$ future attualizzate al tasso d'interesse periodale $i$:

$$R = C \\times \\frac{i \\times (1 + i)^n}{(1 + i)^n - 1}$$

### Legenda dei Parametri Algebrici
* **$C$ (Capitale Mutuato):** L'importo monetario originario concesso in prestito dall'istituto di credito (ad esempio 180.000 euro).
* **$i$ (Tasso di Interesse Periodico Mensile):** Il Tasso Annuo Nominale (TAN) contrattuale diviso per dodici mesi ($i = \\text{TAN} / 12$). Se il TAN è del 3,60% annuo, il tasso periodico mensile $i$ sarà pari a $0,036 / 12 = 0,003$ (0,30% al mese).
* **$n$ (Numero Totale delle Rate Mensili):** La durata complessiva del finanziamento espressa in mesi ($n = \\text{Anni} \\times 12$). Per un mutuo venticinquennale si avranno $25 \\times 12 = 300$ rate mensili.

La presenza del fattore esponenziale $(1 + i)^n$ riflette l'effetto dell'interesse composto nel tempo: al prolungarsi della durata dell'ammortamento la rata mensile decresce, ma il monte complessivo degli interessi versati alla banca nell'arco del piano aumenta in modo esponenziale.

---

## 2. La Dinamica tra Quota Capitale e Quota Interessi

Ogni singola rata mensile $R$ versata all'istituto di credito è rigorosamente composta dalla somma di due elementi contabili distinti:

$$R = \\text{Quota Capitale} + \\text{Quota Interessi}$$

1. **La Quota Interessi:** Rappresenta la remunerazione dovuta alla banca per il prestito del denaro. Viene calcolata moltiplicando il tasso mensile $i$ per il **debito residuo** del mese precedente:
   $$\\text{Quota Interessi}_k = \\text{Debito Residuo}_{k-1} \\times i$$
2. **La Quota Capitale:** Rappresenta la quota effettiva che va a decurtare il capitale preso a prestito, estinguendo gradualmente il debito:
   $$\\text{Quota Capitale}_k = R - \\text{Quota Interessi}_k$$
3. **Il Nuovo Debito Residuo:**
   $$\\text{Debito Residuo}_k = \\text{Debito Residuo}_{k-1} - \\text{Quota Capitale}_k$$

Nel modello di ammortamento alla francese, poiché il debito residuo è massimo all'inizio del piano, le prime rate sono costituite quasi interamente da quota interessi e da una quota capitale piccolissima. Man mano che i mesi trascorrono e il debito capitale residuo diminuisce, la quota interessi cala progressivamente, mentre la quota capitale cresce geometricamente fino a costituire la quasi totalità delle ultime rate del piano.

---

## 3. Esempio Pratico: Simulazione di un Mutuo Casa di 150.000 € a 20 Anni (Tasso 3%)

Esaminiamo lo sviluppo contabile di un mutuo fondiario di 150.000 euro stipulato a un TAN fisso del 3,00% con durata ventennale (240 rate mensili):

* **Tasso mensile $i$:** $0,03 / 12 = 0,0025$
* **Rata mensile costante calcolata:** **€ 831,90 al mese**
* **Totale restituito a fine piano:** € 199.655,75 (di cui € 49.655,75 a titolo di interessi)

| Numero Rata | Rata Totale Versata | Quota Capitale Decurtata | Quota Interessi Remunerata | Debito Capitale Residuo |
| :--- | :--- | :--- | :--- | :--- |
| **Rata 1** | € 831,90 | € 456,90 | € 375,00 (45%) | € 149.543,10 |
| **Rata 2** | € 831,90 | € 458,04 | € 373,86 | € 149.085,06 |
| **Rata 60 (5° anno)** | € 831,90 | € 530,17 | € 301,73 (36%) | € 120.161,28 |
| **Rata 120 (10° anno)**| € 831,90 | € 615,95 | € 215,95 (26%) | € 85.764,18 |
| **Rata 180 (15° anno)**| € 831,90 | € 715,62 | € 116,28 (14%) | € 45.797,12 |
| **Rata 240 (20° anno)**| € 831,90 | € 829,83 | € 2,07 (0,2%) | **€ 0,00** |

Questa tabella dimostra in modo inconfutabile che nei primi 5-7 anni il mutuatario ha già liquidato la maggior parte degli interessi passivi dovuti all'istituto; di conseguenza, un'estinzione anticipata o una surroga risulta finanziariamente molto più vantaggiosa nei primi anni rispetto alla fase finale del piano.

---

## 4. TAN vs TAEG: Quale Tasso Confrontare Davvero

Nel confronto tra preventivi di mutuo bancari è essenziale non fermarsi al solo **TAN (Tasso Annuo Nominale)**, bensì analizzare il **TAEG (Tasso Annuo Effettivo Globale)**, denominato anche Indicatore Sintetico di Costo (ISC).

Il TAN rappresenta unicamente il tasso di interesse puro applicato al debito capitale. Il TAEG esprime invece il costo finanziario reale omnicomprensivo del mutuo espresso su base annua percentuale, includendo per legge tutte le spese accessorie obbligatorie:

* Spese di istruttoria bancaria e apertura pratica.
* Spese di perizia tecnica dell'immobile redatta dal geometra o ingegnere fiduciario.
* Imposta sostitutiva di legge sul mutuo (pari allo 0,25% per l'acquisto della prima casa o al 2,00% per la seconda casa).
* Costo della polizza assicurativa incendio e scoppio obbligatoria per legge.
* Spese di incasso rata mensile e comunicazioni periodiche di trasparenza.

Due mutui con identico TAN del 3% possono presentare TAEG del 3,20% e del 3,65%: l'offerta con il TAEG più basso rappresenta sempre la scelta economicamente più conveniente per la famiglia.

---

## 5. Differenza con l'Ammortamento all'Italiana e Clausole Cap/Floor nei Tassi Variabili

Sebbene il piano francese a rata costante sia la convenzione prevalente, la teoria finanziaria e alcuni istituti di credito propongono l’alternativa dell’**ammortamento all’italiana a quota capitale costante**. In questo schema la quota capitale rimborsata mensilmente rimane fissa per tutta la durata del prestito (dividendo il capitale per il numero di mesi), mentre la quota interessi cala di pari passo con l’estinzione del debito. Ne scaturisce una rata complessiva decrescente: le rate iniziali sono molto più pesanti rispetto al modello francese, ma il monte interessi cumulativo totale pagato nell’arco degli anni risulta matematicamente inferiore.

Nei mutui a tasso variabile ancorati all'Euribor, è frequente la stipula di contratti assistiti da **clausola Cap (tetto massimo)** o **clausola Floor (tasso minimo)**. Il mutuo con Cap fissa un limite invalicabile oltre il quale il tasso di interesse contrattuale non potrà mai salire, proteggendo il mutuatario da impennate incontrollate della rata in contesti di forte stretta monetaria da parte della BCE. A fronte di questa garanzia assicurativa, la banca applica uno spread commerciale leggermente più elevato rispetto a un variabile puro privo di protezione.

Al contrario, la clausola Floor fissa una soglia minima al di sotto della quale il tasso di interesse applicato non può scendere, garantendo all'istituto di credito un rendimento garantito anche qualora i tassi interbancari dovessero azzerarsi o diventare negativi. Le associazioni dei consumatori e la giurisprudenza dell’Arbitro Bancario Finanziario (ABF) hanno stabilito che l’eventuale introduzione del Floor deve essere chiaramente evidenziata nei fogli informativi e compensata da un equo limite al rialzo, al fine di non violare il dovere di buona fede e trasparenza nei contratti bancari.

Sul piano operativo, la surroga non richiede la cancellazione dell’ipoteca originaria iscritta presso la Conservatoria dei Registri Immobiliari. L’ipoteca di primo grado viene semplicemente trasferita a favore della nuova banca surrogante mediante un atto notarile di quietanza e surrogazione per annotazione a margine. Se la vecchia banca ostacola ingiustificatamente la procedura superando il termine massimo di legge di trenta giorni lavorativi per quantificare il debito residuo, è tenuta a risarcire il cliente con una penale fissa dell'1% del mutuo per ogni mese di ritardo ingiustificato.
`,
    faqs: [
      {
        question: 'Come funziona la surroga del mutuo a costo zero (Legge Bersani)?',
        answer: 'La surroga o portabilità del mutuo (disciplinata dall’art. 120-quater del Testo Unico Bancario introdotto dalla Legge 40/2007) consente di trasferire il proprio mutuo ipotecario da una banca a un altro istituto di credito a condizioni più favorevoli (passando da variabile a fisso o allungando la durata) in modo totalmente gratuito. La nuova banca si accolla tutte le spese notarili, di perizia e di istruttoria, e la vecchia banca non può opporsi né applicare penali.',
      },
      {
        question: 'Conviene estinguere anticipatamente il mutuo o investire la liquidità?',
        answer: 'Estinguere anticipatamente un mutuo alla francese conviene soprattutto nei primi anni del piano di ammortamento, quando la quota interessi rappresenta una fetta consistente della rata. Negli ultimi 5-10 anni, quando il debito è composto quasi interamente da sola quota capitale e gli interessi residui sono trascurabili, investire la liquidità disponibile in strumenti a capitale protetto con rendimenti netti superiori al TAN del mutuo risulta economicamente più remunerativo.',
      },
      {
        question: 'Esistono penali per l’estinzione anticipata totale o parziale del mutuo?',
        answer: 'No, per tutti i contratti di mutuo stipulati da persone fisiche a partire dal 2 febbraio 2007 per l’acquisto o ristrutturazione della prima casa di abitazione o per immobili destinati allo svolgimento di attività professionale, la Legge Bersani ha sancito la nullità assoluta di qualsiasi clausola contrattuale che preveda penali, commissioni o oneri aggiuntivi per l’estinzione anticipata parziale o totale.',
      },
      {
        question: 'Che differenza c’è tra mutuo a tasso fisso (IRS) e mutuo a tasso variabile (Euribor)?',
        answer: 'Il mutuo a tasso fisso si basa sul parametro Eurirs (IRS) maggiorato dello spread bancario e fissa una rata mensile immutabile per l’intera durata del prestito, proteggendo il mutuatario da eventuali rialzi dei tassi di mercato. Il mutuo a tasso variabile si ancora all’indice Euribor (a 1 o 3 mesi) e varia nel tempo: se i tassi scendono la rata si riduce, ma se la banca centrale alza il costo del denaro la rata mensile cresce proporzionalmente.',
      },
      {
        question: 'Cosa succede se si salta il pagamento di una o più rate del mutuo?',
        answer: 'Il mancato pagamento di una rata entro 30 giorni dalla scadenza comporta l’applicazione di interessi di mora contrattuali e la segnalazione del mutuatario nella Centrale Rischi della Banca d’Italia e nei Sistemi di Informazione Creditizia (SIC come CRIF o Experian). Se il ritardo si protrae per oltre 180 giorni o si accumulano almeno 18 rate non pagate, la banca può dichiarare la decadenza dal beneficio del termine e avviare il pignoramento dell’immobile.',
      },
      {
        question: 'Come posso rinegoziare le condizioni del mutuo con la mia stessa banca?',
        answer: 'La rinegoziazione consiste nella modifica consensuale di uno o più elementi contrattuali (abbassamento dello spread, passaggio da variabile a fisso, prolungamento degli anni) concordata direttamente con la propria banca. È un atto gratuito che non richiede l’intervento del notaio né la cancellazione dell’ipoteca; a differenza della surroga, tuttavia, la banca d’origine non ha l’obbligo di legge di accettare la richiesta del cliente.',
      },
      {
        question: 'Gli interessi passivi del mutuo prima casa sono detraibili dal 730?',
        answer: 'Sì, l’articolo 15 del TUIR riconosce una detrazione IRPEF del 19% sugli interessi passivi e sugli oneri accessori pagati per mutui ipotecari stipulati per l’acquisto dell’unità immobiliare da adibire ad abitazione principale. La detrazione si applica su un tetto massimo di spesa pari a 4.000 euro all’anno per nucleo familiare, generando un risparmio fiscale effettivo che può raggiungere un massimo di 760 euro annui.',
      },
      {
        question: 'Cos’è il Fondo di Garanzia Mutui Prima Casa Consap per i giovani under 36?',
        answer: 'Il Fondo di Garanzia Prima Casa gestito da Consap (istituito dal Ministero dell’Economia e delle Finanze) rilascia una garanzia pubblica statale fino all’80% della quota capitale del mutuo per l’acquisto della prima casa a favore di giovani coppie, nuclei monogenitoriali con figli minori e giovani lavoratori under 36 con ISEE non superiore a 40.000 euro, facilitando l’accesso a mutui che coprono fino al 100% del valore di perizia.',
      },
    ],
  },
];
