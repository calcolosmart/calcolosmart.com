/**
 * CalcoloSmart.com - Articoli Blog Monografici Approfonditi (Parte 2: Articoli 5-8)
 * Guide editoriali per gli strumenti fiscali, lavorativi e finanziari.
 */

import { Article } from './articles-types';

export const ARTICLES_PART2: Article[] = [
  // -------------------------------------------------------------------------
  // ARTICOLO 5: GUIDA AL CALCOLO DEL TFR E DELLA LIQUIDAZIONE
  // -------------------------------------------------------------------------
  {
    slug: 'guida-calcolo-tfr-liquidazione',
    title: 'TFR: Accantonamento, Rivalutazione, Tassazione Separata e Anticipazione',
    metaTitle: 'TFR: Come Funziona Accantonamento, Rivalutazione e Tassazione',
    metaDescription: 'Guida informativa al TFR: quota annua, rivalutazione prevista dall’art. 2120 c.c., imposta sostitutiva sulla rivalutazione e tassazione separata.',
    excerpt: 'Comprendi come si forma il TFR, come viene rivalutato e quali informazioni servono per stimare la tassazione finale.',
    publishDate: '2026-02-05',
    updatedDate: '2026-12-17',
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

## Fonti ufficiali

- [INPS](https://www.inps.it/) — TFR, fondo di garanzia e rivalutazione.
- Art. 2120 del Codice civile per accantonamento e rivalutazione del trattamento di fine rapporto.
- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — tassazione separata del TFR.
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
    metaTitle: 'Da RAL a Netto 2026: Come Stimare lo Stipendio Netto',
    metaDescription: 'Guida aggiornata al calcolo indicativo dello stipendio netto nel 2026: aliquote IRPEF 23%, 33% e 43%, contributi, detrazioni e addizionali locali.',
    excerpt: 'Scopri come passare dalla RAL al netto mensile, quali aliquote IRPEF si applicano nel 2026 e perché il risultato dipende anche da contributi, detrazioni e addizionali.',
    publishDate: '2026-02-10',
    updatedDate: '2026-12-17',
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

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — scaglioni IRPEF 2026, detrazioni per lavoro dipendente e trattamento integrativo.
- [INPS](https://www.inps.it/) — aliquote contributive a carico del lavoratore.
- Legge 30 dicembre 2025, n. 199 (legge di Bilancio 2026) per la riduzione della seconda aliquota IRPEF al 33%.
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
    metaTitle: 'ISEE 2026: DSU, Redditi, Patrimonio e Regole INPS',
    metaDescription: 'Guida informativa all’ISEE: indicatore reddituale, patrimonio, scala di equivalenza, DSU e modifiche 2026 per alcune prestazioni INPS.',
    excerpt: 'Comprendi la struttura dell’ISEE, i dati richiesti dalla DSU e perché nel 2026 alcune prestazioni applicano criteri aggiornati specifici.',
    publishDate: '2026-02-20',
    updatedDate: '2026-12-17',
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

**ISE = ISR + 0,20 × ISP**

L'ISE viene poi rapportato al parametro della scala di equivalenza previsto per la composizione del nucleo:

**ISEE = ISE / Scala di equivalenza**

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

## Fonti ufficiali

- [INPS](https://www.inps.it/) — ISEE, DSU e prestazioni collegate: è l’unica fonte per un indicatore valido.
- CAF e patronati per assistenza gratuita nella presentazione della DSU.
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
    title: 'Piano di Ammortamento Mutuo: Rata Francese, TAN, TAEG e Costi',
    metaTitle: 'Piano di Ammortamento del Mutuo: Formula e Costi da Confrontare',
    metaDescription: 'Guida al piano di ammortamento alla francese, alla differenza tra TAN e TAEG e ai costi che incidono sul finanziamento. Esempi matematici e limiti della simulazione.',
    excerpt: 'Scopri come è composta la rata del mutuo, come si calcola un piano alla francese e quali costi verificare prima di confrontare due offerte.',
    publishDate: '2026-02-20',
    updatedDate: '2026-12-17',
    author: 'Redazione CalcoloSmart',
    readTime: '9 min',
    category: 'Credito e Finanza',
    relatedToolSlug: 'calcolo-rata-mutuo',
    relatedToolName: 'Calcolo rata mutuo indicativo',
    content: `
## Che cos'è un piano di ammortamento

Il piano di ammortamento descrive come viene rimborsato un finanziamento nel tempo. Per ogni rata indica la quota capitale che riduce il debito e la quota interessi che remunera il capitale utilizzato. Le condizioni effettive dipendono dal contratto, dal tasso, dalla durata, dalla frequenza dei pagamenti e dagli eventuali costi.

L'ammortamento alla francese è uno schema a rata costante in presenza di tasso fisso e condizioni invariate. Nei contratti a tasso variabile, invece, il tasso può essere aggiornato e la rata o la durata possono variare secondo le clausole contrattuali.

## 1. Formula della rata alla francese

Per una rata mensile posticipata, con tasso mensile costante e senza costi aggiuntivi, la formula matematica è:

R = C × [ i × (1 + i)^n ] / [ (1 + i)^n - 1 ]

Dove:
- C è il capitale finanziato;
- i è il tasso periodale mensile utilizzato nel modello;
- n è il numero complessivo delle rate mensili;
- R è la rata costante calcolata dal modello.

Per una simulazione didattica il tasso mensile si può approssimare dividendo il TAN annuo per dodici. Il conteggio del finanziamento reale può dipendere dalle convenzioni di calcolo, dalle date e dalle condizioni riportate nel contratto.

## 2. Come cambiano quota capitale e quota interessi

La rata comprende due componenti:

Quota interessi = debito residuo precedente × tasso periodale

Quota capitale = rata - quota interessi

Il nuovo debito residuo è il precedente debito meno la quota capitale rimborsata. All'inizio del piano il debito residuo è più elevato, quindi la quota interessi tende a essere maggiore. Con il passare delle rate il debito diminuisce e la quota capitale tende ad aumentare.

La composizione delle rate non significa che una banca applichi interessi anticipati o che le prime rate siano prive di rimborso del capitale: ogni rata riduce il debito secondo il piano concordato.

## 3. Esempio matematico

Si ipotizzi un capitale di 150.000 euro, un TAN fisso del 3,00% annuo, una durata di venti anni e 240 rate mensili. Assumendo un tasso mensile pari a 0,03 / 12 e nessun costo accessorio, la rata teorica è di circa 832 euro.

La cifra è un esempio matematico arrotondato. Non rappresenta un'offerta di finanziamento e non comprende spese di istruttoria, perizia, assicurazione, imposte, notaio o condizioni specifiche della banca.

## 4. TAN e TAEG: due indicatori diversi

Il TAN indica il tasso nominale applicato al capitale e non comprende da solo tutti i costi del finanziamento. Il TAEG esprime il costo totale del credito secondo le regole previste e include, nei limiti e con le modalità stabilite dalla disciplina, gli interessi e le spese obbligatorie connesse al contratto.

Tra i costi da esaminare in un'offerta possono esserci:
- istruttoria e perizia;
- spese di incasso rata e comunicazioni;
- imposte e oneri collegati al finanziamento;
- polizze richieste dal contratto o dalla banca;
- altri costi obbligatori connessi all'erogazione.

Il TAEG è uno strumento utile per confrontare offerte con caratteristiche e condizioni comparabili. Non sostituisce la lettura del contratto: verifica anche importo finanziato, durata, tipo di tasso, servizi inclusi, condizioni assicurative e spese che possono dipendere da scelte personali.

## 5. Tasso fisso e tasso variabile

Con un tasso fisso, il tasso contrattuale resta invariato per la durata prevista e, in assenza di altre variazioni, la rata del piano rimane costante. Con un tasso variabile, il tasso viene aggiornato secondo il parametro e la periodicità indicati nel contratto; di conseguenza la rata o la durata possono variare secondo il meccanismo concordato.

Alcuni contratti possono includere un cap, cioè un limite massimo al tasso, o un floor, cioè un limite minimo. Queste clausole modificano il modo in cui il tasso viene aggiornato e devono essere lette insieme allo spread, al parametro di riferimento e alle altre condizioni contrattuali. Non è corretto presumere che ogni variabile abbia le stesse protezioni o gli stessi costi.

## 6. Surroga e rimborso anticipato

La surroga o portabilità consente, in presenza dei requisiti di legge, di trasferire il finanziamento a un altro intermediario mantenendo la garanzia ipotecaria e cambiando le condizioni contrattuali. La banca destinataria valuta la nuova richiesta e può proporre condizioni diverse; il cliente deve confrontare il costo complessivo e i requisiti della nuova offerta.

L'estinzione anticipata riduce il debito residuo e gli interessi futuri secondo il piano. La convenienza concreta dipende dagli interessi che restano da pagare, dalle condizioni del contratto, dagli eventuali oneri ammessi dalla legge e dall'uso alternativo che si potrebbe fare della liquidità. Non è una scelta automaticamente più conveniente in ogni situazione.

## 7. Limiti del calcolatore CalcoloSmart

Il simulatore calcola la rata di un mutuo a tasso fisso con ammortamento alla francese a partire da prezzo dell'immobile, anticipo, tasso e durata. Mostra anche una sintesi delle quote capitale e interessi. Non calcola il TAEG, non seleziona offerte bancarie, non valuta il merito creditizio e non include tutte le spese e le imposte di un finanziamento reale.

Usa il risultato per confrontare scenari matematici e controlla sempre un preventivo personalizzato, il foglio informativo e il contratto prima di assumere impegni.

## Domande frequenti

### La rata alla francese resta sempre uguale?

Con un tasso fisso e condizioni invariate la rata calcolata è costante. Con un tasso variabile gli aggiornamenti previsti dal contratto possono modificare la rata o la durata.

### Il TAN è sufficiente per confrontare due mutui?

No. Il TAN riguarda il tasso nominale; il TAEG considera anche i costi obbligatori inclusi secondo la disciplina. È comunque necessario confrontare offerte con durata, importo, servizi e condizioni comparabili.

### Il simulatore calcola il costo totale effettivo del mutuo?

No. Calcola rata e interessi del modello matematico e non determina il TAEG né comprende tutti i costi accessori.

### La surroga è sempre gratuita per il cliente?

La disciplina della portabilità prevede specifiche tutele e l'assenza di costi e commissioni a carico del cliente per l'operazione di surroga, ma le condizioni della nuova offerta e gli eventuali servizi accessori vanno comunque letti e confrontati.

## Fonti ufficiali

- [Banca d’Italia](https://www.bancaditalia.it/) — guide su mutui, TAN e TAEG per i consumatori.
- [Banca Centrale Europea](https://www.ecb.europa.eu/) — tassi di riferimento che influenzano i mutui a tasso variabile.
`,
    faqs: [
      {
        question: 'Qual è la differenza tra TAN e TAEG?',
        answer: 'Il TAN esprime il tasso nominale d’interesse; il TAEG rappresenta il costo complessivo del credito includendo gli oneri previsti dalle regole applicabili.',
      },
      {
        question: 'Il simulatore calcola il TAEG del mutuo?',
        answer: 'No. Calcola una rata teorica con ammortamento alla francese e non include istruttoria, perizia, polizze, imposte o altri costi.',
      },
      {
        question: 'Con un mutuo a tasso variabile la rata resta costante?',
        answer: 'Non necessariamente. Gli aggiornamenti del tasso previsti dal contratto possono cambiare la rata o la durata.',
      },
    ],
  },
];
