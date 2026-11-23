import { ToolLandingContent } from './tool-content-types';

export const DATETIME_TOOL_CONTENTS: Record<string, ToolLandingContent> = {
  // 7. CALCOLO ETA
  'calcolo-eta': {
    slug: 'calcolo-eta',
    h1: 'Calcolo Età Esatta: Anni, Mesi, Giorni e Prossimo Compleanno',
    introHeading: 'Determina la tua età anagrafica e cronologica precisa al singolo giorno',
    introText:
      'Il calcolo dell’età esatta rappresenta una necessità frequente in ambito anagrafico, previdenziale, assicurativo, sportivo e medico. Determinare non soltanto gli anni compiuti, ma anche il computo esatto di mesi, settimane, giorni, ore e minuti trascorsi dal momento della nascita consente di verificare requisiti anagrafici per concorsi pubblici, idoneità sportive e scaglioni pensionistici INPS. Questo strumento online gratuito calcola istantaneamente la tua età cronologica esatta tenendo conto degli anni bisestili e dei giorni esatti di ciascun mese.',
    secondaryIntroText:
      'Nel diritto italiano, il compimento dell’età anagrafica segna l’acquisizione della piena capacità di agire (fissata al diciottesimo anno di età ai sensi dell’art. 2 del Codice Civile) e l’accesso a diritti costituzionali fondamentali come l’elettorato attivo e passivo. A livello previdenziale e lavorativo, il computo dell’età anagrafica unito all’anzianità contributiva definisce la finestra di accesso alla pensione di vecchiaia o anticipata. Il nostro calcolatore offre una scomposizione cronologica rigorosa e un conto alla rovescia al prossimo compleanno.',
    formulaSection: {
      formulaTitle: 'Algoritmo Cronologico del Computo dell’Età Anagrafica',
      formulaText: 'Età = Data Odierna (o Data Obiettivo) - Data di Nascita (con correzione anni bisestili)',
      explanation:
        'Il calcolo rigoroso dell’età anagrafica non può essere eseguito mediante una semplice divisione per 365, poiché l’alternanza degli anni bisestili (che contano 366 giorni secondo la regola gregoriana dei multipli di 4, esclusi i centoni non divisibili per 400) e la diversa lunghezza dei mesi (da 28 a 31 giorni) genererebbero scostamenti di alcuni giorni. L’algoritmo calcola innanzitutto la differenza in anni interi; se il giorno e mese corrente precedono il giorno di nascita, scala un anno e computa i mesi residui, calcolando infine i giorni effettivi trascorsi dall’ultimo mesiversario.',
      steps: [
        'Inserisci la tua data di nascita completa (giorno, mese e anno a quattro cifre).',
        'Seleziona la data di confronto (preimpostata automaticamente sulla data odierna, ma modificabile a piacere per simulazioni storiche o future).',
        'L’algoritmo valuta se il compleanno nell’anno corrente è già trascorso o deve ancora verificarsi.',
        'Vengono calcolati separatamente gli anni compiuti, i mesi trascorsi e i giorni esatti residui.',
      ],
    },
    howToUse: {
      steps: [
        'Seleziona il giorno, mese e anno di nascita tramite il comodo calendario interattivo o digitando direttamente le cifre.',
        'Se desideri conoscere l’età a una specifica data futura (es. per un bando di concorso o la pensione), imposta la data di riferimento.',
        'Osserva istantaneamente il prospetto riassuntivo con anni, mesi, giorni, settimane complessive e giorni totali vissuti.',
        'Consulta il contatore del prossimo compleanno con l’indicazione del giorno della settimana in cui cadrà.',
        'Copia i dati del computo per utilizzarli nelle tue pratiche amministrative o certificazioni.',
      ],
      tips: [
        'Per verificare se un anno è bisestile: deve essere divisibile per 4, ma gli anni secolari sono bisestili solo se divisibili per 400 (il 2000 è stato bisestile, il 2100 non lo sarà).',
        'Nel conteggio dei giorni per bandi pubblici, la data di scadenza del bando fa fede come termine perentorio per il possesso dei requisiti anagrafici.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Rilevanza Giuridica e Previdenziale dell’Età nell’Ordinamento Italiano',
        paragraphs: [
          'Nell’ordinamento giuridico italiano, l’età cronologica costituisce un elemento determinante per l’efficacia di innumerevoli istituti di diritto civile, penale e amministrativo. L’art. 2 del Codice Civile sancisce che la maggiore età si consegue al compimento del diciottesimo anno, momento a partire dal quale la persona acquista la capacità di compiere tutti gli atti per i quali non sia stabilita un’età diversa. L’imputabilità penale si acquisisce invece al compimento dei quattordici anni, con un regime speciale per i minori tra i 14 e i 18 anni.',
          'Nel settore dell’impiego pubblico e delle forze armate (Polizia di Stato, Carabinieri, Guardia di Finanza, Vigili del Fuoco), i bandi di concorso fissano limiti massimi di età perentori (spesso tra i 24 e i 30 anni non compiuti alla data di pubblicazione del bando). Calcolare con esattezza il giorno esatto di compimento del limite anagrafico previene esclusioni dolorose o ricorsi amministrativi al TAR.',
          'In campo previdenziale INPS, l’accesso alla pensione di vecchiaia richiede attualmente 67 anni di età anagrafica uniti ad almeno 20 anni di contribuzione accreditata, con meccanismi di adeguamento periodico alla speranza di vita certificata dall’ISTAT. Conoscere con precisione la data in cui si matura il requisito anagrafico è indispensabile per presentare la domanda nei termini di legge ed evitare vuoti stipendiali.',
        ],
      },
      {
        heading: 'Adeguamento dei Requisiti Pensionistici alla Speranza di Vita ISTAT',
        paragraphs: [
          'A partire dalla Legge 122/2010 e dalla successiva Riforma Monti-Fornero (D.L. 201/2011), l’età richiesta per il pensionamento di vecchiaia in Italia non è più un valore statico, bensì dinamico. Il Ministero dell’Economia e delle Finanze, di concerto con il Ministero del Lavoro, adegua periodicamente con cadenza biennale i requisiti anagrafici e contributivi sulla base della variazione della speranza di vita a 65 anni rilevata dall’ISTAT. Questo meccanismo garantisce la sostenibilità finanziaria del sistema pensionistico pubblico a ripartizione di fronte al progressivo invecchiamento della popolazione.',
          'Per i lavoratori italiani, questo significa che il calcolo dell’età pensionabile futura deve considerare gli scenari demografici previsionali e i decreti direttoriali pubblicati in Gazzetta Ufficiale. Qualora la speranza di vita registri una variazione positiva, l’età di accesso alla pensione viene innalzata di un congruo numero di mesi a partire dal biennio di riferimento. Monitorare l’età anagrafica esatta con strumenti di precisione consente ai contribuenti di pianificare investimenti in previdenza complementare e riscatti di laurea in modo tempestivo.',
        ],
      },
      {
        heading: 'Età Cronologica vs Età Biologica: Nuove Frontiere Mediche e Assicurative',
        paragraphs: [
          'Negli ultimi anni la ricerca biomedica e gerontologica ha introdotto una netta distinzione concettuale tra età cronologica (il tempo solare trascorso dal parto) ed età biologica o fenotipica. L’età biologica riflette il grado di decadimento funzionale di organi e tessuti, misurata attraverso orologi epigenetici (metilazione del DNA), lunghezza dei telomeri e biomarcatori infiammatori ematici. Due individui con la medesima età anagrafica di 50 anni possono presentare tassi di invecchiamento biologico significativamente divergenti a seconda dello stile di vita.',
          'Questa differenziazione sta assumendo una crescente rilevanza anche nel comparto attuariale e assicurativo europeo. Le compagnie di assicurazione vita e sanitaria integrano progressivamente i dati sugli stili di vita per formulare premi assicurativi personalizzati e più equi. Sebbene l’età anagrafica ufficiale rimanga il solo parametro con valore legale per lo stato civile, la comprensione dell’età biologica incentiva percorsi di prevenzione e longevità consapevole.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Verifica Limite di Età per Concorso Pubblico',
        scenario: 'Un bando di concorso pubblico prevede che i candidati non abbiano compiuto il 28° anno di età alla data del 15 aprile 2026. Il candidato è nato il 20 maggio 1998.',
        solution: 'Al 15 aprile 2026, il candidato ha esattamente 27 anni, 10 mesi e 26 giorni. Non avendo ancora compiuto 28 anni, possiede pienamente il requisito anagrafico per presentare la domanda.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Previdenziale: Calcolo della Finestra di Decorrenza Pensionistica INPS',
        profile: 'Lavoratore dipendente prossimo al raggiungimento dei requisiti di vecchiaia.',
        problem:
          'Il lavoratore, nato il 14 novembre 1959, desidera conoscere con esattezza il giorno di compimento dei 67 anni di età per pianificare la cessazione del rapporto di lavoro e la decorrenza del primo rateo di pensione INPS.',
        calculationSteps: [
          'Data di nascita: 14 novembre 1959.',
          'Requisito anagrafico di vecchiaia vigente: 67 anni esatti.',
          'Data di compimento esatta: 14 novembre 2026.',
          'Applicazione della regola della decorrenza INPS (prima finestra utile): il primo giorno del mese successivo al compimento del requisito anagrafico.',
          'Data di decorrenza della pensione: 1° dicembre 2026.',
        ],
        result: 'Il lavoratore matura il diritto anagrafico il 14 novembre 2026 e riceverà il primo trattamento pensionistico a partire dal 1° dicembre 2026.',
        lesson:
          'La pianificazione previdenziale richiede la perfetta coincidenza tra il computo anagrafico esatto e le finestre di decorrenza fissate dagli enti previdenziali.',
      },
    ],
    tableData: {
      title: 'Tappe Anagrafiche e Rilevanza Giuridica nell’Ordinamento Italiano',
      headers: ['Età Anagrafica', 'Istituto Giuridico', 'Diritti e Obblighi Acquisiti', 'Riferimento Normativo'],
      rows: [
        ['14 Anni', 'Imputabilità Penale Minorile', 'Capacità di intendere e di volere per reati', 'Art. 98 Codice Penale'],
        ['16 Anni', 'Assolvimento Obbligo Scolastico', 'Accesso al lavoro e contratti di apprendistato', 'Legge 296/2006'],
        ['18 Anni', 'Maggiore Età e Capacità di Agire', 'Diritto di voto (Camera e Senato), contratti, patente B', 'Art. 2 Codice Civile'],
        ['25 Anni', 'Elettorato Passivo Camera', 'Eleggibilità a Deputato della Repubblica', 'Art. 56 Costituzione'],
        ['40 Anni', 'Elettorato Passivo Senato', 'Eleggibilità a Senatore della Repubblica', 'Art. 58 Costituzione'],
        ['50 Anni', 'Presidenza della Repubblica', 'Eleggibilità a Presidente della Repubblica Italiana', 'Art. 84 Costituzione'],
        ['67 Anni', 'Requisito Pensione di Vecchiaia', 'Accesso ordinario alla pensione di vecchiaia INPS', 'Riforma Fornero e adeguamenti ISTAT'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Dividere il numero totale di giorni per 365 per ricavare l’età in anni.',
        howToAvoid:
          'Questa formula ignora gli anni bisestili accumulati nel corso della vita, generando un errore di uno o due giorni sul computo finale.',
      },
      {
        mistake: 'Considerare un limite di concorso come "28 anni compiuti" quando il bando specifica "non superiore a 28 anni".',
        howToAvoid:
          'Leggi attentamente il bando: la dicitura "non aver compiuto 28 anni" significa che il candidato deve avere al massimo 27 anni e 364 giorni.',
      },
    ],
    practicalApplications: [
      'Verifica dei requisiti di partecipazione a bandi di concorso della Pubblica Amministrazione.',
      'Calcolo delle date di decorrenza della pensione di vecchiaia e anticipata presso l’INPS.',
      'Determinazione delle classi di età per tesseramenti sportivi federali (CONI) e categorie giovanili.',
      'Sottoscrizione di polizze assicurative vita, sanitarie e RC auto con scaglioni tariffari legati all’età del contraente.',
    ],
    nlpEntities: [
      {
        name: 'INPS (Istituto Nazionale della Previdenza Sociale)',
        type: 'Ente Previdenziale Pubblico',
        description: 'Principale istituto pensionistico italiano che eroga le pensioni di vecchiaia, anzianità e invalidità.',
      },
      {
        name: 'Codice Civile Italiano (Art. 2)',
        type: 'Testo di Legge Fondamentale',
        description: 'Articolo normativo che disciplina l’acquisto della maggiore età e la capacità generale di agire.',
      },
    ],
    glossary: [
      {
        term: 'Età Anagrafica',
        definition: 'Il tempo espresso in anni, mesi e giorni trascorso dalla data legale di nascita certificata allo stato civile.',
      },
      {
        term: 'Anno Bisestile',
        definition: 'Anno solare composto da 366 giorni (con l’inserimento del 29 febbraio) introdotto per sincronizzare il calendario con l’anno tropico.',
      },
      {
        term: 'Capacità di Agire',
        definition: 'Idoneità riconosciuta dall’ordinamento a compiere validamente atti giuridici negoziali e patrimoniali.',
      },
    ],
    limitations:
      'Il calcolo cronologico si basa sul calendario gregoriano internazionale. Non include l’ora legale/solare né i fusi orari di nascita specifici.',
    faqs: [
      {
        question: 'Come calcola l’età questo strumento?',
        answer:
          'Il nostro strumento confronta la data di nascita con la data odierna (o con una data personalizzata a scelta) calcolando la differenza esatta in anni, mesi e giorni. L’algoritmo tiene conto dell’effettiva durata di ciascun mese (28, 29, 30 o 31 giorni) e degli anni bisestili intercorsi, garantendo una precisione assoluta al singolo giorno. In questo modo ottieni sia l’età anagrafica che il totale complessivo dei giorni vissuti.',
      },
      {
        question: 'Come si calcola l’età di chi è nato il 29 febbraio negli anni non bisestili?',
        answer:
          'Per le persone nate il 29 febbraio durante un anno bisestile, la convenzione legale italiana ed europea prevede che negli anni comuni (di 365 giorni) il compleanno si consideri legalmente maturato alle ore 24:00 del 28 febbraio, producendo i suoi effetti giuridici a partire dal 1° marzo. A livello anagrafico e previdenziale, il compimento dell’anno avviene regolarmente al termine del mese di febbraio.',
      },
      {
        question: 'Perché l’età calcolata dividendo i giorni per 365 non è corretta?',
        answer:
          'Dividere semplicemente il numero totale di giorni vissuti per 365 è un errore matematico perché non tiene conto del giorno aggiuntivo introdotto ogni 4 anni dagli anni bisestili (un anno dura in media 365,2422 giorni). Su una vita di 40 anni, una persona accumula circa 10 giorni bisestili in più. Una divisione per 365 provocherebbe uno slittamento di oltre una settimana rispetto alla reale data anagrafica.',
      },
      {
        question: 'Cosa significa la dicitura "limite di 30 anni non compiuti" in un concorso?',
        answer:
          'La dicitura "non aver compiuto 30 anni" alla data di scadenza del bando significa che il candidato non deve aver ancora festeggiato il suo trentesimo compleanno. Il candidato può quindi partecipare se ha 29 anni e 364 giorni (o 365 se l’anno è bisestile). Il giorno stesso in cui compie 30 anni, il candidato risulta escluso per superamento del limite massimo d’età previsto dal regolamento.',
      },
      {
        question: 'Quanti giorni dura esattamente un anno nel calendario gregoriano?',
        answer:
          'Nel calendario gregoriano, istituito da Papa Gregorio XIII nel 1582 e oggi standard mondiale, un anno comune dura 365 giorni esatti, mentre un anno bisestile dura 366 giorni. La durata media dell’anno gregoriano calcolata su un ciclo completo di 400 anni (che conta 97 anni bisestili e 303 anni comuni) è pari esattamente a 365,2425 giorni, allineandosi quasi perfettamente all’anno solare astronomico.',
      },
      {
        question: 'Come influisce l’ora legale sul compimento formale dell’età?',
        answer:
          'Nell’ordinamento giuridico italiano, l’acquisizione della maggiore età o il raggiungimento di qualsiasi soglia anagrafica avviene formalmente alla mezzanotte (ore 24:00) del giorno del compleanno, indipendentemente dall’ora solare o legale vigente. Non rileva l’orario specifico del parto attestato nell’estratto dell’atto di nascita dello stato civile. La capacità giuridica o la decadenza decorre infatti dall’inizio del giorno civile successivo.',
      },
      {
        question: 'Come si calcola la maggiore età per i cittadini stranieri residenti in Italia?',
        answer:
          'Ai sensi dell’articolo 20 della Legge 218/1995 di riforma del diritto internazionale privato, la capacità di agire e il compimento della maggiore età sono regolati dalla legge nazionale della persona. Tuttavia, se l’atto giuridico viene compiuto in Italia tra soggetti presenti sul territorio, trova applicazione la legge italiana per tutelare la certezza dei traffici giuridici (art. 23). Di conseguenza, il raggiungimento dei 18 anni abilita validamente al compimento di contratti e atti ordinari sul territorio nazionale.',
      },
      {
        question: 'Qual è l’algoritmo corretto per calcolare i mesi esatti di età tra due date?',
        answer:
          'Per calcolare i mesi esatti si considerano i mesi di calendario interi compresi tra le due date, valutando la coincidenza del giorno numerico (il cosiddetto mesiversario). Se la data di arrivo presenta un giorno inferiore rispetto al giorno di nascita, il computo dei mesi interi diminuisce di una unità e i giorni residui vengono calcolati sommando i giorni effettivi del mese precedente. Questo metodo evita discrepanze aritmetiche derivanti dalla diversa lunghezza dei mesi dell’anno.',
      },
    ],
    relatedToolSlugs: ['calcolo-giorni-tra-due-date', 'calcolo-codice-fiscale'],
    relatedArticleSlugs: ['guida-completa-codice-fiscale'],
  },

  // 8. GIORNI TRA DUE DATE
  'calcolo-giorni-tra-due-date': {
    slug: 'calcolo-giorni-tra-due-date',
    h1: 'Calcolo Giorni tra Due Date: Conteggio Esatto, Settimane e Mesi',
    introHeading: 'Calcola con precisione millimetrica la distanza temporale tra due date qualsiasi nel calendario',
    introText:
      'Determinare il numero esatto di giorni compresi tra due date è un’esigenza costante nella vita di professionisti, avvocati, contabili, responsabili delle risorse umane e project manager. Che si tratti di quantificare il termine perentorio per la presentazione di un ricorso giudiziario, calcolare gli interessi di mora su una fattura insoluta, pianificare i tempi di consegna di un cantiere o monitorare la scadenza di un contratto di locazione, la precisione cronologica è determinante. Questo calcolatore online elabora istantaneamente il delta temporale sia includendo che escludendo gli estremi.',
    secondaryIntroText:
      'Il computo dei termini temporali nel diritto italiano è disciplinato dall’articolo 2963 del Codice Civile e dall’articolo 155 del Codice di Procedura Civile, secondo cui nel conteggio a giorni non si computa il giorno iniziale (dies a quo non computatur in termino), mentre si include il giorno finale (dies ad quem computatur). Comprendere come computare correttamente i giorni solari e feriali previene decadenze processuali e contestazioni contrattuali.',
    formulaSection: {
      formulaTitle: 'Formulazione Matematica della Differenza Temporale in Giorni Solari',
      formulaText: 'Giorni Solari = (Timestamp Data Finale - Timestamp Data Iniziale) / 86.400.000 ms',
      explanation:
        'A livello informatico e astronomico, la distanza temporale tra due date corrisponde alla differenza algebrica tra i loro rispettivi numeri seriali giuliani o timestamp Unix UTC, divisa per il numero esatto di millisecondi contenuti in un giorno solare medio terrestre (24 ore × 60 minuti × 60 secondi × 1.000 ms = 86.400.000 millisecondi). L’algoritmo neutralizza i disallineamenti dovuti al cambio tra ora solare e ora legale estiva (DST), garantendo un conteggio accurato senza sfasamenti di un’ora.',
      steps: [
        'Imposta la data iniziale di partenza e la data finale desiderata.',
        'Seleziona l’opzione di inclusione della data finale per determinare se considerare gli estremi compresi o esclusi.',
        'Visualizza la scomposizione in giorni totali, settimane piene con giorni residui e mesi equivalenti.',
        'Consulta il prospetto dei giorni feriali (lunedì-venerdì) e festivi compresi nell’intervallo selezionato.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci la prima data (data di inizio evento, stipula contratto o emissione documento).',
        'Inserisci la seconda data (data di scadenza, riconsegna o termine contrattuale).',
        'Spunta la casella "Includi entrambi gli estremi nel calcolo" se la tua normativa richiede il computo comprensivo di primo e ultimo giorno.',
        'Esamina immediatamente i risultati suddivisi in giorni totali, settimane e ore complessive.',
        'Utilizza la funzione di copia negli appunti per integrare i dati nelle tue perizie o prospetti temporali.',
      ],
      tips: [
        'Nel diritto processuale civile italiano, se il termine scade in un giorno festivo o di sabato, la scadenza è prorogata di diritto al primo giorno lavorativo successivo (art. 155 c.p.c.).',
        'Per calcolare gli interessi legali di mora ex D.Lgs. 231/2002, il conteggio dei giorni si effettua su base solare (anno civile di 365 giorni).',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Il Computo dei Termini nel Diritto Italiano (Art. 2963 c.c. e Art. 155 c.p.c.)',
        paragraphs: [
          'La determinazione della distanza temporale tra date assume un’importanza capitale nelle aule giudiziarie e nei contratti commerciali regolati dalla legge italiana. L’art. 2963 del Codice Civile detta le regole generali per la prescrizione e il computo dei termini di prescrizione: i termini si computano secondo il calendario comune gregoriano, non si tiene conto del giorno iniziale, mentre il giorno finale viene incluso nel conteggio. Se il termine scade in un giorno festivo, la scadenza è prorogata di diritto al giorno seguente non festivo.',
          'Nelle notifiche degli atti giudiziari e nei termini di impugnazione processuale (art. 155 c.p.c.), l’inclusione del sabato tra i giorni equiparati ai festivi ai fini della proroga di scadenza è un principio consolidato introdotto dalla Legge 69/2009. Tuttavia, il sabato rimane a tutti gli effetti un giorno lavorativo per i termini interni che si devono calcolare a ritroso (come i termini per il deposito di memorie difensive prima dell’udienza).',
          'Sbagliare il conteggio dei giorni tra la notifica di un atto di precetto e il pignoramento (che deve avvenire entro 90 giorni a pena di inefficacia ex art. 481 c.p.c.) o nel pagamento di una cartella esattoriale (60 giorni) comporta conseguenze irreparabili per i diritti del cittadino. Il nostro calcolatore online garantisce la massima affidabilità per avvocati, magistrati e consulenti tecnici.',
        ],
      },
      {
        heading: 'Computo dei Termini a Mesi e ad Anni: La Regola della Scadenza Nominale',
        paragraphs: [
          'Quando un termine legale o contrattuale non è espresso in giorni ma in mesi o in anni (ad esempio i sei mesi per la disdetta della locazione o il termine semestrale per l’appello civile), non si contano i giorni effettivi ma si applica la regola della scadenza nominale ex art. 2963 comma 4 c.c. Il termine scade esattamente nello stesso giorno del mese finale corrispondente a quello iniziale. Ad esempio, un termine di sei mesi decorrente dal 15 gennaio scade il 15 luglio, indipendentemente dal fatto che i mesi intermedi contino 28, 30 o 31 giorni.',
          'Se nel mese di scadenza manca il giorno corrispondente (come nel caso di un termine mensile decorrente dal 31 gennaio), il termine si compie nell’ultimo giorno di quel mese (il 28 o 29 febbraio). Questa regola deroga al conteggio matematico dei giorni solari e tutela la certezza giuridica evitando complicati ricalcoli legati agli anni bisestili. Nelle controversie societarie e tributarie, distinguere con precisione tra termini a giorni e termini a mese evita clamorose decadenze processuali.',
        ],
      },
      {
        heading: 'La Sospensione Feriale dei Termini Giudiziari dal 1° al 31 Agosto',
        paragraphs: [
          'Un istituto cardine dell’ordinamento processuale italiano è la sospensione feriale dei termini, introdotta dalla Legge 742/1969 e ridotta da 46 a 31 giorni dal Decreto Legge 132/2014. Durante l’intero mese di agosto (dal 1° al 31 agosto compresi), il decorso di gran parte dei termini processuali civili, amministrativi e tributari rimane ex lege congelato. Se il termine inizia durante il periodo di sospensione, esso comincia a decorrere formalmente a partire dal 1° settembre.',
          'Qualora invece il termine abbia iniziato il proprio corso prima del 1° agosto, il conteggio si arresta alla mezzanotte del 31 luglio e riprende a computare i giorni residui dal 1° settembre in avanti. È fondamentale ricordare che la sospensione feriale non si applica universalmente a tutte le materie: sono escluse le cause alimentari, i procedimenti cautelari urgenti, le controversie individuali di lavoro e i procedimenti per convalida di sfratto. Verificare l’applicabilità della sospensione feriale è la prima regola deontologica per ogni professionista forense.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Scadenza Termine Notifica Cartella Esattoriale (60 Giorni)',
        scenario: 'Un contribuente riceve una cartella di pagamento dell’Agenzia delle Entrate Riscossione il 10 ottobre 2026. Ha 60 giorni per pagare o presentare ricorso alla Corte di Giustizia Tributaria.',
        solution: 'Escludendo il giorno 10 ottobre (dies a quo), il sessantesimo giorno esatto cade il 9 dicembre 2026. Se il 9 dicembre non è festivo né sabato, il termine scade perentoriamente alle ore 23:59 di tale data.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Commerciale: Calcolo Interessi di Mora su Fattura Insoluta B2B',
        profile: 'Ufficio crediti di un’azienda fornitrice di impianti industriali.',
        problem:
          'Una fattura con importo imponibile di 50.000,00 € aveva come data di scadenza pattuita il 31 marzo 2026. Il cliente salda l’importo con grave ritardo il 15 luglio 2026. L’azienda deve calcolare i giorni esatti di ritardo per quantificare gli interessi legali di mora ai sensi del D.Lgs. 231/2002.',
        calculationSteps: [
          'Data di scadenza originaria: 31 marzo 2026 (il giorno successivo, 1° aprile, è il primo giorno di mora).',
          'Data dell’effettivo incasso: 15 luglio 2026.',
          'Conteggio giorni di aprile (30 giorni) + maggio (31 giorni) + giugno (30 giorni) + luglio fino al 15 (15 giorni).',
          'Giorni totali di mora maturati: 30 + 31 + 30 + 15 = 106 giorni solari di ritardo.',
          'Applicazione del tasso di mora BCE maggiorato di 8 punti percentuali (ipotizzato al 12,50% annuo): Interessi = (50.000 × 12,50% × 106) / 365 = 1.815,07 €.',
        ],
        result: 'Il fornitore addebita legittimamente alla controparte 1.815,07 € a titolo di interessi moratori per i 106 giorni di ritardo certificati.',
        lesson:
          'Nelle controversie commerciali B2B, l’esatto computo del numero di giorni solari intercorsi tra scadenza e incasso è la condizione imprescindibile per l’emissione della nota di debito per interessi moratori.',
      },
    ],
    tableData: {
      title: 'Esempi di Termini Legali Tipici nel Diritto Italiano e Loro Durata in Giorni',
      headers: ['Istituto Legale / Atto', 'Termine in Giorni', 'Decorrenza (Dies a quo)', 'Conseguenza della Scadenza'],
      rows: [
        ['Ricorso Tributario', '60 giorni', 'Dalla notifica dell’atto impositivo', 'Inammissibilità definitiva del ricorso'],
        ['Opposizione a Decreto Ingiuntivo', '40 giorni', 'Dalla notifica del decreto ingiuntivo', 'Passaggio in giudicato ed esecutività'],
        ['Efficacia dell’Atto di Precetto', '90 giorni', 'Dalla notifica del precetto', 'Perenzione e divieto di pignoramento'],
        ['Diritto di Recesso Consumatore', '14 giorni', 'Dal ricevimento fisico dei beni', 'Decadenza dal diritto di reso gratuito'],
        ['Pagamento Sanzione Stradale Scontata', '5 giorni', 'Dalla contestazione o notifica verbale', 'Perdita del beneficio dello sconto del 30%'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Includere il giorno iniziale nel computo dei termini legali (violazione del principio "dies a quo non computatur").',
        howToAvoid:
          'Il giorno in cui si verifica l’evento o la notifica non si conta mai; il conteggio dei giorni inizia sempre dal giorno immediatamente successivo.',
      },
      {
        mistake: 'Dimenticare la sospensione feriale dei termini processuali dal 1° al 31 agosto (Legge 742/1969 e s.m.i.).',
        howToAvoid:
          'Per i procedimenti civili e tributari ordinari, i 31 giorni del mese di agosto non si computano nel termine.',
      },
    ],
    practicalApplications: [
      'Studi legali e notarili per il controllo perentorio delle scadenze processuali e dei termini decadenziali.',
      'Uffici contabilità per il calcolo degli interessi di mora B2B e delle dilazioni di pagamento.',
      'Settore turistico e alberghiero per il calcolo esatto delle notti e dei giorni di soggiorno prenotati.',
      'Gestione contrattuale delle locazioni commerciali e abitative per la disdetta nei 6 mesi antecedenti la scadenza.',
    ],
    nlpEntities: [
      {
        name: 'Codice di Procedura Civile (Art. 155)',
        type: 'Norma Processuale Italiana',
        description: 'Articolo fondamentale che disciplina le modalità di computo dei termini processuali a giorni e a mesi.',
      },
      {
        name: 'D.Lgs. 231/2002 (Lotta ai Ritardi di Pagamento)',
        type: 'Decreto Legislativo Fiscale-Commerciale',
        description: 'Recepimento della direttiva europea che fissa i termini legali di pagamento nelle transazioni commerciali e gli interessi moratori.',
      },
    ],
    glossary: [
      {
        term: 'Dies a quo',
        definition: 'Giorno iniziale da cui decorre il termine, che per regola generale non viene computato nel calcolo.',
      },
      {
        term: 'Dies ad quem',
        definition: 'Giorno finale di scadenza del termine, che viene conteggiato interamente fino alla mezzanotte.',
      },
      {
        term: 'Sospensione Feriale',
        definition: 'Periodo compreso tra il 1° e il 31 agosto in cui i termini processuali della giustizia ordinaria restano sospesi.',
      },
    ],
    limitations:
      'Il calcolo restituisce il numero di giorni solari e feriali matematici. Non applica automaticamente la sospensione feriale giudiziaria del mese di agosto, che deve essere valutata dal professionista legale.',
    faqs: [
      {
        question: 'Come si calcolano i giorni tra due date con questo strumento?',
        answer:
          'Lo strumento confronta i timestamp gregoriani delle due date inserite, sottraendo la data di inizio da quella di fine. Il risultato viene convertito in giorni solari pieni (dividendo per 86.400 secondi). Puoi scegliere se escludere il giorno iniziale (come prescrive l’art. 2963 del Codice Civile) oppure se includere entrambi gli estremi nel calcolo per fini organizzativi e alberghieri.',
      },
      {
        question: 'Cosa significa la regola giuridica "dies a quo non computatur in termino"?',
        answer:
          'È un antico brocardo latino recepito dall’art. 2963 c.c. e dall’art. 155 c.p.c. che stabilisce che nel calcolo di un termine a giorni non si computa mai il giorno iniziale in cui si è verificato l’evento o la notifica. Il conteggio effettivo scatta a partire dalla mezzanotte successiva (il giorno seguente), mentre il giorno finale (dies ad quem) viene conteggiato per intero fino alle ore 23:59.',
      },
      {
        question: 'Cosa accade se un termine a giorni scade di sabato o di domenica?',
        answer:
          'Ai sensi dell’articolo 155, commi 4 e 5 del Codice di Procedura Civile, se il giorno di scadenza di un termine processuale è festivo o cade di sabato, la scadenza è prorogata di diritto al primo giorno seguente non festivo (tipicamente il lunedì successivo). Tale proroga non si applica invece ai termini che devono essere calcolati a ritroso rispetto a un’udienza prefissata.',
      },
      {
        question: 'Come influiscono gli anni bisestili sul conteggio tra date?',
        answer:
          'Gli anni bisestili introducono il giorno 29 febbraio, aumentando la durata dell’anno solare a 366 giorni. Se l’intervallo temporale tra le due date comprende un mese di febbraio di un anno bisestile (come il 2024 o il 2028), il nostro calcolatore include automaticamente questo giorno supplementare nel totale, assicurando un conteggio ineccepibile al millisecondo.',
      },
      {
        question: 'Come si calcolano le settimane tra due date a partire dai giorni totali?',
        answer:
          'Per calcolare le settimane piene si divide il numero totale di giorni per 7, prendendo la parte intera del quoziente come numero di settimane completate. Il resto della divisione intera rappresenta i giorni rimanenti che non costituiscono una settimana intera. Ad esempio, un intervallo di 52 giorni corrisponde esattamente a 7 settimane piene (49 giorni) più 3 giorni residui.',
      },
      {
        question: 'Qual è la differenza pratica tra giorni solari e giorni lavorativi?',
        answer:
          'I giorni solari comprendono tutti i giorni del calendario senza alcuna eccezione, inclusi i sabati, le domeniche e tutte le festività nazionali o infrasettimanali. I giorni lavorativi considerano invece unicamente le giornate dedicate all’attività lavorativa ordinaria, escludendo i fine settimana e le festività civili e religiose stabilite dalla legge italiana. Nei contratti e negli appalti è obbligatorio specificare espressamente se il termine pattuito sia solare o lavorativo.',
      },
      {
        question: 'Come si applica il principio del dies a quo nelle notifiche telematiche PEC?',
        answer:
          'Nelle notifiche a mezzo Posta Elettronica Certificata (PEC) tra professionisti, avvocati o imprese, la notifica si perfeziona per il destinatario nella data e ora generate dalla Ricevuta di Avvenuta Consegna (RAC). Se la consegna avviene dopo le ore 21:00, ai sensi dell’art. 147 c.p.c. modificato dalla Riforma Cartabia la notifica si considera perfezionata alle ore 7:00 del giorno successivo. Il dies a quo non si computa nel calcolo, per cui il termine per eventuali opposizioni scatta dalla mezzanotte seguente.',
      },
      {
        question: 'Come calcolare i giorni per la prescrizione dei crediti commerciali ordinari?',
        answer:
          'Nell’ordinamento civile italiano, la prescrizione ordinaria dei diritti contrattuali e dei crediti commerciali è decennale (art. 2946 c.c.), pari a 10 anni solari pieni. Per crediti particolari, come le prestazioni professionali o i canoni di locazione, la prescrizione è breve (rispettivamente tre o cinque anni ex art. 2948 c.c.). Il computo inizia dal giorno in cui il diritto può essere fatto valere (ad esempio la data di scadenza della fattura non pagata) ed è interrotto da atti formali di costituzione in mora.',
      },
    ],
    relatedToolSlugs: ['calcolo-giorni-lavorativi', 'aggiungi-giorni-a-data', 'calcolo-settimane-tra-due-date'],
    relatedArticleSlugs: ['guida-giorni-lavorativi-italia'],
  },

  // 9. AGGIUNGI GIORNI A DATA
  'aggiungi-giorni-a-data': {
    slug: 'aggiungi-giorni-a-data',
    h1: 'Aggiungi o Sottrai Giorni a una Data: Calcolo Scadenze e Termini Legali',
    introHeading: 'Determina istantaneamente la data futura o passata aggiungendo o sottraendo giorni, settimane o mesi',
    introText:
      'Il calcolo di una data futura o passata mediante l’addizione o la sottrazione di un intervallo di giorni è una delle operazioni più delicate nella gestione di scadenze contrattuali, perentorie, amministrative e personali. Sapere con esattezza quale giorno del calendario corrisponda a 30, 60, 90 o 180 giorni dalla firma di un accordo, dalla notifica di un atto o dall’inizio di una garanzia commerciale previene errori che potrebbero costare decadenze da diritti o penali pecuniarie. Questo calcolatore automatico calcola all’istante la data traguardo considerando bisestili e festività.',
    secondaryIntroText:
      'Spesso nei contratti italiani si stabiliscono condizioni di fornitura con clausole del tipo "pagamento a 30 giorni fine mese data fattura" (30 gg d.f.f.m.) o "consegna entro 45 giorni lavorativi". Distinguere tra giorni solari continuativi e giorni lavorativi è fondamentale per non cadere in contestazioni contrattuali. Il nostro calcolatore permette di calcolare la data finale con entrambe le modalità operative in piena conformità con le norme del Codice Civile.',
    formulaSection: {
      formulaTitle: 'Algoritmo di Spostamento Temporale su Asse del Calendario Gregoriano',
      formulaText: 'Data Risultante = Data Iniziale ± (Numero Giorni × 86.400.000 ms) + Correzione Festivi (se richiesta)',
      explanation:
        'L’algoritmo calcola la nuova data convertendo la data di partenza in millisecondi UTC e sommando (o sottraendo) il prodotto dei giorni indicati per 86,4 milioni di millisecondi. Successivamente analizza il giorno della settimana di arrivo e, qualora l’utente abbia attivato la proroga legale automatica, verifica se la data finale coincida con un sabato o una domenica, posticipando automaticamente la scadenza al primo lunedì utile non festivo.',
      steps: [
        'Inserisci la data iniziale di riferimento da cui far partire il conteggio.',
        'Seleziona l’operazione: "Aggiungi Giorni (Data Futura)" o "Sottrai Giorni (Data Passata)".',
        'Digita il numero esatto di giorni, settimane o mesi che intendi sommare o sottrarre.',
        'Visualizza la data calcolata con l’indicazione estesa del giorno della settimana corrispondente.',
      ],
    },
    howToUse: {
      steps: [
        'Imposta la data di partenza nel calendario (di default impostata sulla data odierna).',
        'Indica il numero di giorni da sommare o sottrarre nel campo numerico.',
        'Attiva l’opzione "Escludi sabati e domeniche" se il tuo termine deve computarsi esclusivamente in giorni lavorativi feriali.',
        'Controlla il risultato con l’indicazione del mese, giorno del mese e anno finale calcolato.',
        'Copia la data esatta con un clic per inserirla nella tua agenda o nel testo della raccomandata/PEC.',
      ],
      tips: [
        'Se devi calcolare una scadenza "a 60 giorni data fattura fine mese", prima somma i 60 giorni alla data del documento e poi spostati all’ultimo giorno del mese in cui cade la data ottenuta.',
        'Nelle gare pubbliche d’appalto, la consegna delle offerte fissata a un numero di giorni decorre sempre dalla data di pubblicazione sul bando di gara ufficiale.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Le Scadenze a 30, 60 e 90 Giorni nel Commercio e nella Fatturazione Italiana',
        paragraphs: [
          'Nelle transazioni commerciali tra aziende (B2B) e nei rapporti con la Pubblica Amministrazione in Italia, i termini di pagamento delle fatture sono quasi sempre espressi in intervalli di 30, 60 o 90 giorni. Il D.Lgs. 231/2002 stabilisce come principio generale che il termine di pagamento non possa superare i 30 giorni dalla data di ricevimento della fattura o dalla consegna delle merci, elevabile a 60 giorni solo qualora pattuito espressamente per iscritto tra le parti.',
          'Molto diffusa nella prassi aziendale italiana è la clausola "Fine Mese" (indicata con l’acronimo FM o d.f.f.m.). Questa clausola comporta che, una volta aggiunti i giorni pattuiti (ad esempio 60 giorni a partire dal 12 marzo), la scadenza non cada al 60° giorno (11 maggio), bensì scivoli automaticamente all’ultimo giorno del mese corrispondente (31 maggio). Questa prassi consente alle aziende di accorpare i pagamenti in un’unica data mensile.',
        ],
      },
      {
        heading: 'Termini Perentori e Ordinatori negli Atti Notarili e nelle Notifiche PEC',
        paragraphs: [
          'Nell’ambito del diritto civile e notarile italiano, la determinazione delle scadenze temporali a giorni assume valore discriminante tra validità dell’atto e nullità insanabile. Un termine perentorio è stabilito dalla legge o dal giudice a pena di decadenza automatica, senza possibilità di proroga o sanatoria tardiva (ad esempio il termine di 30 giorni per registrare un contratto di locazione presso l’Agenzia delle Entrate). Al contrario, un termine ordinatorio ha funzione meramente sollecitatoria e la sua violazione non impedisce il compimento valido dell’atto.',
          'Nelle comunicazioni telematiche a valore legale tramite PEC, l’addizione dei giorni deve calcolarsi a partire dal momento esatto del rilascio della ricevuta di avvenuta consegna. Qualora la notifica telematica avvenga dopo le ore 21:00, l’effetto giuridico decorre dalle ore 7:00 del giorno feriale successivo. Saper calcolare esattamente la data di scadenza finale sommando i giorni previsti garantisce la piena tutela del diritto di difesa e previene eccezioni di tardività processuale.',
        ],
      },
      {
        heading: 'Il Calcolo dei Termini a Ritroso nei Bandi di Gara e nelle Udienze Giudiziarie',
        paragraphs: [
          'Un’operazione concettualmente complessa e foriera di frequenti errori interpretativi è il computo dei termini cosiddetti a ritroso. In questa fattispecie la legge impone di compiere un’attività processuale o amministrativa un certo numero di giorni prima di un evento futuro prefissato (ad esempio depositare documenti 20 giorni liberi prima dell’udienza o presentare offerte 15 giorni prima dell’apertura delle buste). Per calcolare un termine a ritroso si sottrae l’intervallo di giorni dalla data futura.',
          'La particolarità fondamentale dei termini a ritroso risiede nell’applicazione della proroga in caso di giorno festivo o sabato. La giurisprudenza costante della Corte di Cassazione a Sezioni Unite ha chiarito che, se il termine calcolato a ritroso cade in un giorno festivo o di sabato, la scadenza non slitta in avanti ma deve essere anticipata al primo giorno lavorativo precedente. Questo principio serve a garantire alla controparte l’intero lasso di tempo previsto dalla legge per esaminare gli atti.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Termine di 90 Giorni per Efficacia del Precetto',
        scenario: 'Un avvocato notifica un atto di precetto in data 5 febbraio 2026. L’art. 481 c.p.c. prevede che il precetto diventi inefficace se l’espropriazione forzata non inizia entro 90 giorni.',
        solution: 'Sommando 90 giorni al 5 febbraio (escludendo il dies a quo): 23 giorni a febbraio (anno non bisestile) + 31 a marzo + 30 ad aprile + 6 a maggio. La data di scadenza finale cade esattamente il 6 maggio 2026.',
      },
      {
        title: 'Calcolo Termine di Garanzia Legale di Conformità (24 Mesi / 730 Giorni)',
        scenario: 'Un consumatore acquista uno smartphone il 20 novembre 2025. Il Codice del Consumo (D.Lgs. 206/2005) garantisce la conformità del bene per due anni esatti dalla consegna.',
        solution: 'Aggiungendo 24 mesi esatti (regola nominale ex art. 2963 c.c.), la garanzia legale di conformità scade il 20 novembre 2027 alle ore 23:59. L’eventuale difetto manifestatosi entro tale data deve essere denunciato al venditore.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Contrattuale: Termine di Consegna Immobile con Penale Giornaliera',
        profile: 'Impresa edile impegnata nella ristrutturazione di una palazzina residenziale.',
        problem:
          'Il contratto di appalto stipulato il 15 settembre 2026 prevede che i lavori debbano essere ultimati e collaudati entro 120 giorni continuativi, con una penale di 150,00 € per ciascun giorno di ritardo non giustificato. Il costruttore deve conoscere l’esatta data limite di ultimazione per programmare le maestranze.',
        calculationSteps: [
          'Data di partenza contrattuale: 15 settembre 2026.',
          'Giorni contrattuali pattuiti: 120 giorni continuativi solari.',
          'Scomposizione mensile: settembre residuo (15 giorni) + ottobre (31 giorni) + novembre (30 giorni) + dicembre (31 giorni) = 107 giorni.',
          'Giorni mancanti a gennaio: 120 - 107 = 13 giorni.',
          'Data finale esatta di consegna: 13 gennaio 2027.',
        ],
        result: 'Il termine perentorio di consegna scade il 13 gennaio 2027. A partire dal 14 gennaio scatterebbe l’addebito della penale di mora.',
        lesson:
          'La quantificazione preventiva della data esatta di scadenza evita l’insorgere di contenziosi sull’applicazione delle penali di ritardo.',
      },
      {
        title: 'Studio di Caso Giuslavoristico: Computo del Periodo di Prova a Giorni Effettivi di Lavoro',
        profile: 'Responsabile delle risorse umane presso un’azienda del settore Terziario e Commercio.',
        problem:
          'Un impiegato di terzo livello viene assunto il 1° marzo 2026 con un patto di prova stabilito dal CCNL in 60 giorni di effettivo lavoro. Il responsabile HR deve calcolare la data esatta in cui il recesso datoriale ad nutum cessa di essere esercitabile.',
        calculationSteps: [
          'Data di assunzione iniziale: 1° marzo 2026.',
          'Giorni di prova contrattuali: 60 giorni lavorativi effettivi (esclusi sabati, domeniche, festività e malattie).',
          'Sviluppo feriale: marzo conta 22 giorni lavorativi, aprile conta 20 giorni lavorativi (esclusi Pasquetta e 25 Aprile).',
          'Giorni residui a maggio: 60 - (22 + 20) = 18 giorni lavorativi da maturare a maggio.',
          'Data finale di superamento della prova: 27 maggio 2026.',
        ],
        result: 'Il patto di prova si conclude con successo il 27 maggio 2026, trasformando il rapporto in contratto a tempo indeterminato pienamente consolidato.',
        lesson:
          'Nei contratti di lavoro collettivi, la distinzione tra giorni di calendario e giorni di effettivo lavoro evita impugnazioni per licenziamento nullo.',
      },
    ],
    tableData: {
      title: 'Scadenze Tipiche a Partire da Inizio Anno (1° Gennaio) in Anno Non Bisestile',
      headers: ['Intervallo di Giorni', 'Data di Scadenza Risultante', 'Giorno della Settimana (se 1/1 = Lunedì)', 'Note Applicative'],
      rows: [
        ['+ 15 giorni', '16 Gennaio', 'Martedì', 'Termine per fatture differite'],
        ['+ 30 giorni', '31 Gennaio', 'Mercoledì', 'Scadenza mensile standard'],
        ['+ 60 giorni', '2 Marzo', 'Venerdì', 'Scadenza bimestrale fornitori'],
        ['+ 90 giorni', '1 Aprile', 'Domenica (proroga al 2)', 'Scadenza trimestrale tributaria'],
        ['+ 120 giorni', '1 Maggio', 'Martedì (Festivo: slitta al 2)', 'Festa del Lavoro'],
        ['+ 180 giorni', '30 Giugno', 'Sabato (proroga al 2/7)', 'Chiusura primo semestre contabile'],
        ['+ 365 giorni', '1 Gennaio anno succ.', 'Martedì (Capodanno)', 'Decorrenza annuale piena'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Assumere che aggiungere 30 giorni equivalga sempre ad andare allo stesso giorno del mese successivo.',
        howToAvoid:
          'Poiché i mesi hanno durate diverse (28, 29, 30 o 31 giorni), aggiungere 30 giorni a febbraio porta a marzo inoltrato, mentre aggiungerli a luglio porta ad agosto.',
      },
    ],
    practicalApplications: [
      'Uffici legali e notai per la scadenza di termini di mediazione, opposizione e prescrizione.',
      'Aziende per la gestione dello scadenzario clienti/fornitori e la programmazione della liquidità di cassa.',
      'Dipartimenti HR per la determinazione della scadenza di periodi di prova lavorativa e congedi parentali.',
      'Consumatori per il calcolo della garanzia convenzionale aggiuntiva e dei periodi di prova soddisfatti o rimborsati.',
    ],
    nlpEntities: [
      {
        name: 'Calendario Gregoriano',
        type: 'Sistema di Numerazione del Tempo',
        description: 'Calendario solare internazionale ufficiale che regola il computo dei giorni, mesi e anni nella quasi totalità del pianeta.',
      },
      {
        name: 'Clausola Fine Mese (d.f.f.m.)',
        type: 'Uso e Consuetudine Commerciale',
        description: 'Pattuizione contrattuale che fa slittare la scadenza di un pagamento all’ultimo giorno solare del mese di riferimento.',
      },
    ],
    glossary: [
      {
        term: 'Termine Perentorio',
        definition: 'Termine temporale la cui inosservanza comporta la decadenza automatica e irreversibile dal diritto di compiere un atto.',
      },
      {
        term: 'Termine Ordinatorio',
        definition: 'Termine temporale la cui violazione non comporta decadenza immediata, ma una semplice irregolarità sanabile.',
      },
    ],
    limitations:
      'Il calcolatore esegue proiezioni solari e lavorative su base nazionale italiana. Non include eventuali festività patronali locali comunali.',
    faqs: [
      {
        question: 'Come posso calcolare una scadenza a 60 giorni da oggi?',
        answer:
          'Per calcolare una scadenza a 60 giorni da oggi è sufficiente inserire la data odierna nel campo della data di partenza e digitare 60 nel campo dei giorni da aggiungere. Lo strumento calcolerà automaticamente il giorno finale tenendo conto dell’effettiva durata di ciascun mese intermedio (30 o 31 giorni). Ti mostrerà inoltre il giorno della settimana in cui cadrà la scadenza.',
      },
      {
        question: 'Cosa significa la clausola di pagamento "60 giorni fine mese"?',
        answer:
          'La dicitura commerciale "60 giorni fine mese" (spesso abbreviata in 60 gg d.f.f.m.) indica che, dopo aver contato 60 giorni a partire dalla data di emissione della fattura, la scadenza effettiva del bonifico viene posticipata all’ultimo giorno del mese in cui cade tale 60° giorno. Ad esempio, per una fattura emessa il 10 gennaio, i 60 giorni scadono l’11 marzo, ma il pagamento sarà dovuto il 31 marzo.',
      },
      {
        question: 'Come si sottraggono giorni a una data per calcolare un termine a ritroso?',
        answer:
          'Per calcolare un termine a ritroso (ad esempio per depositare un documento difensivo 20 giorni prima dell’udienza), seleziona la modalità "Sottrai Giorni" e inserisci la data finale dell’evento. Il calcolatore sottrarrà i giorni a ritroso nel calendario, indicando la data limite entro cui l’adempimento deve essere tassativamente perfezionato.',
      },
      {
        question: 'Cosa si intende per termine a giorni liberi?',
        answer:
          'Nel diritto processuale civile, un termine a giorni liberi è un termine nel cui conteggio non si computa né il giorno iniziale (dies a quo) né il giorno finale (dies ad quem). L’intero intervallo stabilito dalla norma deve quindi intercorrere per intero tra i due eventi temporali. Se una norma richiede 10 giorni liberi, tra il deposito dell’atto e l’evento devono trascorrere dieci giornate solari intere non computate.',
      },
      {
        question: 'Come si calcola il termine di preavviso per le dimissioni o il licenziamento?',
        answer:
          'Il periodo di preavviso previsto dai CCNL per dimissioni o licenziamento decorre tipicamente dal 1° o dal 16° giorno del mese a seconda del settore contrattuale. Per calcolare la data di cessazione effettiva si sommano i giorni o i mesi di preavviso previsti dall’inquadramento alla data di decorrenza formale. Qualora il lavoratore decida di non lavorare durante il preavviso, l’azienda tratterrà dalla liquidazione la corrispondente indennità sostitutiva.',
      },
      {
        question: 'Cosa accade se sommo un mese a una data del 31 gennaio in un anno non bisestile?',
        answer:
          'In base al principio generale di conservazione dell’art. 2963 comma 4 del Codice Civile, quando si somma un mese a una data che non trova corrispondenza numerica nel mese successivo (come il 31 in febbraio), la data risultante coincide con l’ultimo giorno del mese di arrivo. Di conseguenza, sommando un mese al 31 gennaio in un anno ordinario si ottiene il 28 febbraio (o il 29 febbraio negli anni bisestili). Questa regola previene slittamenti ingiustificati al mese di marzo.',
      },
      {
        question: 'Come influisce il sabato sul computo delle scadenze fiscali F24?',
        answer:
          'Le scadenze tributarie per il versamento dei tributi erariali, previdenziali e regionali tramite modello F24 (fissate solitamente al giorno 16 di ogni mese) beneficiano della proroga automatica se il giorno 16 cade di sabato o di domenica. Ai sensi dell’art. 18 comma 1 del D.Lgs. 241/1997, il versamento si considera tempestivo se effettuato il primo giorno lavorativo successivo. Questa regola tutela i contribuenti dalla chiusura degli sportelli bancari e postali.',
      },
      {
        question: 'Qual è la regola per calcolare i 180 giorni di permanenza per la residenza fiscale?',
        answer:
          'Ai sensi dell’articolo 2 del TUIR (D.P.R. 917/1986), una persona fisica è considerata fiscalmente residente in Italia se per la maggior parte del periodo d’imposta (almeno 183 giorni in un anno comune, o 184 in anno bisestile) è iscritta nelle anagrafi della popolazione residente o ha il domicilio o la residenza nel territorio dello Stato. Sommando i giorni effettivi di presenza fisica, il calcolatore permette di monitorare la soglia critica per evitare contestazioni di esterovestizione o doppia imposizione internazionale.',
      },
    ],
    relatedToolSlugs: ['calcolo-giorni-tra-due-date', 'calcolo-giorni-lavorativi'],
    relatedArticleSlugs: ['guida-giorni-lavorativi-italia'],
  },

  // 10. CALCOLO GIORNI LAVORATIVI
  'calcolo-giorni-lavorativi': {
    slug: 'calcolo-giorni-lavorativi',
    h1: 'Calcolo Giorni Lavorativi in Italia: Calendario Feriale, Sabati e Festività',
    introHeading: 'Quanti giorni lavorativi ci sono tra due date? Calcola con esattezza escludendo weekend e feste nazionali',
    introText:
      'Il calcolo dei giorni lavorativi effettivi tra due date è uno dei passaggi più importanti nella gestione delle risorse umane, nella pianificazione delle commesse aziendali, nel computo dei giorni di ferie spettanti e nell’elaborazione dei cronoprogrammi di cantiere. A differenza dei giorni solari, i giorni lavorativi escludono i sabati, le domeniche e tutte le festività nazionali ufficiali previste dalla legge italiana. Il nostro calcolatore integra il calendario festivo italiano completo, includendo l’algoritmo astronomico per il calcolo automatico del Lunedì dell’Angelo (Pasquetta).',
    secondaryIntroText:
      'In Italia le festività civili e religiose riconosciute con astensione dal lavoro sono disciplinate dalla Legge n. 260 del 1949 e successive modificazioni, per un totale di undici ricorrenze fisse a cui si aggiunge la Pasquetta (festa mobile la cui data oscilla tra marzo e aprile). Conoscere con precisione il numero di giornate feriali all’interno di un mese o di un trimestre è indispensabile per redigere i budget di manodopera, verificare l’assenteismo aziendale e garantire il rispetto dei contratti collettivi nazionali (CCNL).',
    formulaSection: {
      formulaTitle: 'Algoritmo del Computo Feriale con Integrazione Calendario Italiano',
      formulaText: 'Giorni Lavorativi = Giorni Solari Totali - Weekend (Sabati e Domeniche) - Festività Nazionali Infrasettimanali',
      explanation:
        'L’algoritmo itera giorno per giorno l’intervallo temporale compreso tra la data di inizio e la data di fine selezionate. Per ciascun giorno verifica innanzitutto il giorno della settimana (escludendo i valori 0 e 6 corrispondenti a domenica e sabato nell’orario feriale standard). Successivamente controlla se la data coincide con una delle festività nazionali italiane fisse o con la Pasquetta, calcolata per qualsiasi anno solare tramite l’algoritmo matematico di Meeus/Butcher per il computo pasquale computistico.',
      steps: [
        'Inserisci la data iniziale del periodo lavorativo da analizzare.',
        'Inserisci la data finale del periodo.',
        'Scegli se la tua settimana lavorativa standard sia strutturata su 5 giorni (settimana corta lunedì-venerdì) o su 6 giorni (incluso il sabato lavorativo).',
        'Ottieni all’istante il totale delle giornate lavorative nette, le ore lavorabili teoriche (su base 8 ore/giorno) e l’elenco analitico dei giorni festivi caduti in mezzo alla settimana.',
      ],
    },
    howToUse: {
      steps: [
        'Imposta la data iniziale di inizio lavoro o inizio progetto.',
        'Imposta la data finale di conclusione prevista.',
        'Seleziona il modello settimanale: "5 Giorni Feriali (Lunedì - Venerdì)" oppure "6 Giorni Feriali (Lunedì - Sabato)".',
        'Visualizza immediatamente il numero di giornate lavorabili, i giorni di riposo settimanale e le festività infrasettimanali escluse.',
        'Consulta la tabella riepilogativa con il dettaglio mese per mese del periodo analizzato.',
      ],
      tips: [
        'Se una festività nazionale (come il 25 aprile o il 1° maggio) cade di domenica, non riduce i giorni lavorativi infrasettimanali ma nei CCNL dà diritto a un trattamento economico integrativo per festività non goduta.',
        'Ricorda che il Santo Patrono locale (es. Sant’Ambrogio a Milano il 7 dicembre o San Pietro e Paolo a Roma il 29 giugno) è festivo solo per i lavoratori operanti nel rispettivo territorio comunale.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Le 11 Festività Nazionali Ufficiali in Italia e il Calcolo della Pasquetta',
        paragraphs: [
          'La legislazione italiana riconosce 11 giornate festive nazionali fisse nel corso dell’anno solare in cui vige l’astensione obbligatoria dal lavoro retribuita: Capodanno (1° gennaio), Epifania (6 gennaio), Festa della Liberazione (25 aprile), Festa del Lavoro (1° maggio), Festa della Repubblica (2 giugno), Ferragosto/Assunzione (15 agosto), Ognissanti (1° novembre), Immacolata Concezione (8 dicembre), Natale (25 dicembre) e Santo Stefano (26 dicembre).',
          'A queste ricorrenze fisse si aggiunge il Lunedì dell’Angelo (popolarmente noto come Pasquetta), che cade sempre il giorno successivo alla Domenica di Pasqua. Poiché la Pasqua cristiana è una festa mobile stabilita dal Concilio di Nicea per la prima domenica successiva al primo plenilunio di primavera (dopo il 21 marzo), la sua data varia annualmente tra il 22 marzo e il 25 aprile. Il nostro software calcola la Pasquetta in modo completamente autonomo tramite l’algoritmo astronomico di Meeus/Butcher.',
        ],
      },
      {
        heading: 'La Disciplina dei Permessi ROL ed Ex Festività nei Principali CCNL',
        paragraphs: [
          'Accanto alle ferie ordinarie annuali (fissate dalla legge in almeno 4 settimane ai sensi del D.Lgs. 66/2003), i contratti collettivi nazionali di lavoro prevedono monte ore specifici di permessi retribuiti denominati ROL (Riduzione Orario di Lavoro) ed ex festività. Le ex festività scaturiscono dalla soppressione di quattro festività religiose avvenuta con la Legge 54/1977 (San Giuseppe, Ascensione, Corpus Domini e Santi Pietro e Paolo fuori Roma). Per compensare la perdita di queste giornate di festa, la contrattazione collettiva ha introdotto pacchetti di permessi orari retribuiti.',
          'Nel CCNL Commercio e Terziario, ad esempio, un lavoratore a tempo pieno matura annualmente fino a 56 o 72 ore di ROL più 32 ore di ex festività, utilizzabili a gruppi di ore o a intere giornate feriali. La corretta quantificazione dei giorni lavorativi effettivi deve tenere conto di questi istituti per consentire ai responsabili delle risorse umane di autorizzare i piani ferie senza pregiudicare la continuità dei servizi aziendali essenziali.',
        ],
      },
      {
        heading: 'Il Lavoro Straordinario e nei Giorni Festivi: Limiti e Maggiorazioni',
        paragraphs: [
          'La prestazione lavorativa resa al di fuori dell’orario contrattuale normale o durante le giornate festive è soggetta a rigorose tutele stabilite dall’articolo 2108 del Codice Civile e dal D.Lgs. 66/2003. Il lavoro straordinario non può eccedere il limite legale di 250 ore annuali pro capite, salvo diversa e più favorevole previsione del CCNL di categoria. Inoltre, l’orario medio settimanale comprensivo di straordinari non può superare le 48 ore computate su un arco temporale di quattro o sei mesi.',
          'Le ore prestate durante una domenica o una festività nazionale infrasettimanale danno diritto a una maggiorazione retributiva consistente, che varia dal 30% al 50% nei contratti dell’industria e del commercio. Se il dipendente presta servizio durante il giorno di riposo settimanale, la Costituzione italiana (art. 36) e la legge gli garantiscono inderogabilmente il diritto a un riposo compensativo entro i successivi sette giorni, a tutela della salute psicofisica del lavoratore.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Giorni Lavorativi nel Mese di Dicembre (CCNL Commercio)',
        scenario: 'Un’azienda vuole calcolare i giorni lavorabili nel mese di dicembre 2026 su settimana corta (lunedì-venerdì). A dicembre cadono l’Immacolata (8 dicembre, martedì), Natale (25 dicembre, venerdì) e Santo Stefano (26 dicembre, sabato).',
        solution: 'Dicembre conta 31 giorni solari. I sabati e le domeniche sono 8. Le festività infrasettimanali sono l’8 dicembre e il 25 dicembre (il 26 cade di sabato, già escluso dai weekend). Giorni lavorativi netti = 31 - 8 - 2 = 21 giorni lavorabili (pari a 168 ore ordinarie su base 8 ore/giorno).',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso HR: Pianificazione Ore Uomo e Turni per Commessa Software',
        profile: 'Project manager di un’azienda ICT incaricata dello sviluppo di una piattaforma software.',
        problem:
          'Il team di 5 sviluppatori deve completare un pacchetto da 1.200 ore complessive di sviluppo tra il 1° ottobre 2026 e il 31 dicembre 2026. Bisogna verificare se i giorni lavorativi del quarto trimestre siano sufficienti senza ricorrere a straordinari sistematici.',
        calculationSteps: [
          'Intervallo temporale: 1° ottobre 2026 – 31 dicembre 2026 (92 giorni solari).',
          'Ottobre: 22 giorni lavorativi (nessuna festività infrasettimanale).',
          'Novembre: 20 giorni lavorativi (Ognissanti cade di domenica, nessun festivo infrasettimanale).',
          'Dicembre: 21 giorni lavorativi (esclusi Immacolata e Natale).',
          'Totale giornate lavorative del trimestre: 22 + 20 + 21 = 63 giorni lavorabili a persona.',
          'Ore disponibili per persona (8 ore/die): 63 × 8 = 504 ore a sviluppatore.',
          'Capacità produttiva complessiva del team (5 sviluppatori): 504 × 5 = 2.520 ore lavorabili teoriche.',
        ],
        result: 'La disponibilità di 2.520 ore supera ampiamente le 1.200 ore stimate per la commessa, consentendo di assorbire ferie, congedi e imprevisti con largo margine di sicurezza.',
        lesson:
          'La conversione precisa dei giorni solari in giornate feriali nette è il prerequisito fondamentale per la credibilità di qualunque pianificazione industriale.',
      },
    ],
    tableData: {
      title: 'Elenco Ufficiale delle Festività Nazionali in Italia (Legge 260/1949)',
      headers: ['Data del Calendario', 'Nome della Festività', 'Tipologia Storico-Religiosa', 'Regime di Astensione'],
      rows: [
        ['1° Gennaio', 'Capodanno', 'Civile / Religiosa', 'Astensione obbligatoria retribuita'],
        ['6 Gennaio', 'Epifania', 'Religiosa', 'Astensione obbligatoria retribuita'],
        ['Mobile (Marzo/Aprile)', 'Lunedì dell’Angelo (Pasquetta)', 'Religiosa', 'Astensione obbligatoria retribuita'],
        ['25 Aprile', 'Festa della Liberazione', 'Festa Nazionale Civile', 'Astensione obbligatoria retribuita'],
        ['1° Maggio', 'Festa dei Lavoratori', 'Festa Nazionale Civile', 'Astensione obbligatoria retribuita'],
        ['2 Giugno', 'Festa della Repubblica', 'Festa Nazionale Civile', 'Astensione obbligatoria retribuita'],
        ['15 Agosto', 'Assunzione di Maria (Ferragosto)', 'Civile / Religiosa', 'Astensione obbligatoria retribuita'],
        ['1° Novembre', 'Tutti i Santi (Ognissanti)', 'Religiosa', 'Astensione obbligatoria retribuita'],
        ['8 Dicembre', 'Immacolata Concezione', 'Religiosa', 'Astensione obbligatoria retribuita'],
        ['25 Dicembre', 'Natale', 'Religiosa', 'Astensione obbligatoria retribuita'],
        ['26 Dicembre', 'Santo Stefano', 'Religiosa', 'Astensione obbligatoria retribuita'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Considerare la Pasqua come giorno lavorativo da sottrarre.',
        howToAvoid:
          'La Domenica di Pasqua cade sempre per definizione di domenica, quindi è già conteggiata tra i giorni festivi del fine settimana.',
      },
      {
        mistake: 'Sottrarre due volte un giorno festivo che cade di sabato o di domenica.',
        howToAvoid:
          'Il nostro algoritmo verifica se la festa cade nel fine settimana, evitando di decrementare due volte il computo dei giorni lavorabili.',
      },
    ],
    practicalApplications: [
      'Pianificazione aziendale e determinazione della capacità produttiva di stabilimenti e uffici.',
      'Calcolo delle ferie godute e residue dei dipendenti nelle buste paga mensili dei consulenti del lavoro.',
      'Computo dei giorni feriali per bandi di gara d’appalto e cantieri edili conformi al Codice dei Contratti Pubblici.',
      'Gestione dei piani didattici annuali e rispetto del limite minimo legale di 200 giorni di lezione nelle scuole italiane.',
    ],
    nlpEntities: [
      {
        name: 'Legge 27 maggio 1949, n. 260',
        type: 'Legge dello Stato Italiano',
        description: 'Provvedimento fondamentale che disciplina le ricorrenze festive nazionali e il trattamento economico spettante ai lavoratori.',
      },
      {
        name: 'Algoritmo di Meeus/Butcher',
        type: 'Algoritmo Astronomico Computistico',
        description: 'Metodo algebrico per il calcolo esatto della data della Pasqua e della Pasquetta per qualunque anno del calendario gregoriano.',
      },
    ],
    glossary: [
      {
        term: 'Giorno Feriale',
        definition: 'Giorno della settimana non festivo in cui si svolge regolarmente l’attività lavorativa (lunedì-venerdì o lunedì-sabato).',
      },
      {
        term: 'Festività Infrasettimanale',
        definition: 'Festa nazionale di calendario che cade in un giorno compreso tra il lunedì e il venerdì.',
      },
      {
        term: 'Festività Non Goduta',
        definition: 'Festività di calendario che coincide con la domenica, per la quale i CCNL prevedono una quota di retribuzione supplementare.',
      },
    ],
    limitations:
      'Il computo comprende tutte le 11 festività nazionali italiane e la Pasquetta. Non include il Santo Patrono locale né i ponti aziendali concordati.',
    faqs: [
      {
        question: 'Quanti giorni lavorativi ci sono in un anno in Italia?',
        answer:
          'In un anno solare standard in Italia su settimana corta (lunedì-venerdì di 5 giorni lavorativi), ci sono mediamente tra i 250 e i 253 giorni lavorativi netti, a seconda di quante festività nazionali cadano nel weekend anziché in giorni infrasettimanali. Su settimana lunga di 6 giorni (con il sabato lavorativo), i giorni feriali salgono mediamente tra i 300 e i 304 giorni all’anno.',
      },
      {
        question: 'Come viene calcolata automaticamente la data della Pasquetta?',
        answer:
          'Il nostro calcolatore impiega l’algoritmo matematico computistico di Jean Meeus e Spencer Butcher, basato sul ciclo metonico lunare di 19 anni e sui cicli solari del calendario gregoriano. L’algoritmo determina l’epatta lunare e l’equinozio primaverile per identificare la prima domenica successiva al primo plenilunio, aggiungendo un giorno esatto per calcolare la data del Lunedì dell’Angelo.',
      },
      {
        question: 'Cosa accade quando una festività nazionale cade di domenica?',
        answer:
          'Quando una festività nazionale cade di domenica (come spesso accade per il 25 aprile o il 1° maggio), il lavoratore non beneficia dell’astensione infrasettimanale. Tuttavia, la quasi totalità dei Contratti Collettivi Nazionali di Lavoro (CCNL) italiani prevede l’istituto della "festività non goduta", che dà diritto a un’indennità economica aggiuntiva in busta paga pari a un giorno di retribuzione ordinaria.',
      },
      {
        question: 'Il sabato è considerato giorno lavorativo o festivo?',
        answer:
          'Nel diritto del lavoro italiano il sabato è considerato a tutti gli effetti un giorno feriale (non festivo), a meno che la legge o il contratto collettivo applicato non stabiliscano una settimana lavorativa distribuita su cinque giorni (settimana corta). Nei regimi a settimana corta, il sabato viene qualificato come giorno non lavorativo ma non festivo ai fini retributivi.',
      },
      {
        question: 'Le festività patronali sono incluse nel calcolo dei giorni lavorativi?',
        answer:
          'Le festività dei Santi Patroni (come Sant’Ambrogio a Milano o San Pietro e Paolo a Roma) hanno efficacia esclusivamente nell’ambito territoriale del singolo comune di riferimento e sono disciplinate dai contratti integrativi aziendali o territoriali. Poiché variano da città a città, il nostro calcolatore non le include di default per mantenere un riferimento nazionale uniforme.',
      },
      {
        question: 'Cosa prevede la legge per le festività che cadono durante le ferie?',
        answer:
          'Se una festività nazionale infrasettimanale cade all’interno di un periodo concordato di ferie continuative (ad esempio il 15 agosto durante le due settimane centrali del mese), quella giornata non viene conteggiata come giorno di ferie goduto. Al dipendente viene regolarmente corrisposta la retribuzione per la festività e il giorno di ferie rimane nel suo monte ferie residuo, disponibile per essere fruito in un momento successivo.',
      },
      {
        question: 'Come si calcola la settimana corta nei contratti del pubblico impiego?',
        answer:
          'Nel pubblico impiego italiano e nei comparti Ministeri, Funzioni Locali e Scuola, la settimana lavorativa standard è strutturata su 5 giorni lavorativi settimanali dal lunedì al venerdì per 36 ore complessive (pari a 7 ore e 12 minuti giornalieri). Il sabato è qualificato come giorno non lavorativo ma non festivo. Ne consegue che qualsiasi scadenza perentoria a giorni lavorativi esclude sia il sabato che la domenica dal computo.',
      },
      {
        question: 'Qual è il numero minimo obbligatorio di giorni di ferie all’anno?',
        answer:
          'L’articolo 10 del D.Lgs. 66/2003 e l’art. 36 della Costituzione sanciscono il diritto irrinunciabile a un periodo annuale di ferie retribuite non inferiore a quattro settimane (pari a 20 giorni lavorativi per chi opera su settimana corta, o 24 giorni su settimana lunga). La legge stabilisce che almeno due settimane debbano essere fruite consecutivamente nell’anno di maturazione su richiesta del lavoratore, mentre le restanti due settimane possono essere godute entro i 18 mesi successivi.',
      },
    ],
    relatedToolSlugs: ['calcolo-ore-lavorative', 'calcolo-giorni-tra-due-date', 'aggiungi-giorni-a-data'],
    relatedArticleSlugs: ['guida-giorni-lavorativi-italia', 'da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },

  // 11. CALCOLO ORE LAVORATIVE
  'calcolo-ore-lavorative': {
    slug: 'calcolo-ore-lavorative',
    h1: 'Calcolo Ore Lavorative e Straordinari: Foglio Ore con Pausa Pranzo e Compenso',
    introHeading: 'Traccia e calcola le ore lavorate, le pause e la retribuzione lorda maturata',
    introText:
      'Il calcolo puntuale delle ore lavorative è essenziale sia per i lavoratori dipendenti che desiderano verificare l’esattezza dei cartellini orari e dei cedolini paga, sia per i liberi professionisti e i freelance che fatturano i propri progetti su base oraria (time-tracking). Monitorare gli orari di ingresso, di uscita, le pause pranzo e gli straordinari consente di avere un controllo completo sul monte ore svolto e di prevenire contenziosi sul compenso dovuto. Questo calcolatore intuitivo traduce all’istante ore e minuti in valori decimali e calcola la retribuzione lorda spettante.',
    secondaryIntroText:
      'In Italia, l’orario di lavoro è disciplinato dal Decreto Legislativo n. 66 del 2003, in attuazione delle direttive comunitarie sull’organizzazione dell’orario di lavoro. La norma fissa l’orario normale settimanale a 40 ore, stabilisce l’obbligo di una pausa non retribuita di almeno 10 minuti qualora l’orario giornaliero superi le 6 ore consecutive e disciplina le maggiorazioni retributive obbligatorie per il lavoro straordinario, notturno e festivo. Il nostro calcolatore rispetta integralmente queste disposizioni.',
    formulaSection: {
      formulaTitle: 'Formule per la Conversione da Ore/Minuti a Valore Decimale e Compenso',
      formulaText: 'Ore Decimali = Ore Intere + (Minuti / 60)\nCompenso Lordo = (Ore Ordinarie × Tariffa Base) + (Ore Straordinario × Tariffa Base × (1 + Maggiorazione% / 100))',
      explanation:
        'Uno dei problemi più frequenti nel conteggio delle ore lavorative scaturisce dall’incompatibilità tra il sistema di numerazione sessagesimale del tempo (in cui un’ora conta 60 minuti) e il sistema decimale della moneta. Ad esempio, lavorare 7 ore e 30 minuti non equivale a moltiplicare per 7,30 ma per 7,50 (poiché 30 minuti rappresentano esattamente mezza ora, ossia 0,50). Il calcolatore esegue automaticamente la conversione sessagesimale-decimale su ciascun intervallo.',
      steps: [
        'Inserisci l’orario di inizio turno (ora e minuti di ingresso) e l’orario di fine turno.',
        'Indica la durata della pausa pranzo o delle pause intermedie non retribuite in minuti.',
        'Inserisci la tariffa oraria pattuita (in euro lordi per ora).',
        'Se hai svolto straordinari oltre la soglia giornaliera ordinaria, indica la percentuale di maggiorazione prevista dal tuo CCNL (es. 15%, 25% o 30%).',
        'Visualizza la scomposizione in ore ordinarie, ore supplementari e compenso lordo totale maturato.',
      ],
    },
    howToUse: {
      steps: [
        'Imposta l’orario di timbratura di entrata e di uscita per ciascun giorno lavorativo della settimana.',
        'Digita i minuti trascorsi in pausa pranzo per decurtarli automaticamente dal monte ore retribuibile.',
        'Specifica la tariffa oraria concordata nel contratto individuale di lavoro o nella lettera d’incarico professionale.',
        'Osserva il totale progressivo delle ore lavorate nella settimana visualizzato in formato ore:minuti e in formato decimale.',
        'Esporta o copia il resoconto completo del foglio ore settimanale per allegarlo alla tua nota spese o fattura.',
      ],
      tips: [
        'Regola rapida di conversione dei minuti in frazione decimale: 15 min = 0,25 h; 30 min = 0,50 h; 45 min = 0,75 h.',
        'Ai sensi dell’art. 8 del D.Lgs. 66/2003, la pausa per la consumazione del pasto non è considerata tempo di lavoro effettivo e non è soggetta a retribuzione oraria ordinaria.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Disciplina Giuridica dell’Orario di Lavoro e degli Straordinari (D.Lgs. 66/2003)',
        paragraphs: [
          'La regolamentazione dell’orario di lavoro in Italia mira a tutelare l’integrità psico-fisica del prestatore d’opera, ponendo limiti rigorosi alla durata massima delle prestazioni. L’orario normale settimanale è fissato in 40 ore, mentre l’orario massimo settimanale (comprensivo del lavoro straordinario) non può superare le 48 ore medie nell’arco di un periodo di riferimento di 4 mesi.',
          'Il lavoro straordinario è per legge contenuto ed eccezionale, non potendo superare il tetto massimo di 250 ore annuali pro capite, salvo diversa pattuizione più favorevole dei contratti collettivi. Inoltre, il lavoratore ha diritto irrinunciabile a 11 ore consecutive di riposo giornaliero ogni 24 ore e a un riposo settimanale di almeno 24 ore consecutive (di regola coincidente con la domenica).',
        ],
      },
      {
        heading: 'La Banca Ore e i Regimi di Flessibilità Multiperiodale nei Contratti Moderni',
        paragraphs: [
          'Nei principali settori industriali e artigianali (come il CCNL Metalmeccanici), la contrattazione collettiva ha istituito l’istituto della banca ore per gestire i picchi stagionali di produzione. Invece di remunerare immediatamente le ore straordinarie in busta paga con la sola maggiorazione liquida, le ore prestate in eccedenza vengono accantonate in un conto virtuale individuale del dipendente. Il lavoratore può successivamente attingere a questo serbatoio orario per fruire di riposi compensativi retribuiti nei periodi di minore carico lavorativo.',
          'La flessibilità multiperiodale consente inoltre alle imprese di variare l’orario settimanale fino a 44 o 48 ore in determinati mesi dell’anno, a condizione che nei mesi successivi l’orario scenda a 32 o 36 ore. Questa modulazione temporale garantisce che la media dell’orario contrattuale rimanga esattamente di 40 ore su base semestrale o annuale. La rendicontazione analitica delle ore svolte è indispensabile per verificare la correttezza del saldo della banca ore prima della scadenza contrattuale.',
        ],
      },
      {
        heading: 'Il Lavoro Agile (Smart Working) e il Diritto alla Disconnessione (Legge 81/2017)',
        paragraphs: [
          'L’introduzione del lavoro agile mediante la Legge n. 81 del 2017 ha profondamente trasformato il paradigma tradizionale del controllo orario basato sulla timbratura del cartellino in presenza. Lo smart working si caratterizza per l’assenza di vincoli precisi di orario e di luogo di lavoro, organizzandosi prevalentemente per obiettivi e fasi operative concordate. Tuttavia, la legge impone che la prestazione da remoto rispetti i limiti di durata massima dell’orario giornaliero e settimanale stabiliti dalla legge e dai CCNL.',
          'Elemento cardine della disciplina del lavoro agile è l’accordo individuale sulle fasce di reperibilità e sul diritto alla disconnessione tecnologica del dipendente. Nelle fasce di disconnessione, il lavoratore ha la facoltà e il diritto di spegnere i dispositivi aziendali (smartphone e computer) senza poter subire sanzioni disciplinari o conseguenze negative sulla retribuzione. Monitorare il tempo dedicato alle attività lavorative rimane fondamentale anche in modalità ibrida per prevenire fenomeni di burnout e tecnostress.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Giornaliero: Turno con Pausa Pranzo e Straordinario',
        scenario: 'Un impiegato entra alle 08:30 ed esce alle 18:00, con una pausa pranzo di 45 minuti. La giornata ordinaria prevista dal CCNL è di 8 ore, con una tariffa oraria di 14,00 € e una maggiorazione per straordinario del 25%.',
        solution: 'Tempo totale tra ingresso e uscita: 9 ore e 30 minuti. Sottraendo la pausa (45 min): tempo lavorato netto = 8 ore e 45 minuti (8,75 ore decimali). Di queste, 8,00 ore sono ordinarie (8 × 14 = 112,00 €) e 0,75 ore sono di straordinario a tariffa maggiorata (0,75 × 14 × 1,25 = 13,13 €). Compenso totale giornaliero = 125,13 € lordi.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Freelance: Fatturazione a Tempo di una Consulenza Digitale',
        profile: 'Consulente SEO e sviluppatore web freelance con tariffa oraria di 45,00 €/ora.',
        problem:
          'Il professionista ha stipulato un contratto di assistenza mensile a tempo per un cliente. Nella prima settimana registra: Lunedì 5h 45m, Martedì 6h 30m, Mercoledì 4h 15m, Giovedì 7h 00m, Venerdì 3h 30m. Deve quantificare le ore decimali esatte e redigere il preventivo di parcella.',
        calculationSteps: [
          'Somma dei minuti: 45 + 30 + 15 + 0 + 30 = 120 minuti = esattamente 2 ore intere.',
          'Somma delle ore: 5 + 6 + 4 + 7 + 3 = 25 ore intere.',
          'Monte ore settimanale totale: 25 + 2 = 27 ore e 00 minuti esatti (27,00 ore decimali).',
          'Calcolo compenso netto professionale: 27,00 ore × 45,00 €/ora = 1.215,00 €.',
          'Applicazione rivalsa previdenziale INPS Gestione Separata al 4%: 1.215,00 × 0,04 = 48,60 €.',
          'Totale imponibile fatturato dal freelance: 1.263,60 €.',
        ],
        result: 'Il freelance emette una fattura trasparente con l’allegato del foglio ore dettagliato per 1.263,60 € imponibili.',
        lesson:
          'La corretta conversione dei minuti in ore decimali scongiura contestazioni da parte del cliente e garantisce l’esatta remunerazione del tempo dedicato.',
      },
    ],
    tableData: {
      title: 'Tabella di Conversione Istantanea da Minuti a Frazione Decimale di Ora',
      headers: ['Minuti Sessagesimali', 'Frazione Decimale di Ora', 'Percentuale di Ora', 'Esempio con Tariffa 20 €/ora'],
      rows: [
        ['15 minuti', '0,250 h', '25,00% di ora', '5,00 €'],
        ['20 minuti', '0,333 h', '33,33% di ora', '6,67 €'],
        ['30 minuti', '0,500 h', '50,00% di ora', '10,00 €'],
        ['40 minuti', '0,667 h', '66,67% di ora', '13,33 €'],
        ['45 minuti', '0,750 h', '75,00% di ora', '15,00 €'],
        ['50 minuti', '0,833 h', '83,33% di ora', '16,67 €'],
        ['60 minuti', '1,000 h', '100,00% di ora', '20,00 €'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Moltiplicare direttamente i minuti per la tariffa oraria senza dividerli per 60 (es. 8h 30m moltiplicato come 8,30).',
        howToAvoid:
          '30 minuti corrispondono a mezza ora (0,50). Moltiplicare per 8,30 invece che per 8,50 sottrae indebitamente 12 minuti di retribuzione al lavoratore.',
      },
      {
        mistake: 'Non scomputare le pause pranzo superiori a 15 minuti dal monte ore retribuito.',
        howToAvoid:
          'Salvo accordi aziendali di miglior favore, la pausa pranzo non concorre alla formazione della retribuzione ordinaria.',
      },
    ],
    practicalApplications: [
      'Controllo della busta paga mensile per lavoratori dipendenti con registrazione degli straordinari effettuati.',
      'Rendicontazione delle ore lavorate (timesheet) per agenzie pubblicitarie, studi legali e società di consulenza.',
      'Fatturazione a tempo per liberi professionisti, traduttori, programmatori e tecnici manutentori.',
      'Gestione turni e pianificazione rotazioni orarie nei settori retail, ospedaliero e della ristorazione.',
    ],
    nlpEntities: [
      {
        name: 'D.Lgs. 8 aprile 2003, n. 66',
        type: 'Testo di Legge sul Lavoro',
        description: 'Decreto legislativo fondamentale che regola l’orario di lavoro, i riposi giornalieri e settimanali e il lavoro straordinario in Italia.',
      },
      {
        name: 'CCNL (Contratto Collettivo Nazionale di Lavoro)',
        type: 'Fonte di Diritto Sindacale',
        description: 'Accordo collettivo tra sindacati e datori di lavoro che stabilisce le tabelle retributive orarie e le maggiorazioni per straordinario.',
      },
    ],
    glossary: [
      {
        term: 'Lavoro Straordinario',
        definition: 'Prestazione lavorativa svolta oltre il normale orario settimanale di lavoro di 40 ore, compensata con maggiorazioni percentuali.',
      },
      {
        term: 'Ore Decimali',
        definition: 'Espressione dell’orario in base decimale ottenuta dividendo i minuti per 60, necessaria per la moltiplicazione con le tariffe monetarie.',
      },
      {
        term: 'Pausa Pranzo',
        definition: 'Intervallo non retribuito di sospensione della prestazione finalizzato al ristoro psico-fisico del lavoratore.',
      },
    ],
    limitations:
      'Il calcolatore esegue conteggi matematici sulla base degli orari inseriti. Le aliquote di maggiorazione per lavoro festivo, notturno e festivo-notturno dipendono dal CCNL di categoria.',
    faqs: [
      {
        question: 'Come si convertono 45 minuti in ore decimali per il calcolo del compenso?',
        answer:
          'Per convertire i minuti in ore decimali basta dividere il numero di minuti per 60. Dividendo 45 per 60 si ottiene esattamente 0,75. Di conseguenza, se un professionista ha lavorato 8 ore e 45 minuti con una tariffa di 20 euro all’ora, dovrà moltiplicare 8,75 per 20, ottenendo un compenso esatto di 175,00 euro.',
      },
      {
        question: 'Qual è il limite massimo legale di ore di straordinario in Italia?',
        answer:
          'In conformità con il Decreto Legislativo n. 66/2003, in assenza di disciplina specifica da parte del Contratto Collettivo Nazionale applicato, il limite massimo di lavoro straordinario è fissato a 250 ore annuali per ciascun lavoratore. L’orario settimanale complessivo (inclusi gli straordinari) non può comunque superare la media di 48 ore settimanali calcolata su un arco temporale di 4 mesi.',
      },
      {
        question: 'Qual è la maggiorazione minima per il lavoro straordinario?',
        answer:
          'La maggiorazione percentuale per il lavoro straordinario è definita dai singoli contratti collettivi nazionali di categoria. Solitamente oscilla tra il 15% e il 25% per lo straordinario diurno feriale, sale al 30%-40% per lo straordinario festivo o svolto durante il riposo settimanale, e può raggiungere il 50% per lo straordinario notturno svolto in giorni festivi.',
      },
      {
        question: 'La pausa pranzo è retribuita per legge?',
        answer:
          'No, l’articolo 8 del D.Lgs. 66/2003 stabilisce che qualora l’orario giornaliero ecceda il limite delle 6 ore consecutive, il lavoratore ha diritto a una pausa di recupero di almeno 10 minuti, le cui modalità sono fissate dai contratti collettivi. Questa pausa (e in particolare la pausa pranzo) non concorre al computo dell’orario di lavoro effettivo e non è retribuita, a meno che non intervengano specifici accordi aziendali di miglior favore.',
      },
      {
        question: 'Cosa si intende per lavoro supplementare rispetto allo straordinario?',
        answer:
          'Il lavoro supplementare è la prestazione lavorativa svolta oltre l’orario concordato ma entro il limite del tempo pieno normale di 40 ore, ed è un istituto riservato esclusivamente ai contratti di lavoro a tempo parziale (part-time). Il lavoro straordinario vero e proprio riguarda invece le prestazioni eseguite oltre le 40 ore settimanali del tempo pieno.',
      },
      {
        question: 'Come si calcola la retribuzione delle ore notturne in Italia?',
        answer:
          'Ai sensi dell’articolo 1 del D.Lgs. 66/2003, è considerato lavoro notturno il periodo di almeno sette ore consecutive comprendenti l’intervallo tra la mezzanotte e le cinque del mattino. Le ore prestate in fascia notturna danno diritto a una maggiorazione retributiva obbligatoria determinata dal CCNL, solitamente variabile tra il 15% e il 35% per il notturno ordinario, elevata fino al 50% per il notturno festivo. Il datore di lavoro è inoltre obbligato a sottoporre i lavoratori notturni a visite mediche preventive e periodiche di idoneità.',
      },
      {
        question: 'Qual è la tolleranza per i ritardi di timbratura all’ingresso aziendale?',
        answer:
          'La maggior parte dei regolamenti aziendali e dei sistemi di rilevazione presenze prevede una fascia di tolleranza all’ingresso compresa tra i 5 e i 15 minuti, che il dipendente è tenuto a recuperare al termine del turno o mediante decurtazione dai permessi ROL. Superata la soglia di tolleranza prefissata, il ritardo viene registrato a sistema come frazione oraria non retribuita e può costituire infrazione disciplinare in caso di recidiva non giustificata.',
      },
      {
        question: 'Come convertire le ore lavorate in busta paga da minuti a centesimi?',
        answer:
          'Gli uffici paghe e i software di gestione del personale convertono i minuti sessagesimali in centesimi d’ora dividendo i minuti per 60 e moltiplicando per 100. Ad esempio, 36 minuti corrispondono a 60 centesimi (36 / 60 = 0,60 h), mentre 15 minuti equivalgono a 25 centesimi (0,25 h). Nei cedolini paga l’orario viene solitamente esposto in questa notazione centesimale per facilitare il prodotto diretto con la paga oraria base.',
      },
    ],
    relatedToolSlugs: ['calcolo-giorni-lavorativi', 'calcolo-stipendio-netto'],
    relatedArticleSlugs: ['da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },

  // 12. CALCOLO SETTIMANE TRA DUE DATE
  'calcolo-settimane-tra-due-date': {
    slug: 'calcolo-settimane-tra-due-date',
    h1: 'Calcolo Settimane tra Due Date: Differenza Precisa, Weekend e Gravidanza',
    introHeading: 'Calcola il numero esatto di settimane e giorni tra due date con facilità',
    introText:
      'Il calcolo del numero di settimane intercorrenti tra due date è uno strumento prezioso per la pianificazione di progetti a medio termine, la programmazione di corsi di formazione, il monitoraggio delle settimane di gravidanza e data presunta del parto (DPP) e la gestione di abbonamenti o affitti transitori. Conoscere il tempo non solo in giorni ma in cicli settimanali di sette giorni consente di allineare calendari aziendali, sprint di sviluppo agile e traguardi biologici. Questo calcolatore esegue il conteggio istantaneo indicando settimane piene e giorni rimanenti.',
    secondaryIntroText:
      'In ostetricia e ginecologia, l’età gestazionale della gravidanza viene internazionalmente conteggiata in settimane a partire dal primo giorno dell’ultima mestruazione (regola di Naegele), poiché il ciclo mensile di 28 giorni si suddivide perfettamente in 4 settimane esatte. Anche nella metodologia di project management Agile Scrum, le attività vengono calendarizzate in "sprint" settimanali o bisettimanali. Il nostro calcolatore permette di calcolare entrambe le casistiche con la massima chiarezza numerica.',
    formulaSection: {
      formulaTitle: 'Formulazione Matematica della Conversione in Settimane',
      formulaText: 'Settimane Piene = Math.floor(Giorni Totali / 7)\nGiorni Residui = Giorni Totali mod 7',
      explanation:
        'L’algoritmo calcola innanzitutto il numero complessivo di giorni solari intercorsi tra la data di partenza e la data finale prescelta. Esegue poi la divisione intera per 7 per identificare il numero esatto di settimane complete (ciascuna composta da 7 giorni continuativi). Il resto della divisione modulo 7 esprime i giorni supplementari che non completano l’ultima settimana, fornendo il classico formato "X settimane e Y giorni".',
      steps: [
        'Imposta la data iniziale del periodo.',
        'Imposta la data finale di termine dell’intervallo temporale.',
        'Visualizza le settimane complete e i giorni residui calcolati.',
        'Verifica il numero complessivo di weekend (sabati e domeniche) inclusi nell’intervallo.',
      ],
    },
    howToUse: {
      steps: [
        'Seleziona la data di inizio tramite il menu a calendario.',
        'Seleziona la data di fine periodo.',
        'Attiva la modalità "Calcolo Settimane di Gravidanza" se desideri calcolare l’epoca gestazionale o la data presunta del parto.',
        'Osserva il risultato scomposto in settimane piene, giorni supplementari e frazione decimale complessiva.',
        'Copia i dati calcolati per il tuo piano di lavoro o cartella clinica personale.',
      ],
      tips: [
        'Una gravidanza fisiologica a termine dura esattamente 40 settimane (pari a 280 giorni dal primo giorno dell’ultima mestruazione).',
        'Un trimestre solare canonico conta mediamente 13 settimane complete.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Il Calcolo delle Settimane di Gravidanza e la Regola di Naegele',
        paragraphs: [
          'Nel monitoraggio clinico della gravidanza, la determinazione dell’epoca gestazionale in settimane compiute e giorni (espressa nella notazione clinica standard come "24+3", ovvero 24 settimane e 3 giorni) costituisce la metrica universale adottata dai medici ginecologi e dalle ostetriche. Questo conteggio scatta convenzionalmente dal primo giorno dell’ultimo ciclo mestruale (anamnesi mestruale) e non dal presunto giorno del concepimento, poiché la data dell’ultima mestruazione è un dato oggettivamente certo per la donna.',
          'La celebre Regola di Naegele fissa la Data Presunta del Parto (DPP) a 40 settimane esatte (280 giorni) dall’ultima mestruazione, aggiungendo 7 giorni alla data del primo giorno dell’ultimo ciclo e sottraendo 3 mesi (o aggiungendo 9 mesi solari). Il nostro calcolatore applica rigorosamente questa formula ostetrica, consentendo alle future madri di conoscere l’esatta settimana gestazionale e il trimestre di gravidanza in corso.',
        ],
      },
      {
        heading: 'La Numerazione delle Settimane ISO 8601 nei Sistemi Informatici Aziendali',
        paragraphs: [
          'Nell’elaborazione dati, nella logistica internazionale e nei software ERP (come SAP, Microsoft Dynamics o Oracle), il conteggio del tempo si basa sulla norma tecnica internazionale ISO 8601. Questo standard definisce la settimana come un ciclo di sette giorni con inizio inderogabile il lunedì. La prima settimana dell’anno solare (chiamata W01) è formalmente definita come la settimana che contiene il primo giovedì dell’anno nuovo, ovvero la settimana che include almeno quattro giorni nel mese di gennaio.',
          'Questa rigida convenzione matematica comporta che un anno solare possa contenere 52 oppure 53 settimane ISO complete a seconda del giorno della settimana in cui cade il Capodanno e della presenza di anni bisestili. Nelle grandi catene distributive della Grande Distribuzione Organizzata (GDO), gli ordini di rifornimento e i target di vendita settimanali vengono pianificati esclusivamente sulla numerazione progressiva ISO. Conoscere le settimane intercorrenti tra due date evita disallineamenti di magazzino e sovrapposizioni logistiche.',
        ],
      },
      {
        heading: 'La Periodizzazione dell’Allenamento Sportivo in Microcicli Settimanali',
        paragraphs: [
          'Nelle scienze motorie e nella preparazione atletica professionistica (ciclismo, atletica leggera, calcio e sport da combattimento), la programmazione del carico di lavoro si fonda sulla teoria della periodizzazione formulata da Tudor Bompa. Il tempo che separa l’inizio della preparazione dall’appuntamento agonistico principale viene suddiviso gerarchicamente in macrocicli, mesocicli (durata di 3-6 settimane) e microcicli settimanali di sette giorni. Il microciclo settimanale costituisce l’unità fondamentale per bilanciare stimolo allenante e recupero fisiologico.',
          'Un piano di allenamento tipico alterna tre settimane di carico crescente (overreaching funzionale) a una settimana di scarico rigenerativo attivo (tapering), in modo da favorire la supercompensazione muscolare e prevenire infortuni da sovraccarico funzionale. Calcolare il numero esatto di settimane disponibili prima di una maratona o di una gara ciclistica consente al preparatore atletico di distribuire i volumi chilometrici con assoluta precisione scientifica.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Epoca Gestazionale Gravidanza',
        scenario: 'Una donna incinta ha avuto il primo giorno dell’ultima mestruazione il 10 gennaio 2026. La visita ecografica di controllo viene effettuata il 25 aprile 2026.',
        solution: 'I giorni trascorsi tra il 10 gennaio e il 25 aprile sono 105 giorni solari. Dividendo per 7: 105 / 7 = 15 settimane esatte e 0 giorni (notazione ostetrica: 15+0). La donna si trova all’inizio del secondo trimestre.',
      },
      {
        title: 'Pianificazione di un Corso Universitario Semestrale di 14 Settimane',
        scenario: 'Un docente universitario deve strutturare il programma delle lezioni tra l’inizio delle lezioni (1° marzo 2026) e la fine dei corsi (7 giugno 2026).',
        solution: 'I giorni complessivi dell’intervallo sono 98 giorni. Dividendo per 7: 98 / 7 = 14 settimane piene esatte. Il docente può programmare esattamente 14 moduli didattici settimanali da 4 ore ciascuno, per un totale di 56 ore accademiche.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Project Management: Pianificazione Sprint Scrum di 2 Settimane',
        profile: 'Scrum Master di un team di sviluppo software per mobile application.',
        problem:
          'Il progetto ha data di avvio il 1° settembre 2026 e data di rilascio improrogabile della versione beta il 24 novembre 2026. Il team opera con sprint di sviluppo rigorosamente bisettimanali (durata 2 settimane ciascuno). Si deve quantificare quanti sprint completi possano essere pianificati.',
        calculationSteps: [
          'Data inizio: 1° settembre 2026; Data fine: 24 novembre 2026.',
          'Giorni solari intercorsi: 30 (settembre) + 31 (ottobre) + 23 (novembre) = 84 giorni complessivi.',
          'Calcolo settimane totali: 84 / 7 = 12 settimane esatte e 0 giorni residui.',
          'Calcolo sprint bisettimanali (sprint da 2 settimane): 12 / 2 = 6 sprint completi disponibili.',
        ],
        result: 'Il team può programmare esattamente 6 sprint bisettimanali completi senza giorni morti o interruzioni anomale di calendario.',
        lesson:
          'La cadenza bisettimanale di 14 giorni consente una perfetta modulazione ciclica dei rilasci senza frazioni di settimana.',
      },
      {
        title: 'Studio di Caso Previdenziale: Congedo di Maternità Obbligatorio INPS (5 Mesi / 21 Settimane)',
        profile: 'Lavoratrice dipendente privata in stato di gravidanza.',
        problem:
          'La lavoratrice ha una Data Presunta del Parto (DPP) certificata per il 15 ottobre 2026. Intende usufruire del congedo di maternità obbligatorio nella formula classica "2 mesi prima del parto e 3 mesi dopo il parto", calcolando le settimane esatte di astensione tutelata.',
        calculationSteps: [
          'Data Presunta del Parto: 15 ottobre 2026.',
          'Inizio congedo obbligatorio ante-partum (2 mesi esatti prima): 15 agosto 2026.',
          'Fine congedo obbligatorio post-partum (3 mesi esatti dopo la nascita presunta): 15 gennaio 2027.',
          'Calcolo settimane solari totali coperte da indennità INPS all’80%: tra il 15 agosto e il 15 gennaio intercorrono 153 giorni solari.',
          'Scomposizione in settimane: 153 / 7 = 21 settimane piene e 6 giorni di astensione tutelata retribuita.',
        ],
        result: 'La lavoratrice e l’ufficio risorse umane pianificano con precisione le 22 settimane complessive di assenza retribuita con indennità economica a carico dell’INPS.',
        lesson:
          'La quantificazione in settimane dei periodi di astensione obbligatoria agevola la sostituzione temporanea di maternità in conformità al D.Lgs. 151/2001.',
      },
    ],
    tableData: {
      title: 'Corrispondenza tra Mesi, Settimane e Trimestri di Gravidanza',
      headers: ['Epoca Gestazionale', 'Settimane di Gravidanza', 'Trimestre Clinico', 'Esami Tipici SSN'],
      rows: [
        ['1° Mese', 'Da 0+0 a 4+3 settimane', 'Primo Trimestre', 'Test di gravidanza e dosaggio Beta HCG'],
        ['2° Mese', 'Da 4+4 a 8+6 settimane', 'Primo Trimestre', 'Prima ecografia ostetrica di datazione'],
        ['3° Mese', 'Da 9+0 a 13+1 settimane', 'Primo Trimestre', 'Bi-Test e translucenza nucale / NIPT'],
        ['4° Mese', 'Da 13+2 a 17+4 settimane', 'Secondo Trimestre', 'Esami ematochimici secondo trimestre'],
        ['5° Mese', 'Da 17+5 a 21+6 settimane', 'Secondo Trimestre', 'Ecografia morfologica strutturale'],
        ['6° Mese', 'Da 22+0 a 26+2 settimane', 'Secondo Trimestre', 'Curva da carico di glucosio (OGTT 75g)'],
        ['7° Mese', 'Da 26+3 a 30+4 settimane', 'Terzo Trimestre', 'Ecografia di accrescimento fetale'],
        ['8° Mese', 'Da 30+5 a 35+0 settimane', 'Terzo Trimestre', 'Tampone vagino-rettale per Streptococco B'],
        ['9° Mese', 'Da 35+1 a 40+0 settimane', 'Terzo Trimestre', 'Monitoraggi cardiotocografici (CTG) e parto'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Considerare un mese come composto da esattamente 4 settimane.',
        howToAvoid:
          'Solo febbraio dura 4 settimane esatte (28 giorni). Tutti gli altri mesi contano 4 settimane più 2 o 3 giorni supplementari.',
      },
    ],
    practicalApplications: [
      'Monitoraggio ostetrico delle settimane di gravidanza e calcolo della Data Presunta del Parto (DPP).',
      'Pianificazione di progetti agili (Agile Scrum, Kanban) basati su iterazioni e sprint bisettimanali.',
      'Programmazione di percorsi di fitness, cicli di allenamento (microcicli e mesocicli) e diete stagionali.',
      'Gestione di contratti di locazione transitoria per studenti universitari e lavoratori fuori sede.',
    ],
    nlpEntities: [
      {
        name: 'Regola di Naegele',
        type: 'Formula Clinica Ostetrica',
        description: 'Metodo standard utilizzato per determinare la data presunta del parto aggiungendo 280 giorni all’ultima mestruazione.',
      },
      {
        name: 'Epoca Gestazionale',
        type: 'Parametro Medico',
        description: 'Misura quantitativa della durata della gravidanza espressa in settimane compiute e giorni.',
      },
    ],
    glossary: [
      {
        term: 'Settimana di Gravidanza',
        definition: 'Ciclo di 7 giorni utilizzato per scandire lo sviluppo embrionale e fetale dal concepimento al parto.',
      },
      {
        term: 'Sprint Agile',
        definition: 'Periodo di tempo circoscritto (tipicamente di 2 settimane) entro cui un team di sviluppo completa un set di funzionalità.',
      },
    ],
    limitations:
      'Il calcolatore esegue conteggi cronologici di calendario. Le date presunte del parto sono stime statistiche indicative che devono essere confermate dal medico specialista.',
    faqs: [
      {
        question: 'Come si calcola la differenza in settimane tra due date?',
        answer:
          'Il calcolo viene effettuato determinando prima il numero complessivo di giorni solari compresi tra la data di inizio e la data di fine. Successivamente si divide il numero totale di giorni per 7. Il quoziente intero rappresenta le settimane piene trascorse, mentre il resto della divisione esprime i giorni residui che non completano un’ulteriore settimana.',
      },
      {
        question: 'Come si calcolano le settimane di gravidanza partendo dall’ultima mestruazione?',
        answer:
          'Le settimane di gravidanza si calcolano contando i giorni trascorsi dal primo giorno dell’ultimo ciclo mestruale e dividendoli per 7. Il risultato viene indicato nella notazione internazionale "Settimane + Giorni" (ad esempio 12+4 indica 12 settimane complete più 4 giorni). La data presunta del parto corrisponde esattamente al compimento della 40ª settimana gestazionale (280 giorni).',
      },
      {
        question: 'Perché la gravidanza dura 40 settimane e non 9 mesi esatti?',
        answer:
          'I 9 mesi del calendario solare corrispondono a circa 273-275 giorni, mentre le 40 settimane di gravidanza corrispondono a 280 giorni. Questa differenza nasce dal fatto che il conteggio ostetrico include convenzionalmente le due settimane precedenti l’ovulazione e il concepimento effettivo (partendo dal primo giorno del ciclo mestruale), coprendo così circa 9 mesi solari più una settimana di margine.',
      },
      {
        question: 'Cos’è una settimana ISO 8601 e come viene numerata?',
        answer:
          'Secondo lo standard internazionale ISO 8601, ogni settimana inizia di lunedì e si conclude di domenica. Le settimane dell’anno sono numerate da 1 a 52 o 53. La settimana numero 1 dell’anno solare è definita convenzionalmente come quella che contiene il primo giovedì dell’anno nuovo, garantendo che almeno 4 giorni ricadano nel mese di gennaio.',
      },
      {
        question: 'Come convertire una frazione decimale di settimane in giorni esatti?',
        answer:
          'Per trasformare una frazione decimale di settimane in giorni interi basta moltiplicare la sola parte decimale per 7. Ad esempio, se il calcolatore indica 8,43 settimane, la parte intera corrisponde a 8 settimane complete. Moltiplicando 0,43 per 7 si ottiene circa 3 giorni solari (0,43 × 7 = 3,01), corrispondenti a un intervallo esatto di 8 settimane e 3 giorni.',
      },
      {
        question: 'Come si calcola la ridatazione ecografica ostetrica se il ciclo è irregolare?',
        answer:
          'Qualora la donna abbia un ciclo mestruale irregolare o non ricordi con certezza la data dell’ultima mestruazione, il ginecologo esegue una ridatazione ecografica durante il primo trimestre. La stima dell’età gestazionale si basa sulla misurazione millimetrica della lunghezza vertice-sacro (CRL) dell’embrione. Se la discrepanza tra l’età ecografica e l’età anagrafica supera i 7 giorni, la data presunta del parto viene ufficialmente corretta.',
      },
      {
        question: 'Quante settimane lavorative ci sono in un anno al netto delle ferie?',
        answer:
          'Un anno solare è composto da 52 settimane e 1 o 2 giorni. Sottraendo le 4 settimane di ferie minime obbligatorie garantite dalla legge e circa 2 settimane equivalenti di festività infrasettimanali e permessi ROL, un lavoratore a tempo pieno in Italia presta servizio effettivo per circa 46-47 settimane all’anno. Questo valore è utilizzato dai controller aziendali per calcolare il costo orario reale della manodopera.',
      },
      {
        question: 'Perché i contratti di locazione transitoria per studenti sono spesso stipulati a settimane?',
        answer:
          'I contratti di locazione per studenti universitari fuori sede o per master di alta formazione coprono sovente durate modulari parametrate sui calendari accademici o sui trimestri di lezioni. Suddividere l’impegno contrattuale in settimane garantisce trasparenza sul canone locativo effettivo per periodi non coincidenti con i mesi solari interi. La quantificazione per settimane previene arrotondamenti arbitrari al momento del rilascio dell’immobile.',
      },
    ],
    relatedToolSlugs: ['calcolo-giorni-tra-due-date', 'calcolo-eta'],
    relatedArticleSlugs: ['guida-giorni-lavorativi-italia'],
  },
};
