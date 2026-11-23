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
    title: 'Guida al Calcolo del TFR: Formule di Rivalutazione ISTAT, Tassazione Separata e Anticipo',
    metaTitle: 'Come Calcolare il TFR Netto e Lordo: Guida, Rivalutazione ISTAT e Tasse | CalcoloSmart',
    metaDescription: 'Guida definitiva al calcolo del Trattamento di Fine Rapporto (TFR): formula dell’art. 2120 c.c., indice ISTAT FOI, tassazione separata IRPEF e regole per richiedere l’anticipo del 70%.',
    excerpt: 'Dalla quota annua divisa per 13,5 al coefficiente fisso dell’1,5% maggiorato dell’inflazione: impara a quantificare la liquidazione di fine rapporto sia lorda che netta con tabelle ed esempi pratici.',
    publishDate: '2026-02-05',
    updatedDate: '2026-10-28',
    author: 'Redazione CalcoloSmart',
    readTime: '16 min',
    category: 'Lavoro e Pensioni',
    relatedToolSlug: 'calcolo-tfr',
    relatedToolName: 'Calcolatore TFR Netto',
    content: `
## Inquadramento Giuridico del Trattamento di Fine Rapporto in Italia

Il Trattamento di Fine Rapporto (TFR), storicamente noto nella tradizione lavoristica italiana con il termine di 'liquidazione' o 'buonuscita', costituisce una quota di retribuzione a corresponsione differita disciplinata in modo organico dall’articolo 2120 del Codice Civile (modificato radicalmente dalla Legge 29 maggio 1982, n. 297). Si tratta di un peculiare istituto previdenziale e contrattuale del diritto del lavoro italiano, concepito per garantire al lavoratore subordinato una dote economica protettiva al momento della cessazione definitiva del vincolo occupazionale, per dimissioni volontarie, licenziamento per giusta causa o raggiungimento dell’età pensionabile.

Durante l’intera vigenza del rapporto di lavoro, il datore di lavoro è tenuto per legge ad accantonare mensilmente una porzione della retribuzione corrisposta al dipendente. Tali somme non restano congelate al loro valore nominale originario, ma vengono rivalutate al 31 dicembre di ogni anno solare per preservarne il potere di acquisto reale contro l'erosione provocata dall’inflazione e dall’aumento del costo della vita.

A decorrere dalla riforma introdotta dal Decreto Legislativo n. 252/2005, ogni lavoratore dipendente del settore privato è chiamato a compiere una scelta fondamentale entro sei mesi dall’assunzione: mantenere il TFR maturando in azienda (oppure presso il Fondo Tesoreria gestito dall’INPS per le imprese con almeno 50 addetti) o destinarlo integralmente a una forma di previdenza complementare (fondo pensione negoziale, aperto o Piano Individuale Pensionistico PIP).

---

## 1. La Formula Matematica di Accantonamento Annuo del TFR

Il calcolo della quota di liquidazione maturata nel corso di ciascun anno solare segue una formula algebrica rigidamente codificata dal primo comma dell'articolo 2120 del Codice Civile:

$$\\text{Quota TFR Annua} = \\frac{\\text{Retribuzione Utile Annuale}}{13,5} - \\text{Contributo Fondo Garanzia INPS (0,50\\%)}$$

La retribuzione utile annua comprende tutte le somme corrisposte in dipendenza del rapporto di lavoro a titolo non occasionale, inclusi lo stipendio tabellare, gli scatti di anzianità contrattuale, i superminimi individuali, le mensilità supplementari (tredicesima e quattordicesima) e le indennità di funzione continuative. Dividere la retribuzione utile per 13,5 equivale matematicamente ad accantonare esattamente il 7,41% dello stipendio annuo lordo complessivo.

Dalla quota annua così determinata viene detratto per espressa previsione normativa un contributo previdenziale dello 0,50% calcolato sull’imponibile INPS (istituito a sostegno del Fondo di Garanzia gestito dall’istituto per assicurare il pagamento del TFR anche in caso di fallimento o insolvenza del datore di lavoro). La quota netta annua effettivamente accantonata corrisponde quindi a circa il 6,91% della retribuzione annuale.

---

## 2. Il Meccanismo di Rivalutazione Monetaria e l’Indice ISTAT FOI

Il fondo TFR maturato e accantonato al 31 dicembre dell’anno precedente deve essere rivalutato annualmente al fine di contrastare la perdita di valore monetario. La legge fissa un algoritmo di rivalutazione composito che prevede una componente fissa e una componente variabile ancorata all’inflazione:

$$\\text{Tasso di Rivalutazione TFR} = 1,50\\% + \\left( 0,75 \\times \\Delta\\text{ Indice FOI ISTAT} \\right)$$

L'indice ISTAT di riferimento è il FOI (Famiglie di Operai e Impiegati al netto dei consumi di tabacchi), calcolato confrontando il valore del mese di dicembre dell’anno corrente con quello di dicembre dell'anno precedente. Se l’inflazione annua ISTAT registrata è pari al 2%, la quota variabile sarà pari a $0,75 \\times 2\\% = 1,50\\%$, determinando un tasso di rivalutazione complessivo del $1,50\\% + 1,50\\% = 3,00\\%$.

Sulla sola quota derivante dalla rivalutazione finanziaria annuale del TFR (e non sull’intero capitale accumulato), lo Stato preleva a titolo definitivo un’**imposta sostitutiva agevolata pari al 17%** (innalzata a tale aliquota dalla Legge di Stabilità 2015 rispetto al precedente 11%). Il datore di lavoro agisce in qualità di sostituto d’imposta, versando l’acconto a novembre e il saldo a febbraio mediante il modello di pagamento F24.

---

## 3. La Tassazione Separata IRPEF al Momento della Liquidazione Finale

Al momento della risoluzione del contratto lavorativo, il capitale complessivo del TFR accantonato non concorre a formare il reddito complessivo ai fini IRPEF dell'anno solare di incasso. Se venisse sommato al reddito ordinario, infatti, farebbe schizzare l'aliquota marginale del lavoratore verso l'ultimo scaglione IRPEF per via della progressività tributaria, punendo ingiustamente un risparmio accumulato nel corso di decenni.

Il legislatore ha pertanto previsto il regime di **Tassazione Separata** (art. 19 del TUIR - Testo Unico delle Imposte sui Redditi). L’aliquota media applicata viene calcolata con un procedimento a tre fasi:

1. **Determinazione del Reddito di Riferimento:** Si moltiplica l’ammontare del TFR lordo complessivo per il coefficiente convenzionale 12, dividendo il risultato per il numero di anni di servizio effettivo maturati presso l’azienda:
   $$\\text{Reddito di Riferimento} = \\frac{\\text{TFR Lordo} \\times 12}{\\text{Anni di Servizio}}$$
2. **Calcolo dell’Aliquota Media IRPEF:** Si applicano gli scaglioni IRPEF vigenti al reddito di riferimento ottenuto, determinando l’imposta teorica dovuta. Dividendo l’imposta teorica per il reddito di riferimento si ottiene l’aliquota media percentuale da applicare.
3. **Liquidazione Provvisoria e Conguaglio Finale:** Il datore di lavoro trattiene provvisoriamente questa imposta al momento della consegna dell’ultimo cedolino paga. Entro i cinque anni successivi, l'Agenzia delle Entrate ricalcola d'ufficio la tassazione definitiva sulla base dell’aliquota media dei redditi dichiarati dal lavoratore nel quinquennio precedente, notificando l’eventuale modesto conguaglio a debito o a credito.

---

## 4. Requisiti di Legge per Richiedere l’Anticipazione del TFR (Fino al 70%)

L’articolo 2120 del Codice Civile riconosce al dipendente il diritto soggettivo di richiedere un’anticipazione parziale del TFR maturato prima dell'interruzione del rapporto lavorativo, purché sussistano rigorosi requisiti temporali e causali:

* **Anzianità Minima di Servizio:** Il lavoratore deve aver maturato almeno **8 anni di servizio continuativo** presso il medesimo datore di lavoro.
* **Tetto Massimo Aziendale:** Le aziende sono tenute a soddisfare le richieste nei limiti del 10% degli aventi diritto e comunque entro il 4% del totale dei dipendenti dell'organico aziendale.
* **Importo Massimo Erogabile:** L’anticipazione non può superare il **70% del trattamento maturato** alla data della domanda.

Le causali di spesa inderogabili previste dalla legge comprendono l’acquisto della prima casa di abitazione per sé o per i propri figli (comprovato da atto notarile o preliminare di compravendita), le spese sanitarie straordinarie per terapie e interventi chirurgici riconosciuti dalle strutture pubbliche, e la fruizione dei congedi parentali o per formazione continua.

---

## 5. Clausola di Salva-Inflazione e Rendimenti a Confronto tra TFR e Fondi Pensione Negoziali

La decisione tra lasciare il TFR in azienda o destinarlo alla previdenza complementare rappresenta una scelta strategica di pianificazione finanziaria personale. Negli anni caratterizzati da inflazione elevata, la formula dell’articolo 2120 del Codice Civile assicura una rivalutazione automatica generosa garantita dal tasso fisso dell’1,5% unito al 75% dell’indice ISTAT FOI. Tuttavia, nei decenni a bassa inflazione, i comparti bilanciati e azionari dei fondi pensione negoziali di categoria (come Fonchim, Cometa o Fondapi) hanno storicamente generato rendimenti medi netti superiori.

Un incentivo economico straordinario legato alla previdenza integrativa è il contributo datoriale a carico dell'azienda, previsto da quasi tutti i principali CCNL italiani. Aderendo al fondo negoziale e versando una quota minima mensile (tipicamente compresa tra l'1% e il 2% della retribuzione), il dipendente ha diritto a ricevere un contributo paritetico versato dal datore di lavoro che costituisce salario aggiuntivo immediato. Se si lascia invece il TFR in azienda, si rinuncia per sempre a questo flusso contributivo datoriale non recuperabile.

Sul fronte fiscale, il vantaggio della previdenza complementare è ancora più netto: mentre il TFR in azienda sconta una tassazione separata IRPEF con aliquota media minima del 23%, il capitale erogato dal fondo pensione subisce un’imposta sostitutiva agevolata che parte dal 15% e scende fino al 9% per chi vanta almeno 35 anni di iscrizione. Inoltre, i contributi volontari versati al fondo pensione sono deducibili dal reddito imponibile IRPEF nella dichiarazione 730 fino a un massimo di 5.164,57 euro ogni anno.

Un caso particolare di grande rilevanza riguarda l'anticipazione del TFR per congedi parentali facoltativi e formazione professionale continua, introdotta dall’articolo 5 della Legge 53/2000. I lavoratori con almeno cinque anni di anzianità aziendale possono richiedere un anticipo della liquidazione per sostenere le spese vive durante periodi di congedo non retribuito per completare percorsi di laurea o master universitari. L'accoglimento della domanda segue le medesime tutele previste per le spese sanitarie e contribuisce ad accrescere il capitale umano del lavoratore senza intaccare la stabilità finanziaria della famiglia.

Nei contratti a tempo determinato e nei rapporti di lavoro in somministrazione tramite agenzia interinale, il TFR matura proporzionalmente per ciascun mese di servizio effettivo svolto. Al termine naturale del contratto a termine, la quota di liquidazione accumulata viene obbligatoriamente liquidata nell'ultimo cedolino paga di chiusura senza dover attendere tempi di differimento. Per le frazioni di mese superiori a 15 giorni solari, la legge prevede il computo dell'intera quota mensile di accantonamento del TFR.
`,
    faqs: [
      {
        question: 'Come posso calcolare rapidamente a quanto ammonta il mio TFR netto?',
        answer: 'Per stimare l’importo netto della liquidazione, prendi la somma della retribuzione lorda annua di ciascun anno lavorato e dividila per 13,5. Applica un’aliquota media IRPEF stimata pari al 23% per redditi di riferimento fino a 28.000 euro, o tra il 25% e il 30% per carriere con retribuzioni più elevate. Il simulatore avanzato di CalcoloSmart elabora automaticamente tutti i passaggi algebrici detraendo le imposte sostitutive sui rendimenti ISTAT.',
      },
      {
        question: 'Conviene lasciare il TFR in azienda o destinarlo a un fondo pensione complementare?',
        answer: 'Mantenere il TFR in azienda assicura una rivalutazione garantita per legge legata all’inflazione (1,5% + 75% FOI) e la certezza del capitale, ma sconta una tassazione IRPEF a scadenza compresa tra il 23% e il 43%. Destinare il TFR a un fondo pensione offre rendimenti finanziari potenzialmente superiori nel lungo termine e, soprattutto, una tassazione finale agevolata tra il 15% e il 9% (con uno sconto dello 0,30% per ogni anno di adesione oltre il quindicesimo).',
      },
      {
        question: 'Cosa accade al TFR in caso di fallimento o insolvenza dell’azienda datrice di lavoro?',
        answer: 'In caso di fallimento, concordato preventivo o liquidazione giudiziale del datore di lavoro, il TFR del dipendente è integralmente tutelato dal Fondo di Garanzia istituito presso l’INPS ai sensi della Legge 297/1982. Dopo la chiusura dello stato passivo da parte del tribunale fallimentare, il lavoratore può presentare domanda telematica all’INPS, che liquida direttamente il 100% delle spettanze maturate entro 60 giorni dalla domanda.',
      },
      {
        question: 'Il datore di lavoro può rifiutare la richiesta di anticipo del TFR?',
        answer: 'Il datore di lavoro è obbligato ad accogliere la domanda di anticipazione solo se sussistono i requisiti di legge (8 anni di anzianità, causale documentata per prima casa o cure mediche) e non è stato superato il tetto aziendale annuo del 4% delle maestranze. Se le richieste eccedono tale limite di capienza numerica, l’azienda ha facoltà di stilare una graduatoria o respingere le richieste eccedenti fino all’anno solare successivo.',
      },
      {
        question: 'Come viene tassata l’anticipazione del TFR rispetto alla liquidazione finale?',
        answer: 'L’anticipazione del TFR erogata per spese sanitarie o acquisto della prima casa subisce la medesima tassazione separata provvisoria applicata alla liquidazione di fine rapporto, parametrata all’aliquota media del dipendente. Se il TFR è invece conferito a un fondo pensione complementare, le anticipazioni per spese mediche straordinarie sono tassate con l’aliquota agevolata del 15%-9%, mentre quelle per acquisto casa sono tassate a titolo definitivo con ritenuta a titolo d’imposta del 23%.',
      },
      {
        question: 'Quanto tempo ha il datore di lavoro per liquidare il TFR dopo le dimissioni?',
        answer: 'I termini di pagamento del TFR variano a seconda delle disposizioni contenute nel Contratto Collettivo Nazionale di Lavoro (CCNL) applicato all’azienda. Di norma, il bonifico di liquidazione deve essere emesso contestualmente all’elaborazione dell’ultimo cedolino paga, ovvero entro 30 o 45 giorni dalla data formale di cessazione del servizio. Decorso tale termine contrattuale, iniziano a maturare automaticamente gli interessi legali di mora a favore del dipendente.',
      },
      {
        question: 'Il TFR matura anche durante i periodi di congedo di maternità o malattia?',
        answer: 'Sì, l’articolo 2120 del Codice Civile sancisce espressamente che durante i periodi di assenza dal lavoro per astensione obbligatoria per maternità, infortunio sul lavoro, malattia professionale e malattia comune coperta da indennità INPS, il TFR continua a maturare per intero. La base di computo figurativa corrisponde alla normale retribuzione contrattuale a cui il lavoratore avrebbe avuto diritto in caso di normale svolgimento dell’attività.',
      },
      {
        question: 'È possibile ottenere un prestito bancario offrendo il TFR maturato come garanzia?',
        answer: 'Sì, i lavoratori dipendenti a tempo indeterminato possono sottoscrivere contratti di finanziamento contro cessione del quinto dello stipendio o delegazione di pagamento, ponendo a garanzia del rimborso del debito il proprio TFR accantonato. In caso di cessazione del rapporto di lavoro prima dell’estinzione del debito bancario, il datore di lavoro è legalmente obbligato a versare la liquidazione direttamente all’istituto finanziario creditore fino a saldo del debito residuo.',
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
