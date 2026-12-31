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
    title: 'Da RAL a Netto nel 2027: Scaglioni IRPEF, Contributi e Detrazioni',
    metaTitle: 'Da RAL a Netto 2027: Come Stimare lo Stipendio Netto',
    metaDescription: 'Guida al calcolo indicativo dello stipendio netto nel 2027: IRPEF 23%, 33% fino a 55.000 euro e 43% (L. 242/2026), contributi, detrazioni e addizionali.',
    excerpt: 'Scopri come passare dalla RAL al netto mensile, quali aliquote IRPEF si applicano nel 2027 e perché il risultato dipende anche da contributi, detrazioni e addizionali.',
    publishDate: '2026-02-10',
    updatedDate: '2026-12-31',
    author: 'Redazione CalcoloSmart',
    readTime: '10 min',
    category: 'Lavoro e Stipendi',
    relatedToolSlug: 'calcolo-stipendio-netto',
    relatedToolName: 'Simulatore indicativo stipendio netto',
    content: `
## Che cosa rappresenta la RAL

La Retribuzione Annua Lorda (RAL) è la retribuzione lorda annua prevista dal rapporto di lavoro. Può comprendere paga base, contingenza, scatti, superminimi e mensilità aggiuntive previste dal contratto. Non coincide con il costo complessivo sostenuto dal datore di lavoro e non coincide con la somma netta accreditata al dipendente.

Per arrivare dal lordo al netto occorre considerare almeno i contributi previdenziali a carico del lavoratore, l'IRPEF, le detrazioni applicabili e le addizionali regionale e comunale. La situazione concreta può includere anche premi, straordinari, rimborsi, conguagli, crediti e regimi fiscali particolari.

## 1. Gli scaglioni IRPEF applicabili nel 2027

Per il solo periodo d'imposta 2027 la L. 242/2026, art. 1, comma 29, allunga il secondo scaglione:

- 23% sulla parte di reddito imponibile fino a 28.000 euro;
- 33% sulla parte superiore a 28.000 euro e fino a 55.000 euro;
- 43% sulla parte superiore a 55.000 euro.

Nel 2026 il 33% finiva a 50.000 euro: sotto i 50.000 euro di imponibile non cambia nulla, il risparmio massimo è 500 euro l'anno da 55.000 euro in su. Esempio: imponibile 52.500 euro → imposta lorda 14.525 euro nel 2027 contro 14.775 euro nel 2026; imponibile 60.000 euro → 17.500 euro contro 18.000 euro.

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

Il simulatore CalcoloSmart usa aliquote IRPEF 2027, un'ipotesi contributiva standard, una formula semplificata per la detrazione e le percentuali di addizionali inserite dall'utente. Non acquisisce il CCNL, i dati contributivi ufficiali, il reddito complessivo, i giorni effettivi lavorati o tutte le detrazioni e i crediti individuali.

Per questo motivo il risultato serve a confrontare scenari e a comprendere le principali voci. Non è una busta paga, un preventivo del datore di lavoro o una consulenza fiscale. Prima di assumere decisioni economiche confronta i dati con il contratto, il cedolino e le fonti ufficiali.

## Domande frequenti

### Le aliquote IRPEF 2027 sono 23%, 33% e 43%?

Sì. Nel 2027 il 23% si applica fino a 28.000 euro, il 33% sulla quota tra 28.000 e 55.000 euro e il 43% sulla quota oltre 55.000 euro (L. 242/2026, comma 29, solo per il 2027). Nel 2026 il 33% finiva a 50.000 euro.

### La RAL è il reddito su cui si applica direttamente l'IRPEF?

Non necessariamente. Prima di applicare l'IRPEF occorre determinare il reddito imponibile fiscale, tenendo conto dei contributi previdenziali deducibili e delle altre regole pertinenti.

### Il risultato del simulatore è il netto garantito?

No. Il risultato è indicativo e non comprende tutti i fattori che incidono sul cedolino reale, come contribuzione specifica, detrazioni individuali, premi, conguagli e addizionali effettive.

## Fonti ufficiali

- [Agenzia delle Entrate](https://www.agenziaentrate.gov.it/) — scaglioni IRPEF, detrazioni per lavoro dipendente e trattamento integrativo.
- [INPS](https://www.inps.it/) — aliquote contributive a carico del lavoratore.
- Legge 30 dicembre 2025, n. 199 per la seconda aliquota al 33%; L. 242/2026, comma 29, per l'allungamento del secondo scaglione a 55.000 euro nel solo 2027.
`,
    faqs: [
      {
        question: 'Quali aliquote IRPEF si applicano nel 2027?',
        answer: '23% fino a 28.000 euro, 33% sulla quota tra 28.000 e 55.000 euro e 43% sulla quota oltre 55.000 euro, per il solo 2027 (L. 242/2026, comma 29). Nel 2026 il 33% finiva a 50.000 euro.',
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
    title: 'ISEE 2026 e DSU 2027: Ordinario, Prestazioni Familiari, Franchigie e Documenti',
    metaTitle: 'ISEE 2026: Ordinario e Prestazioni Familiari, DSU 2027',
    metaDescription: 'Guida ISEE 2026: doppio valore ordinario e prestazioni familiari, franchigia casa 91.500 €, scala di equivalenza, scadenza 31 dicembre e documenti DSU 2027.',
    excerpt: 'Dal 2026 l’ISEE è doppio: ordinario e per prestazioni familiari. Franchigie, scala, esempio calcolato e checklist documenti per la DSU 2027.',
    publishDate: '2026-02-20',
    updatedDate: '2026-12-21',
    author: 'Redazione CalcoloSmart',
    readTime: '10 min',
    category: 'Welfare e Famiglia',
    relatedToolSlug: 'calcolo-isee',
    relatedToolName: 'Calcolo ISEE ordinario e prestazioni familiari',
    content: `
## Che cos'è l'ISEE e perché dal 2026 è doppio

L'Indicatore della Situazione Economica Equivalente (ISEE) valuta la situazione economica di un nucleo familiare per l'accesso a prestazioni sociali agevolate, sulla base della Dichiarazione Sostitutiva Unica (DSU) e delle regole del D.P.C.M. 159/2013.

Dal 1° gennaio 2026 l'INPS calcola **due valori**. L'**ISEE ordinario** vale per la generalità delle prestazioni. L'**ISEE per specifiche prestazioni familiari e per l'inclusione**, introdotto dalla legge 30 dicembre 2025, n. 199 (art. 1, comma 208) e chiarito dall'INPS con il messaggio n. 102 del 12 gennaio 2026, vale **solo** per Assegno di Inclusione (ADI), Supporto per la Formazione e il Lavoro (SFL), Assegno unico e universale, bonus asilo nido e bonus nuovi nati. Per queste cinque prestazioni la franchigia sulla casa è più alta e le maggiorazioni per i figli sono rafforzate, quindi il secondo valore è uguale o più basso dell'ordinario.

Puoi stimare entrambi con il [simulatore ISEE](/calcolo-isee/), ricordando che non sostituisce l'attestazione rilasciata dopo la DSU. Con il valore per prestazioni familiari puoi poi stimare l'importo mensile con il [calcolatore assegno unico](/calcolo-assegno-unico/) leggere le scadenze nella [guida assegno unico 2027](/blog/assegno-unico-2027-importi-e-rinnovo-isee/) stimare il rimborso della retta con il [calcolatore bonus asilo nido](/calcolo-bonus-asilo-nido/) e verificare i 1.000 euro e la scadenza dei 120 giorni con il [calcolatore bonus nuovi nati](/calcolo-bonus-nuovi-nati/). Per i genitori dipendenti ci sono l’[indennità maternità e paternità](/calcolo-indennita-maternita-paternita/) (5 mesi all’80%, 10 giorni al 100%) e il [calcolo congedo parentale](/calcolo-congedo-parentale/): 3 mesi all’80% oggi, 4/5/6 nella L. 242/2026 2027 per chi finisce la maternità dopo il 31 dicembre 2026. Diverso è il [bonus mamme lavoratrici](/calcolo-bonus-mamme/), che non usa l'ISEE ma il reddito da lavoro della madre (60 euro al mese nel 2026, domanda entro il 31 dicembre 2026): le regole sono nella [guida bonus mamme 2026–2027](/blog/bonus-mamme-2026-2027-importi-e-domanda/).

## 1. La formula

**ISE = ISR + 0,20 × ISP**

**ISEE = ISE / Scala di equivalenza**

L'ISR è l'indicatore della situazione reddituale: la somma dei redditi del nucleo di riferimento, con deduzioni e franchigie previste. L'ISP è l'indicatore della situazione patrimoniale: patrimonio mobiliare e immobiliare rilevanti dopo franchigie ed esclusioni. Nel calcolo entra solo il 20% dell'ISP, ma i patrimoni elevati pesano comunque in modo significativo.

## 2. Franchigie a confronto

| Voce | ISEE ordinario | ISEE prestazioni familiari |
| --- | --- | --- |
| Casa di abitazione (valore IMU meno mutuo) | Non rileva fino a 52.500 €, +2.500 € per figlio oltre il secondo; oltre, conta per due terzi dell'eccedenza | Non rileva fino a 91.500 € (120.000 € nei capoluoghi di Città metropolitana), +2.500 € per figlio oltre il primo; oltre, conta per due terzi |
| Patrimonio mobiliare | Franchigia 6.000 € + 2.000 € per componente oltre il primo (max 10.000 €) + 1.000 € per figlio oltre il secondo | Uguale |
| Titoli di Stato e prodotti postali | Esclusi fino a 50.000 € per nucleo | Uguale |
| Canone di locazione | Dedotto dai redditi fino a 7.000 €, +500 € per figlio oltre il secondo; alternativo alla casa di proprietà | Uguale |

I 15 Comuni capoluogo di Città metropolitana con franchigia casa di 120.000 euro sono Bari, Bologna, Cagliari, Catania, Firenze, Genova, Messina, Milano, Napoli, Palermo, Reggio Calabria, Roma, Sassari, Torino e Venezia.

## 3. Scala di equivalenza e maggiorazioni figli

| Componenti | Scala base |
| --- | --- |
| 1 | 1,00 |
| 2 | 1,57 |
| 3 | 2,04 |
| 4 | 2,46 |
| 5 | 2,85 |
| Ogni componente in più | +0,35 |

| Figli conviventi | Maggiorazione ordinaria | Maggiorazione prestazioni familiari |
| --- | --- | --- |
| 2 | 0 | +0,10 |
| 3 | +0,20 | +0,25 |
| 4 | +0,35 | +0,40 |
| 5 o più | +0,50 | +0,55 |

Si aggiungono 0,50 per ogni componente con disabilità medio-grave o non autosufficiente. Esistono anche maggiorazioni per figli minorenni in nuclei con entrambi i genitori lavoratori o monoparentali (Allegato 1 al D.P.C.M. 159/2013, lettere b e c), che il simulatore CalcoloSmart non applica.

## 4. Esempio calcolato: nucleo di 4, due figli

Redditi DSU 30.000 euro, patrimonio mobiliare 15.000 euro, casa valore IMU 150.000 euro con mutuo residuo 40.000 euro.

- Casa netta: 150.000 − 40.000 = 110.000 euro. Mobiliare netto: 15.000 − 10.000 di franchigia = 5.000 euro.
- **Ordinario:** casa rilevante (110.000 − 52.500) × 2/3 = 38.333,33 euro; ISP 43.333,33; ISE 30.000 + 8.666,67 = 38.666,67; scala 2,46; **ISEE 15.718,16 euro**.
- **Prestazioni familiari:** franchigia casa 91.500 + 2.500 = 94.000 euro; casa rilevante (110.000 − 94.000) × 2/3 = 10.666,67 euro; ISP 15.666,67; ISE 33.133,33; scala 2,46 + 0,10 = 2,56; **ISEE 12.942,71 euro**.

La differenza, quasi 2.800 euro, nasce solo da franchigia casa e maggiorazione figli: è il motivo per cui Assegno unico e bonus possono risultare più favorevoli di quanto suggerisca l'ISEE ordinario.

## 5. Scadenza 31 dicembre e DSU 2027: documenti

Ogni attestazione ISEE scade il **31 dicembre** dell'anno di presentazione. Dal 1° gennaio 2027 serve una nuova DSU con **redditi 2025** e **patrimoni al 31 dicembre 2025**. Checklist dei dati da preparare per tutti i componenti:

- documento d'identità e codice fiscale di ciascun componente, stato di famiglia e residenza;
- redditi 2025: CU, dichiarazione dei redditi, trattamenti assistenziali e previdenziali, assegni percepiti o corrisposti;
- saldi al 31/12/2025 e giacenze medie 2025 di conti correnti, libretti, depositi, carte con IBAN, titoli e investimenti, inclusi titoli di Stato e prodotti postali;
- immobili: visure e rendite catastali, valore IMU, mutui residui al 31/12/2025 per l'acquisto;
- contratto di locazione registrato e canone annuo, se il nucleo è in affitto;
- targhe di autoveicoli, motoveicoli e imbarcazioni intestati ai componenti;
- certificazioni di disabilità o non autosufficienza, se presenti;
- per studenti universitari e prestazioni socio-sanitarie, i dati del nucleo speciale richiesto.

Omissioni e difformità su giacenze e patrimoni sono la causa più frequente di attestazioni contestate: la DSU precompilata INPS riduce gli errori perché recupera molti dati già noti all'amministrazione.

## 6. Come ottenere un indicatore valido

Presenta la DSU tramite il servizio INPS o un CAF e verifica i requisiti specifici della prestazione: l'ISEE può essere solo uno dei criteri e non garantisce da solo il diritto al beneficio. Il simulatore CalcoloSmart applica formula, franchigie e maggiorazioni principali, ma non la composizione completa dell'ISR, i nuclei speciali, l'ISEE corrente né i requisiti delle singole prestazioni.

## Domande frequenti

### La franchigia di 91.500 euro vale per tutte le prestazioni?

No. Vale solo per ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati. Per le altre prestazioni l'ISEE ordinario mantiene la franchigia casa di 52.500 euro.

### Posso calcolare l'ISEE con il solo reddito familiare?

No. Contano anche patrimonio mobiliare e immobiliare, franchigie, esclusioni e scala di equivalenza: due famiglie con lo stesso reddito possono avere ISEE molto diversi.

### Quando devo rifare la DSU?

L'attestazione scade il 31 dicembre. Dal 1° gennaio 2027 serve una nuova DSU con redditi 2025 e patrimoni al 31 dicembre 2025.

### Il simulatore CalcoloSmart dimostra che ho diritto a un bonus?

No. È una simulazione non ufficiale: per l'attestazione valida e i requisiti servono DSU INPS o CAF ed ente erogatore.

## Fonti ufficiali

- [INPS, messaggio n. 102 del 12 gennaio 2026](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa/dettaglio.circolari-e-messaggi.2026.01.messaggio-numero-102-del-12-01-2026_15133.html) — ISEE per specifiche prestazioni familiari e per l'inclusione, L. 199/2025 art. 1 comma 208.
- [D.P.C.M. 159/2013 su Normattiva](https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.consiglio:decreto:2013;159~art4) — regolamento ISEE, franchigie e scala di equivalenza.
- [INPS](https://www.inps.it/) — DSU precompilata, attestazione e prestazioni collegate: unica fonte per un indicatore valido.
`,
    faqs: [
      {
        question: 'Il simulatore CalcoloSmart produce un ISEE ufficiale?',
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
