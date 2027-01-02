import { ToolLandingContent } from './tool-content-types';

export const ITALY_TOOL_CONTENTS: Record<string, ToolLandingContent> = {
  // 25. CODICE FISCALE
  'calcolo-codice-fiscale': {
    slug: 'calcolo-codice-fiscale',
    h1: 'Calcolo Codice Fiscale Standard per Comuni Selezionati',
    introHeading: 'Genera il codice standard dai dati anagrafici e dal codice catastale selezionato',
    introText:
      'Questo strumento applica l’algoritmo ordinario di composizione del codice fiscale a partire da cognome, nome, data di nascita, sesso anagrafico e codice catastale del comune selezionato. L’elenco integrato comprende 86 comuni italiani selezionati: non include tutti i comuni italiani né i luoghi di nascita esteri.',
    secondaryIntroText:
      'Il risultato è un codice teorico calcolato localmente e non una certificazione o verifica dell’Anagrafe Tributaria. Lo strumento non consulta le banche dati dell’Agenzia delle Entrate, non controlla se il codice sia già attribuito a un’altra persona e non genera i codici omocodici assegnati dall’amministrazione.',
    formulaSection: {
      formulaTitle: 'Struttura del codice fiscale ordinario',
      formulaText: '3 caratteri cognome + 3 caratteri nome + 2 anno + 1 mese + 2 giorno/sesso + 4 codice catastale + 1 carattere di controllo',
      explanation:
        'Le prime parti derivano dalle regole di estrazione delle consonanti e delle vocali del cognome e del nome, dall’anno e dal mese di nascita e dal giorno codificato in base al sesso anagrafico. Gli ultimi quattro caratteri identificano il comune o lo Stato estero di nascita mediante il codice previsto dalle tabelle. Il sedicesimo carattere è una lettera di controllo calcolata sui quindici caratteri precedenti.',
      steps: [
        'Seleziona un comune presente nell’elenco dei suggerimenti.',
        'Inserisci nome, cognome, data di nascita e sesso anagrafico.',
        'Controlla i dati e genera il codice standard.',
        'Confronta il risultato con il codice riportato su Tessera Sanitaria o sui documenti ufficiali.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci il cognome e il nome come risultano nei documenti anagrafici.',
        'Seleziona la data di nascita.',
        'Scegli il sesso anagrafico utilizzato per il calcolo.',
        'Cerca il comune e selezionalo effettivamente dal menu dei suggerimenti.',
        'Copia il risultato solo dopo aver controllato tutti i dati.',
      ],
      tips: [
        'Se il comune non compare nell’elenco, non selezionare un comune simile: consulta il servizio ufficiale dell’Agenzia delle Entrate.',
        'Per persone nate all’estero, comuni soppressi, variazioni storiche dei codici catastali o casi di omocodia serve una verifica specifica.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Come viene composto il codice ordinario',
        paragraphs: [
          'Il cognome e il nome vengono trasformati in sequenze di consonanti e vocali secondo l’algoritmo ministeriale. Il nome segue una regola particolare quando contiene almeno quattro consonanti: vengono selezionate la prima, la terza e la quarta. L’anno, il mese e il giorno vengono poi codificati secondo le tabelle previste, con una variazione del giorno per il sesso femminile.',
          'Il codice catastale del luogo di nascita è un dato fondamentale. Non basta digitare il nome di una città: occorre selezionare il codice corretto dall’elenco. Il database presente in questo sito contiene soltanto 86 comuni selezionati e non costituisce un archivio completo o ufficiale.',
        ],
      },
      {
        heading: 'Carattere di controllo e limiti della verifica',
        paragraphs: [
          'Il carattere di controllo finale è calcolato applicando la tabella ministeriale di valori dispari e pari ai primi quindici caratteri. Questo controllo aiuta a individuare alcuni errori di trascrizione, ma non prova che il codice sia stato effettivamente attribuito dall’Agenzia delle Entrate.',
          'In presenza di omocodia, l’Agenzia delle Entrate può sostituire alcune cifre con caratteri alfabetici e attribuire il codice effettivo. Questo strumento non conosce l’anagrafe e non può prevedere o confermare tali sostituzioni.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Esempio teorico con dati dimostrativi',
        scenario: 'Si inseriscono nome, cognome, data di nascita e il codice catastale di un comune selezionato.',
        solution: 'Lo strumento concatena le parti anagrafiche previste e calcola il carattere di controllo. L’esempio illustra il metodo e non verifica l’esistenza del codice negli archivi pubblici.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Digitare un comune non presente nell’elenco e lasciare il codice precedente.',
        howToAvoid: 'Il codice viene azzerato quando modifichi il campo; seleziona uno dei suggerimenti o consulta una fonte ufficiale se il comune non è disponibile.',
      },
      {
        mistake: 'Considerare il carattere di controllo come conferma dell’attribuzione ufficiale.',
        howToAvoid: 'Il carattere di controllo verifica la coerenza formale della stringa, non la sua presenza nell’Anagrafe Tributaria.',
      },
      {
        mistake: 'Usare il risultato nei casi di omocodia o nascita all’estero.',
        howToAvoid: 'Per questi casi consulta l’Agenzia delle Entrate e verifica il codice effettivamente attribuito.',
      },
    ],
    practicalApplications: [
      'Comprendere la struttura matematica del codice fiscale standard.',
      'Eseguire un esempio teorico per un comune compreso nell’elenco del sito.',
    ],
    nlpEntities: [
      {
        name: 'Codice fiscale',
        type: 'Identificativo fiscale',
        description: 'Codice alfanumerico utilizzato nell’ordinamento italiano per identificare le persone nei rapporti con la pubblica amministrazione.',
      },
      {
        name: 'Codice catastale',
        type: 'Codice territoriale',
        description: 'Codice associato al comune o allo Stato estero di nascita usato nella composizione del codice fiscale.',
      },
    ],
    glossary: [
      {
        term: 'Omocodia',
        definition: 'Caso in cui più persone hanno la stessa sequenza ordinaria generata dai dati anagrafici, risolto dall’Agenzia delle Entrate con codici attribuiti specificamente.',
      },
      {
        term: 'Carattere di controllo',
        definition: 'Sedicesimo carattere calcolato sui primi quindici per verificare la coerenza formale del codice.',
      },
      {
        term: 'Codice catastale',
        definition: 'Codice alfanumerico che identifica il comune o lo Stato estero di nascita.',
      },
    ],
    limitations:
      'Il database contiene 86 comuni selezionati e non è un archivio nazionale completo. Non supporta tutti i comuni, gli Stati esteri, i codici catastali storici o l’omocodia e non consulta l’Anagrafe Tributaria. Il risultato è teorico e non ufficiale.',
    faqs: [
      {
        question: 'Il generatore supporta tutti i comuni italiani?',
        answer: 'No. L’elenco integrato contiene 86 comuni selezionati. Se il comune non è disponibile, usa il servizio dell’Agenzia delle Entrate.',
      },
      {
        question: 'Il codice generato è ufficialmente attribuito?',
        answer: 'No. Il tool calcola un codice standard teorico e non consulta l’Anagrafe Tributaria.',
      },
      {
        question: 'Il generatore risolve i casi di omocodia?',
        answer: 'No. Le sostituzioni per omocodia sono determinate dall’Agenzia delle Entrate e non possono essere previste dal calcolo locale.',
      },
    ],
    relatedToolSlugs: ['calcolo-bollo-auto', 'calcolo-stipendio-netto'],
    relatedArticleSlugs: ['guida-completa-codice-fiscale'],
  },
  'calcolo-bollo-auto': {
    slug: 'calcolo-bollo-auto',
    h1: 'Calcolo Bollo Auto 2027: Esenzione 80 kW e Superbollo',
    introHeading: 'Esenzione 2027 fino a 80 kW, tariffe regionali stimate e superbollo oltre 200 kW',
    introText:
      'Dal 2027 la L. 242/2026, art. 1, commi 5–13, esenta dal bollo un solo veicolo regolarmente assicurato per persona fisica: autovettura a benzina o gasolio, anche ibrida, fino a 80 kW, la meno potente se ne hai più di una. Per chi paga, il calcolatore stima il bollo con tariffe regionali semplificate e il superbollo, che per le scadenze ordinarie del solo 2027 parte da 200 kW invece di 185 kW (comma 147). Non viene interrogato il servizio ACI né il database tributario della Regione.',
    secondaryIntroText:
      'L’esenzione vale per le scadenze ordinarie dal 1° gennaio 2027, senza domanda secondo il testo di legge; nelle Regioni a statuto speciale e nelle province autonome di Trento e Bolzano serve l’accordo con lo Stato (comma 11). Il bollo ordinario per chi non è esente dipende dalle disposizioni regionali; il superbollo è un’addizionale erariale nazionale. Il risultato non è un avviso di pagamento ufficiale.',
    formulaSection: {
      formulaTitle: 'Schema di calcolo semplificato',
      formulaText: 'Esente 2027 se: persona fisica + veicolo assicurato + benzina/gasolio (anche ibrido) + fino a 80 kW + unico o meno potente + scadenza ordinaria dal 2027 → bollo 0 €\nBollo stimato = (kW fino a 100 × tariffa base) + (kW oltre 100 × tariffa maggiorata)\nSuperbollo = (kW oltre 200 nel 2027, oltre 185 negli altri anni) × 20 € × coefficiente di anzianità',
      explanation:
        'Esempi: 75 kW benzina, persona fisica, unico veicolo assicurato, scadenza 2027 → 0 euro. 85 kW → si paga. Società con 75 kW → si paga. Seconda auto più potente → si paga. Superbollo 2027: 200 kW → 0 euro; 210 kW → 10 × 20 = 200 euro prima delle riduzioni per anzianità (con soglia ordinaria 185 kW sarebbero 500 euro). Scadenza ordinaria a dicembre 2026 → si paga anche se paghi in ritardo nel 2027. Le tariffe regionali sono coefficienti semplificati per alcune Regioni, non l’intera base dati tariffaria.',
      steps: [
        'Inserisci la potenza del veicolo in kW riportata nel campo P.2.',
        'Seleziona alimentazione, persona fisica o società, se è l’unico veicolo agevolabile o il meno potente, assicurazione e anno di scadenza ordinaria.',
        'Seleziona classe ambientale e Regione; le Regioni non configurate usano un coefficiente predefinito.',
        'Inserisci un valore indicativo per l’anzianità del veicolo.',
        'Confronta il risultato con il servizio ACI o con il portale tributi regionale prima di pagare.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci la potenza in kW riportata sul documento del veicolo.',
        'Seleziona la classe ambientale.',
        'Seleziona la Regione di riferimento.',
        'Inserisci gli anni di anzianità per lo scenario del Superbollo.',
        'Leggi separatamente il bollo base e l’eventuale addizionale stimata.',
      ],
      tips: [
        'Le agevolazioni per veicoli elettrici, ibridi, GPL, metano e veicoli storici dipendono dalle regole regionali e non sono tutte incluse nel tool.',
        'Per un importo ufficiale verifica sempre il servizio ACI o il portale della Regione competente.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Esenzione 2027 fino a 80 kW e superbollo a 200 kW',
        paragraphs: [
          'L. 242/2026, art. 1, commi 5–13: dal 2027 una persona fisica è esente dal bollo per un solo veicolo regolarmente assicurato. Per le autovetture serve alimentazione a benzina o gasolio, anche combinata con altra propulsione (ibridi inclusi), e potenza fino a 80 kW; con più auto agevolabili conta la meno potente, poi quella con bollo più basso, poi l’ordine di targa. Motocicli a benzina solo se non hai un’auto fino a 80 kW; ciclomotori solo senza esenzione auto o moto. Nelle Regioni a statuto speciale e nelle province autonome di Trento e Bolzano l’esenzione si applica previo accordo con lo Stato (comma 11). Separatamente, i commi 14–18 prevedono un contributo INPS fino a 385,71 euro l’anno per nuclei con più di tre figli e un’auto da 6–9 posti fino a 133 kW: non è modellato qui e attende decreto attuativo entro 30 giorni.',
          'Superbollo: misura ordinaria 20 euro per ogni kW oltre 185 kW, ma per le scadenze ordinarie del solo 2027 la soglia sale in via sperimentale a 200 kW (comma 147); dal 2028 torna a 185 kW salvo proroga. Riduzioni dopo cinque, dieci e quindici anni, zero dopo venti; i periodi decorrono dal 1° gennaio dell’anno successivo a quello di costruzione.',
          'Per questo motivo il numero intero degli anni inserito nel tool è soltanto una scorciatoia. La decorrenza legale si determina con la data di costruzione e con il periodo d’imposta per cui si calcola il tributo.',
        ],
      },
      {
        heading: 'Perché il bollo ordinario varia tra Regioni',
        paragraphs: [
          'Le Regioni e le Province autonome stabiliscono tariffe, esenzioni e agevolazioni. La medesima potenza può quindi generare importi diversi in base al territorio, alla classe ambientale e alle caratteristiche del veicolo. Agevolazioni per veicoli elettrici, ibridi o storici richiedono inoltre il rispetto di requisiti specifici.',
          'Il simulatore non include l’intera disciplina territoriale, non calcola tutte le esenzioni e non gestisce sanzioni, interessi o ravvedimenti. Il valore deve essere confrontato con il conteggio prodotto dal servizio istituzionale.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Auto da 75 kW esente nel 2027',
        scenario: 'Persona fisica, benzina, unico veicolo assicurato, scadenza ordinaria nel 2027.',
        solution: 'Bollo dovuto 0 euro per esenzione L. 242/2026 commi 5–13. A 85 kW, o se intestata a una società, o come seconda auto più potente, si paga il bollo ordinario stimato.',
      },
      {
        title: 'Superbollo 2027 su 210 kW',
        scenario: 'Scadenza ordinaria nel 2027, senza riduzioni per anzianità.',
        solution: 'Soglia 2027 a 200 kW: eccedenza 10 kW × 20 € = 200 €. Con la soglia ordinaria di 185 kW sarebbero 25 × 20 € = 500 €. A 200 kW esatti nel 2027 il superbollo è 0 euro.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Considerare il risultato come importo ufficiale per qualsiasi Regione.',
        howToAvoid: 'Il simulatore usa coefficienti semplificati e un valore predefinito per alcune Regioni; controlla sempre il portale ACI o regionale.',
      },
      {
        mistake: 'Applicare le riduzioni del Superbollo in base alla sola età arrotondata del veicolo.',
        howToAvoid: 'La decorrenza è legata al 1° gennaio successivo all’anno di costruzione; verifica la data e le istruzioni ACI.',
      },
      {
        mistake: 'Dimenticare esenzioni o riduzioni speciali.',
        howToAvoid: 'Verifica le agevolazioni applicabili alla specifica alimentazione, categoria e Regione.',
      },
    ],
    practicalApplications: [
      'Comprendere la differenza tra bollo ordinario regionale e Superbollo statale.',
      'Ottenere un ordine di grandezza da confrontare con il servizio ufficiale.',
    ],
    nlpEntities: [
      {
        name: 'ACI',
        type: 'Ente di riferimento per i servizi automobilistici',
        description: 'Automobile Club d’Italia, che mette a disposizione servizi di calcolo e verifica del bollo auto.',
      },
      {
        name: 'Superbollo',
        type: 'Addizionale erariale',
        description: 'Addizionale nazionale prevista per le autovetture con potenza superiore alla soglia di legge.',
      },
    ],
    glossary: [
      {
        term: 'kW',
        definition: 'Kilowatt, unità utilizzata per indicare la potenza del motore.',
      },
      {
        term: 'Classe ambientale',
        definition: 'Categoria di omologazione del veicolo secondo gli standard sulle emissioni.',
      },
      {
        term: 'Superbollo',
        definition: 'Addizionale erariale sulla potenza oltre 185 kW, soglia 200 kW per le scadenze ordinarie del solo 2027 (L. 242/2026, comma 147), con riduzioni per anzianità.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: esenzione e superbollo secondo L. 242/2026 commi 5–13 e 147; tariffe regionali semplificate per alcune Regioni, non archivio ufficiale. Non modellati: accordo per Regioni a statuto speciale e province autonome, ordinamento moto/ciclomotori, contributo famiglie numerose commi 14–18, agevolazioni regionali per elettriche/GPL/metano/storiche/disabilità, sanzioni e interessi. Verifica su ACI o portale regionale prima di pagare o non pagare.',
    faqs: [
      {
        question: 'Chi è esente dal bollo auto dal 2027?',
        answer: 'Una persona fisica, per un solo veicolo regolarmente assicurato: autovettura a benzina o gasolio, anche ibrida, fino a 80 kW, la meno potente se ne ha più di una (L. 242/2026, commi 5–13). Vale per le scadenze ordinarie dal 1° gennaio 2027; Regioni a statuto speciale e province autonome previo accordo.',
      },
      {
        question: 'Qual è la soglia del superbollo nel 2027?',
        answer: 'Per le scadenze ordinarie del solo 2027 è 200 kW in via sperimentale (L. 242/2026, comma 147): 20 euro per kW eccedente, prima delle riduzioni per anzianità. Negli altri anni la soglia ordinaria è 185 kW.',
      },
      {
        question: 'Le riduzioni del Superbollo si calcolano dalla data di immatricolazione?',
        answer: 'I periodi decorrono dal 1° gennaio dell’anno successivo a quello di costruzione; l’ACI indica criteri sostitutivi quando la data di costruzione non è disponibile.',
      },
      {
        question: 'Il calcolatore fornisce l’importo ufficiale del bollo?',
        answer: 'No. Usa coefficienti semplificati e non consulta in tempo reale i database regionali o ACI.',
      },
      {
        question: 'Il calcolatore include tutte le esenzioni per auto elettriche o ibride?',
        answer: 'No. Le agevolazioni dipendono dalla Regione e dalla categoria del veicolo e non sono tutte codificate nel tool.',
      },
    ],
    relatedToolSlugs: ['convertitore-distanza', 'calcolo-stipendio-netto', 'calcolo-imu'],
    relatedArticleSlugs: ['come-calcolare-bollo-auto-superbollo'],
  },
  'calcolo-tfr': {
    slug: 'calcolo-tfr',
    h1: 'Simulazione del TFR Lordo e della Rivalutazione',
    introHeading: 'Esamina una simulazione semplificata dell’accantonamento del TFR',
    introText:
      'Questo strumento propone uno scenario matematico del TFR sulla base della RAL indicata, degli anni di servizio e di un tasso medio di rivalutazione ipotizzato dall’utente. Non ricostruisce le retribuzioni utili effettive di ogni anno e non calcola l’imposta separata reale: il valore netto mostrato applica, a solo scopo illustrativo, una percentuale fissa del 24% al totale lordo.',
    secondaryIntroText:
      'L’articolo 2120 del Codice Civile disciplina l’accantonamento e la rivalutazione del TFR. Il simulatore usa una formula semplificata: quota annua pari alla RAL divisa per 13,5, meno un contributo dello 0,50% assunto sulla stessa RAL; applica poi un tasso medio costante pari all’1,50% più il 75% dell’inflazione inserita. Il risultato dipende dalle ipotesi e non equivale a un conteggio paghe o a una liquidazione ufficiale.',
    formulaSection: {
      formulaTitle: 'Ipotesi matematiche utilizzate nel simulatore',
      formulaText: 'Quota annua indicativa = RAL / 13,5 - (RAL × 0,50%)\nTasso medio ipotizzato = 1,50% + (75% × inflazione media)\nRivalutazione annua = fondo accumulato × tasso medio ipotizzato\nScenario netto dimostrativo = TFR lordo simulato × (1 - 24%)',
      explanation:
        'La quota annuale e la rivalutazione sono stimate con parametri costanti per tutti gli anni inseriti. Il calcolo non tiene conto delle variazioni di retribuzione, delle frazioni di anno e delle date effettive di maturazione. Soprattutto, il 24% è una semplice ipotesi matematica: la tassazione separata del TFR richiede i dati reddituali previsti dal TUIR e non può essere ricavata con un’unica aliquota fissa.',
      steps: [
        'Inserisci una RAL media indicativa.',
        'Inserisci il numero di anni di servizio da simulare.',
        'Imposta l’inflazione media annua ipotizzata per lo scenario.',
        'Confronta la quota accantonata e la rivalutazione stimata.',
        'Interpreta il valore netto solo come scenario basato sull’aliquota fissa ipotetica del 24%.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci la RAL media che desideri utilizzare nello scenario.',
        'Indica il numero intero di anni di servizio.',
        'Inserisci un’ipotesi di inflazione media annua.',
        'Leggi il TFR lordo simulato e la rivalutazione stimata.',
        'Considera la cifra netta come scenario dimostrativo, non come importo da attendersi in busta paga.',
      ],
      tips: [
        'Per un conteggio attendibile servono le retribuzioni utili e le date effettive di maturazione anno per anno.',
        'La rivalutazione reale utilizza gli indici FOI pubblicati per i periodi di riferimento; il simulatore usa invece una sola media scelta dall’utente.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Perché la tassazione netta del TFR non è una percentuale fissa',
        paragraphs: [
          'Il TFR lasciato in azienda è soggetto a tassazione separata secondo le regole del TUIR. Il calcolo fiscale considera il reddito di riferimento e le aliquote pertinenti ai periodi previsti dalla disciplina, mentre l’Agenzia delle Entrate può effettuare il ricalcolo definitivo. Una simulazione basata sul solo valore lordo non dispone dei dati necessari per ricostruire correttamente tale procedura.',
          'Per questa ragione il valore netto mostrato in questa pagina applica solo un’ipotesi fissa del 24%. È utile per comprendere come una ritenuta ipotetica incida sul lordo, ma non è una previsione affidabile del netto fiscale né sostituisce il prospetto del datore di lavoro o il calcolo dell’amministrazione finanziaria.',
        ],
      },
      {
        heading: 'Dati necessari per una ricostruzione reale',
        paragraphs: [
          'Un calcolo personalizzato richiede le retribuzioni utili effettive di ciascun anno, i periodi lavorati, le anticipazioni eventualmente ricevute, la destinazione del TFR e gli indici di rivalutazione effettivi. Anche la destinazione a una forma di previdenza complementare segue regole fiscali distinte, che questo strumento non simula.',
          'Usa il risultato come esercizio orientativo. Per verificare una liquidazione controlla i cedolini, il prospetto del datore di lavoro e le istruzioni ufficiali oppure rivolgiti a un consulente del lavoro.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Quota annua indicativa su una RAL di 28.000 €',
        scenario: 'Si considera una RAL costante di 28.000 euro e si applicano le ipotesi semplificate inserite nel codice.',
        solution: 'Quota lorda teorica: 28.000 / 13,5 = 2.074,07 €. Contributo ipotizzato dello 0,50% sulla RAL: 140 €. Quota annua utilizzata dal modello: circa 1.934,07 €. Il dato non sostituisce il calcolo della retribuzione utile effettiva.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Considerare il valore netto mostrato come la liquidazione fiscale effettiva.',
        howToAvoid: 'Il 24% è un’aliquota fissa dimostrativa. Verifica la tassazione separata con i dati reddituali richiesti dalla legge.',
      },
      {
        mistake: 'Usare la RAL corrente come se fosse stata identica per tutta la durata del rapporto.',
        howToAvoid: 'Per una ricostruzione reale servono le retribuzioni utili anno per anno e gli indici effettivi.',
      },
      {
        mistake: 'Confondere il TFR lasciato in azienda con la prestazione di un fondo pensione.',
        howToAvoid: 'Le due destinazioni hanno regole di rivalutazione e tassazione differenti; questo simulatore non effettua il confronto.',
      },
    ],
    practicalApplications: [
      'Comprendere in via didattica il meccanismo di accantonamento e rivalutazione del TFR.',
      'Valutare come diverse ipotesi di RAL, durata e inflazione influenzano uno scenario matematico semplificato.',
    ],
    nlpEntities: [
      {
        name: 'Articolo 2120 del Codice Civile',
        type: 'Norma sul trattamento di fine rapporto',
        description: 'Disciplina l’accantonamento e la rivalutazione del TFR.',
      },
      {
        name: 'Indice FOI',
        type: 'Indice statistico',
        description: 'Indice dei prezzi al consumo per famiglie di operai e impiegati pubblicato da ISTAT.',
      },
    ],
    glossary: [
      {
        term: 'Quota annua TFR',
        definition: 'Quota di retribuzione utile che viene accantonata per ciascun anno di rapporto.',
      },
      {
        term: 'Rivalutazione',
        definition: 'Adeguamento del fondo TFR pregresso secondo i criteri previsti dalla legge.',
      },
      {
        term: 'Tassazione separata',
        definition: 'Regime fiscale specifico applicato, secondo le condizioni del TUIR, a determinati redditi tra cui il TFR.',
      },
    ],
    limitations:
      'Il modello utilizza RAL media e inflazione media costanti e una trattenuta fiscale fissa ipotetica del 24%. Non calcola l’imposta separata effettiva, non considera anticipazioni, periodi parziali, variazioni retributive o previdenza complementare e non determina il TFR netto spettante.',
    faqs: [
      {
        question: 'Il netto mostrato è quello che riceverò alla cessazione?',
        answer: 'No. È un esempio che applica un’aliquota fissa ipotetica del 24%. La tassazione separata reale richiede ulteriori informazioni e può essere ricalcolata dall’Agenzia delle Entrate.',
      },
      {
        question: 'Il simulatore usa gli indici ISTAT effettivi di ogni anno?',
        answer: 'No. Usa una sola ipotesi di inflazione media impostata dall’utente; non importa la serie storica degli indici FOI.',
      },
      {
        question: 'Il calcolo vale anche per il TFR versato a un fondo pensione?',
        answer: 'No. La previdenza complementare segue regole proprie e non viene simulata da questo strumento.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-isee', 'calcolo-eta'],
    relatedArticleSlugs: ['guida-calcolo-tfr-liquidazione', 'contributi-inps-busta-paga-2026'],
  },
  'calcolo-stipendio-netto': {
    slug: 'calcolo-stipendio-netto',
    h1: 'Simulatore Indicativo Stipendio Netto dal Lordo (RAL) nel 2027',
    introHeading: 'Stima il netto annuo e mensile a partire dalla RAL con ipotesi fiscali dichiarate',
    introText:
      'Il simulatore applica le aliquote IRPEF 2027 del 23% fino a 28.000 euro, 33% sulla quota tra 28.000 e 55.000 euro e 43% oltre 55.000 euro (L. 242/2026, comma 29, solo per il 2027; nel 2026 il 33% finiva a 50.000 euro). Sottrae inoltre un’ipotesi contributiva del 9,19%, applica una formula semplificata per la detrazione da lavoro dipendente e consente di inserire percentuali indicative per le addizionali regionali e comunali. Il risultato è una stima di scenario, non un cedolino paga.',
    secondaryIntroText:
      'La busta paga reale dipende dal settore e dal contratto, dalla contribuzione applicabile, dai giorni di lavoro, dal reddito complessivo, dalle detrazioni e dai crediti spettanti, dalle addizionali deliberate dal Comune e dalla Regione e da altri elementi individuali. Il simulatore non copre tutte queste casistiche e non calcola il trattamento integrativo o ogni misura di riduzione del cuneo fiscale.',
    formulaSection: {
      formulaTitle: 'Struttura semplificata del calcolo',
      formulaText: 'Imponibile indicativo = RAL - (RAL × 9,19%)\nIRPEF lorda 2027 = 23% fino a 28.000 € + 33% tra 28.000 e 55.000 € + 43% oltre 55.000 €\nIRPEF netta indicativa = IRPEF lorda - detrazione da lavoro dipendente stimata\nNetto annuo indicativo = RAL - contributi - IRPEF netta - addizionali inserite',
      explanation:
        'Il codice applica il 9,19% alla RAL come ipotesi contributiva, usa il reddito residuo come imponibile per la simulazione IRPEF e calcola una detrazione da lavoro dipendente semplificata su base annua. Le aliquote nazionali per il 2026 sono 23%, 33% e 43%; la stima non incorpora tutte le detrazioni, i crediti, i limiti o le regole di conguaglio previsti per i singoli casi.',
      steps: [
        'Inserisci la RAL annua lorda.',
        'Seleziona 13 o 14 mensilità.',
        'Inserisci le percentuali di addizionale regionale e comunale che vuoi utilizzare nello scenario.',
        'Esamina il risultato mensile e le principali voci stimate.',
        'Confronta la stima con un cedolino o con un calcolo elaborato sulla tua situazione effettiva.',
      ],
    },
    howToUse: {
      steps: [
        'Digita la RAL annua lorda che desideri simulare.',
        'Scegli il numero di mensilità previsto dal tuo contratto.',
        'Modifica, se necessario, le percentuali indicative delle addizionali locali.',
        'Leggi il netto mensile e la suddivisione delle trattenute stimate.',
      ],
      tips: [
        'Le addizionali locali non sono determinate automaticamente in base al Comune o alla Regione: devi inserirne le percentuali.',
        'Il 9,19% è un’ipotesi standard e può non corrispondere alla contribuzione applicabile al tuo settore o rapporto.',
        'Il risultato non tiene conto di tutte le detrazioni personali, dei familiari a carico, del trattamento integrativo, dei bonus, dei conguagli e delle componenti contrattuali.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Aliquote IRPEF 2027 e progressività',
        paragraphs: [
          'Per il periodo d’imposta 2027 gli scaglioni nazionali utilizzati nel calcolo IRPEF sono: 23% fino a 28.000 euro, 33% sulla parte di reddito superiore a 28.000 e fino a 55.000 euro e 43% sulla parte che supera 55.000 euro (L. 242/2026, comma 29, solo 2027; nel 2026 il secondo scaglione finiva a 50.000 euro, risparmio massimo 500 euro l’anno). L’imposta è progressiva: l’aliquota superiore si applica solo alla quota ricadente nel relativo scaglione, non a tutto il reddito.',
          'Il calcolo dell’imposta lorda è solo una fase della determinazione del netto. Le detrazioni per lavoro dipendente e le eventuali ulteriori agevolazioni dipendono dal reddito complessivo e dalle condizioni individuali. Il simulatore riproduce soltanto alcune di queste componenti.',
        ],
      },
      {
        heading: 'Perché il netto effettivo può essere diverso',
        paragraphs: [
          'La contribuzione varia in funzione del rapporto di lavoro e della gestione previdenziale. Anche le addizionali cambiano in base al domicilio fiscale e alle delibere locali. Il numero di mensilità modifica l’importo medio dei singoli pagamenti ma non determina da solo il totale annuo.',
          'Il simulatore non acquisisce un contratto collettivo, una Certificazione Unica o un cedolino. Non è adatto a verificare conguagli, premi, straordinari, detrazioni familiari, trattamenti integrativi o regimi speciali. Per un conteggio personalizzato è necessario utilizzare i dati effettivi e le regole applicabili al singolo lavoratore.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Esempio di calcolo dell’IRPEF lorda nel 2026',
        scenario: 'Si considera un imponibile fiscale indicativo di 35.000 euro, prima di applicare detrazioni e addizionali.',
        solution: '23% sui primi 28.000 € = 6.440 €. 33% sui successivi 7.000 € = 2.310 €. IRPEF lorda indicativa = 8.750 €. Il risultato finale in busta paga richiede ulteriori calcoli.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Applicare il 33% all’intero reddito quando si supera 28.000 euro.',
        howToAvoid: 'L’IRPEF è progressiva: nel 2027 il 33% si applica soltanto alla quota tra 28.000 e 55.000 euro.',
      },
      {
        mistake: 'Considerare la stima come un importo netto garantito dal datore di lavoro.',
        howToAvoid: 'Confronta il risultato con il CCNL, i contributi effettivi, il reddito complessivo e le addizionali locali.',
      },
      {
        mistake: 'Usare le percentuali preimpostate delle addizionali come se fossero quelle del proprio Comune.',
        howToAvoid: 'Verifica le aliquote deliberate dalla Regione e dal Comune per l’anno d’imposta di riferimento.',
      },
    ],
    practicalApplications: [
      'Confrontare scenari indicativi di RAL e numero di mensilità.',
      'Comprendere come gli scaglioni progressivi incidono sull’IRPEF lorda.',
    ],
    nlpEntities: [
      {
        name: 'IRPEF',
        type: 'Imposta sul reddito delle persone fisiche',
        description: 'Imposta nazionale progressiva applicata al reddito complessivo secondo gli scaglioni vigenti.',
      },
      {
        name: 'TUIR',
        type: 'Testo normativo',
        description: 'Testo Unico delle Imposte sui Redditi, che disciplina tra l’altro aliquote e detrazioni.',
      },
    ],
    glossary: [
      {
        term: 'RAL',
        definition: 'Retribuzione annua lorda prevista dal rapporto di lavoro.',
      },
      {
        term: 'Imponibile fiscale',
        definition: 'Importo su cui si determina l’imposta, dopo le deduzioni applicabili.',
      },
      {
        term: 'Addizionali locali',
        definition: 'Imposte aggiuntive regionali e comunali calcolate secondo aliquote deliberate dagli enti competenti.',
      },
    ],
    limitations:
      'Modello indicativo 2026: assume contribuzione del 9,19%, una detrazione semplificata su base annua e aliquote di addizionali inserite dall’utente. Non copre tutte le categorie contrattuali, detrazioni, crediti, trattamenti integrativi, conguagli o situazioni individuali; non è un cedolino né una consulenza fiscale.',
    faqs: [
      {
        question: 'Quali aliquote IRPEF usa il simulatore nel 2026?',
        answer: 'Nel 2027 usa il 23% fino a 28.000 euro, il 33% sulla quota tra 28.000 e 55.000 euro e il 43% sulla quota oltre 55.000 euro (L. 242/2026, solo 2027).',
      },
      {
        question: 'Il risultato è il netto effettivo che riceverò?',
        answer: 'No. È una stima semplificata che non include ogni elemento retributivo, contributivo e fiscale individuale.',
      },
      {
        question: 'Le addizionali regionali e comunali vengono riconosciute automaticamente?',
        answer: 'No. Il simulatore permette di inserire percentuali indicative, ma non ricava le aliquote dal Comune o dalla Regione di residenza.',
      },
    ],
    relatedToolSlugs: ['calcolo-regime-forfettario', 'calcolo-tredicesima', 'calcolo-naspi', 'calcolo-tfr', 'calcolo-isee'],
    relatedArticleSlugs: ['da-ral-a-netto-come-si-calcola-lo-stipendio', 'tredicesima-come-si-calcola', 'detrazioni-lavoro-dipendente-2026'],
  },
  'calcolo-tredicesima': {
    slug: 'calcolo-tredicesima',
    h1: 'Calcolo Tredicesima Netta 2027: da RAL o Mensile Lordo, con Dodicesimi',
    introHeading: 'Stima la tredicesima netta con INPS 9,19% e IRPEF senza detrazioni',
    introText:
      'La tredicesima è una mensilità aggiuntiva pari, per un anno intero di servizio, alla retribuzione mensile lorda ordinaria; dalla RAL si ricava dividendo per il numero di mensilità del contratto (13 o 14). Se hai lavorato solo parte dell’anno matura in dodicesimi: un dodicesimo per ogni mese di servizio. Su questa lorda si pagano i contributi INPS a carico del lavoratore e l’IRPEF, ma con una regola diversa dalla busta paga ordinaria: sulle mensilità aggiuntive non si applicano le detrazioni da lavoro dipendente e per familiari a carico, ed è per questo che il netto è di solito più basso di una mensilità normale.',
    secondaryIntroText:
      'Il simulatore applica un’ipotesi contributiva standard del 9,19% e l’IRPEF prevista dall’art. 23, comma 2, lettera b), del DPR 600/1973: scaglioni annui ragguagliati a mese (nel 2027: 23% fino a 2.333,33 euro di imponibile, 33% fino a 4.583,33 euro, 43% oltre; L. 242/2026, comma 29), senza detrazioni. Le addizionali regionale e comunale non vengono trattenute sulla tredicesima: si determinano in sede di conguaglio. Il risultato è una stima, non un cedolino: il conguaglio di dicembre o febbraio può correggerla.',
    formulaSection: {
      formulaTitle: 'Formula della tredicesima netta stimata',
      formulaText: 'Tredicesima lorda = retribuzione mensile lorda × mesi maturati / 12\\nContributi INPS = lorda × 9,19%\\nImponibile IRPEF = lorda - contributi\\nIRPEF = 23% fino a 2.333,33 € + 33% tra 2.333,33 e 4.583,33 € + 43% oltre (senza detrazioni, scaglioni 2027)\\nTredicesima netta stimata = lorda - contributi - IRPEF',
      explanation:
        'Partendo dalla RAL, la retribuzione mensile lorda è RAL divisa per le mensilità contrattuali. L’imponibile è la lorda ridotta dei contributi deducibili. Gli scaglioni mensili derivano da quelli annui 2027 (28.000 e 55.000 euro) divisi per dodici, come prevede l’art. 23 del DPR 600/1973 per le mensilità aggiuntive; a differenza della retribuzione ordinaria, in questa sede non spettano le detrazioni degli artt. 12 e 13 del TUIR.',
      steps: [
        'Scegli se partire dalla RAL annua o dalla retribuzione mensile lorda.',
        'Se parti dalla RAL, seleziona 13 o 14 mensilità secondo il contratto.',
        'Indica i mesi maturati nell’anno: 12 per un anno intero, meno se sei stato assunto o hai cessato in corso d’anno.',
        'Leggi lorda, contributi, imponibile, IRPEF e netta stimata nella scomposizione.',
      ],
    },
    howToUse: {
      steps: [
        'Seleziona “Dalla RAL annua” oppure “Dal mensile lordo” e inserisci l’importo lordo (decimali con la virgola).',
        'Con la RAL, indica se il contratto prevede 13 o 14 mensilità.',
        'Seleziona i mesi maturati: ogni mese di servizio vale un dodicesimo.',
        'Leggi la tredicesima netta stimata e la scomposizione delle trattenute.',
      ],
      tips: [
        'I valori precompilati sono un esempio: sostituiscili con la tua RAL o il tuo mensile lordo.',
        'Una frazione di mese superiore a 15 giorni conta di solito come mese intero ai fini dei dodicesimi, secondo il CCNL.',
        'Se il tuo contratto prevede la quattordicesima, la stessa logica si applica alla mensilità aggiuntiva di giugno.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Perché la tredicesima netta è più bassa dello stipendio mensile',
        paragraphs: [
          'A parità di lordo, la tredicesima netta è quasi sempre inferiore al netto di una mensilità ordinaria. La ragione è fiscale: sulle mensilità aggiuntive l’art. 23, comma 2, lettera b), del DPR 600/1973 prevede la ritenuta con gli scaglioni ragguagliati a mese ma senza le detrazioni per lavoro dipendente (art. 13 TUIR) e per familiari a carico (art. 12 TUIR), che invece riducono l’IRPEF sulle mensilità ordinarie. Non è un errore del datore di lavoro e non significa che la tredicesima sia tassata con un’aliquota speciale: a fine anno il conguaglio ricalcola l’imposta sul reddito complessivo applicando le detrazioni spettanti sull’intero anno.',
          'Anche le addizionali regionale e comunale non vengono trattenute sulla tredicesima: sono determinate sul reddito complessivo in sede di conguaglio e trattenute a rate nell’anno successivo. Un calcolatore che sottrae le addizionali dalla tredicesima sta quindi applicando una regola che in busta paga non esiste.',
        ],
      },
      {
        heading: 'Dodicesimi: assunzione, cessazione e assenze',
        paragraphs: [
          'La tredicesima matura mese per mese: per ogni mese di servizio spetta un dodicesimo della retribuzione mensile. Chi è stato assunto a settembre, ad esempio, matura quattro dodicesimi (settembre-dicembre) se il rapporto è attivo a fine anno; chi cessa in corso d’anno riceve i dodicesimi maturati con l’ultima busta paga. In molti contratti una frazione di mese superiore a 15 giorni viene conteggiata come mese intero.',
          'Alcune assenze riducono la maturazione (ad esempio aspettativa non retribuita o sciopero), mentre altre sono coperte da integrazioni INPS o del datore secondo il CCNL, come maternità, malattia e infortunio entro i limiti contrattuali. Il simulatore considera solo i mesi indicati dall’utente: verifica sul cedolino o nel CCNL come sono state trattate le tue assenze.',
        ],
      },
      {
        heading: 'Quando viene pagata',
        paragraphs: [
          'Per i lavoratori dipendenti privati la tredicesima è di solito erogata con la busta paga di dicembre, entro i termini previsti dal contratto collettivo (spesso entro il 24 dicembre). Per i dipendenti pubblici gestiti da NoiPA il pagamento avviene a metà dicembre, mentre i pensionati INPS la ricevono con la rata di dicembre. Le date esatte variano per settore e contratto: fanno fede il CCNL e il cedolino.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Mensile lordo di 2.000 euro, anno intero',
        scenario: 'Retribuzione mensile lorda di 2.000 euro e 12 mesi maturati.',
        solution: 'Lorda 2.000,00 €; INPS 9,19% = 183,80 €; imponibile 1.816,20 €; IRPEF 23% = 417,73 €; netta stimata 1.398,47 €.',
      },
      {
        title: 'RAL 35.000 euro su 13 mensilità',
        scenario: 'RAL di 35.000 euro, contratto a 13 mensilità, anno intero.',
        solution: 'Lorda 35.000 / 13 = 2.692,31 €; INPS 247,42 €; imponibile 2.444,88 €; IRPEF 573,48 € (primo scaglione mensile più 33% sulla quota oltre 2.333,33 €); netta stimata 1.871,41 €.',
      },
      {
        title: 'Assunzione in corso d’anno: 9 dodicesimi',
        scenario: 'Mensile lordo di 2.000 euro e 9 mesi maturati.',
        solution: 'Lorda 2.000 × 9 / 12 = 1.500,00 €; INPS 137,85 €; imponibile 1.362,15 €; IRPEF 313,29 €; netta stimata 1.048,86 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Tredicesima netta stimata per RAL (13 mensilità, anno intero, INPS 9,19%)',
      description: 'Esempi calcolati con gli scaglioni mensili 2026 e senza detrazioni, come nel simulatore.',
      headers: ['RAL', 'Lorda', 'INPS', 'Imponibile', 'IRPEF', 'Netta stimata'],
      rows: [
        ['20.000 €', '1.538,46 €', '141,38 €', '1.397,08 €', '321,33 €', '1.075,75 €'],
        ['25.000 €', '1.923,08 €', '176,73 €', '1.746,35 €', '401,66 €', '1.344,69 €'],
        ['30.000 €', '2.307,69 €', '212,08 €', '2.095,62 €', '481,99 €', '1.613,62 €'],
        ['35.000 €', '2.692,31 €', '247,42 €', '2.444,88 €', '573,48 €', '1.871,41 €'],
        ['40.000 €', '3.076,92 €', '282,77 €', '2.794,15 €', '688,74 €', '2.105,42 €'],
        ['50.000 €', '3.846,15 €', '353,46 €', '3.492,69 €', '919,26 €', '2.573,44 €'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Aspettarsi lo stesso netto di una mensilità ordinaria.',
        howToAvoid: 'Sulla tredicesima non si applicano le detrazioni da lavoro dipendente e per familiari: il netto è normalmente più basso a parità di lordo.',
      },
      {
        mistake: 'Sottrarre le addizionali regionale e comunale dalla tredicesima.',
        howToAvoid: 'Le addizionali non sono trattenute sulle mensilità aggiuntive: si regolano con il conguaglio e a rate l’anno successivo.',
      },
      {
        mistake: 'Dividere la RAL per 12 anche con contratto a 13 o 14 mensilità.',
        howToAvoid: 'La lorda di un anno intero è la retribuzione mensile: dalla RAL si divide per le mensilità contrattuali.',
      },
      {
        mistake: 'Dimenticare i dodicesimi in caso di assunzione o cessazione in corso d’anno.',
        howToAvoid: 'Moltiplica la mensilità per i mesi maturati e dividi per 12; verifica nel CCNL il trattamento delle frazioni di mese e delle assenze.',
      },
    ],
    practicalApplications: [
      'Stimare in anticipo l’importo netto della tredicesima di dicembre.',
      'Verificare in modo indicativo le trattenute sul cedolino di dicembre.',
      'Confrontare scenari di RAL, mensilità contrattuali e mesi maturati.',
    ],
    nlpEntities: [
      {
        name: 'Art. 23 DPR 600/1973',
        type: 'Norma sulle ritenute',
        description: 'Disciplina le ritenute IRPEF del datore di lavoro, comprese quelle sulle mensilità aggiuntive senza detrazioni.',
      },
      {
        name: 'INPS',
        type: 'Istituto previdenziale',
        description: 'Gestione previdenziale a cui sono versati i contributi trattenuti anche sulla tredicesima.',
      },
      {
        name: 'CCNL',
        type: 'Contratto collettivo',
        description: 'Contratto collettivo nazionale che disciplina mensilità aggiuntive, maturazione e tempi di pagamento.',
      },
    ],
    glossary: [
      {
        term: 'Dodicesimi',
        definition: 'Quote mensili di maturazione della tredicesima: un dodicesimo per ogni mese di servizio.',
      },
      {
        term: 'Mensilità aggiuntiva',
        definition: 'Retribuzione ulteriore rispetto alle dodici mensilità ordinarie, come tredicesima e quattordicesima.',
      },
      {
        term: 'Conguaglio',
        definition: 'Ricalcolo di fine anno (o di fine rapporto) dell’IRPEF e delle addizionali sul reddito complessivo, con applicazione delle detrazioni spettanti.',
      },
    ],
    limitations:
      'Simulazione indicativa 2026: contributi ipotizzati al 9,19% (aliquota ordinaria; possono variare per settore, contratto, apprendistato e sopra la prima fascia pensionabile), IRPEF mensile senza detrazioni e senza addizionali, nessuna voce accessoria (premi, straordinari, indennità) nella lorda. Non considera assenze, integrazioni INPS, trattamento integrativo, conguagli o regimi speciali; non è un cedolino né una consulenza fiscale. Fonti: art. 23 DPR 600/1973, TUIR artt. 11-13, INPS e Agenzia delle Entrate.',
    faqs: [
      {
        question: 'Come si calcola la tredicesima lorda?',
        answer: 'Per un anno intero è pari alla retribuzione mensile lorda ordinaria; dalla RAL si ottiene dividendo per le mensilità del contratto (13 o 14). Per periodi inferiori all’anno matura in dodicesimi: mensilità × mesi di servizio / 12.',
      },
      {
        question: 'Perché la tredicesima netta è più bassa dello stipendio mensile?',
        answer: 'Perché sulle mensilità aggiuntive non si applicano le detrazioni da lavoro dipendente e per familiari a carico (art. 23, comma 2, lettera b, DPR 600/1973). A parità di lordo l’IRPEF trattenuta è quindi più alta; il conguaglio di fine anno riequilibra il totale.',
      },
      {
        question: 'Sulla tredicesima si pagano le addizionali regionale e comunale?',
        answer: 'Non vengono trattenute sulla tredicesima: sono determinate sul reddito complessivo in sede di conguaglio e trattenute a rate nell’anno successivo.',
      },
      {
        question: 'Quanta tredicesima spetta se sono stato assunto in corso d’anno?',
        answer: 'Un dodicesimo per ogni mese di servizio. Con mensile lordo di 2.000 euro e 9 mesi maturati, la lorda è 1.500 euro e la netta stimata dal simulatore è 1.048,86 euro.',
      },
      {
        question: 'La quattordicesima si calcola allo stesso modo?',
        answer: 'Sì, dove il CCNL la prevede: stessa maturazione in dodicesimi, stessi contributi e stessa ritenuta IRPEF senza detrazioni. Cambiano periodo di maturazione e mese di pagamento, di solito giugno.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-naspi', 'calcolo-tfr', 'calcolo-rata-mutuo'],
    relatedArticleSlugs: ['tredicesima-come-si-calcola', 'aliquote-irpef-2026', 'detrazioni-lavoro-dipendente-2026'],
  },
  'calcolo-isee': {
    slug: 'calcolo-isee',
    h1: 'Calcolo ISEE 2026: Simulatore Ordinario e Prestazioni Familiari',
    introHeading: 'Due valori ISEE dallo stesso nucleo: ordinario e per specifiche prestazioni familiari',
    introText:
      'Dal 1° gennaio 2026 esistono due valori ISEE. L’ISEE ordinario, calcolato con il D.P.C.M. 159/2013, vale per la generalità delle prestazioni. L’ISEE per specifiche prestazioni familiari e per l’inclusione, introdotto dalla legge 30 dicembre 2025, n. 199 (art. 1, comma 208) e chiarito dall’INPS con il messaggio n. 102 del 12 gennaio 2026, vale solo per Assegno di Inclusione, Supporto per la Formazione e il Lavoro, Assegno unico e universale, bonus asilo nido e bonus nuovi nati: per queste prestazioni la franchigia sulla casa di abitazione sale a 91.500 euro (120.000 euro nei Comuni capoluogo delle Città metropolitane) e le maggiorazioni della scala di equivalenza per i figli sono rafforzate. Questo simulatore mostra entrambi i valori fianco a fianco, con le stesse franchigie e la stessa scala applicate dall’INPS.',
    secondaryIntroText:
      'L’attestazione ISEE scade il 31 dicembre di ogni anno: per il 2027 serve una nuova DSU, con redditi 2025 e patrimoni al 31 dicembre 2025. Il simulatore non compila la DSU e non produce un’attestazione valida: la composizione dell’ISR (redditi esenti, trattamenti, assegni), i nuclei speciali (universitario, socio-sanitario), l’ISEE corrente e i requisiti specifici di ciascuna prestazione restano fuori dal modello e vanno verificati con INPS o un CAF.',
    formulaSection: {
      formulaTitle: 'Formula ISEE e franchigie applicate',
      formulaText: 'ISE = ISR + 20% × ISP\nISEE = ISE / scala di equivalenza',
      explanation:
        'L’ISR è la somma dei redditi del nucleo da DSU, ridotta della deduzione del canone di locazione (fino a 7.000 euro, +500 euro per figlio oltre il secondo; alternativa alla casa di proprietà). L’ISP somma il patrimonio mobiliare netto (titoli di Stato e prodotti postali esclusi fino a 50.000 euro; franchigia 6.000 euro + 2.000 euro per componente oltre il primo, massimo 10.000 euro, +1.000 euro per figlio oltre il secondo), la casa di abitazione rilevante (valore IMU meno mutuo residuo, sopra la franchigia conta per due terzi dell’eccedenza) e gli altri immobili al valore IMU netto. La scala base va da 1,00 (1 componente) a 2,85 (5 componenti), +0,35 per componente ulteriore e +0,50 per persona con disabilità medio-grave o non autosufficiente.',
      steps: [
        'Inserisci componenti, figli conviventi e persone con disabilità del nucleo.',
        'Inserisci i redditi del nucleo da DSU e, se in affitto, il canone annuo registrato.',
        'Inserisci patrimonio mobiliare e la quota in titoli di Stato o prodotti postali.',
        'Inserisci valore IMU e mutuo residuo della casa, gli altri immobili e l’eventuale capoluogo metropolitano.',
        'Confronta ISEE ordinario e ISEE per prestazioni familiari con il dettaglio di ISR, ISP e scala.',
      ],
    },
    howToUse: {
      steps: [
        'Parti dall’esempio precompilato (nucleo di 4, 2 figli) e sostituisci i valori con i tuoi dati DSU: redditi dell’anno di riferimento e patrimoni al 31 dicembre del secondo anno precedente.',
        'Se vivi in affitto lascia la casa a 0 e inserisci il canone annuo del contratto registrato: la deduzione è alternativa alla franchigia sulla casa di proprietà.',
        'Indica separatamente titoli di Stato, buoni e libretti postali: sono esclusi dal mobiliare fino a 50.000 euro per nucleo.',
        'Attiva il capoluogo di Città metropolitana solo se la casa è in uno dei 15 Comuni capoluogo elencati sotto il pulsante.',
        'Leggi i due valori: l’ordinario per la generalità delle prestazioni, il familiare solo per ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati.',
      ],
      tips: [
        'La casa conta al valore IMU (rendita catastale rivalutata), non al prezzo di mercato, e al netto del mutuo residuo per l’acquisto.',
        'Un campo vuoto non vale zero: per le voci non presenti inserisci 0, così il simulatore non inventa dati.',
        'Per l’attestazione valida presenta la DSU su INPS o tramite CAF: il simulatore non verifica i requisiti delle singole prestazioni.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Franchigia casa: 52.500 euro ordinario, 91.500 euro familiare',
        paragraphs: [
          'Nell’ISEE ordinario la casa di abitazione, al netto del mutuo residuo, non rileva fino a 52.500 euro di valore IMU, incrementati di 2.500 euro per ogni figlio convivente successivo al secondo; sopra la soglia rileva per due terzi della sola eccedenza (D.P.C.M. 159/2013, art. 5, comma 2). Per le cinque prestazioni familiari la soglia sale a 91.500 euro, o 120.000 euro se la casa è nel Comune capoluogo di una Città metropolitana, con incremento di 2.500 euro per ogni figlio convivente successivo al primo (L. 199/2025, art. 1, comma 208).',
          'Nell’esempio precompilato la casa netta vale 110.000 euro (150.000 di valore IMU meno 40.000 di mutuo): nell’ordinario rilevano 38.333,33 euro, nel familiare solo 10.666,67 euro, perché la franchigia è 94.000 euro con due figli.',
        ],
      },
      {
        heading: 'Scala di equivalenza e maggiorazioni per figli',
        paragraphs: [
          'La scala base è 1,00 per 1 componente, 1,57 per 2, 2,04 per 3, 2,46 per 4, 2,85 per 5 e +0,35 per ogni componente ulteriore. Le maggiorazioni per figli nell’ordinario sono 0 con due figli, 0,20 con tre, 0,35 con quattro e 0,50 con cinque o più; nel valore per prestazioni familiari diventano 0,10, 0,25, 0,40 e 0,55. Si aggiungono 0,50 per ogni componente con disabilità medio-grave o non autosufficiente. Le maggiorazioni per figli minorenni con entrambi i genitori lavoratori o nucleo monoparentale (Allegato 1, lettere b e c) non sono nel simulatore.',
        ],
      },
      {
        heading: 'Scadenza 31 dicembre e DSU 2027',
        paragraphs: [
          'Ogni attestazione ISEE scade il 31 dicembre dell’anno di presentazione. Dal 1° gennaio 2027 occorre una nuova DSU con redditi 2025 e patrimoni posseduti al 31 dicembre 2025: saldi e giacenze medie dei rapporti finanziari, valore IMU degli immobili e mutui residui a quella data. Preparare in anticipo giacenze medie, targhe, contratti di locazione registrati e certificazioni di disabilità riduce le omissioni, che sono la prima causa di attestazioni con difformità.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Nucleo di 4, due figli, casa di proprietà',
        scenario: 'Redditi DSU 30.000 euro, patrimonio mobiliare 15.000 euro, casa valore IMU 150.000 euro con mutuo residuo 40.000 euro, nessun altro immobile.',
        solution: 'Mobiliare netto 5.000 euro (franchigia 10.000). Ordinario: casa rilevante 38.333,33 euro, ISP 43.333,33, ISE 38.666,67, scala 2,46, ISEE 15.718,16 euro. Prestazioni familiari: franchigia casa 94.000 euro, casa rilevante 10.666,67, ISP 15.666,67, ISE 33.133,33, scala 2,56, ISEE 12.942,71 euro.',
      },
      {
        title: 'Famiglia in affitto con titoli di Stato',
        scenario: 'Nucleo di 3, tre figli conviventi dichiarati nel modello, redditi 20.000 euro, canone annuo 9.000 euro, mobiliare 80.000 euro di cui 60.000 in titoli di Stato.',
        solution: 'Titoli esclusi 50.000 euro (tetto per nucleo) e deduzione canone 7.500 euro (7.000 + 500 per il terzo figlio): ISR 12.500 euro prima degli altri passaggi del simulatore.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Usare il valore per prestazioni familiari per qualsiasi bonus o agevolazione.',
        howToAvoid: 'Vale solo per ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati; per il resto conta l’ISEE ordinario.',
      },
      {
        mistake: 'Inserire il prezzo di mercato della casa invece del valore IMU.',
        howToAvoid: 'La DSU usa il valore ai fini IMU al netto del mutuo residuo per l’acquisto, non la stima commerciale.',
      },
      {
        mistake: 'Dimenticare giacenze medie, titoli e rapporti finanziari di tutti i componenti.',
        howToAvoid: 'Il mobiliare comprende saldi e giacenze medie; titoli di Stato e prodotti postali vanno indicati per l’esclusione fino a 50.000 euro.',
      },
      {
        mistake: 'Presentare la DSU 2027 con redditi e patrimoni dell’anno sbagliato.',
        howToAvoid: 'Dal 1° gennaio 2027 servono redditi 2025 e patrimoni al 31 dicembre 2025; l’attestazione precedente scade il 31 dicembre 2026.',
      },
    ],
    practicalApplications: [
      'Stimare in anticipo l’ISEE ordinario e quello per prestazioni familiari prima della DSU.',
      'Capire quanto franchigia casa e maggiorazioni figli abbassano il valore per Assegno unico e bonus.',
      'Preparare i dati DSU 2027 verificando l’effetto di mobiliare, titoli di Stato e canone di locazione.',
    ],
    nlpEntities: [
      {
        name: 'ISEE ordinario',
        type: 'Indicatore economico',
        description: 'Valore ISEE per la generalità delle prestazioni, con franchigia casa di 52.500 euro.',
      },
      {
        name: 'ISEE per prestazioni familiari',
        type: 'Indicatore economico',
        description: 'Valore con franchigia casa di 91.500 o 120.000 euro, solo per ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati.',
      },
      {
        name: 'DSU',
        type: 'Dichiarazione',
        description: 'Dichiarazione Sostitutiva Unica presentata a INPS o CAF per ottenere l’attestazione ISEE.',
      },
    ],
    glossary: [
      {
        term: 'ISR',
        definition: 'Indicatore della situazione reddituale: somma dei redditi del nucleo da DSU, al netto delle deduzioni previste.',
      },
      {
        term: 'ISP',
        definition: 'Indicatore della situazione patrimoniale: mobiliare e immobiliare rilevanti dopo franchigie ed esclusioni.',
      },
      {
        term: 'Franchigia',
        definition: 'Quota di patrimonio che non entra nel calcolo, come i 52.500 euro sulla casa nell’ISEE ordinario.',
      },
      {
        term: 'Scala di equivalenza',
        definition: 'Parametro che rapporta l’ISE alla composizione del nucleo; più è alto, più l’ISEE si abbassa.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: applica formula, franchigie casa e mobiliare, esclusione titoli fino a 50.000 euro, deduzione canone e maggiorazioni figli/disabilità, ma non la composizione completa dell’ISR, i nuclei speciali, l’ISEE corrente, le maggiorazioni per figli minorenni di cui all’Allegato 1 lettere b e c né i requisiti delle singole prestazioni. Non è una DSU e non determina l’accesso a bonus: per l’attestazione valida usa INPS o un CAF.',
    faqs: [
      {
        question: 'Perché il simulatore mostra due valori ISEE?',
        answer: 'Dal 2026 l’INPS calcola anche un ISEE per specifiche prestazioni familiari e per l’inclusione, con franchigia casa più alta e maggiorazioni figli rafforzate. Vale solo per ADI, SFL, Assegno unico, bonus asilo nido e bonus nuovi nati; per le altre prestazioni conta l’ordinario.',
      },
      {
        question: 'La franchigia di 91.500 euro vale per tutte le prestazioni?',
        answer: 'No. Vale solo per le cinque prestazioni familiari indicate dalla L. 199/2025. Nell’ISEE ordinario la franchigia casa resta 52.500 euro, +2.500 euro per figlio oltre il secondo.',
      },
      {
        question: 'I titoli di Stato contano nel patrimonio mobiliare?',
        answer: 'Titoli di Stato, buoni fruttiferi e libretti postali sono esclusi fino a 50.000 euro per nucleo; l’eccedenza rientra nel mobiliare e poi si applica la franchigia ordinaria.',
      },
      {
        question: 'Quando scade l’ISEE e cosa serve per il 2027?',
        answer: 'L’attestazione scade il 31 dicembre. Dal 1° gennaio 2027 serve una nuova DSU con redditi 2025 e patrimoni al 31 dicembre 2025.',
      },
      {
        question: 'Il risultato è un ISEE valido per chiedere un bonus?',
        answer: 'No. È una simulazione con le regole principali, non un’attestazione: presenta la DSU tramite INPS o CAF e verifica i requisiti della prestazione.',
      },
    ],
    relatedToolSlugs: ['calcolo-assegno-unico', 'calcolo-assegno-inclusione', 'calcolo-supporto-formazione-lavoro', 'calcolo-bonus-asilo-nido', 'calcolo-bonus-nuovi-nati', 'calcolo-bonus-mamme', 'calcolo-congedo-parentale', 'calcolo-bonus-sociale-bollette'],
    relatedArticleSlugs: ['guida-pratica-calcolo-isee', 'assegno-unico-2027-importi-e-rinnovo-isee', 'bonus-mamme-2026-2027-importi-e-domanda', 'bonus-sociale-bollette-2027-soglie-importi-e-dsu'],
  },
  'calcolo-assegno-unico': {
    slug: 'calcolo-assegno-unico',
    h1: 'Calcolo Assegno Unico 2026 e Stima 2027 da ISEE',
    introHeading: 'Quanto spetta al mese per i figli, in base all’ISEE per prestazioni familiari',
    introText:
      'L’assegno unico e universale per i figli a carico (D.Lgs. 230/2021) è un importo mensile per ciascun figlio, determinato dall’ISEE per specifiche prestazioni familiari e per l’inclusione: è il valore ISEE più basso, con franchigia casa di 91.500 euro, che il nostro simulatore ISEE calcola accanto all’ordinario. Nel 2026, con la tabella INPS della circolare n. 7 del 30 gennaio 2026, per ogni figlio minorenne spettano 203,80 euro al mese con ISEE fino a 17.468,51 euro, a scalare fino a 58,30 euro con ISEE da 46.582,71 euro o senza ISEE valido; per i figli da 18 a 20 anni con i requisiti si va da 99,10 a 29,10 euro. A questi importi si aggiungono le maggiorazioni per figli piccoli, nuclei numerosi, disabilità, madre under 21 ed entrambi i genitori lavoratori.',
    secondaryIntroText:
      'Attenzione alle scadenze: l’attestazione ISEE scade il 31 dicembre. Gennaio e febbraio 2027 sono pagati con l’ISEE valido al 31 dicembre 2026; con una nuova DSU entro il 28 febbraio 2027 l’importo corretto continua da marzo, senza DSU da marzo arrivano gli importi minimi, e presentando la DSU entro il 30 giugno 2027 si recuperano gli arretrati da marzo. La domanda di assegno unico già accolta non va ripresentata: va rinnovato solo l’ISEE. Gli importi 2027 nel simulatore sono una stima con l’indice provvisorio +3,2% (decreto 13 novembre 2026, Gazzetta Ufficiale n. 274): la tabella ufficiale INPS arriverà con la circolare di fine gennaio 2027.',
    formulaSection: {
      formulaTitle: 'Come si determina l’importo mensile',
      formulaText: 'Totale = somma degli importi base per figlio (fascia ISEE) + maggiorazioni spettanti',
      explanation:
        'La tabella INPS divide l’ISEE in circa 250 fasce larghe circa 116 euro: a ogni fascia corrisponde un importo per figlio minorenne, uno per i figli 18-20 anni, la maggiorazione per ciascun figlio successivo al secondo e quella per entrambi i genitori lavoratori. Le maggiorazioni fisse non dipendono dalla fascia: +50% per i figli sotto 1 anno a qualsiasi ISEE, +50% da 1 a 3 anni solo nei nuclei con almeno tre figli e ISEE entro la soglia massima, 150 euro al mese per i nuclei con quattro o più figli, 23,30 euro per figlio minorenne se la madre ha meno di 21 anni e importi fissi per la disabilità dei figli minorenni (99,10 euro media, 110,60 grave, 122,30 non autosufficienza, valori 2026).',
      steps: [
        'Inserisci l’ISEE per prestazioni familiari dell’attestazione, oppure attiva “Senza ISEE” per gli importi minimi.',
        'Conta i figli per fascia di età: sotto 1 anno, 1-3, 4-17 e 18-20 anni con i requisiti.',
        'Indica quanti figli minorenni hanno disabilità media, grave o non autosufficienza (già conteggiati nelle fasce di età).',
        'Attiva le maggiorazioni per entrambi i genitori lavoratori e madre under 21, se spettano.',
        'Leggi il totale mensile con il dettaglio voce per voce; per il 2027 ricorda che è una stima.',
      ],
    },
    howToUse: {
      steps: [
        'Parti dall’esempio precompilato (ISEE familiare 12.942,71 euro, 2 figli minorenni, entrambi i genitori lavoratori) e sostituisci i valori con i tuoi.',
        'Usa l’ISEE per prestazioni familiari dell’attestazione, non l’ISEE ordinario: se non lo conosci, stimarlo con il simulatore ISEE collegato sopra il calcolatore.',
        'Se l’ISEE è scaduto o non lo hai, attiva “Senza ISEE”: il simulatore applica gli importi minimi, come farebbe l’INPS da marzo senza DSU.',
        'Confronta 2026 ufficiale e 2027 stimato con l’interruttore dell’anno; la stima 2027 usa l’indice provvisorio +3,2%.',
      ],
      tips: [
        'La domanda di assegno unico già accolta resta valida: ogni gennaio va rinnovata solo la DSU per il nuovo ISEE.',
        'DSU entro il 28 febbraio 2027: importo corretto da marzo senza interruzioni; entro il 30 giugno 2027 recuperi anche gli arretrati da marzo.',
        'Un campo vuoto non vale zero: per le fasce senza figli inserisci 0.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Importi 2026 per fascia ISEE: da 203,80 a 58,30 euro',
        paragraphs: [
          'Con ISEE per prestazioni familiari fino a 17.468,51 euro spettano gli importi pieni: 203,80 euro per figlio minorenne, 99,10 euro per figlio 18-20 anni e per ciascun figlio successivo al secondo, 34,90 euro per figlio minorenne se entrambi i genitori hanno reddito da lavoro. Con ISEE da 46.582,71 euro, o senza ISEE valido, spettano i minimi: 58,30 euro per minorenne, 29,10 euro per 18-20 anni, 17,40 euro dal terzo figlio in poi e nessuna maggiorazione per entrambi i genitori lavoratori. Nel mezzo l’importo scende fascia per fascia: ad esempio con ISEE di 25.000 euro il minorenne vale 165,90 euro e la maggiorazione due redditi 25,90 euro.',
        ],
      },
      {
        heading: 'Maggiorazioni: figli piccoli, nuclei numerosi, disabilità',
        paragraphs: [
          'Per i figli sotto 1 anno l’importo base è maggiorato del 50% a qualsiasi livello di ISEE; la stessa maggiorazione vale da 1 a 3 anni solo nei nuclei con almeno tre figli e ISEE non superiore alla soglia massima. Dal terzo figlio in poi si aggiunge la maggiorazione di fascia per ciascun figlio successivo al secondo, e i nuclei con quattro o più figli ricevono anche 150 euro fissi al mese, non rivalutati. Per i figli minorenni con disabilità spettano importi fissi aggiuntivi secondo il grado (media, grave, non autosufficienza), uguali in tutte le fasce ISEE; per i figli con disabilità l’assegno spetta senza limiti di età, ma il simulatore modella solo la maggiorazione dei minorenni.',
        ],
      },
      {
        heading: 'Rinnovo ISEE 2027: scadenze 28 febbraio e 30 giugno',
        paragraphs: [
          'L’attestazione ISEE scade il 31 dicembre 2026. Le mensilità di gennaio e febbraio 2027 sono calcolate sull’ISEE valido al 31 dicembre 2026; da marzo 2027 conta il nuovo ISEE. Presentando la DSU 2027 entro il 28 febbraio l’importo corretto prosegue da marzo; senza DSU, da marzo l’INPS paga gli importi minimi e la DSU presentata entro il 30 giugno 2027 fa recuperare gli arretrati da marzo. Nell’esempio della guida la differenza è netta: 477,40 euro al mese nel 2026, circa 492,60 euro stimati nel 2027 con ISEE rinnovato, ma solo 120,40 euro da marzo 2027 senza rinnovo.',
        ],
      },
      {
        heading: 'Stima 2027: indice provvisorio +3,2%, tabella INPS a fine gennaio',
        paragraphs: [
          'Importi e soglie ISEE dell’assegno unico si rivalutano ogni anno con l’indice dei prezzi al consumo (art. 4, comma 11, D.Lgs. 230/2021): nel 2026 l’INPS ha applicato +1,4%. Per il 2027 il decreto MEF-Lavoro del 13 novembre 2026 (Gazzetta Ufficiale n. 274 del 24 novembre 2026) fissa l’indice provvisorio a +3,2%: applicandolo agli importi 2026 si stimano 210,30 euro massimi e 60,20 euro minimi per figlio minorenne, con soglie ISEE di 18.027,50 e 48.073,36 euro. Sono stime dichiarate: i valori ufficiali arriveranno con la circolare INPS di fine gennaio 2027 e aggiorneremo il simulatore.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Due figli minorenni, ISEE familiare 12.942,71 euro, entrambi i genitori lavoratori',
        scenario: 'La famiglia dell’esempio del simulatore ISEE: nucleo di 4, due figli minorenni, ISEE per prestazioni familiari sotto la soglia per gli importi pieni.',
        solution: '2026: 2 × (203,80 + 34,90) = 477,40 euro al mese. Stima 2027: 2 × (210,30 + 36,00) = 492,60 euro. Senza rinnovo ISEE, da marzo 2027: 2 × 60,20 = 120,40 euro, con arretrati recuperabili con DSU entro il 30 giugno 2027.',
      },
      {
        title: 'ISEE 25.000 euro, due figli minorenni, entrambi i genitori lavoratori',
        scenario: 'Fascia intermedia della tabella INPS 2026: minorenne 165,90 euro, maggiorazione due redditi 25,90 euro.',
        solution: '2 × (165,90 + 25,90) = 383,60 euro al mese nel 2026.',
      },
      {
        title: 'Tre figli, uno sotto 1 anno, ISEE sotto la soglia piena',
        scenario: 'Tre figli minorenni di cui uno sotto 1 anno e due da 4 a 17 anni, un solo genitore lavoratore, ISEE fino a 17.468,51 euro.',
        solution: 'Base 3 × 203,80 = 611,40 euro, maggiorazione +50% sul neonato 101,90 euro, maggiorazione dal terzo figlio 99,10 euro: totale 812,40 euro al mese nel 2026.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Usare l’ISEE ordinario invece di quello per prestazioni familiari.',
        howToAvoid: 'Dal 2026 l’assegno unico si calcola sull’ISEE per specifiche prestazioni familiari, di solito più basso grazie alla franchigia casa di 91.500 euro: è il secondo valore dell’attestazione e del nostro simulatore ISEE.',
      },
      {
        mistake: 'Ripresentare la domanda di assegno unico ogni gennaio.',
        howToAvoid: 'La domanda accolta resta valida: va rinnovata solo la DSU per il nuovo ISEE, entro il 28 febbraio per non scendere ai minimi da marzo.',
      },
      {
        mistake: 'Dimenticare la DSU e scoprire a marzo l’importo minimo.',
        howToAvoid: 'Senza ISEE valido da marzo spettano i minimi; la DSU entro il 30 giugno fa recuperare gli arretrati da marzo, ma nel frattempo l’assegno crolla.',
      },
      {
        mistake: 'Trattare la stima 2027 come importo ufficiale.',
        howToAvoid: 'Il +3,2% è l’indice provvisorio del decreto di novembre 2026: gli importi ufficiali 2027 arriveranno con la circolare INPS di fine gennaio.',
      },
    ],
    practicalApplications: [
      'Stimare l’assegno mensile prima della DSU o al cambio di ISEE.',
      'Valutare quanto vale rinnovare l’ISEE entro febbraio rispetto ai minimi da marzo.',
      'Verificare l’effetto delle maggiorazioni per neonati, terzo figlio e disabilità.',
    ],
    nlpEntities: [
      {
        name: 'Assegno unico e universale',
        type: 'Prestazione INPS',
        description: 'Importo mensile per figlio a carico, determinato dall’ISEE per prestazioni familiari (D.Lgs. 230/2021).',
      },
      {
        name: 'ISEE per prestazioni familiari',
        type: 'Indicatore economico',
        description: 'Valore ISEE con franchigia casa di 91.500 euro usato per assegno unico, ADI, SFL, bonus nido e nuovi nati.',
      },
      {
        name: 'Circolare INPS n. 7/2026',
        type: 'Fonte ufficiale',
        description: 'Tabella ufficiale degli importi e delle soglie ISEE dell’assegno unico per il 2026 (Allegato 1).',
      },
    ],
    glossary: [
      {
        term: 'Fascia ISEE',
        definition: 'Intervallo di ISEE, largo circa 116 euro nel 2026, a cui la tabella INPS assegna un importo per figlio.',
      },
      {
        term: 'Maggiorazione',
        definition: 'Importo aggiuntivo per condizioni specifiche: figli piccoli, dal terzo figlio, disabilità, madre under 21, entrambi i genitori lavoratori.',
      },
      {
        term: 'Importi minimi',
        definition: 'Valori spettanti con ISEE oltre la soglia massima o senza ISEE valido: 58,30 euro per minorenne nel 2026.',
      },
      {
        term: 'DSU',
        definition: 'Dichiarazione Sostitutiva Unica da presentare ogni anno per ottenere la nuova attestazione ISEE.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: applica le fasce e le maggiorazioni principali della tabella INPS 2026 e una stima 2027 dichiarata, ma non modella i requisiti dei figli 18-20 anni, la ripartizione 50/50 tra genitori separati, la decorrenza dal settimo mese di gravidanza, le variazioni in corso d’anno né la maggiorazione per disabilità dei figli maggiorenni. Non è una determinazione INPS: per domanda, variazioni e importo ufficiale usa il portale INPS o un patronato.',
    faqs: [
      {
        question: 'Quanto spetta di assegno unico con ISEE fino a 17.468,51 euro?',
        answer: 'Nel 2026 spettano gli importi pieni: 203,80 euro al mese per figlio minorenne, 99,10 euro per figlio 18-20 anni con i requisiti, più le maggiorazioni spettanti (ad esempio 34,90 euro per minorenne se entrambi i genitori lavorano).',
      },
      {
        question: 'Cosa succede se non rinnovo l’ISEE entro febbraio 2027?',
        answer: 'Gennaio e febbraio 2027 sono pagati con il vecchio ISEE; da marzo, senza nuova DSU, l’INPS paga gli importi minimi. Presentando la DSU entro il 30 giugno 2027 recuperi gli arretrati da marzo.',
      },
      {
        question: 'Devo ripresentare la domanda di assegno unico nel 2027?',
        answer: 'No, se la domanda è già accolta resta valida: va rinnovata solo la DSU per il nuovo ISEE. La domanda va aggiornata solo se cambiano le condizioni, ad esempio una nascita.',
      },
      {
        question: 'Gli importi 2027 del simulatore sono ufficiali?',
        answer: 'No, sono una stima con l’indice provvisorio +3,2% del decreto 13 novembre 2026. Gli importi ufficiali 2027 arriveranno con la circolare INPS di fine gennaio 2027.',
      },
      {
        question: 'Quale ISEE devo inserire, ordinario o familiare?',
        answer: 'Quello per specifiche prestazioni familiari e per l’inclusione, il secondo valore dell’attestazione dal 2026: è quello che l’INPS usa per l’assegno unico.',
      },
    ],
    relatedToolSlugs: ['calcolo-isee', 'calcolo-bonus-asilo-nido', 'calcolo-bonus-nuovi-nati', 'calcolo-bonus-mamme', 'calcolo-congedo-parentale'],
    relatedArticleSlugs: ['assegno-unico-2027-importi-e-rinnovo-isee', 'bonus-mamme-2026-2027-importi-e-domanda', 'guida-pratica-calcolo-isee'],
  },
  'calcolo-bonus-asilo-nido': {
    slug: 'calcolo-bonus-asilo-nido',
    h1: 'Calcolo Bonus Asilo Nido 2026 e 2027 da ISEE e Retta',
    introHeading: 'Quanto rimborsa l’INPS della retta, in base a nascita e ISEE minorenni neutralizzato',
    introText:
      'Il bonus asilo nido (art. 1, comma 355, L. 232/2016) rimborsa parte della retta di nidi, micronidi, sezioni primavera, spazi gioco e servizi educativi in contesto domiciliare autorizzati, per bambini sotto i tre anni. L’importo dipende dalla data di nascita e dall’ISEE per specifiche prestazioni familiari e per l’inclusione riferito al minore (ISEE minorenni), neutralizzato degli importi di Assegno unico percepiti: per i nati dal 1° gennaio 2024 spettano fino a 3.600 euro l’anno con ISEE neutralizzato fino a 40.000 euro, e 1.500 euro oltre la soglia o senza ISEE valido o difforme. Per i nati prima del 2024, nel 2026, le fasce sono 3.000 euro fino a 25.000,99 euro di ISEE, 2.500 euro da 25.001 a 40.000 euro e 1.500 euro oltre o senza ISEE. Le regole 2026 sono nella scheda INPS e nella circolare n. 29 del 27 marzo 2026.',
    secondaryIntroText:
      'Attenzione alle scadenze: il 31 dicembre 2026 è l’ultimo giorno per presentare la domanda per il 2026 e le ricevute delle mensilità 2026 vanno caricate entro il 30 aprile 2027, a pena di decadenza. L’ISEE scade il 31 dicembre: per la mensilità di gennaio 2027 conta l’ISEE valido a fine dicembre 2026, da febbraio serve la DSU rinnovata, altrimenti si scende al minimo di 1.500 euro l’anno senza arretrati per i mesi passati. Per il 2027 il simulatore applica gli importi della normativa vigente: le istruzioni INPS 2027 non sono ancora pubblicate (nel 2026 il servizio è stato aperto il 31 marzo, messaggio n. 1136/2026) e aggiorneremo la pagina quando usciranno.',
    formulaSection: {
      formulaTitle: 'Formula: fascia, rata mensile e tetto della retta',
      formulaText:
        'ISEE neutralizzato = ISEE prestazioni familiari − (Assegno unico percepito ÷ parametro scala di equivalenza)\nRimborso mensile = minore tra retta documentata e rata massima della fascia (max 11 mensilità)',
      explanation:
        'Le rate INPS sono 10 mensilità uguali più un’undicesima di conguaglio: 327,27 euro (conguaglio 327,30) per il tetto di 3.600 euro, 272,73 euro (272,70) per 3.000 euro, 227,27 euro (227,30) per 2.500 euro e 136,37 euro (136,30) per il minimo di 1.500 euro. Il rimborso non supera mai la retta effettivamente pagata e documentata con fattura o ricevuta e pagamento tracciabile. L’esempio di neutralizzazione della circolare INPS: ISEE 41.000 euro, Assegno unico percepito 3.100 euro, parametro 3,10 → 41.000 − 1.000 = 40.000 euro, quindi fascia piena per un bambino nato dal 2024.',
      steps: [
        'Scegli l’anno: 2026 con le istruzioni INPS pubblicate, 2027 secondo la normativa vigente.',
        'Indica se il bambino è nato dal 1° gennaio 2024 o prima (le fasce pre-2024 valgono solo nel 2026).',
        'Inserisci l’ISEE minorenni neutralizzato, oppure calcolalo con l’aiuto avanzato da ISEE familiare, Assegno unico percepito e parametro della scala; senza ISEE valido attiva il minimo.',
        'Inserisci retta mensile pagata e mensilità richieste, da 1 a 11.',
        'Leggi fascia, rimborso mensile e totale e costo residuo a carico della famiglia.',
      ],
    },
    howToUse: {
      steps: [
        'Parti dall’esempio precompilato (ISEE neutralizzato 12.942,71 euro, retta 520 euro, 11 mensilità) e sostituisci i valori con i tuoi.',
        'Usa l’ISEE per prestazioni familiari riferito al minore, non l’ISEE ordinario: se non lo conosci, stimarlo con il simulatore ISEE collegato sopra il calcolatore.',
        'Se conosci solo l’ISEE familiare non neutralizzato, attiva il calcolo avanzato e inserisci Assegno unico percepito e parametro della scala dall’attestazione.',
        'Se l’ISEE è scaduto, difforme o non lo hai, attiva “Senza ISEE”: il simulatore applica il minimo di 1.500 euro l’anno.',
      ],
      tips: [
        'La domanda presentata dal 2026 resta valida fino ad agosto dell’anno in cui il bambino compie tre anni: ogni anno vanno riselezionate le mensilità e caricate le ricevute.',
        'Una domanda per ciascun figlio, presentata dal genitore che paga la retta e fa parte del nucleo ISEE del bambino.',
        'Un ISEE valido presentato dopo alza l’importo solo per le mensilità successive: niente arretrati per i mesi già pagati al minimo.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Importi per fascia: fino a 3.600 euro per i nati dal 2024',
        paragraphs: [
          'Per i bambini nati dal 1° gennaio 2024 il tetto è 3.600 euro l’anno (10 rate da 327,27 euro e una da 327,30 euro) con ISEE minorenni neutralizzato fino a 40.000 euro; oltre la soglia, o con ISEE assente, difforme, discordante o non calcolabile, spettano 1.500 euro (10 rate da 136,37 euro e una da 136,30 euro). Per i nati prima del 2024, solo per il 2026, i tetti sono 3.000 euro fino a 25.000,99 euro di ISEE, 2.500 euro da 25.001 a 40.000 euro e 1.500 euro oltre o senza ISEE: nel 2027 quei bambini compiono tre anni e il contributo termina ad agosto 2026, quindi le fasce pre-2024 non compaiono nella modalità 2027.',
          'In tutti i casi il contributo è mensile, per un massimo di 11 mensilità per anno solare, e non può superare la retta pagata e documentata. Non è cumulabile con la detrazione IRPEF per le spese di frequenza degli asili nido: va scelta la misura più conveniente per la famiglia.',
        ],
      },
      {
        heading: 'Quale ISEE conta: minorenni, prestazioni familiari, neutralizzato',
        paragraphs: [
          'Dal 2026 conta l’ISEE per specifiche prestazioni familiari e per l’inclusione riferito al minore, lo stesso usato per l’Assegno unico, con franchigia casa di 91.500 euro. Da questo valore l’INPS neutralizza, cioè sottrae, la quota di Assegno unico percepita rapportata al parametro della scala di equivalenza, così l’assegno non fa salire l’ISEE e non fa scendere il bonus. L’esempio della circolare: ISEE 41.000 euro, Assegno unico 3.100 euro, parametro 3,10 → ISEE neutralizzato 40.000 euro, fascia piena per i nati dal 2024 invece del minimo.',
          'L’INPS guarda l’ISEE in corso di validità l’ultimo giorno del mese precedente la mensilità. Poiché l’attestazione scade il 31 dicembre, per gennaio 2027 conta l’ISEE 2026 valido a fine dicembre, mentre da febbraio 2027 serve la DSU rinnovata: senza, si scende al minimo e un ISEE presentato dopo vale solo per le mensilità successive, senza arretrati. È lo stesso rinnovo che serve per l’Assegno unico, ma per il bonus nido non esiste la finestra di recupero con arretrati.',
        ],
      },
      {
        heading: 'Domanda, ricevute e scadenze 2026-2027',
        paragraphs: [
          'Per il 2026 la domanda si presenta entro il 31 dicembre 2026 sul portale INPS o tramite patronato; dal 2026 la domanda resta valida fino ad agosto dell’anno di compimento dei tre anni, ma ogni anno vanno riselezionate le mensilità e caricati fattura o ricevuta e giustificativo di pagamento tracciabile per ciascun mese. Le ricevute delle mensilità 2026 vanno allegate entro il 30 aprile 2027 a pena di decadenza. Per il 2027 l’INPS non ha ancora annunciato l’apertura del servizio (nel 2026 è stato il 31 marzo, messaggio n. 1136/2026): chi ha già la domanda accolta non la ripresenta, ma dovrà selezionare le mensilità 2027 quando il servizio aprirà.',
          'Le strutture devono essere autorizzate e rientrare nelle categorie del D.Lgs. 65/2017, art. 2: nidi e micronidi, sezioni primavera, spazi gioco e servizi educativi in contesto domiciliare. Le risorse sono finite e assegnate in ordine di caricamento delle ricevute: il simulatore stima l’importo spettante, non garantisce il pagamento.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'ISEE familiare 12.942,71 euro, retta 520 euro, 11 mensilità',
        scenario: 'La famiglia dell’esempio del simulatore ISEE, bambino nato dal 2024: ISEE neutralizzato sotto la soglia dei 40.000 euro, fascia piena.',
        solution: 'Rimborso 327,27 euro al mese per 10 mensilità più 327,30 euro di conguaglio: 3.600 euro l’anno. Costo residuo 192,73 euro al mese, 2.120 euro in totale sulle 11 mensilità.',
      },
      {
        title: 'Retta 280 euro, 10 mensilità, fascia piena',
        scenario: 'Stessa famiglia, retta mensile sotto la rata massima di 327,27 euro.',
        solution: 'La retta viene rimborsata per intero: 280 × 10 = 2.800 euro, costo residuo zero e tetto annuo non raggiunto.',
      },
      {
        title: 'Senza ISEE rinnovato: il minimo di 1.500 euro',
        scenario: 'Stessa famiglia e retta di 520 euro, ma ISEE scaduto o difforme per tutte le 11 mensilità.',
        solution: 'Spettano 136,37 euro al mese più conguaglio: 1.500 euro l’anno. Rinnovare la DSU in tempo, in questo esempio, vale 2.100 euro l’anno; per le mensilità già pagate al minimo non ci sono arretrati.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Inserire l’ISEE ordinario invece di quello minorenni per prestazioni familiari.',
        howToAvoid: 'Conta il valore per specifiche prestazioni familiari riferito al minore, neutralizzato dell’Assegno unico: è il secondo valore dell’attestazione e del nostro simulatore ISEE.',
      },
      {
        mistake: 'Dimenticare la neutralizzazione e rinunciare alla fascia piena.',
        howToAvoid: 'Con ISEE familiare di 41.000 euro e Assegno unico di 3.100 euro con parametro 3,10, l’ISEE che conta è 40.000 euro: usa l’aiuto avanzato del simulatore.',
      },
      {
        mistake: 'Presentare la domanda 2026 dopo il 31 dicembre o caricare le ricevute dopo il 30 aprile 2027.',
        howToAvoid: 'Domanda 2026 entro il 31 dicembre 2026 e documenti di spesa delle mensilità 2026 entro il 30 aprile 2027, a pena di decadenza.',
      },
      {
        mistake: 'Rinnovare l’ISEE a marzo pensando di recuperare gennaio e febbraio.',
        howToAvoid: 'Per il bonus nido un ISEE successivo vale solo per le mensilità seguenti, senza arretrati: rinnova la DSU a gennaio, così febbraio è già coperto.',
      },
      {
        mistake: 'Cumulare bonus nido e detrazione IRPEF sulle stesse rette.',
        howToAvoid: 'Le due misure non sono cumulabili: confronta rimborso INPS e detrazione e scegli quella più conveniente.',
      },
    ],
    practicalApplications: [
      'Stimare il rimborso annuo prima di scegliere nido e mensilità da richiedere.',
      'Valutare quanto vale rinnovare la DSU a gennaio rispetto al minimo da febbraio.',
      'Verificare se la neutralizzazione dell’Assegno unico porta l’ISEE sotto i 40.000 euro.',
    ],
    nlpEntities: [
      {
        name: 'Bonus asilo nido',
        type: 'Prestazione INPS',
        description: 'Contributo per la retta di strutture educative autorizzate per bambini sotto i tre anni (L. 232/2016, art. 1, comma 355).',
      },
      {
        name: 'ISEE minorenni neutralizzato',
        type: 'Indicatore economico',
        description: 'ISEE per prestazioni familiari riferito al minore, al netto della quota di Assegno unico percepita rapportata alla scala di equivalenza.',
      },
      {
        name: 'Circolare INPS n. 29/2026',
        type: 'Fonte ufficiale',
        description: 'Istruzioni 2026 su requisiti, domanda, importi, pagamento e documenti di spesa del bonus asilo nido.',
      },
    ],
    glossary: [
      {
        term: 'Neutralizzazione',
        definition: 'Sottrazione dall’ISEE familiare della quota di Assegno unico percepita divisa per il parametro della scala di equivalenza.',
      },
      {
        term: 'Mensilità',
        definition: 'Mese di frequenza per cui si chiede il rimborso: al massimo 11 per anno solare, con ricevuta e pagamento tracciabile.',
      },
      {
        term: 'Rata di conguaglio',
        definition: 'Undicesima rata che chiude il tetto annuo: ad esempio 327,30 euro dopo dieci rate da 327,27 euro.',
      },
      {
        term: 'ISEE difforme',
        definition: 'Attestazione con omissioni o difformità rilevate dall’INPS: per il bonus nido vale come ISEE assente, quindi minimo.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: applica fasce, rate e tetto della retta secondo scheda INPS e circolare n. 29/2026, con importi 2027 secondo la normativa vigente in attesa delle istruzioni INPS. Non modella il contributo per supporto domiciliare in caso di gravi patologie, il tetto di 1.500 euro per il genitore fuori dal nucleo ISEE del bambino, requisiti di residenza e permessi, né la disponibilità delle risorse, finite e assegnate in ordine di caricamento delle ricevute. Non è una determinazione INPS: per domanda e importo ufficiale usa il portale INPS o un patronato.',
    faqs: [
      {
        question: 'Quanto spetta di bonus asilo nido con ISEE fino a 40.000 euro?',
        answer: 'Per i bambini nati dal 1° gennaio 2024 spettano fino a 3.600 euro l’anno, in 10 rate da 327,27 euro più una da 327,30 euro, senza superare la retta documentata. Oltre i 40.000 euro di ISEE neutralizzato, o senza ISEE valido, il tetto scende a 1.500 euro.',
      },
      {
        question: 'Quale ISEE devo inserire nel simulatore?',
        answer: 'L’ISEE per specifiche prestazioni familiari riferito al minore, neutralizzato dell’Assegno unico percepito. Se hai solo l’ISEE familiare, attiva il calcolo avanzato: ISEE meno Assegno unico diviso per il parametro della scala di equivalenza.',
      },
      {
        question: 'Entro quando va presentata la domanda per il 2026?',
        answer: 'Entro il 31 dicembre 2026. Le ricevute delle mensilità 2026 vanno caricate entro il 30 aprile 2027 a pena di decadenza. La domanda resta poi valida fino ad agosto dell’anno in cui il bambino compie tre anni, riselezionando ogni anno le mensilità.',
      },
      {
        question: 'Cosa succede a gennaio e febbraio 2027 se non rinnovo l’ISEE?',
        answer: 'Per gennaio 2027 conta l’ISEE valido al 31 dicembre 2026; da febbraio senza DSU rinnovata si scende al minimo di 1.500 euro l’anno e un ISEE presentato dopo vale solo per le mensilità successive, senza arretrati.',
      },
      {
        question: 'Gli importi 2027 del simulatore sono ufficiali?',
        answer: 'Sono gli importi della normativa vigente, che la legge di bilancio in discussione non modifica nel testo presentato. Le istruzioni INPS 2027 e la data di apertura del servizio non sono ancora pubblicate: aggiorneremo la pagina quando usciranno.',
      },
      {
        question: 'Posso cumulare bonus nido e detrazione IRPEF?',
        answer: 'No, il contributo non è cumulabile con la detrazione fiscale per le spese di frequenza degli asili nido sulle stesse rette.',
      },
    ],
    relatedToolSlugs: ['calcolo-isee', 'calcolo-assegno-unico', 'calcolo-bonus-nuovi-nati', 'calcolo-bonus-mamme', 'calcolo-congedo-parentale'],
    relatedArticleSlugs: ['bonus-asilo-nido-2027-importi-e-domanda', 'bonus-mamme-2026-2027-importi-e-domanda', 'bonus-nuovi-nati-2027-importi-e-domanda'],
  },
  'calcolo-bonus-nuovi-nati': {
    slug: 'calcolo-bonus-nuovi-nati',
    h1: 'Calcolo Bonus Nuovi Nati 2026 e 2027: 1.000 € e Scadenza',
    introHeading: 'Se spettano i 1.000 euro una tantum e entro quando presentare la domanda',
    introText:
      'Il bonus nuovi nati (art. 1, commi 206–208, L. 207/2024) è un contributo di 1.000 euro una tantum per ciascun minore nato, adottato o in affidamento preadottivo dal 1° gennaio 2025, riconosciuto al genitore con ISEE per specifiche prestazioni familiari e per l’inclusione applicabile al minore non superiore a 40.000 euro, neutralizzato degli importi di Assegno unico percepiti. La legge non prevede una data di scadenza della misura e la finanzia con 360 milioni di euro annui dal 2026: per gli eventi 2027 l’importo è quindi quello della normativa vigente, in attesa delle istruzioni INPS 2027. Le regole 2026 sono nella scheda INPS e nella circolare n. 45 del 10 aprile 2026; il servizio 2026 è stato aperto il 14 aprile 2026 (messaggio n. 1268/2026).',
    secondaryIntroText:
      'La scadenza è il punto critico: la domanda va presentata entro 120 giorni dalla nascita o dall’ingresso in famiglia del minore, a pena di decadenza. Chi nasce il 31 dicembre 2026 ha tempo fino al 30 aprile 2027, ma l’ISEE 2026 scade il 31 dicembre: per la domanda nel 2027 serve la DSU rinnovata includendo il neonato. A differenza del bonus asilo nido non esiste un importo minimo: senza ISEE valido alla domanda, o con ISEE neutralizzato oltre 40.000 euro, il bonus non spetta affatto. Per i gemelli servono due domande e spettano 2.000 euro.',
    formulaSection: {
      formulaTitle: 'Formula: soglia ISEE neutralizzato e scadenza di 120 giorni',
      formulaText:
        'ISEE neutralizzato = ISEE prestazioni familiari − (Assegno unico percepito ÷ parametro scala di equivalenza)\nBonus = 1.000 € × numero di figli, se evento dal 01/01/2025 e ISEE neutralizzato ≤ 40.000 €\nScadenza domanda = data dell’evento + 120 giorni',
      explanation:
        'L’esempio di neutralizzazione dell’INPS: ISEE 41.000 euro, Assegno unico percepito 3.100 euro, parametro 3,10 → 41.000 − 1.000 = 40.000 euro, quindi dentro la soglia e bonus spettante. Con ISEE neutralizzato di 40.500 euro, invece, si è sopra la soglia di 500 euro e il bonus è zero: non c’è una fascia ridotta. La scadenza si conta in giorni di calendario dalla data dell’evento: nascita il 15 dicembre 2026 → scadenza 14 aprile 2027; nascita il 1° gennaio 2027 → scadenza 1° maggio 2027, senza proroghe automatiche per festività dichiarate nelle istruzioni 2026, quindi conviene presentare la domanda in anticipo.',
      steps: [
        'Scegli il tipo di evento (nascita, adozione o affidamento preadottivo) e inserisci la data: per adozione e affidamento conta l’ingresso in famiglia.',
        'Indica quanti figli riguardano lo stesso evento: per i gemelli servono due domande.',
        'Inserisci l’ISEE per prestazioni familiari neutralizzato, oppure calcolalo con l’aiuto avanzato da ISEE familiare, Assegno unico percepito e parametro della scala; senza ISEE valido attiva l’apposita opzione.',
        'Leggi esito, margine sotto la soglia dei 40.000 euro, scadenza della domanda e giorni rimanenti.',
      ],
    },
    howToUse: {
      steps: [
        'Parti dall’esempio precompilato (nascita 15 dicembre 2026, ISEE neutralizzato 12.942,71 euro, un figlio) e sostituisci i valori con i tuoi.',
        'Usa l’ISEE per prestazioni familiari applicabile al minore, non l’ISEE ordinario: se non lo conosci, stimarlo con il simulatore ISEE collegato sopra il calcolatore.',
        'Se conosci solo l’ISEE familiare non neutralizzato, attiva il calcolo avanzato e inserisci Assegno unico percepito e parametro della scala dall’attestazione.',
        'Controlla la scadenza calcolata e presenta la domanda sul portale INPS, tramite Contact Center o patronato, ben prima dei 120 giorni.',
      ],
      tips: [
        'Una domanda per ciascun figlio: per i gemelli una sola domanda fa perdere 1.000 euro.',
        'La DSU deve includere il minore: una DSU senza il neonato non dà un ISEE applicabile all’evento.',
        'Se i genitori non vivono insieme, la domanda spetta al genitore che vive con il minore.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Chi ha diritto ai 1.000 euro e quale ISEE conta',
        paragraphs: [
          'Il contributo spetta al genitore di un minore nato, adottato o in affidamento preadottivo dal 1° gennaio 2025, residente in Italia in via continuativa dall’evento alla domanda, con i requisiti di cittadinanza o permesso di soggiorno elencati nella circolare INPS n. 45/2026. Conta l’ISEE per specifiche prestazioni familiari e per l’inclusione applicabile al minore, lo stesso usato per Assegno unico e bonus asilo nido, con franchigia casa di 91.500 euro, neutralizzato degli importi di Assegno unico erogati: così l’assegno non fa salire l’ISEE sopra la soglia dei 40.000 euro.',
          'La soglia è secca: 40.000,00 euro di ISEE neutralizzato danno diritto ai 1.000 euro, 40.000,01 euro no. E senza DSU e ISEE valido alla domanda il bonus è zero, senza l’importo minimo di 1.500 euro che il bonus asilo nido riconosce senza ISEE. Il bonus è cumulabile con Assegno unico e bonus asilo nido e non concorre al reddito complessivo ai fini IRPEF.',
        ],
      },
      {
        heading: 'I 120 giorni: decadenza, servizio 2027 e DSU di gennaio',
        paragraphs: [
          'La domanda, solo telematica (portale o app INPS, Contact Center, patronati), va presentata entro 120 giorni dalla nascita o dall’ingresso in famiglia, a pena di decadenza: oltre il termine il diritto si perde e non si recupera. Per gli eventi di fine 2026 la scadenza cade nel 2027 (nascita 31 dicembre 2026 → 30 aprile 2027), ma l’attestazione ISEE scade il 31 dicembre 2026: a gennaio 2027 va presentata la nuova DSU includendo il neonato, così l’ISEE applicabile al minore è quello aggiornato. È lo stesso rinnovo che serve per Assegno unico e bonus nido.',
          'Per gli eventi 2027 il servizio INPS non è ancora aperto e le istruzioni 2027 non sono pubblicate: nel 2025 il servizio aprì il 17 aprile e nel 2026 il 14 aprile, e in entrambi i casi l’INPS concesse 120 giorni dall’apertura per gli eventi precedenti. È una prassi passata, non una garanzia per il 2027: chi ha un evento a inizio 2027 dovrebbe preparare subito la DSU e controllare il messaggio INPS di apertura, senza dare per scontata la proroga.',
        ],
      },
      {
        heading: '2027: cosa è legge e cosa è ancora proposta',
        paragraphs: [
          'La L. 207/2024 non fissa una data di fine per il bonus e lo finanzia con 360 milioni di euro annui dal 2026, quindi nel 2027 i 1.000 euro continuano secondo la normativa vigente, senza bisogno di proroga. Restano da pubblicare le istruzioni INPS 2027 e la data di apertura del servizio, e aggiorneremo la pagina quando usciranno.',
          'Nella L. 242/2026 (legge di bilancio 2027, GU n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027) il bonus resta 1.000 euro: l’emendamento a 1.500 euro (proposta 58.015) non è entrato nel testo definitivo. La stessa legge istituisce il Fondo “Valore nuovi nati” (art. 1, commi 251–259): 100 euro l’anno dello Stato fino ai 18 anni per i nati dal 1° gennaio 2027, esteso ad adottati e affidamenti con provvedimento dal 2027, posizione INPS aperta entro 3 mesi senza domanda e senza ISEE, versamenti volontari dei familiari con detrazione IRPEF del 19% fino a 1.000 euro l’anno; decreto attuativo entro 180 giorni. Il simulatore applica i 1.000 euro vigenti.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Nascita 15 dicembre 2026, ISEE familiare 12.942,71 euro',
        scenario: 'La famiglia dell’esempio del simulatore ISEE, un figlio: ISEE neutralizzato ampiamente sotto la soglia.',
        solution: 'Spettano 1.000 euro una tantum, con margine di 27.057,29 euro sotto la soglia dei 40.000 euro. Scadenza domanda: 15 dicembre 2026 + 120 giorni = 14 aprile 2027, con DSU 2027 da presentare a gennaio includendo il neonato.',
      },
      {
        title: 'Gemelli, stesso ISEE',
        scenario: 'Due figli per lo stesso evento, ISEE neutralizzato 12.942,71 euro.',
        solution: 'Servono due domande, una per figlio: 1.000 × 2 = 2.000 euro. Una sola domanda farebbe perdere metà del contributo.',
      },
      {
        title: 'Neutralizzazione al limite: ISEE 41.000 euro',
        scenario: 'ISEE prestazioni familiari 41.000 euro, Assegno unico percepito 3.100 euro, parametro scala 3,10.',
        solution: 'ISEE neutralizzato = 41.000 − (3.100 ÷ 3,10) = 40.000 euro: dentro la soglia, bonus spettante. Con ISEE neutralizzato di 40.500 euro, invece, si è sopra di 500 euro e il bonus è zero.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Aspettare oltre i 120 giorni dalla nascita.',
        howToAvoid: 'Il termine è a pena di decadenza: calcola la scadenza con lo strumento e presenta la domanda in anticipo, anche prima di avere tutti gli altri adempimenti.',
      },
      {
        mistake: 'Presentare la DSU senza includere il neonato.',
        howToAvoid: 'L’ISEE deve essere applicabile al minore dell’evento: aggiorna la DSU con il nuovo nato prima della domanda.',
      },
      {
        mistake: 'Usare l’ISEE ordinario o non neutralizzare l’Assegno unico.',
        howToAvoid: 'Conta l’ISEE per prestazioni familiari al netto dell’Assegno unico: con ISEE 41.000 euro e assegno 3.100 euro (parametro 3,10) il valore che conta è 40.000 euro.',
      },
      {
        mistake: 'Una sola domanda per i gemelli.',
        howToAvoid: 'Una domanda per ciascun figlio: due domande, 2.000 euro.',
      },
      {
        mistake: 'Pensare che senza ISEE spetti comunque un minimo, come per il bonus nido.',
        howToAvoid: 'Per il bonus nuovi nati non c’è importo minimo: senza ISEE valido alla domanda il bonus è zero.',
      },
    ],
    practicalApplications: [
      'Calcolare la scadenza esatta dei 120 giorni dalla nascita o dall’ingresso in famiglia.',
      'Verificare se la neutralizzazione dell’Assegno unico porta l’ISEE sotto i 40.000 euro.',
      'Stimare il totale per gemelli o più figli dello stesso evento e pianificare la DSU di gennaio.',
    ],
    nlpEntities: [
      {
        name: 'Bonus nuovi nati',
        type: 'Prestazione INPS',
        description: 'Contributo una tantum di 1.000 euro per figlio nato, adottato o in affidamento preadottivo dal 1° gennaio 2025 (L. 207/2024, art. 1, commi 206–208).',
      },
      {
        name: 'ISEE per prestazioni familiari neutralizzato',
        type: 'Indicatore economico',
        description: 'ISEE per specifiche prestazioni familiari applicabile al minore, al netto degli importi di Assegno unico erogati, con soglia di 40.000 euro.',
      },
      {
        name: 'Circolare INPS n. 45/2026',
        type: 'Fonte ufficiale',
        description: 'Istruzioni 2026 su requisiti, domanda entro 120 giorni, importo, pagamento e trattamento fiscale del bonus nuovi nati.',
      },
    ],
    glossary: [
      {
        term: 'Decadenza',
        definition: 'Perdita definitiva del diritto se la domanda non è presentata entro 120 giorni dall’evento.',
      },
      {
        term: 'Neutralizzazione',
        definition: 'Sottrazione dall’ISEE familiare della quota di Assegno unico percepita divisa per il parametro della scala di equivalenza.',
      },
      {
        term: 'Una tantum',
        definition: 'Importo pagato una sola volta per ciascun figlio, non mensile come Assegno unico e bonus nido.',
      },
      {
        term: 'Affidamento preadottivo',
        definition: 'Inserimento del minore in famiglia in vista dell’adozione: la scadenza decorre dall’ingresso in famiglia.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: applica importo, soglia ISEE neutralizzato e scadenza di 120 giorni secondo scheda INPS e circolare n. 45/2026, con importo 2027 secondo la normativa vigente in attesa delle istruzioni INPS. Non modella in dettaglio requisiti di cittadinanza e permessi, domanda del genitore minorenne o incapace, caso del minore deceduto, trascrizione dell’adozione internazionale, né il Fondo Valore nuovi nati istituito dalla L. 242/2026 (commi 251–259), in vigore dal 1° gennaio 2027; l’emendamento a 1.500 euro non è entrato nel testo definitivo. Il pagamento avviene in ordine cronologico delle domande accolte nei limiti delle risorse annue: il simulatore non garantisce tempi né esito. Per domanda e importo ufficiale usa il portale INPS o un patronato.',
    faqs: [
      {
        question: 'Quanto spetta di bonus nuovi nati e per chi?',
        answer: '1.000 euro una tantum per ciascun minore nato, adottato o in affidamento preadottivo dal 1° gennaio 2025, con ISEE per prestazioni familiari neutralizzato fino a 40.000 euro. Per i gemelli servono due domande e spettano 2.000 euro.',
      },
      {
        question: 'Entro quando va presentata la domanda?',
        answer: 'Entro 120 giorni dalla nascita o dall’ingresso in famiglia, a pena di decadenza. Ad esempio nascita il 15 dicembre 2026 → scadenza 14 aprile 2027; nascita il 31 dicembre 2026 → 30 aprile 2027.',
      },
      {
        question: 'Cosa succede senza ISEE o con ISEE sopra 40.000 euro?',
        answer: 'Il bonus non spetta: a differenza del bonus asilo nido non esiste un importo minimo. Serve una DSU valida includendo il minore e un ISEE neutralizzato non superiore a 40.000 euro alla domanda.',
      },
      {
        question: 'Che cos’è l’ISEE neutralizzato?',
        answer: 'È l’ISEE per prestazioni familiari applicabile al minore al netto della quota di Assegno unico percepita divisa per il parametro della scala di equivalenza. Esempio INPS: 41.000 − (3.100 ÷ 3,10) = 40.000 euro, dentro la soglia.',
      },
      {
        question: 'Il bonus nuovi nati vale anche nel 2027?',
        answer: 'Sì, secondo la normativa vigente: la L. 207/2024 non fissa una data di fine e finanzia la misura con 360 milioni annui dal 2026. Le istruzioni INPS 2027 e l’apertura del servizio non sono ancora pubblicate; nella L. 242/2026 della legge di bilancio 2027 il bonus resta 1.000 euro (l’aumento a 1.500 era un emendamento non entrato nel testo) e compare il Fondo Valore nuovi nati, legge vigente dal 1° gennaio 2027.',
      },
      {
        question: 'È cumulabile con Assegno unico e bonus asilo nido?',
        answer: 'Sì, il bonus nuovi nati è cumulabile con entrambe le misure e non concorre al reddito complessivo ai fini IRPEF.',
      },
    ],
    relatedToolSlugs: ['calcolo-isee', 'calcolo-assegno-unico', 'calcolo-bonus-asilo-nido', 'calcolo-bonus-mamme', 'calcolo-congedo-parentale'],
    relatedArticleSlugs: ['bonus-nuovi-nati-2027-importi-e-domanda', 'bonus-mamme-2026-2027-importi-e-domanda', 'bonus-asilo-nido-2027-importi-e-domanda'],
  },
  'calcolo-bonus-mamme': {
    slug: 'calcolo-bonus-mamme',
    h1: 'Calcolo Bonus Mamme Lavoratrici 2027: 100 € al Mese, Requisiti e Domanda',
    introHeading: 'Quanto spetta nel 2027 (100 € al mese), chi è esclusa e cosa valeva nel 2026',
    introText:
      'Il bonus mamme lavoratrici è un contributo mensile per le madri che lavorano con almeno due figli: nel 2027, secondo la L. 242/2026, art. 1, commi 247–250, in vigore dal 1° gennaio 2027, spettano 100 euro al mese (massimo 1.200 euro l’anno, pagamento trimestrale); nel 2026 erano 60 euro per ciascun mese o frazione di mese lavorato, fino a un massimo di 720 euro nel 2026. Con 2 figli il bonus spetta finché il figlio minore non compie 10 anni, con 3 o più figli finché il minore non compie 18 anni. Rientrano le dipendenti pubbliche e private e le autonome iscritte a gestioni obbligatorie, incluse casse professionali e Gestione Separata; il lavoro domestico è escluso. Il requisito economico non è l’ISEE: conta il reddito da lavoro annuo della madre, che con 2 figli non deve superare 40.000 euro (con 3 o più figli il limite non si applica nel 2027). Le regole operative 2026 sono nella scheda INPS “Nuovo Bonus mamme 2026”, nella circolare INPS n. 106 del 16 ottobre 2026 e nel messaggio n. 3343 del 20 ottobre 2026; la circolare sulla domanda 2027 è in attesa. L’importo è non imponibile e irrilevante ai fini ISEE.',
    secondaryIntroText:
      'La domanda 2026 è chiusa: andava presentata all’INPS entro il 31 dicembre 2026 (entro il 31 gennaio 2027 solo se il requisito si è perfezionato a dicembre 2026), tramite portale INPS con SPID, CIE o CNS, Contact Center o patronati; il pagamento 2026 avviene in unica soluzione. Attenzione all’eccezione più importante: nel 2026, con 3 o più figli e contratto a tempo indeterminato, il bonus non spetta per i mesi a tempo indeterminato, perché vale l’esonero contributivo IVS del 100% della quota a carico della lavoratrice, fino a 3.000 euro l’anno (art. 1, comma 180, L. 213/2023), in scadenza il 31 dicembre 2026. Per il 2027 la L. 242/2026, art. 1, commi 247–250, in vigore dal 1° gennaio 2027, prevede 100 euro al mese strutturali (massimo 1.200 euro, pagamento trimestrale fino a 300 euro), rimozione del limite di reddito per chi ha 3 o più figli e ingresso delle madri con 3 o più figli a tempo indeterminato alla scadenza dell’esonero; date della domanda 2027 in attesa di circolare INPS.',
    formulaSection: {
      formulaTitle: 'Formula: importo mensile per mesi lavorati, con tre esclusioni',
      formulaText:
        'Bonus 2026 = 60 € × mesi (o frazioni) lavorati nel 2026, massimo 720 €\nBonus 2027 (L. 242/2026, in vigore dal 1° gennaio 2027) = 100 € × mesi lavorati, massimo 1.200 €\nRequisiti: 2 figli e minore sotto i 10 anni, oppure 3+ figli e minore sotto i 18 anni; reddito da lavoro della madre ≤ 40.000 € (2027: limite rimosso solo per 3+ figli, secondo la L. 242/2026)',
      explanation:
        'Il calcolo è semplice, ma tre esclusioni azzerano il risultato: il lavoro domestico è sempre escluso; con il figlio minore che ha compiuto 10 anni (2 figli) o 18 anni (3 o più figli) il requisito cessa; nel 2026 le madri con 3 o più figli a tempo indeterminato non ricevono il bonus per i mesi a tempo indeterminato perché hanno l’esonero IVS fino a 3.000 euro l’anno. Anche il reddito è una soglia secca: 40.000,00 euro di reddito da lavoro danno diritto al bonus, 40.000,01 euro no (salvo, nella L. 242/2026 per il 2027, le madri con 3 o più figli, per le quali il limite non si applica). Esempio: 2 figli, minore di 7 anni, dipendente a tempo indeterminato, reddito 35.000 euro, 12 mesi lavorati: 60 × 12 = 720 euro nel 2026; con 8 mesi, 480 euro; nel 2027 secondo la L. 242/2026 sono 100 × 12 = 1.200 euro.',
      steps: [
        'Scegli l’anno: 2027 secondo la L. 242/2026 (predefinito), oppure 2026 per confronto.',
        'Indica se hai 2 figli oppure 3 o più figli, e l’età del figlio minore.',
        'Seleziona il tipo di lavoro: dipendente a tempo indeterminato o determinato, autonoma, oppure lavoro domestico (escluso).',
        'Inserisci il reddito da lavoro annuo della madre (non l’ISEE) e i mesi lavorati nell’anno, da 1 a 12.',
        'Leggi esito, motivo, margine sotto il limite di reddito e confronto con l’altro anno.',
      ],
    },
    howToUse: {
      steps: [
        'Parti dall’esempio precompilato (2 figli, minore di 7 anni, tempo indeterminato, reddito 35.000 euro, 12 mesi) e sostituisci i valori con i tuoi.',
        'Usa il reddito da lavoro della madre, non l’ISEE e non il reddito familiare: è l’errore più frequente, perché le altre misure per i figli (assegno unico, bonus nido, bonus nuovi nati) usano invece l’ISEE per prestazioni familiari.',
        'Se hai 3 o più figli e un contratto a tempo indeterminato, nel 2026 il simulatore mostra zero con la spiegazione dell’esonero IVS: verifica in busta paga la quota contributiva esonerata, che non si ricava dal solo reddito annuo.',
        'Per il 2027 attendi la circolare INPS con le date della domanda; la domanda 2026 è chiusa il 31 dicembre 2026 (31 gennaio 2027 solo se il requisito si è perfezionato a dicembre 2026).',
      ],
      tips: [
        'Conta anche la frazione di mese lavorata: un mese iniziato vale per intero (100 euro nel 2027, 60 euro nel 2026).',
        'I 40 euro al mese erano l’importo del 2025: nel 2026 sono 60 euro, nella L. 242/2026 per il 2027 sono 100 euro.',
        'Il bonus non è automatico: serve la domanda all’INPS (date 2027 in attesa di circolare).',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Chi ha diritto e quale reddito conta',
        paragraphs: [
          'Il bonus spetta alle madri lavoratrici con 2 figli finché il minore compie 10 anni, oppure con 3 o più figli finché il minore compie 18 anni. Rientrano le dipendenti pubbliche e private, a tempo determinato o indeterminato (con l’eccezione per 3 o più figli a tempo indeterminato spiegata sotto), e le lavoratrici autonome iscritte a gestioni previdenziali obbligatorie, incluse le casse professionali e la Gestione Separata. Il lavoro domestico è espressamente escluso, anche con reddito basso.',
          'Il requisito economico è il reddito da lavoro annuo della madre, non superiore a 40.000 euro nel 2026: non è l’ISEE, non è il reddito del nucleo e non include il reddito del partner. La soglia è secca: a 40.000,00 euro il bonus spetta per intero, a 40.000,01 euro non spetta affatto, senza riduzioni graduali. L’importo è di 60 euro per mese o frazione di mese lavorato nel 2026, massimo 720 euro, non imponibile ai fini fiscali e irrilevante per l’ISEE, quindi non fa salire l’indicatore usato per assegno unico e bonus nido.',
        ],
      },
      {
        heading: 'L’eccezione 2026: 3 o più figli a tempo indeterminato ed esonero IVS',
        paragraphs: [
          'Nel 2026 le madri con 3 o più figli assunte a tempo indeterminato non ricevono il bonus mamme per i mesi a tempo indeterminato: per loro resta l’esonero contributivo previsto dall’art. 1, comma 180, della L. 213/2023, cioè il 100% della quota IVS a carico della lavoratrice, fino a un massimo di 3.000 euro l’anno, con le istruzioni della circolare INPS n. 27/2024. L’esonero scade il 31 dicembre 2026 e il suo importo effettivo dipende dalla retribuzione e dalla quota contributiva in busta paga: per questo il simulatore lo segnala ma non lo calcola dal solo reddito annuo, perché la quota IVS non è ricavabile da quel dato.',
          'Il confronto pratico: una madre con 3 figli, tempo indeterminato e reddito di 35.000 euro nel 2026 riceve 0 euro di bonus mamme ma l’esonero IVS in busta paga; una madre con 2 figli nelle stesse condizioni riceve 720 euro di bonus. Secondo la L. 242/2026, dal 2027 l’esonero è abrogato e anche le madri con 3 o più figli a tempo indeterminato entrano nel bonus da 100 euro al mese; domanda 2027 in attesa di circolare INPS.',
        ],
      },
      {
        heading: 'Domanda entro il 31 dicembre 2026 e novità 2027 legge vigente dal 1° gennaio 2027',
        paragraphs: [
          'Il bonus 2026 si ottiene solo su domanda: servizio online INPS “Nuovo Bonus mamme 2026” con SPID, CIE o CNS, Contact Center INPS o patronati. La scadenza è il 31 dicembre 2026; il termine slitta al 31 gennaio 2027 solo se il requisito si perfeziona nel mese di dicembre 2026. L’INPS eroga l’importo in unica soluzione a dicembre 2026, oppure da gennaio 2027 se l’istruttoria si conclude dopo. Chi aspetta gennaio senza rientrare nel caso di dicembre rischia di perdere fino a 720 euro.',
          'Per il 2027 la L. 242/2026, commi 247–250, in vigore dal 1° gennaio 2027, porta il bonus a 100 euro al mese in modo strutturale per le madri con almeno 2 figli e reddito fino a 40.000 euro, massimo 1.200 euro l’anno, pagamento trimestrale fino a 300 euro, rimozione del limite di reddito per chi ha 3 o più figli, ingresso delle madri con 3 o più figli a tempo indeterminato e abrogazione dell’esonero parziale di cui ai commi 219–220 della L. 207/2024. Date della domanda 2027 in attesa di circolare INPS.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: '2 figli, tempo indeterminato, reddito 35.000 euro, 12 mesi',
        scenario: 'Madre dipendente a tempo indeterminato, 2 figli con minore di 7 anni, reddito da lavoro 35.000 euro, 12 mesi lavorati.',
        solution: 'Nel 2026 spettano 60 × 12 = 720 euro, con margine di 5.000 euro sotto il limite di reddito e domanda entro il 31 dicembre 2026. Con 8 mesi lavorati sarebbero 480 euro. Nel 2027, secondo la L. 242/2026, sono 100 × 12 = 1.200 euro, cioè 480 euro in più.',
      },
      {
        title: '3 figli, tempo indeterminato, reddito 35.000 euro',
        scenario: 'Madre dipendente a tempo indeterminato con 3 figli, minore di 5 anni, reddito da lavoro 35.000 euro, 12 mesi lavorati.',
        solution: 'Nel 2026 il bonus mamme è 0 euro: per i mesi a tempo indeterminato vale l’esonero IVS del 100% della quota a carico della lavoratrice, fino a 3.000 euro l’anno, in scadenza il 31 dicembre 2026. Nel 2027, secondo la L. 242/2026, con l’esonero scaduto spettano 100 × 12 = 1.200 euro di bonus.',
      },
      {
        title: '3 figli, autonoma, reddito 45.000 euro',
        scenario: 'Madre autonoma con 3 figli, minore di 5 anni, reddito da lavoro 45.000 euro, 12 mesi lavorati.',
        solution: 'Nel 2026 il bonus è 0 euro: il reddito supera il limite di 40.000 euro di 5.000 euro. Nel 2027, secondo la L. 242/2026, per chi ha 3 o più figli il limite di reddito non si applica e spettano 100 × 12 = 1.200 euro; con 2 figli il limite di 40.000 euro resta invece anche nel 2027.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Bonus mamme 2026 (legge vigente) e 2027 (L. 242/2026, in vigore dal 1° gennaio 2027)',
      description: 'Importi e requisiti a confronto: la colonna 2027 descrive la L. 242/2026, commi 247–250, in vigore dal 1° gennaio 2027; domanda in attesa di circolare INPS.',
      headers: ['Voce', '2026 — legge vigente', '2027 — L. 242/2026'],
      rows: [
        ['Importo mensile', '60 € per mese o frazione', '100 € al mese, strutturale'],
        ['Massimo annuo', '720 € (12 mesi)', '1.200 € (12 mesi)'],
        ['Pagamento', 'Unica soluzione a dicembre 2026 (da gennaio 2027 se istruttoria tardiva)', 'Trimestrale, massimo 300 € a trimestre'],
        ['Figli ed età del minore', '2 figli fino ai 10 anni del minore; 3+ figli fino ai 18 anni', 'Almeno 2 figli; stessi limiti di età secondo il testo'],
        ['Limite di reddito da lavoro', '40.000 € per tutte', '40.000 € con 2 figli; limite rimosso con 3+ figli'],
        ['3+ figli a tempo indeterminato', 'Bonus escluso: esonero IVS fino a 3.000 €/anno, scadenza 31/12/2026', 'Ingresso nel bonus alla scadenza dell’esonero'],
        ['Lavoro domestico', 'Escluso', 'Escluso secondo il testo'],
        ['Scadenza domanda', '31 dicembre 2026 (31 gennaio 2027 solo se requisito perfezionato a dicembre 2026)', 'Date non ancora pubblicate'],
      ],
    },
    secondTableData: {
      title: 'Esempi di importo per mesi lavorati',
      description: 'Totale spettante in base ai mesi o frazioni di mese lavorati, se tutti gli altri requisiti sono rispettati.',
      headers: ['Mesi lavorati', '2026 a 60 €/mese (legge vigente)', '2027 a 100 €/mese (L. 242/2026, in vigore dal 1° gennaio 2027)'],
      rows: [
        ['1 mese', '60 €', '100 €'],
        ['4 mesi', '240 €', '400 €'],
        ['8 mesi', '480 €', '800 €'],
        ['12 mesi', '720 €', '1.200 €'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Usare l’ISEE o il reddito familiare invece del reddito da lavoro della madre.',
        howToAvoid: 'Conta solo il reddito da lavoro annuo della madre, con limite di 40.000 euro nel 2026: l’ISEE serve per assegno unico, bonus nido e bonus nuovi nati, non per il bonus mamme.',
      },
      {
        mistake: 'Pensare che la domanda 2026 sia ancora aperta.',
        howToAvoid: 'La domanda 2026 è chiusa il 31 dicembre 2026; il 31 gennaio 2027 vale solo se il requisito si è perfezionato a dicembre 2026. Per il 2027 attendi la circolare INPS.',
      },
      {
        mistake: 'Pensare che l’importo sia ancora 40 euro al mese.',
        howToAvoid: 'I 40 euro erano l’importo 2025: nel 2026 sono 60 euro al mese (massimo 720 euro); dal 2027 sono 100 euro secondo la L. 242/2026.',
      },
      {
        mistake: 'Con 3 o più figli a tempo indeterminato, aspettarsi il bonus nel 2026.',
        howToAvoid: 'Nel 2026 per i mesi a tempo indeterminato vale l’esonero IVS fino a 3.000 euro l’anno, non il bonus: verifica la quota esonerata in busta paga.',
      },
      {
        mistake: 'Dare per scontato che il bonus arrivi in automatico o in busta paga.',
        howToAvoid: 'Serve la domanda all’INPS: il pagamento 2026 avviene in unica soluzione a dicembre 2026, non mese per mese in busta paga.',
      },
    ],
    practicalApplications: [
      'Verificare se nel 2027 spettano fino a 1.200 euro e preparare la domanda INPS.',
      'Capire se nel 2026 si rientra nel bonus oppure nell’esonero IVS con 3 o più figli a tempo indeterminato.',
      'Confrontare i 100 euro al mese 2027 della L. 242/2026 con i 60 euro del 2026.',
      'Controllare il margine sotto il limite di reddito da lavoro di 40.000 euro.',
    ],
    nlpEntities: [
      {
        name: 'Bonus mamme lavoratrici',
        type: 'Prestazione INPS',
        description: 'Contributo per madri lavoratrici con almeno 2 figli: 60 euro al mese nel 2026 (art. 1, comma 207, L. 199/2025), 100 euro al mese dal 2027 (L. 242/2026, commi 247–250).',
      },
      {
        name: 'Circolare INPS n. 106/2026',
        type: 'Fonte ufficiale',
        description: 'Istruzioni INPS del 16 ottobre 2026 sul Nuovo Bonus mamme 2026: requisiti, importo, domanda entro il 31 dicembre 2026 e pagamento in unica soluzione.',
      },
      {
        name: 'Esonero IVS madri con 3 o più figli',
        type: 'Agevolazione contributiva',
        description: 'Esonero del 100% della quota IVS a carico della lavoratrice a tempo indeterminato con 3 o più figli, massimo 3.000 euro l’anno (L. 213/2023), in scadenza il 31 dicembre 2026.',
      },
    ],
    glossary: [
      {
        term: 'Reddito da lavoro',
        definition: 'Reddito annuo della madre da lavoro dipendente o autonomo: è il requisito economico del bonus, con limite di 40.000 euro nel 2026. Non è l’ISEE.',
      },
      {
        term: 'Esonero IVS',
        definition: 'Esonero dalla quota di contributi previdenziali a carico della lavoratrice: nel 2026 sostituisce il bonus per le madri con 3 o più figli a tempo indeterminato, fino a 3.000 euro l’anno.',
      },
      {
        term: 'Frazione di mese',
        definition: 'Anche un mese lavorato solo in parte conta per intero ai fini dell’importo mensile del bonus.',
      },
      {
        term: 'L. 242/2026',
        definition: 'Legge di bilancio 2027 pubblicata in Gazzetta Ufficiale n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027: commi 247–250 per il bonus mamme a 100 euro al mese.',
      },
    ],
    limitations:
      'Simulazione non ufficiale: applica importo, limiti di età e reddito, esclusione del lavoro domestico e ramo esonero IVS secondo scheda INPS, circolare n. 106/2026 e messaggio n. 3343/2026 per il 2026, e secondo la L. 242/2026, commi 247–250, per il 2027 (circolare INPS sulla domanda 2027 in attesa). Non modella in dettaglio figli adottati o in affidamento, apprendistato, periodi di sospensione del rapporto, calcolo analitico del reddito da lavoro, mesi misti a tempo determinato e indeterminato, né l’importo dell’esonero IVS, che dipende dalla quota contributiva in busta paga. L’età è interpretata come “minore di 10 anni” con 2 figli e “minore di 18 anni” con 3 o più figli: a 10 o 18 anni compiuti il simulatore considera il requisito cessato. Per domanda e importo ufficiale usa il portale INPS o un patronato.',
    faqs: [
      {
        question: 'Quanto spetta di bonus mamme nel 2026 e entro quando va chiesta la domanda?',
        answer: '60 euro per ciascun mese o frazione di mese lavorato nel 2026, massimo 720 euro, con reddito da lavoro della madre fino a 40.000 euro. La domanda all’INPS va presentata entro il 31 dicembre 2026, o entro il 31 gennaio 2027 solo se il requisito si perfeziona a dicembre 2026; il pagamento avviene in unica soluzione a dicembre 2026.',
      },
      {
        question: 'Conta l’ISEE per il bonus mamme?',
        answer: 'No. Conta il reddito da lavoro annuo della madre, non l’ISEE né il reddito familiare. L’ISEE per prestazioni familiari serve invece per assegno unico, bonus asilo nido e bonus nuovi nati.',
      },
      {
        question: 'Ho 3 figli e un contratto a tempo indeterminato: perché il simulatore dà zero nel 2026?',
        answer: 'Perché nel 2026, per i mesi a tempo indeterminato, non spetta il bonus ma l’esonero contributivo IVS del 100% della quota a carico della lavoratrice, fino a 3.000 euro l’anno, in scadenza il 31 dicembre 2026. Secondo la L. 242/2026, dal 2027 anche queste madri entrano nel bonus da 100 euro al mese.',
      },
      {
        question: 'Il bonus mamme 2027 da 100 euro è già legge?',
        answer: 'Sì dal 1° gennaio 2027: L. 242/2026, commi 247–250, 100 euro al mese (massimo 1.200 euro, pagamento trimestrale, limite di reddito rimosso per 3 o più figli); date della domanda in attesa di circolare INPS.',
      },
      {
        question: 'Chi è esclusa dal bonus mamme?',
        answer: 'Le lavoratrici domestiche sono escluse; il bonus cessa quando il figlio minore compie 10 anni con 2 figli o 18 anni con 3 o più figli; nel 2026 è escluso chi ha reddito da lavoro sopra 40.000 euro e, per i mesi a tempo indeterminato, chi ha 3 o più figli e contratto a tempo indeterminato (esonero IVS al suo posto).',
      },
      {
        question: 'Il bonus mamme è imponibile o fa salire l’ISEE?',
        answer: 'No: l’importo 2026 è non imponibile e irrilevante ai fini ISEE, quindi non riduce assegno unico, bonus nido o bonus nuovi nati.',
      },
    ],
    relatedToolSlugs: ['calcolo-assegno-unico', 'calcolo-bonus-asilo-nido', 'calcolo-bonus-nuovi-nati', 'calcolo-isee'],
    relatedArticleSlugs: ['bonus-mamme-2026-2027-importi-e-domanda', 'assegno-unico-2027-importi-e-rinnovo-isee', 'bonus-nuovi-nati-2027-importi-e-domanda'],
  },

  'calcolo-congedo-parentale': {
    slug: 'calcolo-congedo-parentale',
    h1: 'Calcolo Congedo Parentale 2026 e 2027: Mesi all’80% e al 30%',
    introHeading: 'Tre mesi all’80% oggi, 4/5/6 nella L. 242/2026 2027: conta la data di fine maternità',
    introText:
      'Il congedo parentale per i lavoratori dipendenti dura al massimo 10 mesi per la coppia, 11 se il padre ne prende almeno 3, fruibili entro i 14 anni del figlio (artt. 32-34 D.Lgs. 151/2001). I mesi pagati sono 9: 3 non trasferibili per ciascun genitore e 3 condivisi, indennizzati al 30% della retribuzione. Dentro i mesi non trasferibili, fino a 3 mesi complessivi per la coppia sono pagati all’80% se fruiti entro i 6 anni del figlio e se la maternità o paternità è finita dopo il 31 dicembre 2024 (2 mesi se finita dopo il 31 dicembre 2023, 1 mese se dopo il 31 dicembre 2022), secondo INPS circolare n. 95/2025 e circolare n. 130 del 23 dicembre 2026.',
    secondaryIntroText:
      'La L. 242/2026, art. 1, comma 267, in vigore dal 1° gennaio 2027, porta i mesi all’80% a 4 per il primo figlio, 5 per il secondo e 6 dal terzo, ma solo per i dipendenti che finiscono maternità o paternità dopo il 31 dicembre 2026; circolare INPS in attesa. Il comma 268 prevede il contributo baby-sitting per autonomi fino a 500 euro al mese per 3 mesi nel 2027–2029, con decreto entro 60 giorni. Non sono mesi di congedo in più: durata totale (10/11 mesi) e mesi pagati (9) non cambiano, cambia la percentuale. Attenzione al vincolo che molti riassunti saltano: l’80% sta solo nei mesi non trasferibili, massimo 3 per genitore, quindi per arrivare a 4, 5 o 6 mesi l’altro genitore dipendente deve prendere almeno 1, 2 o 3 dei propri mesi.',
    formulaSection: {
      formulaTitle: 'Formula: mesi all’80% e al 30% per retribuzione di riferimento',
      formulaText:
        'Indennità mese all’80% = retribuzione mensile di riferimento × 80%\nIndennità mese al 30% = retribuzione mensile di riferimento × 30%\n2026: max 3 mesi all’80% per coppia. Dal 2027 (L. 242/2026, comma 267): 4 (1° figlio), 5 (2°), 6 (3°+) se maternità/paternità finisce dopo il 31/12/2026',
      explanation:
        'Esempio con retribuzione di riferimento di 1.800 euro: un mese all’80% vale 1.440 euro, un mese al 30% vale 540 euro, quindi ogni mese spostato dal 30% all’80% vale 900 euro in più. Primo figlio, maternità finita il 2 gennaio 2027, madre 3 mesi e padre 1 mese: nella L. 242/2026 4 mesi all’80% = 5.760 euro; con le regole vigenti 3 mesi all’80% e 1 al 30% = 4.860 euro. Se la maternità finisse il 30 dicembre 2026, anche nel 2027 resterebbero 3 mesi all’80%. Il simulatore assegna i mesi all’80% prima al genitore con retribuzione più alta, entro il tetto di 3 mesi non trasferibili per genitore, ed esclude i ratei di tredicesima dalla base.',
      steps: [
        'Scegli le regole: 2026 legge vigente oppure 2027 L. 242/2026.',
        'Indica ordine del figlio e data di fine maternità o paternità: è la data che decide i mesi all’80%.',
        'Inserisci età del figlio e retribuzioni mensili di riferimento di madre e padre.',
        'Indica mesi già fruiti all’80% e al 30% e la ripartizione pianificata tra madre e padre.',
        'Leggi mesi spettanti, applicati, avvisi sul vincolo non trasferibile e confronto tra i due regimi.',
      ],
    },
    howToUse: {
      steps: [
        'Verifica sul provvedimento la data esatta di fine congedo di maternità o paternità.',
        'Prova la ripartizione madre/padre: per 5 o 6 mesi all’80% servono 2 o 3 mesi dell’altro genitore.',
        'Controlla di essere entro i 6 anni del figlio per l’80% ed entro i 14 anni per il congedo.',
        'Presenta la domanda INPS prima dell’inizio del periodo: la domanda tardiva paga solo dalla presentazione.',
      ],
      tips: [
        'I mesi all’80% sono per la coppia, non per ciascun genitore.',
        'Per 4/5/6 mesi servono 1/2/3 mesi dell’altro genitore dipendente.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Il vincolo non trasferibile: perché 6 mesi non sono per tutti',
        paragraphs: ['Secondo la circolare INPS n. 130/2026 i mesi all’80% possono essere solo mesi non trasferibili, non i 3 mesi condivisi della coppia, e ciascun genitore ha 3 mesi non trasferibili. Di conseguenza 4 mesi all’80% richiedono almeno 1 mese dell’altro genitore dipendente, 5 mesi ne richiedono 2 e 6 mesi ne richiedono 3. Se un genitore prende tutto il congedo, se l’altro non è dipendente o in caso di genitore solo, il tetto pratico può restare 3 mesi: testo definitivo e circolare INPS dovranno confermare questi casi, e il simulatore lo segnala invece di promettere 6 mesi a tutti.'],
      },
      {
        heading: 'Oltre i 9 mesi pagati e domanda',
        paragraphs: ['Decimo e undicesimo mese sono pagati al 30% solo se il reddito individuale del genitore è inferiore a 2,5 volte il trattamento minimo annuo (soglia provvisoria 2026: 19.885,13 euro, circolare INPS n. 47/2026); altrimenti sono congedo non pagato. La domanda va presentata all’INPS prima dell’inizio del periodo, online con SPID, CIE o CNS, tramite Contact Center o patronati, con preavviso al datore secondo contratto. Per gli autonomi la L. 242/2026, comma 268, prevede un voucher separato fino a 500 euro al mese per 3 mesi nel 2027-2029, con decreto attuativo ancora atteso: non è nel calcolatore.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Primo figlio, maternità finita il 2 gennaio 2027',
        scenario: 'Retribuzione 1.800 euro per entrambi, madre 3 mesi, padre 1 mese.',
        solution: '2027 (L. 242/2026): 4 mesi all’80% = 4 × 1.440 = 5.760 euro. Regole 2026: 3 × 1.440 + 540 = 4.860 euro. Differenza: 900 euro.',
      },
      {
        title: 'Secondo e terzo figlio',
        scenario: 'Stessa retribuzione di 1.800 euro, ripartizione sufficiente tra i genitori.',
        solution: 'Secondo figlio: 5 mesi all’80% = 7.200 euro (+1.800 rispetto a oggi), con almeno 2 mesi dell’altro genitore. Terzo figlio: 6 mesi = 8.640 euro (+2.700), con almeno 3 mesi dell’altro genitore.',
      },
      {
        title: 'Confine del 31 dicembre 2026',
        scenario: 'Primo figlio, maternità finita il 30 dicembre 2026.',
        solution: 'I mesi aggiuntivi del L. 242/2026 non si applicherebbero: restano 3 mesi all’80%, cioè 4.320 euro a 1.800 euro di retribuzione per i soli mesi all’80%.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Mesi all’80%: oggi e 2027 secondo la L. 242/2026',
      description: 'La colonna 2027 descrive la L. 242/2026, comma 267, in vigore dal 1° gennaio 2027; vale solo se maternità/paternità finisce dopo il 31 dicembre 2026. Circolare INPS in attesa.',
      headers: ['Figlio', 'Oggi (legge vigente)', '2027 L. 242/2026', 'Mesi minimi altro genitore'],
      rows: [
        ['Primo', '3 mesi all’80%', '4 mesi all’80%', '1'],
        ['Secondo', '3 mesi all’80%', '5 mesi all’80%', '2'],
        ['Terzo e successivi', '3 mesi all’80%', '6 mesi all’80%', '3'],
        ['Mesi pagati totali', '9 (3+3 non trasferibili, 3 condivisi)', '9 (invariati)', '—'],
        ['Durata congedo coppia', '10 mesi, 11 se padre ≥3', '10/11 mesi (invariata)', '—'],
      ],
    },
    secondTableData: {
      title: 'Valore di un mese a 1.800 euro di retribuzione',
      description: 'Importi lordi di riferimento, ratei di tredicesima esclusi.',
      headers: ['Mese', 'Importo', 'Differenza'],
      rows: [
        ['All’80%', '1.440 €', '+900 € rispetto al 30%'],
        ['Al 30%', '540 €', '—'],
        ['4 mesi all’80%', '5.760 €', '+900 € rispetto a 3 all’80% + 1 al 30%'],
      ],
    },
    commonMistakes: [
      { mistake: 'Pensare che i mesi all’80% siano per ciascun genitore.', howToAvoid: 'Sono complessivi per la coppia, fruibili in alternativa tra madre e padre, dentro i mesi non trasferibili.' },
      { mistake: 'Credere che nel 2027 aumentino i mesi di congedo.', howToAvoid: 'Durata totale e mesi pagati non cambiano nella L. 242/2026: cambia solo la percentuale di alcuni mesi.' },
      { mistake: 'Ignorare la data di fine maternità.', howToAvoid: 'Dopo il 31 dicembre 2026 è la condizione per 4/5/6 mesi nella L. 242/2026; prima restano le regole vigenti.' },
      { mistake: 'Usare l’80% dopo i 6 anni del figlio.', howToAvoid: 'L’80% vale entro i 6 anni; il congedo e il 30% arrivano fino ai 14 anni.' },
    ],
    practicalApplications: [
      'Decidere la ripartizione madre/padre prima che finisca la maternità.',
      'Stimare quanto vale un mese in più all’80% sulla propria retribuzione.',
      'Verificare se la data di fine maternità rientra nel confine del 31 dicembre 2026.',
    ],
    nlpEntities: [
      { name: 'Congedo parentale', type: 'Istituto INPS', description: 'Astensione facoltativa dei genitori dipendenti entro i 14 anni del figlio, artt. 32-34 D.Lgs. 151/2001.' },
      { name: 'Circolare INPS n. 130/2026', type: 'Fonte ufficiale', description: 'Computo e indennizzo dei periodi di congedo parentale: 30 giorni = 1 mese, mesi non trasferibili prima dei condivisi.' },
    ],
    glossary: [
      { term: 'Mesi non trasferibili', definition: 'I 3 mesi di ciascun genitore che non possono essere ceduti all’altro: solo lì può stare l’indennità all’80%.' },
      { term: 'L. 242/2026', definition: 'Legge di bilancio 2027, GU n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027.' },
    ],
    limitations:
      'Simulazione non ufficiale per lavoratori dipendenti: applica mesi spettanti, tetto di 3 mesi non trasferibili per genitore, limiti di 6 anni per l’80% e 14 anni per il congedo, tetto di 9 mesi pagati e regola oltre i 9 mesi secondo artt. 32-34 D.Lgs. 151/2001 e circolari INPS 95/2025 e 130/2026; i 4/5/6 mesi 2027 sono dal L. 242/2026, in vigore dal 1° gennaio 2027, e genitore solo e singolo dipendente sono trattati prudenzialmente con tetto di 3 mesi all’80% in attesa di testo definitivo e circolare. Non modella ratei di tredicesima nella base giornaliera, integrazioni CCNL del datore (spesso fino al 100%), autonomi e Gestione separata, malattia del figlio, congedo a ore, part-time verticale/misto né adozione/affidamento in dettaglio. Retribuzione inserita come riferimento mensile lordo: l’indennità ufficiale usa la retribuzione media giornaliera. Verifica sempre su INPS o con un patronato.',
    faqs: [
      { question: 'Quanti mesi di congedo parentale sono pagati all’80% oggi?', answer: 'Fino a 3 mesi complessivi per la coppia, dentro i mesi non trasferibili ed entro i 6 anni del figlio, se la maternità o paternità è finita dopo il 31 dicembre 2024; 2 o 1 mese per chi l’ha finita prima.' },
      { question: 'I 4, 5 o 6 mesi all’80% del 2027 sono già legge?', answer: 'Sì: L. 242/2026, art. 1, comma 267, in vigore dal 1° gennaio 2027. Valgono solo per chi finisce maternità o paternità dopo il 31 dicembre 2026; circolare INPS in attesa.' },
      { question: 'Perché per 6 mesi all’80% devono prenderli entrambi i genitori?', answer: 'Perché l’80% sta solo nei mesi non trasferibili, massimo 3 per genitore (circolare INPS 130/2026): 4 mesi richiedono almeno 1 mese dell’altro genitore, 5 ne richiedono 2, 6 ne richiedono 3.' },
      { question: 'Quanto vale un mese all’80% con retribuzione di 1.800 euro?', answer: '1.440 euro lordi di riferimento, contro 540 euro al 30%: la differenza è 900 euro per mese, ratei di tredicesima esclusi.' },
      { question: 'Fino a che età del figlio si può prendere il congedo?', answer: 'Entro i 14 anni del figlio; i mesi all’80% però solo entro i 6 anni.' },
    ],
    relatedToolSlugs: ['calcolo-indennita-maternita-paternita', 'calcolo-bonus-mamme', 'calcolo-bonus-nuovi-nati', 'calcolo-assegno-unico'],
    relatedArticleSlugs: ['congedo-parentale-2027-mesi-80-per-cento', 'indennita-maternita-paternita-2027-come-si-calcola', 'bonus-nuovi-nati-2027-importi-e-domanda'],
  },
  'calcolo-indennita-maternita-paternita': {
    slug: 'calcolo-indennita-maternita-paternita',
    h1: 'Calcolo Indennità Maternità e Paternità: 5 Mesi all’80% e 10 Giorni al 100%',
    introHeading: 'Maternità obbligatoria 5 mesi all’80%, paternità 10 giorni al 100%: date e importi',
    introText:
      'Per le lavoratrici dipendenti il congedo di maternità dura 5 mesi, di regola 2 mesi prima della data presunta del parto e 3 mesi dopo il parto, con il giorno del parto che si aggiunge (artt. 16 e seguenti D.Lgs. 151/2001, scheda INPS). L’indennità è pari all’80% della retribuzione media globale giornaliera dell’ultimo periodo di paga prima del congedo (artt. 22-23), di solito anticipata in busta paga dal datore. Molti CCNL integrano fino al 100%: il simulatore mostra le due colonne separatamente e non assume nessuna integrazione.',
    secondaryIntroText:
      'Con la flessibilità (art. 20) si può lavorare fino a 1 mese prima del parto e prendere 4 mesi dopo (1+4), oppure prendere tutti i 5 mesi dopo il parto (0+5), con attestazione del medico specialista SSN o convenzionato e del medico competente, da consegnare solo al datore di lavoro (circolare INPS 106/2022). Il padre dipendente ha 10 giorni lavorativi di congedo di paternità obbligatorio al 100% della retribuzione, 20 per parto plurimo, fruibili anche non consecutivi da 2 mesi prima della data presunta a 5 mesi dopo il parto, anche durante la maternità della madre (art. 27-bis). La data di fine maternità stimata è anche la chiave per i mesi di congedo parentale all’80% aggiuntivi nella L. 242/2026 2027.',
    formulaSection: {
      formulaTitle: 'Formula: 80% maternità, 100% paternità, date dalla data presunta',
      formulaText:
        'Indennità maternità mensile = retribuzione mensile di riferimento × 80%\nTotale maternità = indennità mensile × 5 mesi\nPaternità = retribuzione padre / giorni lavorativi mese × 10 giorni (20 parto plurimo) al 100%',
      explanation:
        'Esempio con retribuzione di 1.800 euro: maternità 1.440 euro al mese, 7.200 euro in 5 mesi, con differenza di 360 euro al mese rispetto alla retribuzione piena; con integrazione CCNL al 100%, se prevista dal contratto, il totale sarebbe 9.000 euro. Padre con 1.800 euro e 22 giorni lavorativi: circa 81,82 euro al giorno, 818,18 euro per 10 giorni e 1.636,36 euro per 20 giorni di parto plurimo. Con data presunta 15 marzo 2027: 2+3 dal 15 gennaio al 15 giugno 2027, 1+4 dal 15 febbraio al 15 luglio, 0+5 dal 15 marzo al 15 agosto; finestra paternità 15 gennaio–15 agosto 2027. Date stimate: il giorno del parto si aggiunge e parto anticipato o posticipato sposta la fine.',
      steps: [
        'Inserisci retribuzione mensile lorda di riferimento della madre.',
        'Indica la data presunta del parto e scegli articolazione 2+3, 1+4 o 0+5.',
        'Segnala l’integrazione CCNL al 100% solo se il tuo contratto la prevede.',
        'Inserisci retribuzione del padre, giorni lavorativi al mese e parto plurimo.',
        'Leggi importi, date stimate, finestra paternità e avvisi.',
      ],
    },
    howToUse: {
      steps: [
        'Verifica sul certificato la data presunta del parto: da lì partono tutte le date.',
        'Per 1+4 o 0+5 procurati nel settimo mese le attestazioni mediche per il datore.',
        'Controlla nel CCNL e in busta paga se esiste integrazione fino al 100%.',
        'Comunica al datore i giorni di paternità per iscritto almeno 5 giorni prima, ove possibile.',
      ],
      tips: [
        'Il parto gemellare non allunga la maternità: resta 5 mesi, raddoppia solo la paternità a 20 giorni.',
        'La prescrizione dell’indennità è 1 anno dalla fine del congedo.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Parto anticipato, posticipato e interdizione',
        paragraphs: ['Se il parto avviene dopo la data presunta, ai 3 mesi post partum si aggiungono i giorni tra data presunta ed effettiva; se il parto è anticipato, dopo il parto spettano 3 mesi più i giorni ante partum non goduti, anche se il totale supera i 5 mesi. L’interdizione anticipata o prorogata disposta da ASL o Ispettorato territoriale del lavoro per gravidanza a rischio o mansioni incompatibili resta fuori da questo calcolo: in quei casi date e importi seguono il provvedimento. In adozione o affidamento preadottivo la maternità è 5 mesi dall’ingresso in famiglia (in Italia per l’adozione internazionale); affidamento non preadottivo 3 mesi entro 5.'],
      },
      {
        heading: 'Chi resta fuori dal simulatore',
        paragraphs: ['Il calcolatore è per dipendenti. Autonome e Gestione separata hanno indennità all’80% su base diversa (retribuzione convenzionale o 1/365 del reddito) e senza obbligo di astensione: la guida le riassume senza calcolarle. Il congedo di paternità alternativo (morte, grave infermità o abbandono della madre, affidamento esclusivo) e la sospensione per ricovero neonatale sono spiegati in guida ma non modellati. Spetta anche al genitore intenzionale il congedo di paternità obbligatorio, dopo Corte Costituzionale 115/2025 e messaggi INPS 2450/2025 e 3322/2025.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Madre 1.800 euro, data presunta 15 marzo 2027, 2+3',
        scenario: 'Retribuzione madre e padre 1.800 euro, nessun parto plurimo, nessuna integrazione CCNL assunta.',
        solution: 'Maternità 1.440 euro al mese, 7.200 euro in 5 mesi, dal 15 gennaio al 15 giugno 2027 stimati. Paternità 10 giorni ≈ 818,18 euro, finestra 15 gennaio–15 agosto 2027.',
      },
      {
        title: 'Retribuzioni 2.500 e 1.400 euro',
        scenario: 'Stessa durata di 5 mesi, cambia solo la retribuzione di riferimento.',
        solution: 'A 2.500 euro: 2.000 euro al mese, 10.000 euro totali; padre a 2.500 euro, 10 giorni ≈ 1.136,36 euro. A 1.400 euro: 1.120 euro al mese, 5.600 euro totali.',
      },
      {
        title: 'Parto plurimo',
        scenario: 'Gemelli, retribuzioni 1.800 euro.',
        solution: 'Maternità invariata: 5 mesi, 7.200 euro all’80%. Paternità raddoppiata: 20 giorni lavorativi ≈ 1.636,36 euro al 100%.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Maternità, paternità obbligatorio e congedo parentale a confronto',
      description: 'Regole per dipendenti secondo D.Lgs. 151/2001 e schede INPS verificate il 26 dicembre 2026.',
      headers: ['Istituto', 'Durata', 'Indennità', 'Finestra'],
      rows: [
        ['Maternità', '5 mesi (+ giorno del parto)', '80% (CCNL spesso 100%)', '2+3, 1+4 o 0+5 dalla data presunta'],
        ['Paternità obbligatorio', '10 giorni lavorativi, 20 plurimo', '100%', 'Da −2 mesi data presunta a +5 mesi parto'],
        ['Congedo parentale', '10/11 mesi coppia', '80% fino a 3 mesi, poi 30%', 'Entro i 14 anni del figlio'],
      ],
    },
    secondTableData: {
      title: 'Date stimate con data presunta 15 marzo 2027',
      description: 'Stime sulla data presunta: giorno del parto a sé, parto anticipato o posticipato sposta la fine.',
      headers: ['Articolazione', 'Inizio stimato', 'Fine stimata', 'Certificati'],
      rows: [
        ['2+3 ordinaria', '15/01/2027', '15/06/2027', 'Certificato gravidanza'],
        ['1+4 flessibilità', '15/02/2027', '15/07/2027', 'Medico SSN + medico competente'],
        ['0+5 dopo il parto', '15/03/2027', '15/08/2027', 'Medico SSN + medico competente'],
        ['Finestra paternità', '15/01/2027', '15/08/2027', 'Comunicazione scritta al datore'],
      ],
    },
    commonMistakes: [
      { mistake: 'Dare per scontata l’integrazione CCNL al 100%.', howToAvoid: 'L’INPS paga l’80%: il restante 20% esiste solo se il contratto collettivo lo prevede, verifica CCNL e busta paga.' },
      { mistake: 'Pensare che i gemelli allunghino la maternità.', howToAvoid: 'La durata resta 5 mesi anche per parto gemellare; raddoppiano solo i giorni di paternità, da 10 a 20.' },
      { mistake: 'Inviare i certificati di flessibilità all’INPS.', howToAvoid: 'Dal 2022 la documentazione medica per 1+4 e 0+5 va solo al datore di lavoro (circolare INPS 106/2022).' },
      { mistake: 'Confondere paternità obbligatorio e congedo parentale del padre.', howToAvoid: 'I 10 giorni al 100% sono un istituto distinto, fruibile anche durante la maternità; il congedo parentale è successivo e pagato all’80%/30%.' },
    ],
    practicalApplications: [
      'Pianificare bilancio familiare e date di astensione prima del parto.',
      'Scegliere tra 2+3, 1+4 e 0+5 con date e importi a confronto.',
      'Verificare se la fine maternità supera il 31 dicembre 2026 per il congedo parentale 2027.',
    ],
    nlpEntities: [
      { name: 'Congedo di maternità', type: 'Istituto INPS', description: 'Astensione obbligatoria della lavoratrice dipendente per 5 mesi, artt. 16-23 D.Lgs. 151/2001, indennità 80%.' },
      { name: 'Congedo di paternità obbligatorio', type: 'Istituto INPS', description: '10 giorni lavorativi al 100% per il padre dipendente, 20 per parto plurimo, art. 27-bis D.Lgs. 151/2001.' },
    ],
    glossary: [
      { term: 'Data presunta del parto', definition: 'Data stimata di nascita sul certificato di gravidanza: da lì si calcolano inizio maternità e finestra paternità.' },
      { term: 'Flessibilità', definition: 'Articolazione 1+4 o 0+5 della maternità con attestazioni mediche consegnate al solo datore.' },
    ],
    limitations:
      'Simulazione non ufficiale per lavoratori dipendenti: maternità 5 mesi all’80% della retribuzione di riferimento inserita (l’indennità ufficiale usa la retribuzione media globale giornaliera dell’ultimo periodo di paga, artt. 22-23, ratei inclusi), articolazioni 2+3/1+4/0+5 e date stimate sulla data presunta con giorno del parto a sé; paternità obbligatorio 10/20 giorni lavorativi al 100% con valore giornaliero stimato dividendo la retribuzione mensile per i giorni lavorativi indicati. Integrazione CCNL al 100% mostrata solo come ipotesi selezionata, mai assunta. Non modella interdizione anticipata/prorogata, paternità alternativo, autonome e Gestione separata, ricovero neonatale, adozione/affidamento in dettaglio né ratei di tredicesima nella base. Verifica sempre su INPS, datore o patronato.',
    faqs: [
      { question: 'Quanto spetta in maternità con retribuzione di 1.800 euro?', answer: 'Indennità INPS all’80%: 1.440 euro al mese, 7.200 euro in 5 mesi. Con integrazione CCNL al 100%, se il contratto la prevede, 9.000 euro totali.' },
      { question: 'Si può prendere tutta la maternità dopo il parto?', answer: 'Sì, opzione 0+5, oppure flessibilità 1+4, con attestazione del medico specialista SSN o convenzionato e del medico competente, documentazione solo al datore (circolare INPS 106/2022).' },
      { question: 'Quanti giorni spettano al padre e quanto sono pagati?', answer: '10 giorni lavorativi al 100% della retribuzione, 20 per parto plurimo, da 2 mesi prima della data presunta a 5 mesi dopo il parto, anche non consecutivi e durante la maternità.' },
      { question: 'Il parto gemellare allunga la maternità?', answer: 'No: la durata resta 5 mesi. Raddoppiano solo i giorni di paternità obbligatorio, da 10 a 20.' },
      { question: 'Entro quando si prescrive l’indennità?', answer: 'La prescrizione è 1 anno dalla fine del congedo di maternità o paternità alternativo.' },
    ],
    relatedToolSlugs: ['calcolo-congedo-parentale', 'calcolo-bonus-nuovi-nati', 'calcolo-bonus-mamme', 'calcolo-assegno-unico'],
    relatedArticleSlugs: ['indennita-maternita-paternita-2027-come-si-calcola', 'congedo-parentale-2027-mesi-80-per-cento', 'bonus-nuovi-nati-2027-importi-e-domanda'],
  },
  'calcolo-naspi': {
    slug: 'calcolo-naspi',
    h1: 'Calcolo NASpI 2026 e 2027: Importo Lordo, Durata e Décalage',
    introHeading: 'NASpI: 75% della retribuzione media, massimo 1.584,70 € nel 2026',
    introText:
      'La NASpI è l’indennità mensile di disoccupazione INPS per i lavoratori dipendenti che perdono involontariamente il lavoro: licenziamento, scadenza del contratto a termine, dimissioni per giusta causa o risoluzione consensuale in conciliazione (D.Lgs. 22/2015 artt. 2-3). Servono lo stato di disoccupazione, che la domanda stessa dichiara, e almeno 13 settimane di contribuzione contro la disoccupazione nei 4 anni precedenti. Dal 1° gennaio 2025 chi si è dimesso volontariamente da un tempo indeterminato nei 12 mesi precedenti deve maturare 13 settimane dopo le dimissioni (circolare INPS 98/2025).',
    secondaryIntroText:
      'La retribuzione media mensile si calcola sugli imponibili previdenziali degli ultimi 4 anni divisi per le settimane di contribuzione e moltiplicati per 4,33. Nel 2026 (circolare INPS 4/2026 del 28 gennaio 2026) la NASpI lorda è il 75% della media fino alla soglia di 1.456,72 euro, più il 25% della parte eccedente, con massimo 1.584,70 euro lordi al mese. Dal primo giorno del 6° mese di fruizione l’importo si riduce del 3% ogni mese (décalage composto, dall’8° mese se hai almeno 55 anni alla domanda) e la durata è metà delle settimane di contribuzione, massimo 104 settimane. I valori 2027 nel simulatore sono una stima +3,2% etichettata: la circolare INPS è attesa a fine gennaio 2027.',
    formulaSection: {
      formulaTitle: 'Formula NASpI: 75% fino a soglia, 25% sopra, tetto mensile',
      formulaText:
        'Media ≤ 1.456,72 € → NASpI = 75% × retribuzione media mensile\nMedia > 1.456,72 € → NASpI = 1.092,54 € + 25% × (media − 1.456,72 €), massimo 1.584,70 €\nDurata = settimane di contribuzione ultimi 4 anni ÷ 2 (max 104), meno settimane già indennizzate',
      explanation:
        'Esempio guida: retribuzione media 1.800 euro e 156 settimane di contribuzione. Importo iniziale 1.092,54 + 25% di 343,28 = 1.178,36 euro lordi al mese; durata 78 settimane, cioè 546 giorni. Con il décalage del 3% dal 6° mese: 6° mese 1.143,01 euro, 12° mese 952,09 euro, 18° mese 793,07 euro, totale lordo stimato circa 18.503 euro su mesi di fruizione da 30 giorni con ultimo mese proporzionato. Cessazione 31 dicembre 2026: domanda entro 68 giorni, cioè entro il 9 marzo 2027, a pena di decadenza.',
      steps: [
        'Calcola o stima la retribuzione media mensile: imponibili ultimi 4 anni ÷ settimane × 4,33.',
        'Inserisci le settimane di contribuzione degli ultimi 4 anni (minimo 13).',
        'Indica settimane già indennizzate da precedenti NASpI, se presenti.',
        'Scegli valori 2026 ufficiali o stima 2027 etichettata.',
        'Segnala se hai almeno 55 anni alla domanda e la data di cessazione.',
        'Leggi importo iniziale, durata, tabella mese per mese e scadenza domanda.',
      ],
    },
    howToUse: {
      steps: [
        'Controlla estratto conto contributivo INPS: settimane e imponibili degli ultimi 4 anni.',
        'Presenta domanda entro 68 giorni dalla cessazione, meglio entro l’8° giorno per la decorrenza piena.',
        'Se inizi un nuovo lavoro, comunica il reddito presunto entro il 31 gennaio via NASpI-Com.',
        'Rispetta gli impegni con il Centro per l’impiego: la NASpI può decadere.',
      ],
      tips: [
        'Il vecchio requisito delle 30 giornate non esiste più dal 2022.',
        'Il décalage si applica anche a chi parte dal massimale.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Domanda entro 68 giorni e decorrenza',
        paragraphs: ['La domanda va presentata all’INPS entro 68 giorni dalla cessazione del rapporto, a pena di decadenza: cessazione 31 dicembre 2026 significa scadenza 9 marzo 2027. Se la domanda arriva entro l’8° giorno dalla cessazione, l’indennità decorre dall’8° giorno; se arriva dopo, decorre dal giorno successivo alla domanda, quindi ogni giorno di ritardo oltre l’ottavo è un giorno di NASpI perso. La domanda vale anche come dichiarazione di immediata disponibilità al lavoro, ma restano gli obblighi di politica attiva con il Centro per l’impiego.'],
      },
      {
        heading: 'Anticipazione, cumulo e reddito presunto',
        paragraphs: ['Chi avvia un’attività autonoma o una ditta individuale può chiedere l’anticipazione della NASpI residua in un’unica soluzione; per le domande dal 1° gennaio 2026 è pagata in due rate, 70% e poi 30% (messaggio INPS 1215/2026): il simulatore mostra il totale residuo stimato, non l’istruttoria. Se durante la NASpI inizi un lavoro subordinato o autonomo, l’indennità si riduce dell’80% del reddito e il reddito presunto va comunicato entro il 31 gennaio (per il 2027, che cade di domenica, invia entro venerdì 29 gennaio via NASpI-Com secondo la prassi degli anni scorsi): cumulo e sospensione non sono modellati in questo calcolo.'],
      },
      {
        heading: 'Chi resta fuori dal simulatore',
        paragraphs: ['Il calcolo è per dipendenti in disoccupazione involontaria e mostra importi lordi: la NASpI è soggetta a IRPEF, detrazioni e addizionali, quindi il netto dipende dalla tua situazione e non è stimato qui. Restano fuori DIS-COLL per la Gestione separata, lavoratori agricoli, sospensione e decadenza in dettaglio, la verifica della regola dimissioni 2025 sul tuo caso e l’istruttoria dell’anticipazione oltre il totale residuo. La NASpI percepita conta tra i redditi ISEE: se la famiglia chiede prestazioni, aggiorna la DSU.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Media 1.800 €, 156 settimane, cessazione 31/12/2026',
        scenario: 'Tre anni di contribuzione negli ultimi quattro, valori ufficiali 2026, under 55.',
        solution: 'Importo iniziale 1.178,36 € lordi/mese, durata 78 settimane (546 giorni), 6° mese 1.143,01 €, 12° mese 952,09 €, totale lordo stimato circa 18.503 €. Domanda entro il 09/03/2027.',
      },
      {
        title: 'Media 1.200 € sotto soglia',
        scenario: 'Retribuzione media interamente sotto la soglia 2026 di 1.456,72 €.',
        solution: 'NASpI pari al 75% pieno: 900,00 € lordi al mese prima del décalage.',
      },
      {
        title: 'Media 4.000 € al massimale',
        scenario: 'Retribuzione media alta, formula sopra il tetto 2026.',
        solution: 'Importo limitato al massimale 1.584,70 € lordi/mese; dal 6° mese il décalage del 3% si applica comunque. In stima 2027 il massimale sarebbe circa 1.635,41 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Importo NASpI 2026 per retribuzione media (valori ufficiali INPS)',
      description: 'Soglia 1.456,72 € e massimale 1.584,70 € secondo circolare INPS 4/2026; importi lordi prima del décalage.',
      headers: ['Retribuzione media mensile', 'NASpI lorda iniziale 2026', 'Come si ottiene'],
      rows: [
        ['1.200,00 €', '900,00 €', '75% della media'],
        ['1.456,72 € (soglia)', '1.092,54 €', '75% della soglia'],
        ['1.800,00 €', '1.178,36 €', '1.092,54 + 25% di 343,28'],
        ['2.500,00 €', '1.353,36 €', '1.092,54 + 25% di 1.043,28'],
        ['4.000,00 €', '1.584,70 €', 'Massimale 2026'],
      ],
    },
    secondTableData: {
      title: 'Décalage esempio guida: media 1.800 €, 156 settimane',
      description: 'Riduzione 3% al mese composta dal 6° mese (under 55); mesi di fruizione da 30 giorni, ultimo proporzionato.',
      headers: ['Mese di fruizione', 'Importo mensile lordo', 'Nota'],
      rows: [
        ['1°–5° mese', '1.178,36 €', 'Importo pieno'],
        ['6° mese', '1.143,01 €', 'Prima riduzione −3%'],
        ['12° mese', '952,09 €', 'Sette riduzioni composte'],
        ['18° mese', '793,07 €', 'Tredici riduzioni composte'],
        ['Totale 78 settimane', '≈ 18.503 € lordi', '546 giorni, ultimo mese 6/30'],
      ],
    },
    commonMistakes: [
      { mistake: 'Usare l’ultimo stipendio come retribuzione media.', howToAvoid: 'L’INPS usa gli imponibili previdenziali degli ultimi 4 anni divisi per le settimane di contribuzione, moltiplicati per 4,33: con carriere discontinue la media può differire molto dall’ultima busta paga.' },
      { mistake: 'Aspettare a fare domanda entro i 68 giorni.', howToAvoid: 'La decorrenza piena è dall’8° giorno solo se la domanda arriva entro quella data; dopo, parte dal giorno successivo alla domanda e i giorni intermedi sono persi.' },
      { mistake: 'Dimenticare la regola dimissioni 2025.', howToAvoid: 'Se nei 12 mesi prima hai lasciato un tempo indeterminato con dimissioni volontarie, servono 13 settimane di contribuzione dopo quelle dimissioni (circolare INPS 98/2025).' },
      { mistake: 'Leggere l’importo lordo come netto in tasca.', howToAvoid: 'La NASpI è tassata IRPEF con detrazioni e addizionali: il simulatore mostra il lordo, il netto dipende dalla situazione personale.' },
    ],
    practicalApplications: [
      'Stimare importo e durata prima della scadenza del contratto a termine.',
      'Pianificare bilancio familiare con la tabella del décalage mese per mese.',
      'Verificare scadenza domanda 68 giorni e decorrenza dall’8° giorno.',
    ],
    nlpEntities: [
      { name: 'NASpI', type: 'Indennità INPS', description: 'Nuova Assicurazione Sociale per l’Impiego: indennità mensile di disoccupazione per dipendenti, D.Lgs. 22/2015.' },
      { name: 'Décalage NASpI', type: 'Meccanismo di riduzione', description: 'Riduzione del 3% al mese dal 6° mese di fruizione, dall’8° per chi ha almeno 55 anni alla domanda.' },
    ],
    glossary: [
      { term: 'Retribuzione media mensile', definition: 'Imponibili previdenziali ultimi 4 anni divisi per le settimane di contribuzione e moltiplicati per 4,33.' },
      { term: 'Soglia e massimale', definition: 'Nel 2026: 75% fino a 1.456,72 € di media, importo massimo 1.584,70 € lordi al mese (circolare INPS 4/2026).' },
    ],
    limitations:
      'Simulazione non ufficiale per lavoratori dipendenti in disoccupazione involontaria, importi lordi con valori 2026 ufficiali INPS circolare 4/2026 (soglia 1.456,72 €, massimale 1.584,70 €) e valori 2027 solo stimati +3,2% (soglia circa 1.503,34 €, massimale circa 1.635,41 €) finché INPS non pubblica la circolare attesa a fine gennaio 2027. Durata metà delle settimane di contribuzione ultimi 4 anni meno settimane già indennizzate, massimo 104; tabella a mesi di fruizione di 30 giorni con ultimo mese proporzionato, pagamenti reali INPS sui giorni del mese. Non modella netto IRPEF/detrazioni/addizionali, cumulo redditi all’80%, DIS-COLL, agricoli, sospensione/decadenza in dettaglio, verifica dimissioni 2025 sul caso concreto né anticipazione oltre il totale residuo. Verifica sempre su INPS o patronato.',
    faqs: [
      { question: 'Quanto spetta di NASpI con retribuzione media di 1.800 euro?', answer: 'Nel 2026: 1.092,54 euro più il 25% di 343,28 euro = 1.178,36 euro lordi al mese iniziali, poi décalage del 3% al mese dal 6° mese di fruizione.' },
      { question: 'Quanto dura la NASpI?', answer: 'Metà delle settimane di contribuzione degli ultimi 4 anni, meno le settimane già indennizzate, massimo 104 settimane (24 mesi). Con 156 settimane dura 78 settimane, cioè 546 giorni.' },
      { question: 'Entro quando va presentata la domanda NASpI?', answer: 'Entro 68 giorni dalla cessazione, a pena di decadenza. Se la presenti entro l’8° giorno decorre dall’8° giorno, altrimenti dal giorno dopo la domanda.' },
      { question: 'Quali sono soglia e massimale NASpI 2027?', answer: 'Non sono ancora ufficiali: la circolare INPS è attesa a fine gennaio 2027. Nel simulatore la stima +3,2% dà soglia circa 1.503,34 euro e massimale circa 1.635,41 euro, etichettati come stima.' },
      { question: 'Servono ancora le 30 giornate di lavoro?', answer: 'No, quel requisito è stato abolito dal 2022. Servono stato di disoccupazione e almeno 13 settimane di contribuzione nei 4 anni precedenti, con la regola dimissioni 2025 da verificare.' },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-tredicesima', 'calcolo-tfr', 'calcolo-isee'],
    relatedArticleSlugs: ['naspi-2027-importo-durata-e-domanda', 'da-ral-a-netto-come-si-calcola-lo-stipendio', 'tredicesima-come-si-calcola'],
  },
  'calcolo-imu': {
    slug: 'calcolo-imu',
    h1: 'Calcolo IMU 2027: Rendita Catastale, Aliquota del Comune, Acconto e Saldo',
    introHeading: 'IMU: base da rendita × 1,05 × coefficiente, aliquota decisa dal Comune',
    introText:
      'L’IMU (imposta municipale propria, L. 160/2019 art. 1 commi 738-783) si paga sul possesso di fabbricati, aree fabbricabili e terreni agricoli. L’abitazione principale, dove hai residenza anagrafica e dimora abituale, è esclusa insieme alle pertinenze (massimo una per categoria C/2, C/6, C/7), salvo le categorie di lusso A/1, A/8 e A/9 che pagano con detrazione di 200 euro. La seconda casa e gli altri fabbricati pagano invece ogni anno, in due rate: acconto il 16 giugno e saldo il 16 dicembre.',
    secondaryIntroText:
      'La base imponibile dei fabbricati è la rendita catastale al 1° gennaio rivalutata del 5% e moltiplicata per il coefficiente di categoria: 160 per abitazioni e C/2-C/6-C/7, 140 per gruppo B e C/3-C/4-C/5, 80 per A/10 e D/5, 65 per gruppo D, 55 per i negozi C/1. L’aliquota di legge è 0,86% per gli altri fabbricati (il Comune può andare da 0 a 1,06%, fino a 1,14% con ex maggiorazione TASI), 0,5% per abitazione principale A/1-A/8-A/9 (massimo 0,6%, 0,68% ex TASI) e 0,76% per i terreni agricoli, secondo la tabella del MEF Dipartimento delle Finanze. L’aliquota vera la decide il tuo Comune: nel simulatore è un input da verificare sulla delibera pubblicata sul Portale del federalismo fiscale, mai un valore presunto.',
    formulaSection: {
      formulaTitle: 'Formula IMU in quattro passaggi',
      formulaText:
        'Base imponibile = rendita catastale × 1,05 × coefficiente di categoria\nIMU annua = base × aliquota comunale × quota di possesso × mesi/12\nTerreni agricoli: base = reddito dominicale × 1,25 × 135',
      explanation:
        'Esempio guida: seconda casa A/2 con rendita 800 euro e aliquota comunale di esempio 1,06%. Base = 800 × 1,05 × 160 = 134.400 euro; IMU = 134.400 × 1,06% = 1.424,64 euro all’anno, cioè 712,32 euro di acconto e 712,32 euro di saldo stimati. Con l’aliquota di legge 0,86% sarebbero 1.155,84 euro: la differenza mostra perché va inserita l’aliquota del proprio Comune. Abitazione principale A/8 con rendita 2.500 euro allo 0,5%: base 420.000 euro, imposta 2.100 euro meno detrazione 200 euro = 1.900 euro.',
      steps: [
        'Trova rendita catastale e categoria sulla visura (Agenzia delle Entrate).',
        'Scegli il tipo di immobile: il coefficiente si applica in automatico.',
        'Inserisci l’aliquota del tuo Comune dalla delibera sul Portale del federalismo fiscale.',
        'Indica quota di possesso e mesi: l’imposta si rapporta a entrambi.',
        'Attiva le riduzioni se spettano: comodato 1° grado, canone concordato, inagibile.',
        'Leggi IMU annua, acconto 16 giugno e saldo 16 dicembre stimati.',
      ],
    },
    howToUse: {
      steps: [
        'Verifica l’aliquota comunale dell’anno sul Portale del federalismo fiscale prima di pagare.',
        'Acconto entro il 16 giugno: metà con aliquote e detrazione dell’anno precedente.',
        'Saldo entro il 16 dicembre: conguaglio con le aliquote dell’anno in corso.',
        'In alternativa paga in unica soluzione entro il 16 giugno.',
      ],
      tips: [
        'Il mese conta per intero se il possesso supera metà dei giorni del mese.',
        'Pertinenze della prima casa esenti solo fino a una per C/2, C/6 e C/7: la seconda pertinenza stessa categoria paga.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Prima casa esente, A/1-A/8-A/9 con detrazione',
        paragraphs: ['Se l’abitazione principale è in categoria A/2-A/7 ed è residenza anagrafica e dimora abituale, l’IMU non si paga: il simulatore lo mostra come risultato esente spiegato, non come zero muto. Se invece è A/1, A/8 o A/9, l’aliquota di legge è 0,5% (Comune da 0 a 0,6%, fino a 0,68% con ex maggiorazione TASI) e spetta una detrazione di 200 euro rapportata a quota e mesi di possesso (commi 748-749). Attenzione alle pertinenze: una per categoria C/2, C/6, C/7 segue l’esenzione o la detrazione della casa; le ulteriori pagano come altri fabbricati.'],
      },
      {
        heading: 'Riduzioni: comodato, canone concordato, inagibile',
        paragraphs: ['Base imponibile ridotta del 50% per l’immobile dato in comodato a parenti in linea retta di 1° grado (genitori-figli) con contratto registrato e le condizioni del comma 747, esclusi A/1, A/8, A/9, e per i fabbricati inagibili o inabitabili dichiarati tali. Imposta ridotta al 75% per le locazioni a canone concordato della L. 431/1998 (comma 760). Esempi: comodato al figlio, A/3 rendita 600 euro allo 0,86%: base dimezzata 50.400 euro, IMU 433,44 euro. Canone concordato, rendita 700 euro e aliquota comunale 1,06%: imposta piena 1.246,56 euro, ridotta al 75% = 934,92 euro.'],
      },
      {
        heading: 'Acconto e saldo: perché l’acconto usa l’anno prima',
        paragraphs: ['L’IMU si versa in due rate (comma 762): acconto entro il 16 giugno pari alla metà di quanto pagato l’anno precedente con le aliquote e la detrazione dell’anno precedente, saldo entro il 16 dicembre a conguaglio con le aliquote dell’anno in corso, che i Comuni pubblicano entro il 28 ottobre con il prospetto standardizzato sul Portale del federalismo fiscale (dal 2025, commi 756-757). Per il 2027: acconto 16 giugno 2027 sulle aliquote 2026, saldo 16 dicembre 2027 sulle aliquote 2027. Il simulatore divide l’imposta stimata metà e metà: se il Comune cambia aliquota, l’acconto reale differisce e il saldo assorbe la differenza. Resta la facoltà di pagare tutto in unica soluzione entro il 16 giugno.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Seconda casa A/2, rendita 800 €, aliquota 1,06%',
        scenario: 'Quota 100%, 12 mesi, aliquota comunale di esempio al massimo ordinario.',
        solution: 'Base 134.400 €, IMU 1.424,64 €/anno: acconto 712,32 € e saldo 712,32 € stimati. All’aliquota di legge 0,86%: 1.155,84 €.',
      },
      {
        title: 'Abitazione principale A/8, rendita 2.500 €',
        scenario: 'Categoria di lusso, aliquota di legge 0,5%, quota 100%, 12 mesi.',
        solution: 'Base 420.000 €, imposta 2.100 € meno detrazione 200 € = 1.900,00 €/anno.',
      },
      {
        title: 'Comodato al figlio e canone concordato',
        scenario: 'A/3 rendita 600 € allo 0,86% in comodato; rendita 700 € all’1,06% a canone concordato.',
        solution: 'Comodato: base dimezzata 50.400 €, IMU 433,44 €. Canone concordato: imposta al 75% = 934,92 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Coefficienti moltiplicatori IMU per categoria',
      description: 'Base fabbricati = rendita × 1,05 × coefficiente (comma 745 L. 160/2019); terreni reddito dominicale × 1,25 × 135.',
      headers: ['Categorie', 'Coefficiente', 'Esempio'],
      rows: [
        ['A (escluso A/10), C/2, C/6, C/7', '160', 'A/2 rendita 800 € → base 134.400 €'],
        ['Gruppo B, C/3, C/4, C/5', '140', 'C/3 rendita 1.000 € → base 147.000 €'],
        ['A/10 e D/5', '80', 'A/10 rendita 2.000 € → base 168.000 €'],
        ['Gruppo D (escluso D/5)', '65', 'D/2 rendita 5.000 € → base 341.250 €'],
        ['C/1 negozi', '55', 'C/1 rendita 1.500 € → base 86.625 €'],
        ['Terreni agricoli', '135 (× 1,25)', 'Reddito dominicale 200 € → base 33.750 €'],
      ],
    },
    secondTableData: {
      title: 'Aliquote di legge e margini comunali (MEF)',
      description: 'Tabella Dipartimento delle Finanze: aliquota standard e margini di manovrabilità dei Comuni, L. 160/2019.',
      headers: ['Fattispecie', 'Aliquota di legge', 'Margine comunale'],
      rows: [
        ['Abitazione principale A/2-A/7', 'Esente', 'Esente'],
        ['Abitazione principale A/1, A/8, A/9', '0,5% con detrazione 200 €', '0 – 0,6% (0,68% ex TASI)'],
        ['Altri fabbricati e aree fabbricabili', '0,86%', '0 – 1,06% (1,14% ex TASI)'],
        ['Gruppo D', '0,86% (0,76% allo Stato)', '0,76% – 1,06% (1,14% ex TASI)'],
        ['Terreni agricoli', '0,76%', '0 – 1,06%'],
        ['Fabbricati rurali strumentali', '0,1%', '0 – 0,1%'],
      ],
    },
    commonMistakes: [
      { mistake: 'Usare l’aliquota di legge 0,86% come se fosse quella del proprio Comune.', howToAvoid: 'Molti Comuni applicano 1,06% o aliquote differenziate per fattispecie: verifica la delibera sul Portale del federalismo fiscale e inserisci quel valore.' },
      { mistake: 'Dimenticare la rivalutazione del 5% della rendita.', howToAvoid: 'La base è rendita × 1,05 × coefficiente: senza 1,05 sottostimi l’imposta del 5%.' },
      { mistake: 'Pagare l’acconto con le aliquote nuove.', howToAvoid: 'L’acconto del 16 giugno è metà con aliquote dell’anno precedente; le aliquote dell’anno in corso entrano nel saldo del 16 dicembre a conguaglio.' },
      { mistake: 'Considerare esenti tutte le pertinenze della prima casa.', howToAvoid: 'Esente o con detrazione solo una pertinenza per categoria C/2, C/6, C/7: la seconda box o cantina stessa categoria paga come altro fabbricato.' },
    ],
    practicalApplications: [
      'Stimare acconto e saldo della seconda casa prima delle scadenze di giugno e dicembre.',
      'Confrontare aliquota di legge e aliquota comunale per capire quanto pesa la delibera.',
      'Verificare l’effetto di comodato, canone concordato e quota/mesi di possesso.',
    ],
    nlpEntities: [
      { name: 'IMU', type: 'Imposta comunale', description: 'Imposta municipale propria su fabbricati, aree fabbricabili e terreni agricoli, L. 160/2019 commi 738-783.' },
      { name: 'Rendita catastale', type: 'Valore catastale', description: 'Valore attribuito dall’Agenzia delle Entrate, base del calcolo IMU dopo rivalutazione 5% e coefficiente.' },
    ],
    glossary: [
      { term: 'Base imponibile', definition: 'Rendita catastale × 1,05 × coefficiente di categoria; per i terreni reddito dominicale × 1,25 × 135.' },
      { term: 'Aliquota comunale', definition: 'Percentuale decisa dal Comune entro i margini di legge, pubblicata con prospetto sul Portale del federalismo fiscale.' },
    ],
    limitations:
      'Simulazione non ufficiale secondo L. 160/2019 commi 738-783 e tabella aliquote MEF Dipartimento delle Finanze verificata il 28 dicembre 2026. L’aliquota comunale è un input: il valore precompilato è l’aliquota di legge o l’esempio della guida, verifica sempre la delibera del tuo Comune sul Portale del federalismo fiscale. Acconto e saldo sono metà e metà dell’imposta stimata, mentre l’acconto reale usa aliquote e detrazione dell’anno precedente. Non modellati: aree fabbricabili a valore venale, gruppo D con quota Stato nel versamento F24, esenzioni terreni montani e coltivatori diretti/IAP in dettaglio, riduzione AIRE pensionati, fabbricati merce e rurali strumentali oltre la tabella, codici tributo F24 e ravvedimento operoso. Verifica con Comune, CAF o professionista prima di pagare.',
    faqs: [
      { question: 'Quanto IMU pago per una seconda casa A/2 con rendita 800 euro?', answer: 'Base 800 × 1,05 × 160 = 134.400 euro. Con aliquota comunale 1,06% paghi 1.424,64 euro all’anno; con l’aliquota di legge 0,86% pagheresti 1.155,84 euro. Conta l’aliquota del tuo Comune.' },
      { question: 'La prima casa paga l’IMU?', answer: 'No, se è abitazione principale in categoria diversa da A/1, A/8, A/9, con residenza anagrafica e dimora abituale. A/1, A/8 e A/9 pagano con aliquota di legge 0,5% e detrazione di 200 euro.' },
      { question: 'Quando si pagano acconto e saldo IMU 2027?', answer: 'Acconto entro il 16 giugno 2027, metà con aliquote 2026; saldo entro il 16 dicembre 2027 a conguaglio con le aliquote 2027 pubblicate entro il 28 ottobre. Oppure unica soluzione entro il 16 giugno.' },
      { question: 'Dove trovo rendita catastale e aliquota del Comune?', answer: 'Rendita e categoria sulla visura catastale dell’Agenzia delle Entrate. Aliquota nella delibera comunale pubblicata sul Portale del federalismo fiscale con il prospetto standardizzato.' },
      { question: 'Quali riduzioni IMU esistono?', answer: 'Base ridotta del 50% per comodato a parenti di 1° grado con contratto registrato e condizioni di legge, e per fabbricati inagibili. Imposta ridotta al 75% per locazioni a canone concordato L. 431/1998.' },
    ],
    relatedToolSlugs: ['calcolo-cedolare-secca', 'calcolo-rata-mutuo', 'calcolo-isee', 'calcolo-bollo-auto'],
    relatedArticleSlugs: ['imu-2027-come-si-calcola-e-scadenze', 'guida-piano-ammortamento-mutuo', 'guida-pratica-calcolo-isee'],
  },
  'calcolo-assegno-inclusione': {
    slug: 'calcolo-assegno-inclusione',
    h1: 'Calcolo Assegno di Inclusione (ADI): Scala, Quota A, Quota B Affitto e Rinnovo',
    introHeading: 'ADI: quota A sul reddito più quota B sull’affitto, con ISEE entro 10.140 euro',
    introText:
      'L’Assegno di Inclusione (ADI, D.L. 48/2023) è il sostegno INPS per i nuclei in difficoltà in cui vive almeno un minorenne, una persona con disabilità, una persona di almeno 60 anni o una persona in condizione di svantaggio inserita in un programma di cura certificato. Non basta un reddito basso: serve il componente fragile e servono insieme ISEE in corso di validità non superiore a 10.140 euro, reddito familiare sotto la soglia e patrimoni entro i limiti.',
    secondaryIntroText:
      'L’importo ha due quote annue divise in 12 mensilità. La quota A integra il reddito familiare fino a 6.500 euro moltiplicati per la scala di equivalenza ADI, che sale a 8.190 euro per i nuclei di sole persone di almeno 67 anni, o di over 67 con altri familiari tutti con disabilità grave o non autosufficienza. La quota B copre il canone di locazione con contratto registrato fino a 3.640 euro all’anno, ridotti a 1.950 euro per quei nuclei over 67. Il beneficio non può essere inferiore a 480 euro all’anno se i requisiti ci sono (art. 3, comma 4).',
    formulaSection: {
      formulaTitle: 'Formula ADI: scala, quota A e quota B',
      formulaText:
        'Quota A = max(0, 6.500 € × scala ADI − reddito familiare) [8.190 € se nucleo soli 67+]\nQuota B = min(canone annuo registrato, 3.640 €) [1.950 € se nucleo soli 67+]\nADI mensile = (quota A + quota B) ÷ 12, minimo 40 €/mese se requisiti ok',
      explanation:
        'Esempio guida: genitore solo con figlio sotto i 3 anni. Scala = 1 + 0,40 carichi di cura + 0,15 minorenne = 1,55; soglia quota A = 6.500 × 1,55 = 10.075 euro. Con reddito familiare 4.000 euro, quota A = 6.075 euro; affitto 4.800 euro ma quota B limitata al tetto 3.640 euro. Totale 9.715 euro all’anno, cioè 809,58 euro al mese; la prima mensilità di rinnovo al 50% sarebbe 404,79 euro. Esempio ufficiale INPS persona sola: reddito zero e affitto 4.500 euro = 10.140 euro all’anno, 845 euro al mese.',
      steps: [
        'Verifica il componente fragile e rinnova la DSU: ISEE entro 10.140 euro.',
        'Conta la scala ADI: base 1, aggiunte per gli altri componenti, tetto 2,2 o 2,3.',
        'Inserisci reddito familiare ADI dai dati DSU, non lo stipendio lordo.',
        'Aggiungi l’affitto annuo con contratto registrato, se presente.',
        'Controlla patrimoni mobiliare e immobiliare con i campi facoltativi.',
        'Leggi quota A, quota B, mensile e prima mensilità di rinnovo al 50%.',
      ],
    },
    howToUse: {
      steps: [
        'Domanda telematica INPS (o Patronato/CAF), poi Patto di attivazione digitale: decorrenza dal mese successivo alla firma del PAD.',
        'Durata massima 18 mesi continui; rinnovo per 12 mesi con nuova domanda dal mese successivo all’ultimo pagamento.',
        'Dal 2026 niente mese di stop tra cicli, ma la prima mensilità di ogni rinnovo è pagata al 50%.',
        'ISEE scade il 31 dicembre: a gennaio rinnova la DSU per non perdere requisiti e importo.',
      ],
      tips: [
        'Ogni altro componente va contato una sola volta nella scala, nella categoria che gli spetta.',
        'In locazione la soglia di accesso sul reddito sale a 10.140 euro × scala (messaggio INPS 595/2025): puoi avere solo quota B.',
        'Un campo richiesto vuoto non vale zero: solo i patrimoni sono facoltativi.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Scala di equivalenza ADI: non è quella ISEE',
        paragraphs: ['La scala ADI parte da 1 per il nucleo e cresce per gli altri componenti: +0,50 per ogni altro componente con disabilità o non autosufficiente, +0,40 per ogni altro componente di almeno 60 anni, +0,40 per un solo maggiorenne con carichi di cura (minore di 3 anni nel nucleo, almeno 3 figli minorenni, o componenti con disabilità/non autosufficienza), +0,30 per ogni altro adulto in grave disagio bio-psico-sociale in programma certificato, +0,15 per ciascuno dei primi due minorenni e +0,10 per ogni minorenne ulteriore. Tetto complessivo 2,2, elevato a 2,3 con disabilità grave o non autosufficienza. Il richiedente vale già 1: se ha 60 anni o una disabilità non riceve una seconda aggiunta.'],
      },
      {
        heading: 'Requisiti economici: ISEE, reddito e patrimoni insieme',
        paragraphs: ['Servono tutti insieme: ISEE valido entro 10.140 euro (con minorenni, ISEE per prestazioni familiari e per l’inclusione); reddito familiare inferiore a 6.500 euro × scala, o 8.190 euro × scala per i nuclei over 67 descritti sopra, soglia che in locazione sale a 10.140 euro × scala; patrimonio immobiliare entro 30.000 euro esclusa la casa di abitazione fino a 150.000 euro di valore IMU; patrimonio mobiliare entro 6.000 euro per un componente, 8.000 per due, 10.000 per tre o più, più 1.000 euro per figlio dal terzo, 5.000 euro per componente con disabilità e 7.500 euro per disabilità grave/non autosufficienza. Esistono anche requisiti di cittadinanza e residenza (5 anni in Italia, ultimi 2 continuativi) ed esclusioni su veicoli, misure cautelari, dimissioni volontarie e strutture a totale carico pubblico: il simulatore li dichiara ma non li verifica.'],
      },
      {
        heading: 'Rinnovo 18+12 senza mese di stop, prima mensilità al 50%',
        paragraphs: ['Il beneficio dura al massimo 18 mesi continui e si rinnova per periodi di 12 mesi con nuova domanda. Dal 1° gennaio 2026 la legge di bilancio 2026 (L. 199/2025) ha eliminato il mese di sospensione obbligatorio: la domanda di rinnovo si presenta dal mese successivo all’ultimo pagamento e la prima mensilità del rinnovo è pari al 50% dell’importo spettante, poi si torna all’importo pieno (messaggio INPS 640/2026). Molte pagine mostrano ancora il vecchio mese di stop: non vale più. Restano obbligatori requisiti e Patto di attivazione digitale; se la composizione del nucleo cambia, il beneficio riparte dalla firma del nuovo PAD.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Genitore solo, figlio sotto i 3 anni',
        scenario: 'Scala 1,55, reddito 4.000 €, ISEE 8.000 €, affitto 4.800 €/anno.',
        solution: 'Quota A 6.075 € + quota B al tetto 3.640 € = 9.715 €/anno, 809,58 €/mese. Prima mensilità rinnovo 404,79 €.',
      },
      {
        title: 'Persona sola 60+, reddito e affitto bassi',
        scenario: 'Scala 1, reddito 2.000 €, affitto 3.000 €/anno.',
        solution: 'Quota A 4.500 € + quota B 3.000 € = 7.500 €/anno, 625,00 €/mese.',
      },
      {
        title: 'Coppia soli over 67 senza affitto',
        scenario: 'Scala 1,40, soglia 8.190 €, reddito 9.000 €.',
        solution: 'Soglia 11.466 € meno reddito 9.000 € = 2.466 €/anno, 205,50 €/mese.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Scala di equivalenza ADI (art. 2, comma 4, D.L. 48/2023)',
      description: 'Base 1 per il nucleo, aggiunte per gli altri componenti, tetto 2,2 (2,3 con disabilità grave/non autosufficienza).',
      headers: ['Componente oltre il primo', 'Aggiunta', 'Nota'],
      rows: [
        ['Disabilità o non autosufficienza', '+0,50', 'Ciascuno'],
        ['Almeno 60 anni', '+0,40', 'Ciascuno'],
        ['Maggiorenne con carichi di cura', '+0,40', 'Uno solo'],
        ['Grave disagio bio-psico-sociale certificato', '+0,30', 'Ciascuno'],
        ['Primi due minorenni', '+0,15', 'Ciascuno'],
        ['Minorenni dal terzo', '+0,10', 'Ciascuno'],
      ],
    },
    secondTableData: {
      title: 'Soglie e quote ADI secondo normativa vigente',
      description: 'D.L. 48/2023 artt. 2-3 con soglie L. 207/2024; rinnovo L. 199/2025 e messaggio INPS 640/2026.',
      headers: ['Voce', 'Nucleo generale', 'Soli 67+ / 67+ con disabilità grave'],
      rows: [
        ['ISEE massimo', '10.140 €', '10.140 €'],
        ['Soglia quota A', '6.500 € × scala', '8.190 € × scala'],
        ['Soglia reddito in locazione', '10.140 € × scala', '10.140 € × scala'],
        ['Quota B affitto massima', '3.640 €/anno', '1.950 €/anno'],
        ['Beneficio minimo', '480 €/anno', '480 €/anno'],
        ['Durata e rinnovo', '18 mesi, poi 12 senza stop, prima mensilità 50%', '18 mesi, poi 12 senza stop, prima mensilità 50%'],
      ],
    },
    commonMistakes: [
      { mistake: 'Usare la scala di equivalenza ISEE invece di quella ADI.', howToAvoid: 'Sono due scale diverse: l’ADI parte da 1 e aggiunge 0,50/0,40/0,30/0,15/0,10 con tetto 2,2 o 2,3.' },
      { mistake: 'Contare due volte lo stesso componente, ad esempio 60 anni più disabilità.', howToAvoid: 'Ogni altro componente conta una sola volta, nella categoria che gli spetta; il primo vale già 1.' },
      { mistake: 'Inserire lo stipendio lordo come reddito familiare.', howToAvoid: 'Il reddito ADI si calcola dai dati DSU con esclusioni e sommatorie proprie: usa il valore rilevante per l’ADI o chiedi a CAF/INPS.' },
      { mistake: 'Aspettare ancora il mese di stop prima del rinnovo.', howToAvoid: 'Dal 2026 il mese di sospensione è eliminato: domanda dal mese dopo l’ultimo pagamento, prima mensilità al 50%.' },
    ],
    practicalApplications: [
      'Stimare quota A e quota B prima della domanda o del rinnovo ADI.',
      'Capire quanto vale rinnovare la DSU a gennaio per mantenere ISEE entro 10.140 euro.',
      'Confrontare ADI con assegno unico e altre misure ISEE della famiglia.',
    ],
    nlpEntities: [
      { name: 'Assegno di Inclusione', type: 'Prestazione INPS', description: 'Sostegno economico per nuclei con componenti fragili, D.L. 48/2023, erogato su Carta di inclusione.' },
      { name: 'Scala di equivalenza ADI', type: 'Parametro', description: 'Parametro da 1 a 2,2 (2,3 con disabilità grave) che moltiplica le soglie di reddito e quota A.' },
    ],
    glossary: [
      { term: 'Quota A', definition: 'Integrazione del reddito familiare fino a 6.500 euro × scala (8.190 euro nuclei over 67).' },
      { term: 'Quota B', definition: 'Integrazione per affitto con contratto registrato, fino a 3.640 euro/anno (1.950 euro nuclei over 67).' },
      { term: 'PAD', definition: 'Patto di attivazione digitale: la decorrenza ADI parte dal mese successivo alla sottoscrizione.' },
    ],
    limitations:
      'Simulazione non ufficiale secondo D.L. 48/2023 artt. 2-3, soglie L. 207/2024, messaggio INPS 595/2025 per la soglia in locazione e L. 199/2025 con messaggio INPS 640/2026 per i rinnovi, verificati il 29 dicembre 2026. Importi secondo normativa vigente: eventuali modifiche della legge di bilancio 2027 vanno ricontrollate sul testo in Gazzetta e sulle istruzioni INPS. Il reddito familiare inserito è preso come dato: il simulatore non lo ricostruisce dalla DSU. Controlli patrimonio facoltativi e semplificati. Non modellati: cittadinanza/residenza, veicoli ed esclusioni, disregard reddito da lavoro fino a 3.000 euro lordi/anno, ADI-Com, obblighi Patto di inclusione e sanzioni, contributo straordinario, individualizzazione tra componenti, Supporto Formazione e Lavoro (SFL). Verifica con INPS, Patronato o CAF prima della domanda.',
    faqs: [
      { question: 'Quanto spetta di ADI a un genitore solo con figlio piccolo?', answer: 'Esempio: scala 1,55, reddito 4.000 euro, affitto 4.800 euro. Quota A 6.075 euro più quota B al tetto 3.640 euro = 9.715 euro all’anno, 809,58 euro al mese, se ISEE e altri requisiti sono rispettati.' },
      { question: 'Quale ISEE serve per l’Assegno di Inclusione?', answer: 'ISEE in corso di validità non superiore a 10.140 euro. Con minorenni conta l’ISEE per specifiche prestazioni familiari e per l’inclusione. L’attestazione scade il 31 dicembre: a gennaio va rinnovata la DSU.' },
      { question: 'Come si calcola la scala di equivalenza ADI?', answer: 'Base 1, più 0,50 per altro componente con disabilità, 0,40 per altro over 60 o adulto con carichi di cura, 0,30 per grave disagio certificato, 0,15 per i primi due minorenni e 0,10 dal terzo. Tetto 2,2, o 2,3 con disabilità grave.' },
      { question: 'L’ADI si rinnova ancora con un mese di stop?', answer: 'No. Dal 2026 niente mese di sospensione: domanda di rinnovo dal mese successivo all’ultimo pagamento, durata 12 mesi, prima mensilità al 50% (messaggio INPS 640/2026).' },
      { question: 'Chi vive in affitto può avere solo la quota B?', answer: 'Sì: in locazione la soglia di accesso sul reddito sale a 10.140 euro × scala, quindi con reddito sopra la soglia quota A ma sotto quella in locazione può spettare la sola quota affitto, come nell’esempio INPS reddito 8.140 euro e affitto 3.640 euro = 303,33 euro al mese.' },
    ],
    relatedToolSlugs: ['calcolo-supporto-formazione-lavoro', 'calcolo-isee', 'calcolo-assegno-unico', 'calcolo-naspi', 'calcolo-bonus-mamme'],
    relatedArticleSlugs: ['assegno-di-inclusione-2027-requisiti-importo-e-rinnovo', 'guida-pratica-calcolo-isee', 'assegno-unico-2027-importi-e-rinnovo-isee'],
  },
  'calcolo-supporto-formazione-lavoro': {
    slug: 'calcolo-supporto-formazione-lavoro',
    h1: 'Calcolo Supporto per la Formazione e il Lavoro (SFL): 500 Euro, Requisiti e Totale',
    introHeading: 'SFL: indennità fissa di 500 euro al mese, non 350 euro',
    introText:
      'Il Supporto per la Formazione e il Lavoro (SFL, D.L. 48/2023) è la misura di attivazione al lavoro per i singoli componenti dei nuclei familiari di età tra 18 e 59 anni che non hanno i requisiti per l’Assegno di Inclusione. Dal 1° gennaio 2025 (L. 207/2024) l’indennità di partecipazione è di 500 euro al mese e la soglia ISEE è 10.140 euro: le pagine che mostrano ancora 350 euro al mese e reddito entro 6.000 euro descrivono le regole vecchie.',
    secondaryIntroText:
      'L’importo è fisso, non dipende dal reddito: spetta solo con effettiva partecipazione a formazione, qualificazione, politiche attive, progetti utili alla collettività o servizio civile universale, e solo per la durata del corso o dell’attività. Massimo 12 mensilità, prorogabili di ulteriori 12 se alla scadenza un corso di formazione è ancora in corso: il massimo complessivo è 24 × 500 = 12.000 euro. Il simulatore verifica i requisiti economici simulabili e calcola il totale per la durata inserita.',
    formulaSection: {
      formulaTitle: 'Formula SFL: soglia reddito e totale',
      formulaText:
        'Soglia reddito familiare = 10.140 € × scala di equivalenza ISEE (reddito deve essere inferiore)\nIndennità = 500 €/mese con effettiva partecipazione\nTotale = 500 € × mensilità pagate (max 12, o 24 con proroga)',
      explanation:
        'Esempio guida: persona sola, 34 anni, ISEE 7.500 euro, reddito familiare 6.000 euro, scala ISEE 1. Soglia reddito = 10.140 euro: 6.000 è sotto, requisiti economici rispettati. Percorso di 8 mesi: 8 × 500 = 4.000 euro; 12 mesi pieni = 6.000 euro. Nucleo di 3 componenti con scala ISEE 2,04: soglia reddito 10.140 × 2,04 = 20.685,60 euro e limite patrimonio mobiliare 10.000 euro; reddito 19.000 euro è sotto soglia, reddito 21.000 euro è sopra e blocca l’accesso.',
      steps: [
        'Verifica età 18-59 anni e che il nucleo non abbia i requisiti ADI (o l’eccezione componente non in scala).',
        'Rinnova la DSU a gennaio: ISEE valido entro 10.140 euro.',
        'Inserisci reddito familiare e scala di equivalenza ISEE dalla DSU.',
        'Controlla i patrimoni mobiliare e immobiliare con i campi facoltativi.',
        'Inserisci la durata del percorso e attiva la proroga solo se a fine mese 12 il corso continua.',
        'Leggi requisiti, mensilità pagate e totale simulato.',
      ],
    },
    howToUse: {
      steps: [
        'Domanda online INPS (o Contact Center/patronato) con dichiarazione di immediata disponibilità (DID).',
        'Registrazione alla piattaforma SIISL e Patto di attivazione digitale, indicando almeno 3 agenzie per il lavoro.',
        'Patto di servizio personalizzato al Centro per l’impiego, poi corso o attività: l’indennità richiede partecipazione effettiva.',
        'A 12 mesi, proroga di altre 12 solo con corso di formazione ancora in corso e Patto aggiornato.',
      ],
      tips: [
        'Senza partecipazione effettiva il mese non è pagato: l’indennità non è un reddito automatico.',
        'Il SFL è incompatibile con NASpI e altri sostegni pubblici per la disoccupazione involontaria.',
        'Un campo richiesto vuoto non vale zero: solo i patrimoni sono facoltativi.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'ADI o SFL: la differenza che decide la misura',
        paragraphs: ['ADI e SFL nascono dallo stesso D.L. 48/2023 e condividono la soglia ISEE di 10.140 euro, ma servono nuclei diversi. L’ADI è per nuclei con un componente fragile (minorenne, disabilità, almeno 60 anni o svantaggio certificato) e paga quota A più quota B affitto. Il SFL è per i singoli componenti 18-59 anni dei nuclei senza quei requisiti, e paga 500 euro fissi legati alla partecipazione ai percorsi di lavoro. Dal 2024 può accedere al SFL anche il componente di un nucleo ADI che partecipa volontariamente ai percorsi e non è calcolato nella scala di equivalenza ADI. Le due misure sono incompatibili tra loro per la stessa persona fuori da questa eccezione.'],
      },
      {
        heading: 'Requisiti economici: ISEE, reddito e patrimoni insieme',
        paragraphs: ['Servono tutti insieme, per tutta la durata: ISEE in corso di validità non superiore a 10.140 euro; reddito familiare inferiore a 10.140 euro moltiplicati per la scala di equivalenza ISEE (non i 6.000 euro pre-2025); patrimonio immobiliare ai fini ISEE entro 30.000 euro, esclusa la casa di abitazione con valore IMU fino a 150.000 euro; patrimonio mobiliare inferiore a 6.000 euro per un componente, 8.000 per due, 10.000 per tre o più, più 1.000 euro per minorenne dal terzo, 5.000 euro per componente con disabilità e 7.500 euro per disabilità grave o non autosufficienza. Servono anche cittadinanza e residenza (5 anni in Italia, ultimi 2 continuativi) e mancano veicoli di grossa cilindrata recenti, condanne definitive o misure cautelari nei 10 anni e dimissioni volontarie nei 12 mesi: il simulatore li dichiara ma non li verifica.'],
      },
      {
        heading: 'Durata e proroga: 12 mesi, poi altri 12 solo col corso in corso',
        paragraphs: ['L’indennità è erogata con bonifico mensile INPS per la durata del corso o dell’attività, fino a un massimo di 12 mensilità. Alla scadenza, se il beneficiario sta ancora partecipando a un corso di formazione, la misura può essere prorogata per un massimo di ulteriori 12 mesi, previo aggiornamento del Patto di servizio personalizzato: il totale massimo è quindi 24 mensilità, 12.000 euro. La proroga non è automatica e non copre attività diverse dal corso in corso. Per i 18-29 anni senza obbligo scolastico assolto serve l’iscrizione ai cicli di istruzione per adulti o l’esenzione prevista.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Persona sola, percorso di 8 mesi',
        scenario: '34 anni, ISEE 7.500 €, reddito 6.000 €, scala ISEE 1.',
        solution: 'Soglia reddito 10.140 € rispettata: 8 × 500 € = 4.000 € totali; 12 mesi pieni sarebbero 6.000 €.',
      },
      {
        title: 'Nucleo di 3 componenti, scala 2,04',
        scenario: 'ISEE 9.000 €, reddito familiare 19.000 €.',
        solution: 'Soglia reddito 20.685,60 € e limite mobiliare 10.000 €: sotto soglia. Con reddito 21.000 € sarebbe sopra e senza accesso.',
      },
      {
        title: 'Proroga con corso ancora in corso',
        scenario: '12 mesi completati e corso di formazione non finito.',
        solution: 'Altre 12 mensilità con Patto aggiornato: 24 × 500 € = 12.000 €, il massimo complessivo.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Requisiti economici SFL secondo normativa vigente',
      description: 'D.L. 48/2023 con soglie e importo L. 207/2024 dal 1° gennaio 2025; scheda INPS verificata il 30 dicembre 2026.',
      headers: ['Requisito', 'Soglia vigente', 'Valore vecchio da non usare'],
      rows: [
        ['ISEE in corso di validità', 'Non superiore a 10.140 €', '6.000 € (pre-2025)'],
        ['Reddito familiare', 'Inferiore a 10.140 € × scala ISEE', '6.000 € × scala (pre-2025)'],
        ['Indennità mensile', '500 € con partecipazione effettiva', '350 € (pre-2025)'],
        ['Durata massima', '12 mensilità, prorogabili a 24', '12 mensilità senza proroga'],
        ['Patrimonio mobiliare', 'Sotto 6.000/8.000/10.000 € + maggiorazioni', '—'],
        ['Patrimonio immobiliare', 'Entro 30.000 € oltre casa (IMU ≤ 150.000 €)', '—'],
      ],
    },
    secondTableData: {
      title: 'Totale SFL per durata del percorso',
      description: 'Indennità fissa 500 euro al mese, solo con effettiva partecipazione e per la durata dell’attività.',
      headers: ['Durata pagata', 'Totale', 'Nota'],
      rows: [
        ['6 mesi', '3.000 €', 'Corso semestrale completato'],
        ['8 mesi', '4.000 €', 'Esempio guida'],
        ['12 mesi', '6.000 €', 'Massimo ordinario'],
        ['24 mesi', '12.000 €', 'Solo con proroga e corso in corso'],
      ],
    },
    commonMistakes: [
      { mistake: 'Usare i vecchi 350 euro al mese e la soglia reddito di 6.000 euro.', howToAvoid: 'Dal 2025 importo 500 euro, ISEE entro 10.140 euro e reddito sotto 10.140 euro × scala ISEE (L. 207/2024).' },
      { mistake: 'Pensare che i 500 euro arrivino senza partecipare alle attività.', howToAvoid: 'L’indennità richiede effettiva partecipazione e dura quanto il corso o l’attività, pena decadenza.' },
      { mistake: 'Confondere SFL e ADI o sommarli con la NASpI.', howToAvoid: 'SFL è per chi non ha i requisiti ADI ed è incompatibile con sostegni pubblici per disoccupazione involontaria, NASpI inclusa.' },
      { mistake: 'Dare la proroga a 24 mesi per scontata.', howToAvoid: 'Serve un corso di formazione ancora in corso a fine mese 12 e l’aggiornamento del Patto di servizio.' },
    ],
    practicalApplications: [
      'Verificare i requisiti economici prima della domanda SFL su INPS/SIISL.',
      'Stimare il totale del percorso e il valore della proroga con corso in corso.',
      'Distinguere SFL, ADI e NASpI prima di scegliere la domanda giusta.',
    ],
    nlpEntities: [
      { name: 'Supporto per la Formazione e il Lavoro', type: 'Misura INPS', description: 'Indennità di partecipazione di 500 euro al mese per componenti 18-59 anni senza requisiti ADI, D.L. 48/2023.' },
      { name: 'SIISL', type: 'Piattaforma', description: 'Sistema informativo per l’inclusione sociale e lavorativa: registrazione, Patto di attivazione digitale e percorsi.' },
    ],
    glossary: [
      { term: 'Indennità di partecipazione', definition: 'I 500 euro mensili SFL, pagati solo con effettiva partecipazione alle attività previste.' },
      { term: 'PAD', definition: 'Patto di attivazione digitale su SIISL, con almeno 3 agenzie per il lavoro indicate.' },
      { term: 'Proroga SFL', definition: 'Ulteriori 12 mensilità se a fine mese 12 un corso di formazione è ancora in corso, con Patto aggiornato.' },
    ],
    limitations:
      'Simulazione non ufficiale secondo D.L. 48/2023 e L. 207/2024, scheda INPS SFL e pagina Ministero del Lavoro verificati il 30 dicembre 2026. Importi secondo normativa vigente: la L. 242/2026 non risulta modificare importo e soglie SFL; ricontrolla su INPS per le istruzioni 2027. Controlli patrimonio facoltativi e semplificati; reddito e scala ISEE presi come dati inseriti. Non modellati: cittadinanza/residenza, veicoli ed esclusioni, condanne/misure cautelari, dimissioni volontarie, obbligo scolastico 18-29 anni, procedura SIISL/PAD/Patto oltre i passaggi in guida, sanzioni/decadenza, offerte di lavoro congrue, calcolo ADI, proposta Reddito 2.0 non approvata. Verifica con INPS, Centro per l’impiego o Patronato prima della domanda.',
    faqs: [
      { question: 'Quanto spetta di Supporto Formazione e Lavoro al mese?', answer: '500 euro al mese di indennità di partecipazione, con effettiva partecipazione alle attività. I 350 euro sono il vecchio importo pre-2025: dal 1° gennaio 2025 la L. 207/2024 ha alzato importo e soglie.' },
      { question: 'Quale ISEE serve per il SFL nel 2027?', answer: 'Secondo normativa vigente, ISEE in corso di validità non superiore a 10.140 euro e reddito familiare inferiore a 10.140 euro × scala di equivalenza ISEE. A gennaio rinnova la DSU perché l’attestazione scade il 31 dicembre.' },
      { question: 'Per quanti mesi si riceve il SFL?', answer: 'Massimo 12 mensilità, per la durata del corso o dell’attività. Se a fine mese 12 un corso di formazione è ancora in corso, proroga fino ad altre 12 mensilità con Patto aggiornato: massimo 24 mesi, 12.000 euro.' },
      { question: 'SFL e NASpI si possono ricevere insieme?', answer: 'No. Il SFL è incompatibile con ADI, Reddito/Pensione di Cittadinanza e ogni altro strumento pubblico di sostegno al reddito per la disoccupazione involontaria, quindi anche con la NASpI.' },
      { question: 'Chi ha i requisiti ADI può chiedere il SFL?', answer: 'In generale no: il SFL è per chi non ha i requisiti ADI. Eccezione dal 2024: il componente di un nucleo ADI che partecipa volontariamente ai percorsi di lavoro e non è calcolato nella scala ADI.' },
    ],
    relatedToolSlugs: ['calcolo-assegno-inclusione', 'calcolo-isee', 'calcolo-naspi'],
    relatedArticleSlugs: ['supporto-formazione-lavoro-2027-requisiti-importo-e-domanda', 'assegno-di-inclusione-2027-requisiti-importo-e-rinnovo', 'guida-pratica-calcolo-isee'],
  },
  'calcolo-regime-forfettario': {
    slug: 'calcolo-regime-forfettario',
    h1: 'Calcolo Regime Forfettario 2027: Tasse, Contributi INPS e Netto',
    introHeading: 'Quanto paghi in forfettario: coefficiente, imposta 15% o 5% e contributi',
    introText:
      'Nel regime forfettario (L. 190/2014, commi 54-89) il reddito non è incassi meno spese reali: è incassi per coefficiente di redditività dell’attività, dal 40% all’86% secondo il codice ATECO. Da quel reddito si deducono i contributi previdenziali obbligatori versati nell’anno e sul resto si paga l’imposta sostitutiva del 15%, o del 5% per i primi cinque anni di un’attività davvero nuova. L’imposta sostituisce IRPEF, addizionali regionale e comunale e IRAP.',
    secondaryIntroText:
      'Dal 2027 la soglia è 100.000 euro di ricavi o compensi dell’anno precedente ai fini delle imposte sui redditi e delle addizionali, con IVA ferma a 85.000 euro e uscita immediata oltre 115.000 euro per le imposte e oltre 100.000 euro per l’IVA (L. 242/2026, art. 1, commi 30–31, in vigore dal 1° gennaio 2027). Per il solo 2027 il limite di redditi da lavoro dipendente e assimilato dell’anno precedente che preclude l’accesso sale a 35.000 euro. I contributi qui usano i valori INPS 2026.',
    formulaSection: {
      formulaTitle: 'Formula del regime forfettario',
      formulaText:
        'Reddito forfettario = ricavi/compensi incassati × coefficiente di redditività\nImponibile = reddito − contributi obbligatori versati\nImposta sostitutiva = imponibile × 15% (o 5% nuova attività)',
      explanation:
        'Esempio guida: professionista con incassi 50.000 euro e coefficiente 78%. Reddito = 39.000 euro. Gestione separata 26,07% = 10.167,30 euro. Imponibile = 28.832,70 euro. Imposta 15% = 4.324,90 euro (al 5% sarebbero 1.441,64 euro). Totale imposta + contributi = 14.492,20 euro, netto stimato prima delle spese reali 35.507,80 euro, aliquota effettiva 28,98% degli incassi.',
      steps: [
        'Inserisci i ricavi o compensi incassati nell’anno (principio di cassa).',
        'Scegli l’attività: il coefficiente va dal 40% del commercio all’86% delle costruzioni.',
        'Scegli aliquota 15% ordinaria o 5% solo se l’attività è davvero nuova.',
        'Scegli la gestione previdenziale: Gestione separata, artigiani, commercianti o cassa a mano.',
        'Artigiani e commercianti: attiva la riduzione 35% solo se richiesta all’INPS.',
        'Se hai già versato contributi diversi dallo stimato, inseriscili: la deduzione è sui versati.',
      ],
    },
    howToUse: {
      steps: [
        'Verifica soglia dell’anno precedente, spese per dipendenti entro 20.000 euro lordi e cause di esclusione.',
        'Controlla il coefficiente dal codice ATECO 2007 nell’allegato 4 della L. 190/2014.',
        'Stima contributi e imposta, poi confronta con un commercialista prima di aprire o restare in partita IVA.',
        'Artigiani/commercianti: domanda di riduzione 35% entro il 28 febbraio se già in attività, subito dopo l’iscrizione se nuova.',
      ],
      tips: [
        'Le spese reali non sono deducibili: se i costi veri superano la quota forfettaria, il regime può non convenire.',
        'Pagare meno contributi con la riduzione 35% alza l’imponibile: l’imposta sale, il totale scende.',
        'Un campo richiesto vuoto non vale zero: solo contributi a mano e versati sono facoltativi dove previsto.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Soglie 2027: 100.000 euro imposte, 85.000 euro IVA',
        paragraphs: ['Dal 2027 si accede e si resta in forfettario con ricavi o compensi dell’anno precedente entro 100.000 euro ai fini delle imposte sui redditi e delle addizionali, ragguagliati ad anno (L. 242/2026, art. 1, commi 30–31). Per l’IVA la soglia resta 85.000 euro: tra 85.000 e 100.000 euro si conserva l’imposta sostitutiva ma con obblighi IVA ordinari dall’anno successivo. Uscita immediata nello stesso anno oltre 115.000 euro per le imposte e oltre 100.000 euro per l’IVA. Per il solo 2027, il limite di redditi da lavoro dipendente e assimilato dell’anno precedente che preclude l’accesso è 35.000 euro (comma 31), salvo cessazione del rapporto.'],
      },
      {
        heading: 'Coefficienti di redditività: il numero che decide il reddito',
        paragraphs: ['Il coefficiente dipende dal gruppo di attività ATECO 2007 nell’allegato 4 della L. 190/2014: 40% per industrie alimentari, commercio all’ingrosso e al dettaglio, ambulante alimentare, alloggio e ristorazione; 54% per ambulante di altri prodotti; 62% per intermediari del commercio; 67% per le altre attività economiche; 78% per attività professionali, scientifiche, tecniche, sanitarie, di istruzione, finanziarie e assicurative; 86% per costruzioni e attività immobiliari. A parità di incassi, un commerciante al 40% dichiara meno della metà del reddito di un’impresa edile all’86%: il codice ATECO va scelto sull’attività effettiva, non sul coefficiente più basso.'],
      },
      {
        heading: 'Contributi INPS 2026 e riduzione del 35%',
        paragraphs: ['Professionisti senza cassa in Gestione separata: 26,07% del reddito forfettario, o 24% se pensionati o con altra copertura obbligatoria, fino al massimale 2026 di 122.295 euro (circolare INPS 8/2026). Artigiani 24% e commercianti 24,48% con minimale di reddito 18.808 euro: contributo fisso 4.521,36 euro per gli artigiani e 4.611,64 euro per i commercianti, maternità di 7,44 euro inclusa, più un punto oltre 56.224 euro (circolare INPS 14/2026). Sotto il minimale il fisso si paga comunque. Artigiani e commercianti forfettari possono chiedere la riduzione del 35% dei contributi IVS su minimale ed eccedenza, con maternità dovuta per intero: domanda entro il 28 febbraio se già in attività, subito dopo l’iscrizione se nuova, e con meno contributi accreditati ai fini pensionistici. La riduzione non esiste in Gestione separata né nelle casse professionali. Le circolari INPS 2027, attese tra gennaio e febbraio, possono rivalutare minimale e massimale.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Professionista, incassi 50.000 euro, coefficiente 78%',
        scenario: 'Gestione separata 26,07%, imposta ordinaria 15%.',
        solution: 'Reddito 39.000 €, contributi 10.167,30 €, imponibile 28.832,70 €, imposta 4.324,90 €, totale 14.492,20 €. Al 5% nuova attività imposta 1.441,64 €.',
      },
      {
        title: 'Altre attività, incassi 30.000 euro, coefficiente 67%',
        scenario: 'Gestione separata 26,07%, imposta 15%.',
        solution: 'Reddito 20.100 €, contributi 5.240,07 €, imposta 2.228,99 €, totale 7.469,06 €.',
      },
      {
        title: 'Commerciante, incassi 60.000 euro, coefficiente 40%',
        scenario: 'Commercianti INPS 24,48% più maternità, con e senza riduzione 35%.',
        solution: 'Reddito 24.000 €. Senza riduzione contributi 5.882,64 € e imposta 2.717,60 €, totale 8.600,24 €. Con riduzione 35% contributi 3.826,32 € e imposta 3.026,05 €, totale 6.852,37 €.',
      },
      {
        title: 'Artigiano sotto il minimale, incassi 20.000 euro, coefficiente 86%',
        scenario: 'Reddito 17.200 €, sotto il minimale INPS 18.808 €.',
        solution: 'Contributo fisso artigiani 4.521,36 € comunque dovuto, imponibile 12.678,64 €, imposta 15% 1.901,80 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Coefficienti di redditività per attività (allegato 4 L. 190/2014)',
      description: 'Gruppi ATECO 2007: verifica il codice della tua attività prima di usare il coefficiente.',
      headers: ['Attività', 'Coefficiente'],
      rows: [
        ['Industrie alimentari, commercio, ambulante alimentare, alloggio e ristorazione', '40%'],
        ['Commercio ambulante altri prodotti', '54%'],
        ['Intermediari del commercio', '62%'],
        ['Altre attività economiche', '67%'],
        ['Professionali, scientifiche, tecniche, sanitarie, istruzione, finanziarie', '78%'],
        ['Costruzioni e attività immobiliari', '86%'],
      ],
    },
    secondTableData: {
      title: 'Contributi INPS 2026 nel forfettario',
      description: 'Circolari INPS 8/2026 e 14/2026; le circolari 2027 possono rivalutare minimale e massimale.',
      headers: ['Gestione', 'Aliquota 2026', 'Note'],
      rows: [
        ['Gestione separata senza altra copertura', '26,07%', 'Massimale reddito 122.295 €'],
        ['Gestione separata pensionato/altra copertura', '24%', 'Massimale reddito 122.295 €'],
        ['Artigiani', '24% (25% oltre 56.224 €)', 'Minimale 18.808 €, fisso 4.521,36 €'],
        ['Commercianti', '24,48% (25,48% oltre 56.224 €)', 'Minimale 18.808 €, fisso 4.611,64 €'],
        ['Riduzione forfettari artigiani/commercianti', '−35% IVS', 'Domanda INPS, maternità intera, meno pensione'],
      ],
    },
    commonMistakes: [
      { mistake: 'Applicare il 15% a tutti gli incassi.', howToAvoid: 'Il 15% si applica all’imponibile: incassi × coefficiente meno contributi versati. Per un professionista a 50.000 € l’imposta è 4.324,90 €, non 7.500 €.' },
      { mistake: 'Usare ancora la soglia di 85.000 euro per le imposte nel 2027.', howToAvoid: 'Dal 2027 la soglia imposte è 100.000 euro (L. 242/2026, commi 30–31); 85.000 euro resta la soglia IVA.' },
      { mistake: 'Dimenticare che tra 85.000 e 100.000 euro l’IVA diventa ordinaria.', howToAvoid: 'La soglia 2027 sale solo per le imposte sui redditi: per l’IVA resta 85.000 euro, con obblighi IVA ordinari sopra quella cifra.' },
      { mistake: 'Chiedere la riduzione 35% in Gestione separata.', howToAvoid: 'La riduzione spetta solo ad artigiani e commercianti INPS, su domanda e con meno contributi accreditati per la pensione.' },
    ],
    practicalApplications: [
      'Stimare tasse e contributi prima di aprire la partita IVA in forfettario.',
      'Confrontare coefficienti e gestioni INPS a parità di incassi.',
      'Valutare quanto vale la riduzione 35% e quanto alza l’imposta.',
    ],
    nlpEntities: [
      { name: 'Regime forfettario', type: 'Regime fiscale', description: 'Regime agevolato L. 190/2014 con reddito da coefficiente e imposta sostitutiva 15% o 5%.' },
      { name: 'Coefficiente di redditività', type: 'Parametro fiscale', description: 'Percentuale per attività ATECO, dal 40% all’86%, che trasforma gli incassi in reddito forfettario.' },
    ],
    glossary: [
      { term: 'Imposta sostitutiva', definition: 'Imposta del 15% o 5% sull’imponibile forfettario, in sostituzione di IRPEF, addizionali e IRAP.' },
      { term: 'Minimale INPS', definition: 'Reddito minimo 2026 di 18.808 euro su cui artigiani e commercianti pagano il contributo fisso anche guadagnando meno.' },
      { term: 'Riduzione 35%', definition: 'Regime contributivo agevolato su domanda per artigiani e commercianti forfettari, con meno contributi accreditati.' },
    ],
    limitations:
      'Simulazione non ufficiale secondo L. 190/2014 commi 54-89, L. 242/2026 commi 30–31 e circolari INPS 8/2026 e 14/2026, verificati il 31 dicembre 2026. Soglia 2027: 100.000 euro imposte, IVA 85.000 euro, uscita immediata 115.000/100.000 euro, limite redditi dipendente 35.000 euro per il solo 2027. Contributi stimati dovuti con valori 2026; deduzione sui contributi versati inseriti o, in mancanza, sullo stimato. Non modellati: acconti/saldo e scadenze F24, fatturazione elettronica, intra-UE e reverse charge, aliquote casse professionali, confronto regime ordinario, spese reali, cause di esclusione e requisiti di accesso oltre le soglie citate. Verifica con un commercialista.',
    faqs: [
      { question: 'Quanto si paga di tasse in regime forfettario?', answer: 'Imposta sostitutiva 15% sull’imponibile, cioè incassi × coefficiente di redditività meno contributi versati, più i contributi INPS. Esempio: professionista con 50.000 euro incassati, coefficiente 78% e Gestione separata paga imposta 4.324,90 euro e contributi 10.167,30 euro, totale 14.492,20 euro.' },
      { question: 'Qual è la soglia del forfettario nel 2027?', answer: '100.000 euro di ricavi o compensi dell’anno precedente ai fini delle imposte sui redditi e delle addizionali, IVA ferma a 85.000 euro, uscita immediata oltre 115.000 euro per le imposte e oltre 100.000 euro per l’IVA (L. 242/2026, commi 30–31). Per il solo 2027 il limite di redditi da lavoro dipendente per l’accesso è 35.000 euro.' },
      { question: 'Quando spetta l’imposta al 5%?', answer: 'Per l’anno di inizio attività e i quattro successivi, solo se l’attività è davvero nuova: nessuna attività nei tre anni precedenti, non mera prosecuzione di lavoro dipendente o autonomo e, proseguendo un’attività altrui, ricavi dell’anno precedente entro la soglia.' },
      { question: 'Chi può chiedere la riduzione contributi del 35%?', answer: 'Solo artigiani e commercianti in regime forfettario iscritti alle gestioni INPS, su domanda entro il 28 febbraio se già in attività o subito dopo l’iscrizione se nuova. Riduce i contributi IVS su minimale ed eccedenza, maternità esclusa, con meno contributi accreditati per la pensione. Non spetta in Gestione separata.' },
      { question: 'Le spese reali si deducono in forfettario?', answer: 'No. Il reddito è incassi per coefficiente di redditività: la quota restante copre forfettariamente i costi. Si deducono solo i contributi previdenziali obbligatori versati nell’anno.' },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-iva', 'calcolo-isee', 'calcolo-naspi'],
    relatedArticleSlugs: ['regime-forfettario-2027-tasse-e-contributi', 'da-ral-a-netto-come-si-calcola-lo-stipendio', 'aliquote-irpef-2026'],
  },
  'calcolo-cedolare-secca': {
    slug: 'calcolo-cedolare-secca',
    h1: 'Calcolo Cedolare Secca 2027: Concordato 5% e 1%, Negozio C/1, Libero 21%',
    introHeading: 'Dal 2027 concordato stipulato nel 2027 al 5% (1% under 36) e negozi C/1 in cedolare',
    introText:
      'La cedolare secca è l’imposta sostitutiva sul canone di locazione: sostituisce IRPEF, addizionali regionali e comunali, imposta di registro e bollo su contratto, proroghe e risoluzione, in cambio della rinuncia agli aggiornamenti del canone, incluso quello ISTAT. Dal 1° gennaio 2027 la L. 242/2026, art. 1, commi 23-24 (Gazzetta Ufficiale n. 302 del 30 dicembre 2026) cambia due cose: i contratti a canone concordato stipulati nel 2027 in comuni qualificati pagano il 5% invece del 10% sui canoni dovuti dal 2027 al 2031, e l’1% se alla stipula il conduttore ha meno di 36 anni; i negozi in categoria catastale C/1 fino a 200 mq, con contratto stipulato nel 2027, entrano in cedolare al 21%, o al 10% nei comuni capoluogo di città metropolitana.',
    secondaryIntroText:
      'Conta la data di stipula, non l’inizio della locazione: un contratto firmato a dicembre 2026 con decorrenza 2027 non rientra nelle aliquote ridotte né nei negozi C/1, e i contratti prorogati o rinnovati nel 2027 sono espressamente esclusi dalle nuove aliquote (comma 23, n. 6). Vale anche la clausola anti-abuso: niente 5%/1% né cedolare C/1 se al 30 settembre 2026 era in corso un contratto non scaduto tra le stesse parti per lo stesso immobile, interrotto prima della scadenza naturale per rifarlo nel 2027. Restano invariati canone libero al 21% e affitti brevi al 21% su una unità e 26% sulla seconda. Dal 2027 la rinuncia all’aggiornamento del canone può stare in una clausola del contratto registrato, senza raccomandata (comma 24).',
    formulaSection: {
      formulaTitle: 'Formula: aliquota per tipo di contratto e anno di stipula',
      formulaText:
        'Cedolare annua = canone annuo × aliquota × quota di proprietà × mesi/12\nConcordato comune qualificato: 10% (pre-2027 o proroga/rinnovo 2027), 5% stipulato 2027, 1% inquilino under 36\nNegozio C/1 ≤ 200 mq stipulato 2027: 21%, 10% capoluogo città metropolitana · Libero 21% · Brevi 21%/26%',
      explanation:
        'Esempio guida: canone concordato 800 euro al mese, cioè 9.600 euro l’anno, in comune qualificato. Stipulato prima del 2027: 10% = 960 euro l’anno. Stipulato nel 2027: 5% = 480 euro, la metà; con inquilino under 36 alla stipula: 1% = 96 euro. A canone libero lo stesso affitto pagherebbe il 21% = 2.016 euro. Negozio C/1 a 1.500 euro al mese (18.000 euro l’anno) stipulato nel 2027: 21% = 3.780 euro, oppure 10% = 1.800 euro in un capoluogo di città metropolitana come Milano, Roma o Napoli. Affitto breve, seconda unità: 9.600 × 26% = 2.496 euro.',
      steps: [
        'Scegli il tipo di contratto: libero, concordato, negozio C/1 o affitto breve.',
        'Indica quando è stato stipulato: prima del 2027, nel 2027, oppure prorogato/rinnovato nel 2027.',
        'Inserisci canone mensile, quota di proprietà e mesi di locazione nell’anno.',
        'Attiva le condizioni che ti riguardano: comune qualificato, inquilino under 36, capoluogo di città metropolitana, seconda unità breve, interruzione anti-abuso.',
        'Per il confronto ordinario inserisci altro reddito e addizionali stimate.',
        'Leggi aliquota applicata e perché, imposta annua, netto, acconto/saldo e confronto con IRPEF.',
      ],
    },
    howToUse: {
      steps: [
        'L’opzione per la cedolare si esercita in sede di registrazione del contratto (modello RLI) o nelle annualità successive; la rinuncia agli aggiornamenti va comunicata all’inquilino con raccomandata o, dal 2027, con clausola nel contratto registrato.',
        'Pagamento con le scadenze IRPEF: acconto 100% dell’imposta dell’anno precedente se sopra 51,65 euro (unica soluzione entro il 30 novembre sotto 257,52 euro; altrimenti 40% entro il 30 giugno e 60% entro il 30 novembre), saldo entro il 30 giugno successivo.',
        'Codici tributo F24: 1840 acconto prima rata, 1841 acconto seconda rata o unica soluzione, 1842 saldo.',
        'Nel primo anno di opzione non c’è acconto, perché manca la base dell’anno precedente: si paga solo il saldo.',
      ],
      tips: [
        'Firmare nel 2027 è la condizione: decorrenza 2027 con firma a dicembre 2026 non basta.',
        'Non interrompere un contratto in corso per rifarlo nel 2027 con lo stesso inquilino: la clausola anti-abuso esclude le aliquote ridotte.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Canone concordato 2027: 5% e 1% fino al 2031, primo rinnovo incluso',
        paragraphs: ['L’aliquota ridotta riguarda i contratti a canone concordato per i quali è prevista la cedolare al 10% (comuni ad alta tensione abitativa e altri comuni qualificati), stipulati nell’anno 2027: 5% sui canoni dovuti dal 1° gennaio 2027 al 31 dicembre 2031, ridotta all’1% se alla stipula il conduttore ha un’età inferiore a 36 anni. Le stesse aliquote valgono per i canoni dovuti in ragione del primo rinnovo dei contratti stipulati nel 2027, sempre entro il limite del 2031 (comma 23, nn. 2-4). Fuori dai comuni qualificati il concordato resta in cedolare ordinaria al 21%. Per l’IMU lo stesso contratto concordato dà diritto all’imposta ridotta al 75%: lo trovi nel calcolatore IMU.'],
      },
      {
        heading: 'Negozi C/1: rientrano in cedolare solo con contratto 2027',
        paragraphs: ['Per i contratti stipulati nel 2027 su unità in categoria catastale C/1 (negozi e botteghe) con superficie complessiva fino a 200 mq, pertinenze escluse e locate congiuntamente, il canone può essere assoggettato a cedolare al 21%, ridotta al 10% nei comuni capoluogo di città metropolitana (Bari, Bologna, Cagliari, Catania, Firenze, Genova, Messina, Milano, Napoli, Palermo, Reggio Calabria, Roma, Torino, Venezia). Il conduttore deve usare l’immobile esclusivamente per un’impresa commerciale, un’arte o una professione e il locatore deve essere una persona fisica fuori dall’esercizio di impresa, arte o professione. Uffici A/10 e laboratori restano fuori. La legge non fissa per i C/1 un limite di anni come il 2031 dei concordati: durata del beneficio e caso del contratto scaduto e rifatto con lo stesso inquilino attendono chiarimenti dell’Agenzia delle Entrate.'],
      },
      {
        heading: 'Quando la cedolare conviene rispetto all’IRPEF ordinaria',
        paragraphs: ['In tassazione ordinaria il canone entra nel reddito fondiario al 95% (al 66,5%, cioè 95% × 70%, per il canone concordato in comune qualificato) e si somma agli altri redditi: con scaglioni IRPEF 2027 del 23% fino a 28.000 euro, 33% fino a 55.000 euro solo per il 2027 e 43% oltre, più addizionali e metà dell’imposta di registro del 2%. Esempio: altro reddito 35.000 euro e canone libero 9.600 euro: base 9.120 euro tassata marginalmente al 33% = 3.009,60 euro di IRPEF, più addizionali stimate al 2% (182,40 euro) e metà registro (96 euro), totale ordinario 3.288 euro contro 2.016 euro di cedolare al 21%: risparmio 1.272 euro. Con redditi bassi e detrazioni capienti l’ordinario può invece vincere: il confronto del simulatore usa il tuo altro reddito e le tue addizionali stimate.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Concordato 800 €/mese stipulato nel 2027',
        scenario: 'Comune qualificato, canone annuo 9.600 €, quota 100%, 12 mesi.',
        solution: 'Cedolare 5% = 480 €/anno; inquilino under 36: 1% = 96 €. Contratto pre-2027 o prorogato nel 2027: 10% = 960 €.',
      },
      {
        title: 'Negozio C/1 1.500 €/mese stipulato nel 2027',
        scenario: 'Superficie 120 mq, canone annuo 18.000 €, inquilino attività commerciale.',
        solution: 'Cedolare 21% = 3.780 €/anno; in capoluogo di città metropolitana 10% = 1.800 €. Oltre 200 mq o proroga 2027: cedolare non applicabile.',
      },
      {
        title: 'Libero 800 €/mese, altro reddito 35.000 €',
        scenario: 'Canone annuo 9.600 €, addizionali stimate 2%.',
        solution: 'Cedolare 21% = 2.016 €. Ordinario stimato 3.288 € (IRPEF 3.009,60 € + addizionali 182,40 € + metà registro 96 €): risparmio 1.272 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Aliquote cedolare secca per tipo di contratto',
      description: 'L. 242/2026, art. 1, comma 23 per le novità 2027; aliquote ordinarie invariate per libero e affitti brevi.',
      headers: ['Contratto', 'Aliquota', 'Condizioni'],
      rows: [
        ['Abitativo canone libero', '21%', 'Opzione in registrazione, rinuncia aggiornamenti'],
        ['Concordato comune qualificato, pre-2027', '10%', 'Contratto già in corso'],
        ['Concordato comune qualificato, stipulato 2027', '5%', 'Canoni 2027-2031, primo rinnovo incluso'],
        ['Concordato 2027, inquilino under 36', '1%', 'Età del conduttore alla stipula sotto i 36 anni'],
        ['Concordato prorogato/rinnovato 2027', '10%', 'Nuove aliquote escluse dal comma 23, n. 6'],
        ['Negozio C/1 ≤ 200 mq, stipulato 2027', '21% (10% capoluogo città metropolitana)', 'Inquilino solo impresa/arte/professione'],
        ['Affitto breve ≤ 30 giorni', '21% prima unità, 26% seconda', 'Massimo 2 appartamenti l’anno dal 2026'],
      ],
    },
    secondTableData: {
      title: 'Acconto e saldo cedolare secca',
      description: 'Stesse scadenze IRPEF; acconto 100% dell’imposta dell’anno precedente, codici F24 1840/1841/1842 (Agenzia delle Entrate).',
      headers: ['Imposta anno precedente', 'Acconto', 'Saldo'],
      rows: [
        ['Fino a 51,65 €', 'Nessun acconto', 'Entro 30 giugno (30 luglio +0,40%)'],
        ['Sopra 51,65 € e sotto 257,52 €', '100% unica soluzione entro 30 novembre', 'Entro 30 giugno successivo'],
        ['Da 257,52 €', '40% entro 30 giugno, 60% entro 30 novembre', 'Entro 30 giugno successivo'],
        ['Primo anno di opzione', 'Nessun acconto (manca la base)', 'Solo saldo'],
      ],
    },
    commonMistakes: [
      { mistake: 'Pensare che basti la decorrenza nel 2027 per il 5% o l’1%.', howToAvoid: 'Conta la stipula nel 2027: firmato a dicembre 2026 con inizio 2027 resta al 10% (concordato) o fuori dalla cedolare (negozio C/1).' },
      { mistake: 'Interrompere il contratto in corso e rifarlo nel 2027 con lo stesso inquilino.', howToAvoid: 'La clausola anti-abuso esclude aliquote ridotte e cedolare C/1 se al 30 settembre 2026 il contratto non scaduto è stato interrotto prima della scadenza naturale.' },
      { mistake: 'Applicare il 5% a un concordato fuori dai comuni qualificati.', howToAvoid: 'L’aliquota ridotta vale solo dove spetta la cedolare concordata al 10%; altrove il concordato paga il 21% ordinario.' },
      { mistake: 'Dimenticare la rinuncia agli aggiornamenti ISTAT.', howToAvoid: 'Con la cedolare rinunci agli aggiornamenti del canone: dal 2027 puoi scriverlo in una clausola del contratto registrato invece della raccomandata (comma 24).' },
    ],
    practicalApplications: [
      'Decidere se firmare un concordato nel 2027 conviene rispetto a libero o tassazione ordinaria.',
      'Stimare cedolare e netto di un negozio C/1 prima di firmare il contratto 2027.',
      'Preparare acconto e saldo F24 con i codici 1840, 1841 e 1842.',
    ],
    nlpEntities: [
      { name: 'Cedolare secca', type: 'Imposta sostitutiva', description: 'Imposta sostitutiva sul canone di locazione che sostituisce IRPEF, addizionali, registro e bollo.' },
      { name: 'Canone concordato', type: 'Contratto di locazione', description: 'Locazione abitativa a canone definito dagli accordi locali, con cedolare ridotta nei comuni qualificati.' },
    ],
    glossary: [
      { term: 'Comune qualificato', definition: 'Comune ad alta tensione abitativa o assimilato dove per il canone concordato spetta la cedolare ridotta (10%, dal 2027 5%/1% per i nuovi contratti).' },
      { term: 'Clausola anti-abuso', definition: 'Esclusione delle nuove aliquote se un contratto non scaduto in corso al 30 settembre 2026 è stato interrotto prima della scadenza per rifarlo nel 2027.' },
    ],
    limitations:
      'Simulazione non ufficiale secondo L. 242/2026, art. 1, commi 23-24 (GU n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027) e istruzioni Agenzia delle Entrate su acconto, saldo e locazioni brevi verificate il 2 gennaio 2027. Il confronto ordinario è una stima: base 95% del canone (66,5% concordato qualificato), IRPEF marginale 2027 sopra l’altro reddito inserito, addizionali alla percentuale inserita e metà imposta di registro. Non modellati: rendita catastale rivalutata come reddito minimo, società locatrici, sublocazione, immobili A/10 e contratti non abitativi diversi dal C/1 stipulato nel 2027, CIN e ritenuta delle piattaforme in dettaglio, contratti transitori e per studenti alle aliquote ridotte (da confermare con i chiarimenti dell’Agenzia), durata del beneficio C/1 oltre il primo contratto. Verifica con Agenzia delle Entrate o un professionista prima di firmare.',
    faqs: [
      { question: 'Quanto pago di cedolare su un concordato da 800 euro al mese firmato nel 2027?', answer: 'Canone annuo 9.600 euro: al 5% paghi 480 euro l’anno sui canoni 2027-2031, primo rinnovo incluso; con inquilino under 36 alla stipula paghi l’1%, cioè 96 euro. Con contratto precedente o prorogato nel 2027 resti al 10%, 960 euro.' },
      { question: 'Il negozio C/1 può andare in cedolare secca nel 2027?', answer: 'Sì, solo con contratto stipulato nel 2027, superficie fino a 200 mq escluse le pertinenze, inquilino che usa il locale esclusivamente per impresa commerciale, arte o professione: 21%, ridotta al 10% nei capoluoghi di città metropolitana (L. 242/2026, comma 23).' },
      { question: 'Firmo a dicembre 2026 con decorrenza gennaio 2027: ho il 5%?', answer: 'No. Le aliquote 5%/1% e la cedolare C/1 valgono per i contratti stipulati nel 2027: conta la data di firma, non quella di inizio della locazione.' },
      { question: 'Posso interrompere il contratto attuale e rifarlo nel 2027 per pagare meno?', answer: 'No: la clausola anti-abuso esclude le nuove aliquote se al 30 settembre 2026 era in corso un contratto non scaduto tra le stesse parti per lo stesso immobile, interrotto prima della scadenza naturale. Per i concordati l’esclusione copre anche nuovo conduttore residente o domiciliato nell’immobile o dello stesso nucleo familiare.' },
      { question: 'Come si pagano acconto e saldo della cedolare?', answer: 'Con le scadenze IRPEF: acconto 100% dell’imposta dell’anno precedente se sopra 51,65 euro (unica soluzione entro il 30 novembre sotto 257,52 euro; altrimenti 40% entro il 30 giugno e 60% entro il 30 novembre), saldo entro il 30 giugno successivo. Codici F24 1840, 1841 e 1842. Nel primo anno di opzione niente acconto.' },
    ],
    relatedToolSlugs: ['calcolo-imu', 'calcolo-regime-forfettario', 'calcolo-stipendio-netto', 'calcolo-rata-mutuo'],
    relatedArticleSlugs: ['cedolare-secca-2027-aliquote-e-calcolo', 'imu-2027-come-si-calcola-e-scadenze', 'regime-forfettario-2027-tasse-e-contributi'],
  },
  'calcolo-bonus-sociale-bollette': {
    slug: 'calcolo-bonus-sociale-bollette',
    h1: 'Calcolo Bonus Sociale Bollette 2027: Luce, Gas, Acqua, TARI e Teleriscaldamento',
    introHeading: 'ISEE ordinario entro 9.796 €: sconto automatico in bolletta, senza domanda',
    introText:
      'Il bonus sociale per disagio economico sconta luce, gas, acqua, rifiuti (TARI) e teleriscaldamento alle famiglie con ISEE ordinario non superiore a 9.796 euro, oppure non superiore a 20.000 euro con almeno 4 figli a carico (soglie della delibera ARERA 2/2026/R/com, invariate nel 2027). Non serve nessuna domanda: presenti la DSU all’INPS, e se l’attestazione è sotto soglia il Sistema Informativo Integrato individua le forniture intestate ai componenti del nucleo e lo sconto arriva in bolletta per 12 mesi. Gli importi 2027 sono quelli della delibera ARERA 543/2026/R/com del 30 dicembre 2026: luce da 200,75 a 288,35 euro l’anno secondo i componenti, gas da 52,83 a 239,22 euro secondo uso, zona climatica e componenti.',
    secondaryIntroText:
      'Attenzione a tre trappole. Primo: conta l’ISEE ordinario, non l’ISEE per prestazioni familiari neutralizzato usato per assegno unico e bonus nuovi nati. Secondo: 4 componenti non significa 4 figli a carico, la soglia di 20.000 euro richiede almeno 4 figli. Terzo: la fornitura deve essere intestata a un componente del nucleo ISEE: se in affitto il contratto è del proprietario di casa, il bonus non viene riconosciuto su quella fornitura. Gennaio è il mese del rinnovo DSU: l’attestazione 2026 è scaduta il 31 dicembre 2026 e senza nuova DSU il bonus si interrompe. Il contributo straordinario di 115 euro era solo per il 2026 e nel 2027 non si ripete.',
    formulaSection: {
      formulaTitle: 'Formula: soglia ISEE, importi ARERA 2027 e sconto TARI 25%',
      formulaText:
        'Spetta se ISEE ordinario ≤ 9.796 € (≤ 20.000 € con almeno 4 figli a carico)\nLuce 2027: 200,75 € (1-2 componenti), 262,80 € (3-4), 288,35 € (oltre 4) all’anno\nGas 2027: da 52,83 € (acqua calda/cottura, fino a 4) a 239,22 € (tutti gli usi, zona F, fino a 4)\nAcqua: 50 litri/persona/giorno gratuiti · TARI: sconto 25% erogato l’anno successivo',
      explanation:
        'Esempio guida: nucleo di 4 componenti, 2 figli a carico, ISEE ordinario 8.500 euro (sotto 9.796: spetta), zona climatica D, gas per acqua calda, cottura e riscaldamento, TARI 320 euro. Luce fascia 3-4 componenti: 262,80 euro l’anno (0,72 euro al giorno, 21,60 euro ogni 30 giorni). Gas zona D tutti gli usi fino a 4 componenti: 190,78 euro l’anno, concentrati in inverno (tariffe giornaliere trimestrali 1,11 / 0,20 / 0,08 / 0,71 euro). Totale luce+gas: 453,58 euro l’anno. Acqua gratuita: 50 × 4 = 200 litri al giorno, 73 metri cubi l’anno, valore in euro secondo le tariffe locali. Sconto TARI: 25% × 320 = 80 euro, ma erogato l’anno successivo a quello dell’attestazione: con ISEE 2027 arriva nel 2028, non va sommato al totale luce+gas dello stesso anno.',
      steps: [
        'Inserisci l’ISEE ordinario da attestazione DSU, i figli a carico e i componenti del nucleo.',
        'Attiva i servizi attivi: luce, gas, acqua, TARI, teleriscaldamento.',
        'Per ciascun servizio indica se la fornitura è intestata a un componente del nucleo.',
        'Per gas e teleriscaldamento scegli zona climatica del Comune e uso.',
        'Inserisci la TARI annua dovuta e mese/anno di attestazione per i tempi di accredito.',
        'Leggi esito, importi per servizio, trimestri del gas e quando arriva il primo sconto.',
      ],
    },
    howToUse: {
      steps: [
        'Presenta la DSU all’INPS (da solo o tramite CAF) a gennaio: l’attestazione 2026 è scaduta il 31 dicembre 2026.',
        'Se l’ISEE ordinario è entro 9.796 euro (20.000 con almeno 4 figli a carico), non devi fare domanda: lo sconto parte in automatico sulle forniture intestate ai componenti del nucleo.',
        'Controlla le bollette dopo circa 3-4 mesi dall’attestazione (acqua circa 6 mesi): cerca la voce bonus sociale.',
        'Se lo sconto manca, verifica attestazione, intestazione e uso domestico; poi segnala al venditore e, se resta il problema, allo Sportello per il consumatore ARERA 800 166 654.',
      ],
      tips: [
        'Rinnova la DSU ogni anno e presto a gennaio, per non interrompere i 12 mesi di bonus.',
        'In affitto fai voltura a un componente del nucleo: con contratto del proprietario il bonus non arriva.',
        'Un campo vuoto non vale zero: compila tutti i campi richiesti.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Importi 2027: luce a giorni, gas stagionale, teleriscaldamento nuovo',
        paragraphs: ['Delibera ARERA 543/2026/R/com (30 dicembre 2026), Tabelle 1, 2 e 4. Luce: 200,75 euro l’anno per 1-2 componenti (0,55 euro al giorno), 262,80 per 3-4 (0,72 al giorno), 288,35 oltre 4 (0,79 al giorno), in quote giornaliere uguali tutto l’anno; è circa il 30% della spesa dell’utente medio imposte incluse, non il 30% della tua bolletta. Gas: acqua calda e cottura 52,83 euro fino a 4 componenti e 77,42 oltre 4, uguale in tutte le zone; con riscaldamento l’importo cresce con la zona climatica, fino a 239,22 euro (tutti gli usi, zona F, fino a 4 componenti), circa il 15% della spesa media al netto delle imposte. Il gas si accredita con tariffe giornaliere trimestrali più alte in inverno e di pochi centesimi in estate: il simulatore mostra i quattro trimestri, mai una media mensile piatta. Teleriscaldamento: stesse soglie e importi uguali alle righe gas riscaldamento/acqua calda+riscaldamento (Tabella 4); primo accredito entro ottobre 2027 per il 2026 e gennaio-giugno 2027 insieme, in bolletta per i clienti diretti e con bonifico per i condominiali.'],
      },
      {
        heading: 'Acqua e TARI: litri gratuiti e sconto 25% l’anno dopo',
        paragraphs: ['Bonus idrico: 50 litri al giorno per ogni componente del nucleo gratuiti su acquedotto, fognatura e depurazione, con fornitura a uso domestico residente intestata a un componente. Un nucleo di 4 persone ha 200 litri al giorno gratuiti, 73 metri cubi l’anno; il valore in euro dipende dalle tariffe del gestore locale, non esiste un importo nazionale. Bonus rifiuti: sconto del 25% sulla TARI o tariffa corrispettiva dovuta per l’anno di competenza dell’attestazione, una sola utenza domestica per nucleo intestata a un componente (non necessariamente residente), mai sopra la spesa effettiva e niente bonus senza addebito TARI. I tre anni vanno tenuti separati: ISEE 2026, sconto sulla TARI 2026 erogato nel 2027; ISEE 2027, sconto erogato nel 2028, di norma nel documento di riscossione emesso entro il 30 giugno. La base è l’importo dovuto al netto di IVA se dovuta, ricalcoli di anni precedenti e voci estranee al servizio rifiuti.'],
      },
      {
        heading: 'Chi resta fuori e cosa resta: contributo volontario, disagio fisico, 115 euro',
        paragraphs: ['Sopra soglia niente bonus sociale, ma con ISEE fino a 25.000 euro e senza bonus il venditore di luce può riconoscere nel 2026 e 2027 un contributo volontario pari alla componente energia (PE) sui consumi del primo bimestre, se quel bimestre non supera 0,5 MWh e i 12 mesi precedenti restano sotto 3 MWh (massimo circa 60 euro): è una scelta del venditore, non un diritto, e il simulatore lo segnala senza sommarlo al totale. Diverso il bonus per disagio fisico: per chi usa apparecchiature elettromedicali salvavita, a domanda al Comune o al CAF con certificato ASL, senza limite ISEE, da 204,40 a 649,70 euro l’anno nel 2027 secondo consumo extra e potenza del contatore (Tabella 3 ARERA): qui è solo segnalato, non modellato. Il contributo straordinario di 115 euro spettava solo nel 2026 ai titolari del bonus elettrico al 21 febbraio 2026: nel 2027 non si ripete, è la confusione più comune da evitare. Le stesse famiglie a basso ISEE possono valutare anche assegno di inclusione e supporto per la formazione e il lavoro, e per i figli l’assegno unico.'],
      },
    ],
    practicalExamples: [
      {
        title: 'Nucleo di 4, ISEE 8.500 €, zona D',
        scenario: '2 figli a carico, gas tutti gli usi, TARI 320 €, attestazione gennaio 2027.',
        solution: 'Luce 262,80 € + gas 190,78 € = 453,58 €/anno (trimestri gas 99,90 / 18,20 / 7,36 / 65,32 €). Acqua 200 litri/giorno gratuiti. Sconto TARI 80 € erogato nel 2028.',
      },
      {
        title: 'Famiglia numerosa: 6 componenti, 4 figli, ISEE 18.000 €',
        scenario: 'Zona E, gas tutti gli usi: sopra 9.796 € ma entro 20.000 € con almeno 4 figli a carico.',
        solution: 'Luce oltre 4 componenti 288,35 € + gas zona E oltre 4 componenti 238,31 € = 526,66 €/anno.',
      },
      {
        title: 'Single ISEE 9.796 € esatti, e ISEE 9.797 €',
        scenario: 'Nessun figlio a carico, 1 componente.',
        solution: 'A 9.796 € spetta: luce 200,75 €/anno. A 9.797 € non spetta nessun bonus sociale: resta solo la possibile segnalazione del contributo volontario venditori fino a ISEE 25.000 €.',
      },
    ],
    caseStudies: [],
    tableData: {
      title: 'Bonus luce 2027 per componenti del nucleo (Tabella 1 ARERA)',
      description: 'Delibera ARERA 543/2026/R/com del 30 dicembre 2026, importi dal 1° gennaio al 31 dicembre 2027.',
      headers: ['Componenti', 'Importo annuo', 'Al giorno / ogni 30 giorni'],
      rows: [
        ['1-2', '200,75 €', '0,55 € / 16,50 €'],
        ['3-4', '262,80 €', '0,72 € / 21,60 €'],
        ['Oltre 4', '288,35 €', '0,79 € / 23,70 €'],
      ],
    },
    secondTableData: {
      title: 'Bonus gas 2027 annuo per zona e uso (Tabella 2 ARERA)',
      description: 'Acqua calda/cottura: 52,83 € fino a 4 componenti, 77,42 € oltre 4, tutte le zone. Accredito stagionale a tariffe giornaliere trimestrali.',
      headers: ['Zona', 'Solo riscaldamento fino a 4 / oltre 4', 'Tutti gli usi fino a 4 / oltre 4'],
      rows: [
        ['A e B', '86,00 € / 93,24 €', '127,02 € / 159,77 €'],
        ['C', '110,67 € / 127,00 €', '151,68 € / 190,78 €'],
        ['D', '150,69 € / 174,29 €', '190,78 € / 238,07 €'],
        ['E', '174,55 € / 199,09 €', '238,27 € / 238,31 €'],
        ['F', '174,59 € / 199,15 €', '239,22 € / 238,35 €'],
      ],
    },
    commonMistakes: [
      { mistake: 'Usare l’ISEE per prestazioni familiari neutralizzato.', howToAvoid: 'Per il bonus bollette conta l’ISEE ordinario da DSU: quello neutralizzato vale per assegno unico e bonus nuovi nati.' },
      { mistake: 'Pensare che 4 componenti diano la soglia di 20.000 euro.', howToAvoid: 'La soglia alta richiede almeno 4 figli a carico, non 4 componenti del nucleo.' },
      { mistake: 'Contratto luce/gas intestato al proprietario di casa in affitto.', howToAvoid: 'La fornitura diretta deve essere intestata a un componente del nucleo ISEE, altrimenti niente bonus su quella fornitura: fai la voltura.' },
      { mistake: 'Aspettarsi ancora i 115 euro nel 2027 o il 30% della propria bolletta.', howToAvoid: 'I 115 euro erano solo 2026; luce e gas sono circa il 30%/15% della spesa dell’utente medio, importi fissi ARERA.' },
      { mistake: 'Sommare lo sconto TARI al totale dello stesso anno.', howToAvoid: 'La TARI si sconta l’anno successivo all’attestazione: ISEE 2027, sconto erogato nel 2028.' },
    ],
    practicalApplications: [
      'Capire a gennaio, al rinnovo DSU, quanto sconto automatico spetta su luce e gas.',
      'Verificare in bolletta la voce bonus sociale e i trimestri del gas.',
      'Decidere la voltura delle forniture in affitto per non perdere il bonus.',
    ],
    nlpEntities: [
      { name: 'Bonus sociale bollette', type: 'Agevolazione ARERA', description: 'Sconto automatico su luce, gas, acqua, rifiuti e teleriscaldamento per nuclei con ISEE ordinario entro 9.796 euro, o 20.000 con almeno 4 figli a carico.' },
      { name: 'ISEE ordinario', type: 'Attestazione INPS', description: 'Indicatore da DSU che determina l’accesso al bonus sociale; diverso dall’ISEE per prestazioni familiari.' },
    ],
    glossary: [
      { term: 'Zona climatica', definition: 'Classificazione del Comune da A (più calda) a F (più fredda) che determina l’importo del bonus gas e teleriscaldamento con riscaldamento.' },
      { term: 'Sistema Informativo Integrato (SII)', definition: 'Banca dati nazionale che incrocia attestazioni ISEE sotto soglia e forniture intestate ai componenti del nucleo.' },
    ],
    limitations:
      'Simulazione non ufficiale: soglie ISEE ordinario 9.796/20.000 euro (delibera ARERA 2/2026/R/com, invariate nel 2027), importi luce/gas/teleriscaldamento 2027 trascritti dalle Tabelle 1, 2 e 4 della delibera ARERA 543/2026/R/com del 30 dicembre 2026 e verificati il 2 gennaio 2027, acqua 50 litri/persona/giorno a tariffe locali, TARI 25% con erogazione l’anno successivo (delibera 355/2025/R/rif e TUBR). Importi annui pieni per 12 mesi di agevolazione: con DSU a metà anno il credito è proporzionato ai giorni. Non modellati: bonus disagio fisico a domanda (204,40-649,70 euro/anno nel 2027, solo segnalato), forniture indirette/condominiali nel dettaglio (gas condominiale con bonifico domiciliato), riduzioni comunali, effetti ISEE corrente, GPL e altri combustibili, elenco venditori aderenti al contributo volontario. Verifica su ARERA e con il tuo venditore/gestore.',
    faqs: [
      { question: 'Quanto vale il bonus sociale bollette 2027 per un nucleo di 4 persone?', answer: 'Esempio: ISEE ordinario 8.500 euro, zona D, gas per tutti gli usi. Luce 262,80 euro l’anno più gas 190,78 euro = 453,58 euro l’anno, più acqua gratuita 200 litri al giorno e sconto TARI del 25% erogato l’anno successivo (80 euro su TARI di 320 euro).' },
      { question: 'Serve fare domanda per il bonus bollette?', answer: 'No, per il disagio economico è automatico: presenti la DSU all’INPS e se l’ISEE ordinario è entro 9.796 euro (20.000 con almeno 4 figli a carico) lo sconto arriva in bolletta per 12 mesi sulle forniture intestate a un componente del nucleo. Serve domanda solo per il disagio fisico.' },
      { question: 'Quale ISEE conta, ordinario o per prestazioni familiari?', answer: 'L’ISEE ordinario. L’ISEE per prestazioni familiari neutralizzato conta per assegno unico e bonus nuovi nati, non per le bollette.' },
      { question: 'In affitto con contratto intestato al proprietario ho il bonus?', answer: 'No, sulla fornitura diretta intestata a chi non è nel nucleo ISEE il bonus non viene riconosciuto: serve la voltura a un componente del nucleo. Per gas e acqua condominiali esistono vie di pagamento separate, da verificare con amministratore e gestore.' },
      { question: 'I 115 euro arrivano anche nel 2027?', answer: 'No: il contributo straordinario di 115 euro era solo per il 2026, per i titolari del bonus elettrico al 21 febbraio 2026. Nel 2027 restano bonus sociale ordinario e, per ISEE fino a 25.000 euro senza bonus, il possibile contributo volontario del venditore.' },
      { question: 'Quando vedo lo sconto in bolletta dopo la DSU?', answer: 'Luce e gas circa 3-4 mesi dopo l’attestazione ISEE sotto soglia, acqua circa 6 mesi, per 12 mesi di agevolazione. La TARI si sconta l’anno successivo, il teleriscaldamento ha il primo accredito entro ottobre 2027.' },
    ],
    relatedToolSlugs: ['calcolo-isee', 'calcolo-assegno-inclusione', 'calcolo-supporto-formazione-lavoro', 'calcolo-assegno-unico', 'calcolo-imu', 'calcolo-cedolare-secca'],
    relatedArticleSlugs: ['bonus-sociale-bollette-2027-soglie-importi-e-dsu', 'guida-pratica-calcolo-isee', 'assegno-di-inclusione-2027-requisiti-importo-e-rinnovo'],
  },
  'calcolo-rata-mutuo': {
    slug: 'calcolo-rata-mutuo',
    h1: 'Calcolo Rata Mutuo Casa Online: Simulazione Ammortamento Francese, Tasso Fisso e Variabile',
    introHeading: 'Simula la rata mensile del mutuo prima casa e consulta l’intero piano di ammortamento',
    introText:
      'L’acquisto della casa di abitazione mediante la sottoscrizione di un contratto di mutuo ipotecario rappresenta uno dei passi finanziari più rilevanti nella vita di una famiglia o di un giovane acquirente. Comprendere l’esatto ammontare della rata mensile, la suddivisione tra quota capitale e quota interessi, e il costo complessivo del finanziamento al termine degli anni di rimborso è fondamentale per negoziare con gli istituti di credito e verificare la sostenibilità dell’impegno economico. Questo calcolatore online elabora istantaneamente il piano di ammortamento alla francese con precisione bancaria.',
    secondaryIntroText:
      'In Italia oltre il 90% dei mutui immobiliari a tasso fisso o variabile adotta il piano di ammortamento progressivo alla francese, caratterizzato da rate periodiche costanti in cui la quota di interessi è massima all’inizio del finanziamento e decresce gradualmente nel tempo, mentre la quota di capitale rimborsato cresce mese dopo mese. Il nostro calcolatore permette di simulare diverse durate (da 10 a 30 anni), confrontare tassi fissi e variabili e calcolare il totale degli interessi passivi maturati.',
    formulaSection: {
      formulaTitle: 'Equazione Matematica dell’Ammortamento alla Francese a Rata Costante',
      formulaText: 'Rata Mensile (R) = C × [ i / (1 - (1 + i)^(-n)) ]\nQuota Interessi = Debito_Residuo × i\nQuota Capitale = Rata - Quota Interessi',
      explanation:
        'La formula algebrica della rata costante dell’ammortamento francese scaturisce dalla teoria dell’attualizzazione finanziaria ad interesse composto. C rappresenta il capitale preso a mutuo, i è il tasso di interesse periodale mensile (calcolato dividendo il TAN annuo per 12 mesi), ed n è il numero complessivo delle rate mensili previste dalla durata del mutuo (es. 20 anni = 240 rate; 30 anni = 360 rate). Il fattore [i / (1 - (1+i)^-n)] esprime il coefficiente di restituzione del capitale.',
      steps: [
        'Inserisci l’importo del capitale finanziato richiesto alla banca (es. 150.000, 200.000 €).',
        'Imposta la durata del piano di rimborso in anni (opzioni standard: 10, 15, 20, 25 o 30 anni).',
        'Digita il Tasso Annuo Nominale (TAN) concordato o preventivato (espresso in percentuale, es. 3,20%).',
        'Visualizza l’importo esatto della rata mensile costante da corrispondere.',
        'Esamina la tabella completa del piano di ammortamento mese per mese con debito residuo progressivo.',
      ],
    },
    howToUse: {
      steps: [
        'Imposta il valore del capitale nel cursore o nel box numerico.',
        'Seleziona la durata in anni del finanziamento.',
        'Inserisci il tasso TAN applicato dalla banca.',
        'Osserva istantaneamente la rata mensile, il capitale totale rimborsato e il montante degli interessi passivi.',
        'Consulta il grafico di ammortamento che illustra come la quota capitale aumenti nel corso degli anni.',
      ],
      tips: [
        'Indicazione di prudenza spesso utilizzata nelle valutazioni: alcuni intermediari confrontano la rata con il reddito netto mensile, ma non esiste una soglia unica fissata per legge e ogni banca applica criteri propri.',
        'Ai sensi dell’art. 15 del TUIR, gli interessi passivi sui mutui ipotecari per l’acquisto dell’abitazione principale sono detraibili dall’IRPEF al 19% fino a un tetto massimo di spesa di 4.000 euro all’anno (risparmio fiscale fino a 760 €/anno).',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Come Funziona l’Ammortamento alla Francese e Perché gli Interessi si Pagano Subito',
        paragraphs: [
          'Una delle sorprese più frequenti per chi sottoscrive un mutuo prima casa è constatare che, dopo cinque o dieci anni di pagamenti regolari, il debito residuo verso la banca è sceso molto meno di quanto ci si aspettasse. Questo fenomeno non è un’anomalia, ma la conseguenza diretta della struttura matematica del piano di ammortamento alla francese. Poiché gli interessi mensili vengono calcolati sul capitale residuo ancora da restituire, nei primi anni (quando il debito è elevato) la quota interessi assorbe la maggior parte della rata mensile.',
          'Con il trascorrere degli anni e il progressivo abbattimento del capitale residuo, l’importo degli interessi dovuti ogni mese diminuisce matematicamente. Poiché la rata totale rimane costante nel tempo, la quota destinata al rimborso del capitale si espande progressivamente. Nella seconda metà della durata del mutuo, la quasi totalità della rata mensile serve a rimborsare il capitale, rendendo le estinzioni anticipate o le surroghe meno convenienti sul piano del risparmio degli interessi.',
        ],
      },
      {
        heading: 'I Parametri Interbancari di Riferimento: Eurirs per il Fisso ed Euribor per il Variabile',
        paragraphs: [
          'Il costo monetario del mutuo non viene deciso arbitrariamente dalla singola banca, ma si compone della somma algebrica di due fattori distinti: il parametro interbancario europeo di riferimento e lo spread commerciale applicato dall’istituto di credito. Per i mutui a tasso fisso, il benchmark europeo è l’indice Eurirs (Euro Interest Rate Swap), quotato giornalmente per ciascuna scadenza contrattuale (IRS 10 anni, 15 anni, 20 anni, 25 anni e 30 anni). L’IRS riflette il costo a cui le grandi banche europee si scambiano flussi a tasso fisso sul mercato monetario.',
          'Per i mutui a tasso variabile, il parametro ufficiale è invece l’indice Euribor (Euro Interbank Offered Rate), calcolato nelle scadenze a 1 mese, 3 mesi o 6 mesi. Lo spread contrattuale rappresenta il ricarico di margine lordo della banca, fissato contrattualmente per l’intera durata del finanziamento (tipicamente compreso tra lo 0,80% e l’1,50%). Comprendere questi due indici permette al mutuatario di monitorare le decisioni di politica monetaria della BCE e individuare il momento più propizio per effettuare la surroga del mutuo.',
        ],
      },
      {
        heading: 'Il Rapporto Rata-Reddito e il Loan to Value (LTV) per la Concessione Bancaria',
        paragraphs: [
          'Nell’istruttoria di fido per l’erogazione di un mutuo fondiario, gli analisti del rischio creditizio valutano rigorosamente due coefficienti prudenziali stabiliti dalle linee guida della Banca d’Italia e dell’EBA: il Loan-to-Value (LTV) e il Debt-to-Income (DTI o rapporto rata-reddito). L’LTV esprime la percentuale del prezzo dell’immobile finanziata dal mutuo rispetto al valore di perizia giurata: la soglia ordinaria stabilita dal Testo Unico Bancario (TUB) è dell’80%, superabile fino al 100% unicamente in presenza delle garanzie speciali statali del Fondo Consap under 36.',
          'Il rapporto rata-reddito è uno degli indicatori di sostenibilità utilizzati dagli intermediari. Le soglie, i redditi conteggiati e il peso degli altri finanziamenti dipendono dalle politiche di credito della singola banca (prestiti personali, cessioni del quinto o rate auto). Qualora la rata superi tale soglia, la banca respingerà la domanda o richiederà l’intervento di un terzo fideiussore garante (genitori) con patrimonio capiente.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Rata Mutuo Prima Casa da 180.000 € a 25 Anni (Tasso 3,00%)',
        scenario: 'Una famiglia acquista un immobile chiedendo un finanziamento bancario di 180.000,00 € a tasso fisso del 3,00% per una durata di 25 anni (300 rate mensili).',
        solution: 'Tasso mensile i = 3,00% / 12 = 0,25% = 0,0025. Applicando la formula: Rata = 180.000 × [0,0025 / (1 - (1 + 0,0025)^-300)] = 853,52 € al mese. Totale restituito alla banca in 25 anni = 853,52 × 300 = 256.056,00 €. Totale interessi passivi = 256.056 - 180.000 = 76.056,00 € complessivi.',
      },
      {
        title: 'Calcolo Sostenibilità Rata per Reddito Netto Familiare di 2.800 €',
        scenario: 'Una coppia con entrate nette mensili di 2.800,00 € valuta l’acquisto di un appartamento richiedendo un mutuo da 140.000 € a 20 anni con rata di 812,00 € al mese.',
        solution: 'Rapporto Rata/Reddito: 812,00 / 2.800,00 = 29,00%. Essendo inferiore al limite prudenziale del 33%, l’operazione rispetta pienamente i parametri di solvibilità bancaria, lasciando alla famiglia un reddito residuo disponibile di 1.988,00 € al mese per le spese correnti.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Finanziario: Confronto tra Mutuo a 20 Anni e Mutuo a 30 Anni',
        profile: 'Coppia di giovani acquirenti con reddito netto cumulato di 3.200,00 € al mese.',
        problem:
          'La coppia deve richiedere un mutuo di 160.000,00 € con un tasso fisso del 3,50%. Sono indecisi se stipulare un mutuo a 20 anni (rata più alta ma meno interessi) o a 30 anni (rata più comoda ma durata estesa).',
        calculationSteps: [
          'Ipotesi 20 Anni (240 rate): Rata mensile = 927,60 €/mese. Totale interessi passivi = 62.624,00 €. Incidenza rata su reddito (927 / 3.200) = 28,9% (ampiamente sostenibile).',
          'Ipotesi 30 Anni (360 rate): Rata mensile = 718,47 €/mese. Totale interessi passivi = 98.649,00 €. Incidenza rata su reddito (718 / 3.200) = 22,4%.',
          'Confronto monetario: la rata a 30 anni è più bassa di circa 209 € al mese, ma comporta il pagamento di ben 36.025,00 € in più di soli interessi passivi a favore della banca.',
        ],
        result: 'Avendo una capienza reddituale che rispetta ampiamente il limite del 30%, la coppia sceglie il mutuo a 20 anni, risparmiando oltre 36.000 euro di interessi ed estinguendo il debito 10 anni prima.',
        lesson:
          'Allungare la durata del mutuo riduce la rata mensile ma incrementa esponenzialmente il costo totale del finanziamento.',
      },
      {
        title: 'Studio di Caso Surroga: Rinegoziazione del Mutuo a Tasso Variabile Impazzito',
        profile: 'Famiglia torinese con mutuo a tasso variabile stipulato nel 2021 per 150.000 euro a 25 anni.',
        problem:
          'A causa dell’impennata dell’Euribor dal -0,50% al +3,80%, la rata mensile della famiglia è passata da 590 euro a 895 euro al mese, mettendo a dura prova il bilancio domestico. La famiglia intende verificare l’opportunità di una surroga a tasso fisso.',
        calculationSteps: [
          'Debito residuo dopo 3 anni di pagamenti regolari: 138.000,00 € con 22 anni rimanenti.',
          'Ricerca di mercato interbancario: nuova banca propone surroga a tasso fisso del 2,85% per 22 anni.',
          'Calcolo della nuova rata fissa con ammortamento francese: Rata = 705,40 € al mese.',
          'Risparmio mensile immediato: 895,00 - 705,40 = 189,60 € al mese di minor esborso.',
          'Costi della pratica: zero euro per effetto della Legge Bersani n. 40/2007 (perizia, notaio e istruttoria pagati dalla nuova banca).',
        ],
        result: 'La famiglia blocca la rata a 705 euro per i successivi 22 anni, eliminando l’incertezza dei tassi e risparmiando oltre 2.200 euro netti all’anno.',
        lesson:
          'La surroga gratuita del mutuo è lo strumento finanziario più potente per proteggere il patrimonio familiare dalla volatilità monetaria.',
      },
    ],
    tableData: {
      title: 'Simulazione Rata Mensile e Interessi Totali per Mutuo da 150.000 € a Tasso Fisso 3,50%',
      headers: ['Durata Mutuo in Anni', 'Numero Rate Mensili', 'Rata Mensile Costante', 'Totale Restituito a Scadenza', 'Totale Interessi Passivi'],
      rows: [
        ['10 Anni', '120 rate', '1.483,43 €', '178.011,60 €', '28.011,60 €'],
        ['15 Anni', '180 rate', '1.072,32 €', '193.017,60 €', '43.017,60 €'],
        ['20 Anni', '240 rate', '869,63 €', '208.711,20 €', '58.711,20 €'],
        ['25 Anni', '300 rate', '750,91 €', '225.273,00 €', '75.273,00 €'],
        ['30 Anni', '360 rate', '673,57 €', '242.485,20 €', '92.485,20 €'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Confondere il TAN (Tasso Annuo Nominale) con il TAEG (Tasso Annuo Effettivo Globale).',
        howToAvoid:
          'Il TAN serve a calcolare la sola quota interessi della rata. Il TAEG include invece tutti i costi accessori obbligatori (istruttoria, perizia, polizza incendio e scoppio, imposta sostitutiva) ed esprime il costo reale effettivo del mutuo.',
      },
      {
        mistake: 'Sottoscrivere una rata che impegna oltre il 40% delle entrate mensili nette.',
        howToAvoid:
          'Mantieni la rata mensile al di sotto del 30%-35% del reddito disponibile per conservare margini di sicurezza contro spese impreviste.',
      },
    ],
    practicalApplications: [
      'Simulazione preventiva della rata per l’acquisto della prima o seconda casa di abitazione.',
      'Valutazione della convenienza della surroga o portabilità del mutuo (Legge Bersani n. 40/2007) a costo zero.',
      'Calcolo del piano di estinzione anticipata parziale o totale per abbattere il capitale residuo.',
      'Controllo del rispetto dei requisiti per il Fondo di Garanzia Mutui Prima Casa Consap per giovani under 36.',
    ],
    nlpEntities: [
      {
        name: 'Banca d’Italia (Vigilanza Bancaria)',
        type: 'Banca Centrale Nazionale',
        description: 'Autorità indipendente che vigila sulla trasparenza bancaria, sui tassi usurari e sulla correttezza dei contratti di mutuo in Italia.',
      },
      {
        name: 'Ammortamento alla Francese',
        type: 'Metodo Attuariale di Rimborso',
        description: 'Piano di ammortamento a rata costante con quota capitale crescente e quota interessi decrescente nel tempo.',
      },
      {
        name: 'Legge Bersani (Legge 40/2007 - Surroga Mutuo)',
        type: 'Normativa sulla Concorrenza Bancaria',
        description: 'Legge che consente di trasferire il mutuo presso un’altra banca a condizioni migliori a costo zero senza penali.',
      },
    ],
    glossary: [
      {
        term: 'TAN (Tasso Annuo Nominale)',
        definition: 'Tasso di interesse puro applicato al capitale finanziato su base annua, utilizzato per determinare la quota interessi della rata.',
      },
      {
        term: 'TAEG (Tasso Annuo Effettivo Globale)',
        definition: 'Indicatore del costo complessivo effettivo del mutuo comprensivo di interessi, spese di istruttoria, perizia e assicurazioni obbligatorie.',
      },
      {
        term: 'Surroga del Mutuo (Portabilità)',
        definition: 'Operazione gratuita che consente di trasferire il mutuo a una nuova banca modificando tasso o durata senza oneri notarili.',
      },
    ],
    limitations:
      'Il calcolatore elabora rate basate sul TAN indicato con piano di ammortamento francese standard. Per i mutui a tasso variabile le rate future varieranno in base all’Euribor.',
    faqs: [
      {
        question: 'Come si calcola la rata del mutuo a tasso fisso con ammortamento francese?',
        answer:
          'La rata mensile costante si calcola moltiplicando il capitale richiesto per il coefficiente attuariale di ammortamento i / [1 - (1 + i)^-n], dove i è il tasso mensile (TAN diviso 12) e n è il numero totale di mesi. In questo piano finanziario, ciascuna rata mensile ha il medesimo importo, ma la composizione interna cambia progressivamente: nei primi anni è composta prevalentemente da interessi, mentre con il tempo la quota di capitale rimborsato diventa prevalente.',
      },
      {
        question: 'Che differenza c’è tra TAN e TAEG nel contratto di mutuo?',
        answer:
          'Il TAN (Tasso Annuo Nominale) è il tasso di interesse puro applicato dalla banca per remunerare il capitale prestato, e serve unicamente per calcolare la quota interessi delle rate. Il TAEG (Tasso Annuo Effettivo Globale), o ISC, è invece l’indice sintetico di costo che include per legge tutti i costi accessori: spese di istruttoria, costo della perizia immobiliare, imposta sostitutiva e polizza incendio/scoppio obbligatoria. È il TAEG il valore chiave da confrontare tra banche diverse.',
      },
      {
        question: 'Gli interessi passivi del mutuo sono detraibili dalle tasse?',
        answer:
          'Sì, per i mutui ipotecari stipulati per l’acquisto dell’unità immobiliare da adibire ad abitazione principale (prima casa), l’articolo 15 del TUIR prevede una detrazione IRPEF del 19% sugli interessi passivi e sui relativi oneri accessori versati nell’anno, fino a un limite massimo complessivo di 4.000,00 euro annui. Il beneficio fiscale massimo ottenibile in dichiarazione dei redditi (Modello 730) è quindi pari a 760,00 euro all’anno.',
      },
      {
        question: 'Cos’è la surroga del mutuo e quanto costa?',
        answer:
          'La surroga (o portabilità del mutuo, introdotta dalla Legge Bersani n. 40/2007) consente al mutuatario di trasferire il proprio debito residuo presso un altro istituto bancario che offra condizioni contrattuali più vantaggiose (tasso più basso o durata diversa). La legge stabilisce che la surroga sia completamente gratuita per il cliente: non possono essere applicate penali, commissioni di istruttoria o spese notarili, che sono interamente a carico della nuova banca subentrante.',
      },
      {
        question: 'Come funziona l’estinzione anticipata parziale o totale del mutuo?',
        answer:
          'Ai sensi della Legge Bersani (Legge 40/2007), per tutti i mutui stipulati per l’acquisto della prima casa non possono essere applicate penali di estinzione anticipata. Versando una somma straordinaria per abbattere il capitale residuo, il mutuatario può scegliere liberamente tra due opzioni: ridurre proporzionalmente l’importo della rata mensile mantenendo la durata originaria, oppure accorciare la durata complessiva del finanziamento mantenendo la rata costante.',
      },
      {
        question: 'Qual è la differenza tra piano di ammortamento francese e piano italiano?',
        answer:
          'Nel piano di ammortamento alla francese le rate mensili complessive sono costanti, con quota capitale crescente e quota interessi decrescente. Nel piano di ammortamento italiano (a quota capitale costante), la quota di restituzione del capitale è identica ogni mese, determinando rate iniziali molto più pesanti che decrescono linearmente nel tempo. Sebbene il piano italiano comporti una spesa complessiva di interessi leggermente inferiore, il piano francese è preferito dalle famiglie per la prevedibilità del budget.',
      },
      {
        question: 'Cosa prevede la garanzia statale Consap per i mutui prima casa under 36?',
        answer:
          'Il Fondo di Garanzia Mutui Prima Casa gestito da Consap consente ai giovani di età inferiore a 36 anni con ISEE non superiore a 40.000 euro di ottenere la garanzia statale fino all’80% della quota capitale su mutui con LTV superiore all’80%. Questa agevolazione permette di acquistare casa anche a chi non dispone del 20% di liquidità iniziale come anticipo, con tassi calmierati concordati con l’ABI.',
      },
      {
        question: 'A quanto ammonta l’imposta sostitutiva sul mutuo prima casa?',
        answer:
          'L’imposta sostitutiva sulle operazioni di finanziamento ipotecario a medio e lungo termine per l’acquisto della prima casa è pari allo 0,25% del capitale concesso a mutuo, e viene trattenuta direttamente dalla banca all’atto dell’erogazione. Se invece il mutuo è destinato all’acquisto di una seconda casa o di un immobile non residenziale, l’aliquota dell’imposta sostitutiva sale al 2,00% del capitale erogato.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-percentuale', 'calcolo-imu'],
    relatedArticleSlugs: ['guida-piano-ammortamento-mutuo'],
  },
};
