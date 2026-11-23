import { ToolLandingContent } from './tool-content-types';

export const ITALY_TOOL_CONTENTS: Record<string, ToolLandingContent> = {
  // 25. CODICE FISCALE
  'calcolo-codice-fiscale': {
    slug: 'calcolo-codice-fiscale',
    h1: 'Calcolo Codice Fiscale Online: Generatore Ufficiale e Carattere di Controllo CIN',
    introHeading: 'Calcola, genera e verifica il codice fiscale alfanumerico secondo l’algoritmo dell’Agenzia delle Entrate',
    introText:
      'Il codice fiscale è il codice identificativo alfanumerico univoco di 16 caratteri attribuito a ogni cittadino italiano e straniero per determinare in modo certo la sua posizione fiscale, previdenziale e sanitaria nei confronti dello Stato. Dalla stipula di un contratto di lavoro all’apertura di un conto corrente, dall’iscrizione all’università alla richiesta della tessera sanitaria, il codice fiscale è una chiave d’accesso indispensabile. Questo generatore online gratuito calcola istantaneamente il codice fiscale esatto applicando l’algoritmo ministeriale ufficiale.',
    secondaryIntroText:
      'Istituito dal D.P.R. 29 settembre 1973, n. 605, il codice fiscale sintetizza i dati anagrafici fondamentali: cognome, nome, anno, mese e giorno di nascita, genere e comune (o stato estero) di nascita mediante il codice catastale Belfiore. Il sedicesimo carattere, denominato CIN (Control Internal Number), è un carattere di controllo matematico calcolato con tabelle di parità su valori pari e dispari. Il nostro calcolatore integra il database storico dei comuni italiani e consente anche il calcolo inverso per estrarre la data di nascita e il comune di origine.',
    formulaSection: {
      formulaTitle: 'Algoritmo Ministeriale Ufficiale per la Composizione dei 16 Caratteri',
      formulaText: 'Cognome (3 cons.) + Nome (1ª, 3ª, 4ª cons.) + Anno (ultime 2 cifre) + Mese (lettera A-T) + Giorno (+40 per donne) + Codice Catastale (4 car.) + CIN',
      explanation:
        'L’algoritmo di codifica segue regole algebriche rigidamente codificate dal Decreto Ministeriale del 23 dicembre 1976. Per il cognome si prelevano le prime 3 consonanti (se insufficienti si integrano con le vocali). Per il nome si prelevano la 1ª, la 3ª e la 4ª consonante qualora il nome contenga almeno quattro consonanti. Il mese viene mappato secondo una tabella a 12 lettere (A=Gen, B=Feb, C=Mar, D=Apr, E=Mag, H=Giu, L=Lug, M=Ago, P=Set, R=Ott, S=Nov, T=Dic). Per le donne al giorno di nascita viene sommato il numero fisso 40.',
      steps: [
        'Estrai 3 lettere dal cognome secondo la regola delle consonanti e vocali.',
        'Estrai 3 lettere dal nome applicando la regola speciale (salto della seconda consonante se ve ne sono almeno 4).',
        'Converti la data di nascita: ultime 2 cifre dell’anno, lettera del mese e giorno (aggiungendo 40 per le donne).',
        'Assegna il codice catastale a 4 caratteri del comune di nascita (es. H501 per Roma, F205 per Milano).',
        'Calcola il sedicesimo carattere CIN sommando i valori ponderati dei caratteri pari e dispari secondo le tabelle ministeriali e calcolando il resto della divisione per 26.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci il tuo nome e cognome completo come riportato all’anagrafe (rispettando eventuali doppi nomi).',
        'Seleziona il sesso biologico (Maschile o Femminile) per la corretta attribuzione del giorno.',
        'Imposta la data di nascita completa nel calendario.',
        'Digita il comune di nascita (o seleziona lo Stato estero di nascita per i nati fuori dall’Italia).',
        'Visualizza all’istante il codice fiscale generato e il codice a barre per la verifica visiva.',
      ],
      tips: [
        'Se il tuo comune di nascita è stato soppresso o fuso negli ultimi anni, per il codice fiscale fa sempre fede il codice catastale del comune esistente alla data esatta di nascita.',
        'Se due o più persone hanno dati anagrafici identici che generano lo stesso codice, l’Agenzia delle Entrate provvede d’ufficio alla sostituzione di alcune cifre con lettere (omocodia).',
      ],
    },
    deepDiveSections: [
      {
        heading: 'L’Algoritmo del Carattere di Controllo CIN (Control Internal Number)',
        paragraphs: [
          'Il sedicesimo e ultimo carattere del codice fiscale ha una funzione cruciale di ridondanza matematica: serve a verificare l’assoluta autenticità e l’assenza di errori di battitura nella stringa dei quindici caratteri che lo precedono. Per calcolarlo, i caratteri che occupano una posizione dispari (il 1°, il 3°, il 5°, ecc.) vengono convertiti in valori numerici secondo una speciale tabella non sequenziale in cui ogni lettera assume un peso specifico (ad esempio la A vale 1, la B vale 0, la C vale 5).',
          'I caratteri che occupano le posizioni pari (il 2°, il 4°, il 6°, ecc.) vengono invece convertiti secondo una progressione lineare standard in cui i numeri mantengono il loro valore e le lettere corrispondono alla loro posizione nell’alfabeto da 0 a 25. Tutti i valori così ottenuti vengono sommati in un totale cumulativo, che viene poi diviso per 26. Il resto di questa divisione per 26 corrisponde biunivocamente alla lettera dell’alfabeto che costituisce il CIN finale (0=A, 1=B, 2=C, fino a 25=Z).',
        ],
      },
      {
        heading: 'Il Fenomeno delle Omocodie e la Riserva Istituzionale dell’Agenzia delle Entrate',
        paragraphs: [
          'Qualora due soggetti distinti presentino lo stesso cognome, lo stesso nome, siano dello stesso sesso e siano nati nello stesso giorno e nello stesso comune, l’algoritmo standard genererebbe un codice fiscale rigorosamente identico. Per risolvere questa collisione alfanumerica, denominata "omocodia", l’art. 2 del D.M. 23 dicembre 1976 stabilisce che l’Agenzia delle Entrate provveda a sostituire progressivamente una o più cifre numeriche (a partire da destra) con corrispondenti lettere alfabetiche secondo una tabella codificata (ad esempio 0=L, 1=M, 2=N, 3=P, ecc.).',
          'È fondamentale sottolineare che nessun calcolatore online o software privato può prevedere o certificare l’attribuzione di un codice omocodico. Soltanto il Ministero dell’Economia e delle Finanze tramite l’Anagrafe Tributaria dell’Agenzia delle Entrate ha la titolarità giuridica esclusiva per rilasciare e certificare il codice fiscale legalmente valido. I calcolatori telematici come il nostro forniscono il codice calcolato sulla base dei parametri anagrafici standard conformi alla norma primaria.',
        ],
      },
      {
        heading: 'La Codifica dei Cittadini Stranieri e dei Nati all’Estero (Codice Z)',
        paragraphs: [
          'Per i cittadini nati al di fuori dei confini della Repubblica Italiana (siano essi cittadini stranieri immigrati o cittadini italiani nati all’estero e iscritti all’AIRE), l’algoritmo ministeriale non associa il codice catastale di un comune, bensì uno speciale codice catastale estero. Tutti i codici catastali assegnati agli Stati esteri iniziano convenzionalmente con la lettera identificativa maiuscola "Z", seguita da un numero progressivo di tre cifre stabilito dalla tabella Belfiore dell’Agenzia delle Entrate.',
          'Ad esempio, per un soggetto nato in Francia il codice attribuito è Z110, per la Germania Z112, per il Regno Unito Z114, per gli Stati Uniti d’America Z404 e per la Romania Z129. È fondamentale ricordare che in caso di mutamenti geopolitici (come la dissoluzione della Jugoslavia o dell’Unione Sovietica), il codice Belfiore valido per il codice fiscale è quello dello Stato estero sovrano esistente al momento esatto della nascita del cittadino.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Completo per Mario Rossi, nato a Roma il 15/03/1980',
        scenario: 'Generazione guidata del codice fiscale per un cittadino maschio.',
        solution: 'Cognome ROSSI: prime 3 consonanti = RSS. Nome MARIO: consonanti M, R (ne ha solo 2), si aggiunge la prima vocale A = MRA. Anno 1980 = 80. Mese Marzo = C. Giorno 15 = 15. Roma (codice catastale) = H501. Stringa parziale: RSSMRA80C15H501. Applicando l’algoritmo del carattere CIN sui pesi pari e dispari si ottiene la lettera finale P. Codice Fiscale = RSSMRA80C15H501P.',
      },
      {
        title: 'Calcolo per Cittadina Nata all’Estero (Parigi, Francia)',
        scenario: 'Generazione del codice fiscale per Giulia Bianchi, nata a Parigi (Francia) il 22/07/1995.',
        solution: 'Cognome BIANCHI = BNC. Nome GIULIA = GLI (consonanti G, L e prima vocale I). Anno 1995 = 95. Mese Luglio = L. Giorno 22 (+40 per donna) = 62. Codice Belfiore Francia = Z110. Stringa parziale: BNCGLI95L62Z110. Calcolo del carattere di controllo CIN: lettera finale J. Codice Fiscale = BNCGLI95L62Z110J.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Anagrafico: Calcolo Inverso per Estrarre i Dati da un Codice Fiscale',
        profile: 'Ufficio del personale di un’azienda in fase di assunzione di un nuovo dipendente.',
        problem:
          'Il candidato presenta il codice fiscale BNCG го... e il responsabile delle risorse umane deve risalire con certezza alla data di nascita, al genere e alla provincia di nascita per la compilazione della comunicazione obbligatoria Unilav al Ministero del Lavoro.',
        calculationSteps: [
          'Analisi caratteri 7 e 8 (Anno): indicano l’anno di nascita del secolo (es. "94" = 1994).',
          'Analisi carattere 9 (Mese): la lettera "E" corrisponde al mese di Maggio secondo la tabella ministeriale.',
          'Analisi caratteri 10 e 11 (Giorno e Sesso): se la cifra è maggiore di 40 (es. "58"), il soggetto è di sesso femminile e il giorno di nascita reale è 58 - 40 = 18. Se è inferiore a 40 (es. "18"), il soggetto è maschio e il giorno è 18.',
          'Analisi caratteri 12-15 (Codice Belfiore): "F205" corrisponde al Comune di Milano (Provincia di Milano).',
          'Esito decodificato: Donna, nata il 18 maggio 1994 a Milano.',
        ],
        result: 'I dati anagrafici estratti coincidono perfettamente con i documenti presentati, consentendo la tempestiva trasmissione del modello Unilav.',
        lesson:
          'Il codice fiscale è un archivio compatto di metadati anagrafici pubblici, decodificabile con assoluta certezza logica.',
      },
      {
        title: 'Studio di Caso Tributario: Risoluzione Omocodia presso l’Agenzia delle Entrate',
        profile: 'Cittadino residente a Napoli che riscontra il blocco dell’emissione della tessera sanitaria.',
        problem:
          'Il cittadino condivide identiche generalità (nome, cognome, data e comune di nascita) con un altro residente partenopeo. All’atto della registrazione del contratto di locazione, il portale telematico segnala "Codice Fiscale Duplicato". Occorre regolarizzare la posizione fiscale per ottenere il codice omocodico ufficiale.',
        calculationSteps: [
          'Accesso all’Ufficio Territoriale dell’Agenzia delle Entrate con documento di riconoscimento in corso di validità.',
          'Verifica da parte dei funzionari della duplicazione anagrafica nell’Anagrafe Tributaria centrale.',
          'Attribuzione del nuovo codice fiscale omocodico con sostituzione della penultima cifra (es. il numero 4 viene sostituito dalla lettera R).',
          'Rilascio del certificato cartaceo ufficiale di attribuzione del codice fiscale e contestuale aggiornamento del sistema tessera sanitaria.',
        ],
        result: 'Il contribuente riceve la nuova tessera sanitaria con il codice omocodico validato ed effettua regolarmente la registrazione del contratto di locazione.',
        lesson:
          'La gestione delle omocodie è una prerogativa esclusiva statale che richiede la formalizzazione presso l’amministrazione finanziaria.',
      },
    ],
    tableData: {
      title: 'Tabella Ministeriale per la Conversione dei Mesi nel Codice Fiscale',
      headers: ['Mese del Calendario', 'Lettera Codice Fiscale', 'Mese del Calendario', 'Lettera Codice Fiscale'],
      rows: [
        ['Gennaio', 'A', 'Luglio', 'L'],
        ['Febbraio', 'B', 'Agosto', 'M'],
        ['Marzo', 'C', 'Settembre', 'P'],
        ['Aprile', 'D', 'Ottobre', 'R'],
        ['Maggio', 'E', 'Novembre', 'S'],
        ['Giugno', 'H', 'Dicembre', 'T'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Prendere le prime tre consonanti del nome quando il nome contiene 4 o più consonanti.',
        howToAvoid:
          'Per i nomi con 4 o più consonanti (es. FRANCESCO, consonanti F-R-N-C-S-C), la regola ufficiale prescrive di prendere la 1ª, la 3ª e la 4ª consonante (quindi F-N-C e non F-R-N).',
      },
      {
        mistake: 'Non sommare 40 al giorno di nascita per le persone di sesso femminile.',
        howToAvoid:
          'Per le donne la normativa fiscale impone di sommare 40 al giorno di nascita (es. nata il 5 = "45", nata il 28 = "68").',
      },
    ],
    practicalApplications: [
      'Compilazione di contratti di lavoro, modelli F24 e dichiarazioni tributarie (730 e Redditi PF).',
      'Accesso ai servizi sanitari regionali e rilascio della Tessera Sanitaria (TEAM).',
      'Apertura di conti correnti bancari, mutui, carte di credito e polizze assicurative.',
      'Attivazione dell’identità digitale SPID (Sistema Pubblico di Identità Digitale) e Carta d’Identità Elettronica (CIE).',
    ],
    nlpEntities: [
      {
        name: 'Agenzia delle Entrate',
        type: 'Amministrazione Fiscale dello Stato',
        description: 'Ente pubblico che gestisce l’Anagrafe Tributaria e il rilascio esclusivo e certificato del codice fiscale in Italia.',
      },
      {
        name: 'D.P.R. 29 settembre 1973, n. 605',
        type: 'Decreto del Presidente della Repubblica',
        description: 'Provvedimento normativo che ha istituito l’anagrafe tributaria e il codice fiscale dei contribuenti in Italia.',
      },
      {
        name: 'Codice Belfiore (Codice Catastale)',
        type: 'Codifica Amministrativa Territoriale',
        description: 'Codice di 4 caratteri (una lettera seguita da tre cifre) assegnato a ogni comune italiano e stato estero.',
      },
    ],
    glossary: [
      {
        term: 'Carattere di Controllo CIN',
        definition: 'La sedicesima lettera del codice fiscale, calcolata con un algoritmo sui 15 caratteri precedenti per verificarne l’integrità.',
      },
      {
        term: 'Omocodia',
        definition: 'La coincidenza accidentale del codice fiscale tra due soggetti aventi identiche risultanze anagrafiche, risolta dall’Agenzia delle Entrate.',
      },
      {
        term: 'Tessera Sanitaria (TS-CNS)',
        definition: 'Tessera personale plastificata con microchip che riporta il codice fiscale del cittadino e funge da Carta Nazionale dei Servizi.',
      },
    ],
    limitations:
      'Il codice fiscale generato online è il risultato dell’algoritmo matematico ufficiale. L’unico codice legalmente valido e opponibile a terzi è quello rilasciato dall’Agenzia delle Entrate.',
    faqs: [
      {
        question: 'Come si calcola il carattere di controllo CIN del codice fiscale?',
        answer:
          'Il carattere CIN (il sedicesimo e ultimo carattere) si ricava associando a ciascuno dei 15 caratteri precedenti un valore numerico ricavato da due tabelle ministeriali distinte: una per i caratteri di posizione dispari (1°, 3°, 5°...) e una per quelli di posizione pari (2°, 4°, 6°...). Si sommano tutti i valori ottenuti e si divide la somma per 26. Il resto della divisione (un numero compreso tra 0 e 25) corrisponde alla lettera finale dell’alfabeto da A a Z.',
      },
      {
        question: 'Perché il nome Mario e il nome Marco hanno codici diversi pur iniziando con le stesse lettere?',
        answer:
          'Perché per il nome, se le consonanti sono meno di quattro, si prendono le consonanti disponibili nell’ordine in cui compaiono e si integrano con le vocali. MARIO ha due sole consonanti (M e R) e prende la vocale A, formando "MRA". MARCO ha invece tre consonanti (M, R e C) e le utilizza tutte e tre, formando "MRC".',
      },
      {
        question: 'Cosa accade in caso di omocodia del codice fiscale?',
        answer:
          'In caso di omocodia (quando due persone diverse generano lo stesso identico codice fiscale anagrafico), l’Agenzia delle Entrate provvede d’ufficio alla registrazione e sostituisce una o più cifre numeriche a partire dalla più a destra con lettere alfabetiche prefissate (ad esempio, il numero 0 diventa L, l’1 diventa M, e così via). Solo l’Agenzia delle Entrate ha il potere legale di emettere un codice fiscale con sostituzione per omocodia.',
      },
      {
        question: 'Un codice fiscale generato su internet è valido per firmare contratti?',
        answer:
          'Un codice fiscale generato matematicamente su internet è identico a quello ufficiale purché i dati anagrafici inseriti (incluso il codice catastale del comune di nascita) siano esatti e non sussistano situazioni di omocodia pregressa. Tuttavia, per gli atti pubblici, i contratti di lavoro e l’apertura di rapporti bancari fa sempre fede legale esclusiva la certificazione cartacea o la Tessera Sanitaria rilasciata dall’Agenzia delle Entrate.',
      },
      {
        question: 'Come viene calcolato il codice per i cittadini stranieri o nati all’estero?',
        answer:
          'Per chi nasce fuori dal territorio italiano, il meccanismo di calcolo per nome, cognome e data di nascita rimane esattamente identico. La differenza risiede nei quattro caratteri del codice del luogo di nascita: anziché il codice catastale del comune italiano, viene utilizzato il codice catastale dello Stato estero di nascita (che inizia sempre con la lettera "Z", come Z110 per la Francia o Z404 per gli Stati Uniti d’America).',
      },
      {
        question: 'Come si gestiscono i cognomi composti o con particelle nobiliari come "De" o "Di"?',
        answer:
          'Secondo le istruzioni ministeriali ufficiali, gli spazi, gli apostrofi e le particelle nobiliari o preposizioni (come De, Di, D’, Li, San) vengono ignorati e fusi insieme al cognome come se fosse una parola unica continua. Ad esempio, per il cognome "De Rossi" si considera la sequenza compatta "DEROSSI", estraendo nell’ordine le prime tre consonanti D, R e S per formare il trigramma "DRS".',
      },
      {
        question: 'Cosa fare se il comune in cui sono nato è stato fuso o ha cambiato provincia?',
        answer:
          'Ai fini del codice fiscale, la legge tributaria stabilisce che fa sempre fede il codice catastale del comune e della provincia così come erano configurati alla data esatta di nascita del cittadino. Le successive fusioni di comuni o cambi di denominazione amministrativa non modificano retroattivamente il codice fiscale già attribuito, che resta immutato per tutta la vita.',
      },
      {
        question: 'Il codice fiscale può cambiare nel corso della vita di un cittadino?',
        answer:
          'Il codice fiscale è concepito per rimanere immutato e permanente per tutta la vita anagrafica dell’individuo. Le uniche circostanze in cui può subire modifiche riguardano la rettifica giudiziale dei dati anagrafici (come la correzione della data di nascita o il cambio di nome e genere autorizzato dal tribunale) o la risoluzione formale di un caso di omocodia operata dall’Agenzia delle Entrate.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-isee', 'calcolo-eta'],
    relatedArticleSlugs: ['guida-completa-codice-fiscale', 'da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },

  // 26. CALCOLO BOLLO AUTO
  'calcolo-bollo-auto': {
    slug: 'calcolo-bollo-auto',
    h1: 'Calcolo Bollo Auto e Superbollo Online: Tariffa kW, Cavalli (CV) ed Esenzioni Regionali',
    introHeading: 'Calcola la tassa automobilistica regionale e la sovrattassa erariale per veicoli oltre 185 kW',
    introText:
      'Il bollo auto (ufficialmente denominato tassa automobilistica) è un tributo locale di possesso che grava su tutti i proprietari di autoveicoli e motoveicoli iscritti al Pubblico Registro Automobilistico (PRA), indipendentemente dal fatto che il mezzo circoli su strada o rimanga custodito in garage. L’importo da versare annualmente alla propria Regione di residenza varia sensibilmente in funzione della potenza del motore espressa in chilowatt (kW), della classe ambientale antinquinamento (da Euro 0 a Euro 6d) e delle aliquote regionali. Questo calcolatore gratuito determina l’importo esatto del bollo e del Superbollo.',
    secondaryIntroText:
      'Istituito dal D.P.R. 39/1953 e trasferito alle Regioni a statuto ordinario con il D.Lgs. 504/1992, il bollo auto è un’imposta a gettito regionale che premia i veicoli a minor impatto ecologico ed ecotassa i veicoli ad alte prestazioni. Per le automobili con potenza superiore a 185 kW (circa 251 cavalli vapore), la legge n. 214 del 2011 (Decreto Salva Italia) ha introdotto il famigerato "Superbollo" erariale, pari a 20 euro per ogni kW eccedente la soglia, con riduzioni progressive per anzianità del veicolo. Il nostro calcolatore fornisce il computo combinato trasparente.',
    formulaSection: {
      formulaTitle: 'Formule per il Calcolo del Bollo Regionale e del Superbollo Erariale',
      formulaText: 'Bollo Base = kW fino a 100 × Aliquota_Base + kW eccedenti 100 × Aliquota_Maggiorata\nSuperbollo = (kW Totali - 185) × 20 € × Coefficiente_Anzianità',
      explanation:
        'L’aliquota base nazionale per le autovetture Euro 4, Euro 5 ed Euro 6 è pari a 2,58 € per ogni chilowatt fino a 100 kW, e a 3,87 € per ogni chilowatt che eccede la soglia dei 100 kW. Le singole Regioni (come Lombardia, Lazio, Campania, Piemonte, Veneto) applicano maggiorazioni tariffarie o agevolazioni specifiche (fino all’esenzione totale per le auto 100% elettriche o con alimentazione ibrida per i primi 3 o 5 anni). Il Superbollo è invece una tassa erariale statale destinata all’Erario che non varia da regione a regione.',
      steps: [
        'Trova la potenza del motore in chilowatt (kW) al riquadro P.2 del libretto di circolazione o Documento Unico (DU).',
        'Se hai solo i cavalli vapore (CV), dividi per 1,35962 per ottenere i chilowatt esatti (kW = CV / 1,35962).',
        'Individua la classe ambientale del veicolo (Euro 4, Euro 5, Euro 6) al riquadro V.9 del libretto.',
        'Moltiplica i kW fino a 100 per la tariffa base e i kW eccedenti per la tariffa maggiorata.',
        'Se la potenza supera 185 kW, calcola la franchigia del Superbollo moltiplicando i kW in eccesso per 20 euro e applicando la riduzione per anni trascorsi dalla costruzione (60%, 30%, 15% o 0%).',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci la potenza in kW (oppure inserisci i cavalli CV utilizzando il convertitore automatico integrato).',
        'Seleziona la classe ambientale Euro della tua automobile.',
        'Seleziona la tua Regione di residenza tributaria per applicare l’addizionale regionale corretta.',
        'Indica l’anno di immatricolazione o costruzione della vettura per verificare l’eventuale riduzione del Superbollo.',
        'Visualizza l’importo complessivo suddiviso tra bollo ordinario regionale e Superbollo statale.',
      ],
      tips: [
        'In molte regioni (come la Lombardia e il Piemonte) è previsto uno sconto permanente del 15% sull’importo del bollo per chi attiva la domiciliazione bancaria (addebito diretto SEPA SDD).',
        'Le auto storiche con oltre 30 anni di età sono completamente esenti dalla tassa di possesso e pagano solo una modesta tassa di circolazione forfettaria (circa 30 euro) solo in caso di effettivo utilizzo su strada.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Il Superbollo oltre i 185 kW: Gli Scaglioni di Riduzione per Anzianità del Mezzo',
        paragraphs: [
          'Introdotto nel 2011 per colpire i veicoli di lusso e ad elevate prestazioni sportive, il Superbollo grava su ciascun chilowatt di potenza massima netta del motore che superi la soglia di franchigia di 185 kW (corrispondenti a 251,5 CV). L’importo pieno dell’imposta è pari a 20,00 euro per ogni singolo chilowatt oltre i 185 kW e deve essere versato tramite modello tributario F24 Elementi Identificativi (F24 ELIDE) con il codice tributo "3364".',
          'Tuttavia, l’art. 16, comma 11 del D.L. 201/2011 ha introdotto un meccanismo premiale di riduzione automatica legato all’età anagrafica della vettura, calcolato a decorrere dal 1° gennaio dell’anno successivo a quello di costruzione: dopo 5 anni il Superbollo si riduce al 60% (12 €/kW); dopo 10 anni si riduce al 30% (6 €/kW); dopo 15 anni scende al 15% (3 €/kW); decorsi 20 anni dalla costruzione, il Superbollo si azzera completamente.',
        ],
      },
      {
        heading: 'Le Esenzioni per Veicoli Storici Ultratrentennali e Ventennali (ASI)',
        paragraphs: [
          'Il regime fiscale per le automobili di interesse storico e collezionistico è disciplinato dall’articolo 63 della Legge 342/2000. I veicoli che hanno compiuto 30 anni dalla data di costruzione godono dell’esenzione automatica totale dalla tassa automobilistica di possesso, senza obbligo di iscrizione a registri speciali. Qualora il mezzo ultratrentennale circoli su strade pubbliche, il proprietario è tenuto unicamente al versamento di una modesta tassa di circolazione forfettaria (circa 28,40 euro per gli autoveicoli e 10,33 euro per i motoveicoli).',
          'Per i veicoli di età compresa tra 20 e 29 anni, la Legge di Bilancio 2019 ha introdotto una riduzione del 50% del bollo a condizione che la vettura sia munita del Certificato di Rilevanza Storica e Collezionistica (CRS) rilasciato da ASI, Storico Lancia, Italiano FIAT, Italiano Alfa Romeo o Federazione Motociclistica Italiana (FMI), con annotazione dell’interesse storico sulla carta di circolazione presso la Motorizzazione Civile.',
        ],
      },
      {
        heading: 'L’Impatto delle Emissioni WLTP e le Differenze Tariffarie Regionali',
        paragraphs: [
          'Sebbene la tariffa erariale base nazionale per i veicoli Euro 4, 5 e 6 sia fissata a 2,58 euro per kW fino a 100 kW e a 3,87 euro per i kW eccedenti, le Regioni a statuto ordinario e speciale godono di piena autonomia impositiva ai sensi del D.Lgs. 504/1992. Regioni come il Lazio, la Campania e le Marche applicano maggiorazioni tributarie fino al 10% sulle tariffe base, mentre Regioni virtuose o a statuto speciale prevedono sgravi sensibili.',
          'Parallelamente, per incentivare il rinnovo del parco auto circolante, diverse amministrazioni regionali hanno introdotto agevolazioni commisurate alle emissioni di anidride carbonica (CO₂) omologate secondo il ciclo WLTP (punto V.7 della carta di circolazione). I veicoli ibridi con emissioni inferiori a 60 g/km di CO₂ beneficiano frequentemente di esenzioni pluriennali o di riduzioni del 50% per il primo triennio di circolazione.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Bollo e Superbollo per BMW M3 con 375 kW (510 CV) di 3 Anni',
        scenario: 'Un automobilista residente nel Lazio possiede un’auto sportiva Euro 6 con 375 kW immatricolata da 3 anni.',
        solution: 'Potenza eccedente la franchigia Superbollo: 375 - 185 = 190 kW in eccedenza. Avendo meno di 5 anni, il Superbollo è al 100%: 190 × 20 € = 3.800,00 € di Superbollo erariale. Bollo ordinario regionale (tariffa Lazio con maggiorazione regionale per Euro 6): 100 kW × 3,02 € + 275 kW × 4,53 € = 302,00 + 1.245,75 = 1.547,75 €. Totale complessivo dovuto all’anno: 1.547,75 + 3.800,00 = 5.347,75 €.',
      },
      {
        title: 'Calcolo Bollo per Vettura Media 85 kW (115 CV) Euro 6 in Lombardia',
        scenario: 'Un automobilista lombardo possiede una berlina familiare Euro 6 con potenza di 85 kW e attiva la domiciliazione bancaria.',
        solution: 'Poiché la potenza non supera i 100 kW, si applica l’aliquota base: 85 kW × 2,58 € = 219,30 €. Con lo sconto domiciliazione SEPA del 15% (219,30 × 0,85), l’importo annuale effettivamente addebitato sul conto è pari a 186,41 €.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Fiscale: Risparmio con Domiciliazione Bancaria e Alimentazione Ibrida',
        profile: 'Professionista che acquista una vettura ibrida Full Hybrid da 135 kW residente in Lombardia.',
        problem:
          'Il contribuente vuole quantificare il risparmio complessivo nei primi 3 anni aderendo alla legge regionale lombarda che prevede agevolazioni per i veicoli a basse emissioni e lo sconto del 15% sulla domiciliazione SEPA sul conto corrente.',
        calculationSteps: [
          'Potenza termica omologata: 135 kW (solo la potenza del motore termico concorre al calcolo del bollo negli ibridi).',
          'Agevolazione ibride Lombardia: riduzione del 50% sull’importo del bollo per i primi 3 anni di vita dell’auto.',
          'Importo ordinario pieno annuo: (100 × 2,58 €) + (35 × 3,87 €) = 258,00 + 135,45 = 393,45 €.',
          'Applicazione riduzione 50% ibrida: 393,45 × 0,50 = 196,73 €.',
          'Applicazione ulteriore sconto 15% domiciliazione bancaria SEPA: 196,73 × 0,85 = 167,22 € all’anno.',
          'Risparmio complessivo triennale: (393,45 - 167,22) × 3 anni = 678,69 € di risparmio effettivo.',
        ],
        result: 'Il contribuente paga appena 167,22 € all’anno nei primi 3 anni, risparmiando oltre 670 euro rispetto alla tariffa ordinaria.',
        lesson:
          'La conoscenza delle agevolazioni tributarie regionali consente di abbattere significativamente il costo di possesso dell’auto.',
      },
      {
        title: 'Studio di Caso Collezionismo: Iscrizione Storica ASI per Riduzione Bollo 50%',
        profile: 'Appassionato di youngtimer possessore di una Porsche 911 (996) da 221 kW costruita 22 anni fa.',
        problem:
          'La vettura supera ampiamente la soglia dei 185 kW e comporta un costo di bollo ordinario di circa 650 euro all’anno. L’automobilista desidera certificare la storicità del veicolo per azzerare il Superbollo e dimezzare il bollo regionale.',
        calculationSteps: [
          'Verifica decorrenza ventennale: sono trascorsi oltre 20 anni dalla costruzione, pertanto il Superbollo erariale è già azzerato al 100%.',
          'Richiesta e ottenimento del Certificato di Rilevanza Storica (CRS) presso club federato ASI.',
          'Trascrizione della qualifica di storicità al Documento Unico presso gli sportelli della Motorizzazione Civile.',
          'Ricalcolo bollo regionale al 50%: da 650,00 € a 325,00 € all’anno.',
        ],
        result: 'Il proprietario risparmia oltre 325 euro all’anno sulla tassa di possesso preservando il valore collezionistico del veicolo.',
        lesson:
          'La certificazione ufficiale dell’interesse storico trasforma i costi di gestione delle auto sportive mature in un onere sostenibile.',
      },
    ],
    tableData: {
      title: 'Scaglioni di Riduzione del Superbollo in Base agli Anni di Costruzione',
      headers: ['Età del Veicolo dalla Costruzione', 'Percentuale Applicata', 'Importo a kW Eccedente', 'Esempio per 50 kW in Eccesso'],
      rows: [
        ['Da 0 a 5 anni compiuti', '100% dell’imposta', '20,00 € a kW', '1.000,00 € all’anno'],
        ['Da 6 a 10 anni compiuti', '60% dell’imposta', '12,00 € a kW', '600,00 € all’anno'],
        ['Da 11 a 15 anni compiuti', '30% dell’imposta', '6,00 € a kW', '300,00 € all’anno'],
        ['Da 16 a 20 anni compiuti', '15% dell’imposta', '3,00 € a kW', '150,00 € all’anno'],
        ['Oltre i 20 anni di età', '0% (Esenzione Totale)', '0,00 € a kW', '0,00 € (Superbollo azzerato)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Inserire la somma della potenza termica ed elettrica per le auto ibride (Plug-in o Full Hybrid).',
        howToAvoid:
          'Per le auto ibride il bollo si calcola solo ed esclusivamente sulla potenza espressa in kW del motore termico a benzina/diesel (voce P.2 del libretto), non sulla potenza di picco combinata.',
      },
      {
        mistake: 'Pagare il Superbollo con il normale bollo regionale presso le tabaccherie o PagoPA.',
        howToAvoid:
          'Il Superbollo è una tassa statale e si paga esclusivamente con il modello F24 Elementi Identificativi (codice tributo 3364), separatamente dal bollo ordinario regionale.',
      },
    ],
    practicalApplications: [
      'Valutazione dell’impatto fiscale prima dell’acquisto di un’automobile usata o nuova di elevata potenza.',
      'Controllo della regolarità dei versamenti pregressi prima del passaggio di proprietà del veicolo.',
      'Pianificazione aziendale del costo complessivo di possesso (TCO - Total Cost of Ownership) per flotte auto.',
      'Verifica dei requisiti di esenzione totale per persone con disabilità (Legge 104/1992).',
    ],
    nlpEntities: [
      {
        name: 'ACI (Automobile Club d’Italia)',
        type: 'Ente Pubblico non Economico',
        description: 'Ente che gestisce il Pubblico Registro Automobilistico (PRA) e assiste le Regioni nella riscossione della tassa automobilistica.',
      },
      {
        name: 'Superbollo (D.L. 201/2011)',
        type: 'Addizionale Erariale dello Stato',
        description: 'Tributo statale di 20 €/kW per le autovetture con potenza superiore a 185 kW istituito dal Decreto Salva Italia.',
      },
      {
        name: 'Pubblico Registro Automobilistico (PRA)',
        type: 'Registro Giuridico Ufficiale',
        description: 'Registro pubblico in cui vengono iscritte le vicende giuridico-patrimoniali di tutti i veicoli a motore in Italia.',
      },
    ],
    glossary: [
      {
        term: 'Chilowatt (kW)',
        definition: 'Unità di misura della potenza del motore nel Sistema Internazionale, riportata al punto P.2 del libretto di circolazione.',
      },
      {
        term: 'Cavallo Vapore (CV)',
        definition: 'Unità tradizionale di potenza commerciale; 1 kW corrisponde esattamente a circa 1,35962 Cavalli Vapore (CV).',
      },
      {
        term: 'Modello F24 ELIDE',
        definition: 'Modello di pagamento tributario utilizzato per versare imposte con elementi identificativi specifici, come il Superbollo.',
      },
    ],
    limitations:
      'Il calcolatore applica le aliquote standard nazionali e le maggiorazioni regionali note. Non include sanzioni o interessi per ritardato pagamento del bollo scaduto.',
    faqs: [
      {
        question: 'Come trovo i kW dell’auto sul libretto di circolazione?',
        answer:
          'La potenza del motore espressa in chilowatt (kW) è chiaramente indicata nel riquadro 2 del libretto di circolazione (carta di circolazione o Documento Unico DU), in corrispondenza della sigla P.2. Questo è l’unico valore ufficiale che fa fede per il calcolo del bollo. Se il tuo documento indica solo i cavalli vapore (CV), puoi dividerli per 1,35962 per ottenere i chilowatt corrispondenti.',
      },
      {
        question: 'A partire da quanti kW o Cavalli si paga il Superbollo?',
        answer:
          'Il Superbollo scatta per le autovetture che hanno una potenza superiore a 185 kW, che equivalgono a circa 251,5 Cavalli Vapore (CV). L’imposta si paga unicamente sui chilowatt che superano la soglia dei 185 kW (ad esempio, con un’auto da 200 kW si paga il Superbollo solo sui 15 kW eccedenti).',
      },
      {
        question: 'Come e quando si paga il Superbollo?',
        answer:
          'A differenza del bollo auto ordinario (che si versa alla propria Regione di residenza tramite il circuito PagoPA o le delegazioni ACI), il Superbollo è un’imposta statale che va versata direttamente all’Erario mediante il Modello F24 Elementi Identificativi (F24 ELIDE). Il codice tributo da utilizzare è il "3364" e la scadenza di pagamento coincide con quella del bollo regionale.',
      },
      {
        question: 'Le auto elettriche o ibride pagano il bollo auto in Italia?',
        answer:
          'Per i veicoli alimentati al 100% da motore elettrico è prevista per legge un’esenzione totale dal bollo auto per i primi 5 anni dalla data di prima immatricolazione. A partire dal sesto anno, nella maggior parte delle regioni, il bollo si paga con una riduzione del 75% rispetto alla tariffa delle auto a benzina (in alcune regioni come la Lombardia e il Piemonte l’esenzione è permanente). Per le auto ibride vigono agevolazioni regionali variabili (esenzioni totali o parziali per i primi 3-5 anni).',
      },
      {
        question: 'Qual è il termine di prescrizione del bollo auto non pagato?',
        answer:
          'La tassa automobilistica si prescrive entro il 31 dicembre del terzo anno successivo a quello in cui doveva essere effettuato il versamento. Ad esempio, per un bollo scaduto nell’anno 2021, la Regione ha tempo fino al 31 dicembre 2024 per notificare l’avviso di accertamento. Qualsiasi notifica o cartella esattoriale notificata successivamente a tale termine è nulla per intervenuta prescrizione tributaria.',
      },
      {
        question: 'Come si calcola il bollo per le autovetture alimentate a GPL o metano?',
        answer:
          'I veicoli con alimentazione esclusiva a gas (monovalenti a GPL o metano con serbatoio di benzina di soccorso inferiore a 15 litri) beneficiano di una riduzione permanente del 75% della tassa automobilistica in quasi tutte le regioni italiane. Per i veicoli a doppia alimentazione (bivalenti benzina/GPL o benzina/metano), la riduzione varia dal 50% al 100% per i primi anni in base alle specifiche leggi regionali.',
      },
      {
        question: 'Come funziona l’esenzione dal bollo per disabilità ai sensi della Legge 104/1992?',
        answer:
          'L’esenzione permanente dal bollo auto spetta ai soggetti con disabilità certificata o ai familiari che li hanno fiscalmente a carico, nei limiti di cilindrata previsti dalla legge (fino a 2.000 cc per motori a benzina, 2.800 cc per diesel o ibridi, e fino a 150 kW per le auto elettriche). La domanda di esenzione va presentata una sola volta all’ufficio tributi regionale o all’ACI competente.',
      },
      {
        question: 'Quali sanzioni si applicano se si paga il bollo auto in ritardo con il ravvedimento operoso?',
        answer:
          'In caso di versamento oltre la scadenza, il contribuente può regolarizzare la propria posizione avvalendosi del ravvedimento operoso tributario. Le sanzioni partono dallo 0,1% per ogni giorno di ritardo se il pagamento avviene entro 14 giorni (ravvedimento sprint), salgono all’1,67% entro 90 giorni (ravvedimento breve) e raggiungono il 3,75% entro un anno dalla scadenza, a cui si aggiungono gli interessi legali giornalieri.',
      },
    ],
    relatedToolSlugs: ['convertitore-distanza', 'calcolo-stipendio-netto'],
    relatedArticleSlugs: ['come-calcolare-bollo-auto-superbollo'],
  },

  // 27. CALCOLO TFR
  'calcolo-tfr': {
    slug: 'calcolo-tfr',
    h1: 'Calcolo TFR Online: Trattamento di Fine Rapporto Netto, Lordo e Rivalutazione ISTAT',
    introHeading: 'Calcola la liquidazione del TFR spettante alla cessazione del rapporto di lavoro subordinato',
    introText:
      'Il Trattamento di Fine Rapporto (TFR), comunemente denominato "liquidazione", è una porzione di retribuzione differita spettante a ogni lavoratore dipendente del settore privato o pubblico al momento della cessazione del rapporto di lavoro (per dimissioni volontarie, licenziamento individuale o collettivo, pensionamento o scadenza del contratto a termine). Calcolare l’importo esatto del TFR maturato nel corso degli anni, includendo la quota annua accantonata e la rivalutazione finanziaria all’inflazione, è vitale per verificare il cedolino di chiusura. Questo strumento gratuito calcola all’istante TFR lordo, rivalutazione ISTAT e stima netta.',
    secondaryIntroText:
      'Disciplinato rigorosamente dall’articolo 2120 del Codice Civile, il TFR si calcola accantonando per ciascun anno di servizio una quota pari alla retribuzione annua lorda divisa per il divisore fisso di 13,5, decurtata del contributo obbligatorio dello 0,50% per il Fondo di Garanzia INPS. Al 31 dicembre di ogni anno, il fondo pregresso accumulato viene rivalutato applicando un tasso composto formato da una quota fissa dell’1,50% maggiorata del 75% dell’indice di inflazione FOI calcolato dall’ISTAT. Il nostro simulatore integra le aliquote tributarie di tassazione separata per stimare l’importo netto reale.',
    formulaSection: {
      formulaTitle: 'Formule Ufficiali dell’Articolo 2120 del Codice Civile Italiano',
      formulaText: 'Quota Annua Lorda = Retribuzione Utile Annua / 13,5\nRivalutazione Fondo Pregresso = Fondo_Precedente × (1,50% + 0,75 × Indice_ISTAT_FOI)\nImposta Sostitutiva sulla Rivalutazione = Rivalutazione × 17,00%',
      explanation:
        'Ai sensi dell’art. 2120 c.c., la quota maturata nell’anno viene calcolata dividendo la retribuzione utile per 13,5. Dalla quota ottenuta viene detratto il contributo INPS dello 0,50% calcolato sull’imponibile previdenziale. Il fondo preesistente al 31 dicembre dell’anno precedente viene rivalutato con il coefficiente ISTAT (1,5% fisso + 75% dell’aumento dei prezzi al consumo FOI). Sull’importo della rivalutazione finanziaria lo Stato preleva un’imposta sostitutiva alla fonte pari al 17,00% (elevata dal D.Lgs. 66/2014 dal precedente 11%).',
      steps: [
        'Determina la Retribuzione Annua Lorda (RAL) percepita dal lavoratore.',
        'Dividi la RAL per 13,5 e sottrai il contributo dello 0,50% devoluto al Fondo Garanzia INPS.',
        'Moltiplica la quota netta per il numero di anni e frazioni di mese lavorate (le frazioni pari o superiori a 15 giorni si computano come mese intero).',
        'Applica la rivalutazione composta ISTAT sul fondo accantonato negli anni pregressi al netto della ritenuta fiscale del 17%.',
        'Stima l’imposta a tassazione separata applicando l’aliquota media IRPEF del quinquennio precedente.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci la tua Retribuzione Annua Lorda (RAL) media o specifica per ciascun anno di lavoro.',
        'Indica la data di assunzione iniziale e la data di cessazione del rapporto contrattuale.',
        'Specifica se il TFR è stato lasciato in azienda o conferito a un Fondo di Previdenza Complementare integrativo.',
        'Visualizza il prospetto dettagliato con TFR maturato annuo, rivalutazione complessiva e stima del TFR netto.',
        'Esporta il prospetto per confrontarlo con l’ultimo cedolino paga rilasciato dal datore di lavoro.',
      ],
      tips: [
        'Se il TFR viene destinato alla previdenza complementare (fondi pensione chiusi di categoria o aperti), al momento del riscatto o pensionamento l’importo beneficia di una tassazione agevolata sostitutiva tra il 15% e il 9% (invece delle ordinarie aliquote IRPEF a tassazione separata del 23%-43%).',
        'Dopo almeno 8 anni di anzianità aziendale, il lavoratore può richiedere per legge un’anticipazione del TFR fino al 70% per acquisto prima casa o spese sanitarie straordinarie.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Tassazione Separata del TFR: Come Viene Calcolato il TFR Netto',
        paragraphs: [
          'A differenza delle normali mensilità di stipendio che concorrono alla formazione del reddito complessivo annuale e scontano le aliquote progressive IRPEF a scaglioni, il TFR è soggetto per legge al regime della "tassazione separata" (disciplinato dagli articoli 17 e 19 del Testo Unico delle Imposte sui Redditi - TUIR, D.P.R. 917/1986). Questo regime speciale è stato introdotto per evitare che un importo cospicuo accumulato in decenni di carriera lavorativa faccia balzare il contribuente nello scaglione IRPEF più elevato nel solo anno di cessazione.',
          'Il calcolo del TFR netto prevede la determinazione del cosiddetto "Reddito di Riferimento": si moltiplica il TFR maturato per 12 e lo si divide per il numero di anni di servizio prestati. Sul reddito convenzionale così ottenuto si applicano le aliquote IRPEF ordinarie vigenti; l’aliquota media percentuale risultante viene infine applicata all’intero TFR imponibile lordo per trattenere l’imposta IRPEF alla fonte. Entro cinque anni dalla cessazione, l’Agenzia delle Entrate ricalcola l’aliquota media effettiva degli ultimi cinque anni ed emette l’eventuale conguaglio definitivo a debito o a credito.',
        ],
      },
      {
        heading: 'La Destinazione ai Fondi Pensione Integrativi e la Tassazione Agevolata al 9%',
        paragraphs: [
          'A partire dalla riforma della previdenza complementare introdotta dal Decreto Legislativo 252/2005, ogni lavoratore dipendente del settore privato è chiamato a decidere entro sei mesi dall’assunzione se mantenere il TFR in azienda o destinarlo a un fondo pensione negoziale chiuso o aperto. Mantenendo il TFR in azienda, la liquidazione sconta le aliquote ordinarie a tassazione separata dell’Agenzia delle Entrate, comprese tipicamente tra il 23% e il 35%.',
          'Al contrario, conferendo il TFR a una forma di previdenza complementare, al momento del pensionamento o del riscatto la prestazione viene assoggettata a una ritenuta fiscale a titolo d’imposta straordinariamente vantaggiosa pari al 15%, che si riduce di 0,30 punti percentuali per ogni anno di partecipazione successivo al quindicesimo, fino a raggiungere un’aliquota minima record del 9%. Inoltre, la devoluzione del TFR al fondo di categoria sblocca l’obbligo contrattuale per il datore di lavoro di versare un ulteriore contributo a proprio carico a beneficio del dipendente.',
        ],
      },
      {
        heading: 'Il Fondo di Tesoreria INPS per Imprese con Oltre 50 Dipendenti',
        paragraphs: [
          'La Legge Finanziaria 2007 (Legge 296/2006) ha introdotto un rilevante spartiacque normativo per le aziende italiane: i datori di lavoro che occupano almeno 50 dipendenti non possono trattenere materialmente il TFR in azienda per finanziare il proprio capitale circolante. Per tali realtà produttive, le quote mensili di TFR dei lavoratori che hanno scelto di non aderire ai fondi pensione devono essere obbligatoriamente versate al Fondo per l’erogazione del TFR istituito presso l’INPS (Fondo di Tesoreria).',
          'Per il dipendente non muta alcun aspetto sostanziale del calcolo civilistico: al momento delle dimissioni o del licenziamento, il datore di lavoro anticipa la liquidazione totale in busta paga e provvede successivamente a conguagliare l’importo con i contributi dovuti all’INPS tramite il flusso mensile Uniemens. Qualora l’azienda dovesse fallire o rendersi insolvente, il Fondo di Garanzia INPS interviene a tutela del lavoratore liquidando direttamente sia il TFR maturato sia le ultime tre mensilità di stipendio arretrate.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Accantonamento TFR per un Anno con RAL di 32.000 €',
        scenario: 'Un lavoratore dipendente del settore privato percepisce una RAL di 32.000,00 €. Si vuole calcolare la quota di TFR maturata per l’anno in corso.',
        solution: 'Quota lorda: 32.000 / 13,5 = 2.370,37 €. Contributo fondo garanzia INPS (0,50% su 32.000): 160,00 €. Quota TFR netta accantonata nel fondo aziendale per l’anno = 2.370,37 - 160,00 = 2.210,37 €.',
      },
      {
        title: 'Calcolo Rivalutazione ISTAT Fondo Pregresso con Inflazione al 2%',
        scenario: 'Un lavoratore ha un fondo TFR accumulato al 31 dicembre dell’anno precedente pari a 20.000,00 €. L’indice ISTAT FOI annuo registra un incremento del 2,00%.',
        solution: 'Coefficiente di rivalutazione: 1,50% + (0,75 × 2,00%) = 1,50% + 1,50% = 3,00%. Rivalutazione lorda: 20.000 × 3,00% = 600,00 €. Imposta sostitutiva del 17% trattenuta dal datore: 600 × 17% = 102,00 €. Rivalutazione netta accreditata al fondo: 600 - 102 = 498,00 €.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Lavorativo: Liquidazione TFR dopo 10 Anni di Servizio Continuativo',
        profile: 'Impiegato commerciale che presenta dimissioni volontarie dopo 10 anni esatti di carriera.',
        problem:
          'Il lavoratore ha maturato un TFR complessivo lordo comprensivo di rivalutazioni pari a 28.500,00 €. Vuole conoscere l’importo netto che riceverà sul conto corrente con l’ultimo bonifico di fine rapporto, stimando la tassazione separata dell’art. 19 TUIR.',
        calculationSteps: [
          'TFR lordo maturato complessivo: 28.500,00 €.',
          'Anni di servizio: 10 anni esatti.',
          'Calcolo del Reddito di Riferimento: (28.500 × 12) / 10 = 34.200,00 €.',
          'Calcolo IRPEF su reddito di 34.200 € (scaglioni 2024-2026: 23% fino a 28.000 € + 35% sulla quota eccedente): (28.000 × 23%) + (6.200 × 35%) = 6.440 + 2.170 = 8.610,00 €.',
          'Aliquota media IRPEF applicabile: (8.610 / 34.200) × 100 = 25,18%.',
          'Ritenuta fiscale IRPEF sul TFR: 28.500 × 25,18% = 7.176,30 €.',
          'TFR netto liquidato al lavoratore: 28.500,00 - 7.176,30 = 21.323,70 €.',
        ],
        result: 'Il lavoratore incassa un importo netto liquidato di 21.323,70 €, a fronte di una ritenuta fiscale d’imposta di circa il 25%.',
        lesson:
          'La tassazione separata abbatte il prelievo fiscale sul TFR rispetto alle aliquote marginali massime ordinarie.',
      },
      {
        title: 'Studio di Caso Pensionistico: Confronto Fiscale tra TFR in Azienda e Fondo Chiuso di Categoria',
        profile: 'Quadro direttivo del settore metalmeccanico con 35 anni di contribuzione in procinto di andare in pensione.',
        problem:
          'Il dipendente deve valutare l’impatto del trattamento fiscale sul proprio capitale finale di 100.000 euro accumulato nel corso della carriera, confrontando la liquidazione aziendale con il riscatto da fondo negoziale (Cometa).',
        calculationSteps: [
          'Capitale lordo finale accumulato: 100.000,00 €.',
          'Ipotesi TFR in azienda: tassazione separata con aliquota media IRPEF stimata al 28%. Imposta dovuta: 28.000,00 €. Capitale netto incassato: 72.000,00 €.',
          'Ipotesi Fondo Pensione di categoria: con 35 anni di iscrizione (oltre 20 anni oltre il 15°), l’aliquota fiscale applicabile scende al minimo legale del 9,00%.',
          'Imposta sostitutiva dovuta al fondo: 100.000 × 9,00% = 9.000,00 €. Capitale netto incassato: 91.000,00 €.',
          'Differenziale economico a favore del fondo pensione: 91.000 - 72.000 = 19.000,00 € netti di risparmio fiscale.',
        ],
        result: 'La scelta della previdenza complementare garantisce al lavoratore un maggior rendimento netto di ben 19.000 euro sul capitale liquidato.',
        lesson:
          'La previdenza complementare costituisce il veicolo fiscalmente più efficiente dell’ordinamento tributario italiano per la gestione del TFR.',
      },
    ],
    tableData: {
      title: 'Confronto di Rendimento e Tassazione: TFR in Azienda vs Fondo Pensione Integrativo',
      headers: ['Parametro di Confronto', 'TFR Lasciato in Azienda (Art. 2120 c.c.)', 'TFR Devoluto a Fondo Pensione', 'Vantaggio Competitivo'],
      rows: [
        ['Rivalutazione Finanziaria Annua', '1,50% fisso + 75% inflazione ISTAT', 'Legata al comparto d’investimento scelto', 'Fondi azionari battono l’inflazione nel lungo termine'],
        ['Imposta sulla Rivalutazione', '17,00% fisso prelevato alla fonte', '20,00% (ridotta al 12,5% per Titoli di Stato BOT/BTP)', 'Fondi pensione favoriti su titoli pubblici'],
        ['Tassazione al Momento del Riscatto', 'Tassazione Separata IRPEF (media 23% - 43%)', 'Aliquota agevolata dal 15% al 9% (in base agli anni)', 'Risparmio fiscale enorme (oltre il 15-20% netto)'],
        ['Anticipazione per Acquisto Casa', 'Fino al 70% dopo 8 anni di anzianità', 'Fino al 75% dopo 8 anni di iscrizione', 'Maggiore flessibilità del fondo pensione'],
        ['Deducibilità Fiscale Contributi', 'Nessuna deducibilità sul TFR', 'Fino a 5.164,57 €/anno sui versamenti volontari', 'Abbattimento imponibile IRPEF annuale'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Pensare che il TFR netto si calcoli applicando la normale aliquota IRPEF del proprio stipendio corrente.',
        howToAvoid:
          'Il TFR sconta per legge la tassazione separata basata sul reddito medio quinquennale di riferimento (art. 19 TUIR).',
      },
      {
        mistake: 'Dimenticare la detrazione del contributo dello 0,50% per il Fondo di Garanzia INPS.',
        howToAvoid:
          'La quota annua lorda viene sempre decurtata dello 0,50% calcolato sull’imponibile INPS (art. 2120, comma 2 c.c.).',
      },
    ],
    practicalApplications: [
      'Verifica della liquidazione di fine rapporto al termine di un contratto a tempo indeterminato o determinato.',
      'Calcolo della quota anticipabile di TFR per l’acquisto della prima casa di abitazione o spese mediche straordinarie.',
      'Scelta consapevole tra mantenimento del TFR in azienda o conferimento alla previdenza complementare (Fondo Pensione).',
      'Stima delle passività aziendali e del fondo indennità fine rapporto nel bilancio d’esercizio civilistico OIC 19.',
    ],
    nlpEntities: [
      {
        name: 'Articolo 2120 Codice Civile Italiano',
        type: 'Norma Primaria di Diritto del Lavoro',
        description: 'Disposizione legislativa fondamentale che disciplina il calcolo, la maturazione e la rivalutazione del Trattamento di Fine Rapporto.',
      },
      {
        name: 'Testo Unico delle Imposte sui Redditi (TUIR)',
        type: 'Testo Unico Fiscale',
        description: 'D.P.R. 917/1986 che regola la tassazione separata delle indennità di fine rapporto agli articoli 17 e 19.',
      },
      {
        name: 'Fondo di Garanzia TFR (INPS)',
        type: 'Fondo di Previdenza Pubblico',
        description: 'Fondo istituito presso l’INPS che garantisce il pagamento del TFR e delle ultime 3 retribuzioni in caso di insolvenza del datore.',
      },
    ],
    glossary: [
      {
        term: 'Trattamento di Fine Rapporto (TFR)',
        definition: 'Retribuzione differita corrisposta dal datore di lavoro al prestatore subordinato all’atto della cessazione del servizio.',
      },
      {
        term: 'Tassazione Separata',
        definition: 'Regime tributario che assoggetta determinati redditi pluriennali a un’aliquota media anziché agli scaglioni ordinari dell’anno.',
      },
      {
        term: 'Indice ISTAT FOI',
        definition: 'Indice dei prezzi al consumo per le famiglie di operai e impiegati al netto dei tabacchi, utilizzato per rivalutare il TFR.',
      },
    ],
    limitations:
      'Il calcolatore esegue una stima accurata sulla base dei parametri normativi vigenti. L’importo netto finale del TFR viene conguagliato definitivamente dall’Agenzia delle Entrate tramite comunicazione formale.',
    faqs: [
      {
        question: 'Come si calcola la quota di TFR che matura ogni anno?',
        answer:
          'Per calcolare la quota annua di TFR si prende l’intera retribuzione annua utile percepita nel corso dell’anno solare (comprendente stipendio base, contingenza, scatti di anzianità, tredicesima e quattordicesima) e la si divide per il coefficiente fisso di 13,5. Dall’importo ottenuto si sottrae il contributo dello 0,50% a carico del lavoratore devoluto al Fondo di Garanzia INPS.',
      },
      {
        question: 'Come funziona la rivalutazione del TFR con l’indice ISTAT?',
        answer:
          'Ai sensi dell’art. 2120 del Codice Civile, al 31 dicembre di ogni anno il fondo TFR accantonato fino al 31 dicembre dell’anno precedente viene rivalutato per proteggerlo dall’inflazione. Il tasso di rivalutazione si calcola sommando una quota fissa dell’1,50% al 75% dell’incremento dell’indice ISTAT FOI dei prezzi al consumo registrato rispetto al mese di dicembre dell’anno precedente. Su tale rivalutazione lo Stato applica un’imposta sostitutiva alla fonte del 17%.',
      },
      {
        question: 'Quando e come è possibile richiedere l’anticipo del TFR?',
        answer:
          'Il lavoratore dipendente con almeno 8 anni di servizio continuativo presso lo stesso datore di lavoro può richiedere un’anticipazione del TFR fino a un massimo del 70% del fondo maturato. La legge limita la richiesta a specifiche causali documentate: spese sanitarie straordinarie per terapie e interventi necessari, acquisto della prima casa di abitazione per sé o per i figli, congedi parentali o congedi per la formazione.',
      },
      {
        question: 'Come viene tassato il TFR al momento della liquidazione?',
        answer:
          'Il TFR non si somma ai redditi dell’anno per evitare aliquote IRPEF punitive, ma sconta la "tassazione separata". Viene calcolato un "reddito di riferimento" su base annua, sul quale si determina l’aliquota media IRPEF che viene poi applicata al TFR lordo. L’aliquota effettiva oscilla solitamente tra il 23% e il 27% per redditi medi, e può essere conguagliata dall’Agenzia delle Entrate nei successivi 5 anni.',
      },
      {
        question: 'Entro quanti giorni dalle dimissioni o dal licenziamento deve essere pagato il TFR?',
        answer:
          'I tempi massimi di erogazione della liquidazione del TFR sono stabiliti dai singoli Contratti Collettivi Nazionali di Lavoro (CCNL) applicati. Nel settore privato, il termine ordinario varia solitamente tra i 30 e i 60 giorni dalla data di cessazione del rapporto contrattuale. Nel pubblico impiego i termini sono invece significativamente più lunghi: l’INPS provvede alla liquidazione dopo 12 mesi per dimissioni o pensionamento anticipato, e dopo 24 mesi per dimissioni volontarie senza pensione.',
      },
      {
        question: 'Cosa accade al TFR in caso di fallimento o insolvenza del datore di lavoro?',
        answer:
          'In caso di apertura di una procedura concorsuale (fallimento, liquidazione giudiziale o concordato preventivo) da parte dell’azienda datrice di lavoro, il credito del dipendente è integralmente tutelato dal Fondo di Garanzia istituito presso l’INPS. Il lavoratore, una volta ottenuto lo stato passivo accertato dal tribunale fallimentare, può presentare domanda telematica all’INPS per ottenere la liquidazione diretta del TFR e delle ultime tre mensilità di retribuzione.',
      },
      {
        question: 'Come influisce il periodo di cassa integrazione o malattia sulla maturazione del TFR?',
        answer:
          'Durante i periodi di sospensione dal lavoro per cassa integrazione guadagni (CIGO, CIGS o FIS), malattia, infortunio professionale e congedo di maternità obbligatorio, il TFR continua a maturare per legge sulla base della retribuzione teorica virtuale che il dipendente avrebbe percepito in caso di normale prestazione lavorativa. Il datore di lavoro è tenuto ad accantonare l’intera quota senza alcuna decurtazione proporzionale.',
      },
      {
        question: 'In caso di decesso del lavoratore, a chi spetta la liquidazione del TFR?',
        answer:
          'Ai sensi dell’articolo 2122 del Codice Civile, in caso di morte del dipendente in costanza di rapporto lavorativo, il TFR maturato e l’indennità di mancato preavviso spettano di diritto al coniuge superstite, ai figli e, se vivevano a carico del prestatore, ai parenti entro il terzo grado e agli affini entro il secondo grado. La ripartizione dell’indennità tra gli aventi diritto avviene secondo il bisogno di ciascuno o per accordo tra le parti.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-ore-lavorative', 'calcolo-codice-fiscale'],
    relatedArticleSlugs: ['guida-calcolo-tfr-liquidazione', 'da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },

  // 28. CALCOLO STIPENDIO NETTO
  'calcolo-stipendio-netto': {
    slug: 'calcolo-stipendio-netto',
    h1: 'Calcolo Stipendio Netto dal Lordo (RAL): Scaglioni IRPEF, Contributi INPS e Busta Paga',
    introHeading: 'Calcola il tuo stipendio netto mensile e annuale a partire dalla Retribuzione Annua Lorda (RAL)',
    introText:
      'Il passaggio dalla Retribuzione Annua Lorda (RAL) allo stipendio netto effettivamente percepito sul conto corrente ogni mese è uno degli interrogativi più sentiti dai lavoratori dipendenti italiani durante la valutazione di una nuova offerta di lavoro, una promozione aziendale o un rinnovo contrattuale. In Italia, tra il lordo pattuito e il netto erogato intervengono molteplici prelievi: i contributi previdenziali a carico del dipendente (INPS IVS 9,19%), gli scaglioni progressivi dell’imposta sul reddito (IRPEF), le detrazioni da lavoro dipendente e le addizionali regionali e comunali. Questo simulatore aggiornato calcola all’istante la busta paga esatta su 13 o 14 mensilità.',
    secondaryIntroText:
      'A seguito della recente riforma fiscale organica (D.Lgs. 216/2023 consolidato per il triennio 2024-2026), gli scaglioni IRPEF sono stati accorpati e ridotti da quattro a tre aliquote: 23% per i redditi fino a 28.000 euro, 35% per la fascia compresa tra 28.000 e 50.000 euro, e 43% per la quota di reddito eccedente i 50.000 euro. Parallelamente è stata innalzata la no tax area per i lavoratori dipendenti fino a 8.500 euro mediante l’incremento della detrazione base a 1.955 euro. Il nostro calcolatore applica fedelmente la normativa tributaria vigente.',
    formulaSection: {
      formulaTitle: 'Algoritmo Tributario Completo per il Calcolo dello Stipendio Netto',
      formulaText: 'Imponibile IRPEF = RAL - Contributi INPS (9,19%)\nIRPEF Lorda = Calcolo a Scaglioni (23%, 35%, 43%)\nIRPEF Netta = IRPEF Lorda - Detrazioni Lavoro Dipendente (Art. 13 TUIR)\nStipendio Netto Annuo = Imponibile IRPEF - IRPEF Netta - Addizionali Locali\nNetto Mensile = Netto Annuo / Numero Mensilità (13 o 14)',
      explanation:
        'Il calcolo si articola in quattro fasi consecutive. Nella prima fase si decurtano dalla RAL i contributi previdenziali obbligatori IVS a carico del lavoratore (pari al 9,19% nel settore privato o all’8,80% nel pubblico impiego), ottenendo l’imponibile fiscale netto. Nella seconda fase si calcola l’IRPEF lorda applicando le tre aliquote progressive a scaglioni. Nella terza fase si calcola la detrazione spettante per lavoro dipendente ai sensi dell’art. 13 del TUIR decrescente al crescere del reddito. Nella quarta fase si sottraggono le imposte nette e le addizionali locali per pervenire al netto annuale e mensile.',
      steps: [
        'Inserisci la tua Retribuzione Annua Lorda (RAL) contrattuale espressa in euro.',
        'Seleziona il numero di mensilità previste dal tuo CCNL (13 mensilità per Commercio/Metalmeccanico o 14 mensilità per Chimico/Terziario).',
        'Seleziona la tua Regione di residenza per stimare le addizionali regionali e comunali IRPEF.',
        'Indica l’eventuale presenza di coniuge o figli a carico fiscalmente.',
        'Visualizza la scomposizione completa: imponibile INPS, contributi versati, IRPEF pagata, detrazioni godute e stipendio netto mensile garantito.',
      ],
    },
    howToUse: {
      steps: [
        'Digita la cifra della RAL proposta o percepita (es. 25.000, 35.000, 45.000 €).',
        'Imposta il tipo di contratto: Tempo Indeterminato, Tempo Determinato o Apprendistato professionalizzante.',
        'Verifica l’applicazione del taglio del cuneo fiscale contributivo e delle detrazioni d’imposta.',
        'Esamina la tabella mese per mese e il riepilogo annuale.',
        'Copia o stampa il prospetto per la tua negoziazione contrattuale con l’ufficio HR.',
      ],
      tips: [
        'Se un’offerta di lavoro passa da 30.000 a 35.000 euro di RAL (+5.000 € lordi), il guadagno netto reale non è di 5.000 euro diviso 13, poiché l’aumento ricade nello scaglione IRPEF marginale al 35% e riduce parzialmente le detrazioni da lavoro.',
        'L’Assegno Unico e Universale (AUU) per i figli a carico viene erogato direttamente dall’INPS sul conto corrente e non transita più come detrazione all’interno del cedolino paga.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Nuova IRPEF a Tre Scaglioni (2024-2026) e le Detrazioni ex Art. 13 TUIR',
        paragraphs: [
          'La riforma dell’IRPEF ha semplificato la struttura dell’imposta sul reddito delle persone fisiche, accorpando il primo e il secondo scaglione previgente. Attualmente il primo scaglione fino a 28.000 euro tassa tutti i redditi all’aliquota unica del 23% (estendendo il beneficio a chi prima pagava il 25% tra 15.000 e 28.000 euro). La fascia intermedia compresa tra 28.000 e 50.000 euro sconta l’aliquota del 35%, mentre la quota di reddito che supera la soglia di 50.000 euro è soggetta all’aliquota massima del 43%.',
          'A controbilanciare la progressività intervengono le detrazioni per lavoro dipendente disciplinate dall’art. 13 del TUIR: per redditi complessivi fino a 15.000 euro la detrazione fissa è pari a 1.955 euro (azzerando l’imposta per redditi fino a 8.500 euro, cd. no tax area). Per redditi compresi tra 15.000 e 28.000 euro la detrazione decresce progressivamente con una formula proporzionale; decresce ulteriormente tra 28.000 e 50.000 euro fino ad azzerarsi completamente per redditi superiori a 50.000 euro.',
        ],
      },
      {
        heading: 'L’Esonero Contributivo del Cuneo Fiscale e il Trattamento Integrativo',
        paragraphs: [
          'Un elemento cardine della dinamica retributiva italiana contemporanea è rappresentato dal taglio del cuneo fiscale contributivo a favore del lavoratore dipendente. I provvedimenti governativi hanno confermato un esonero sulla quota dei contributi previdenziali IVS a carico del lavoratore: per le retribuzioni lorde mensili non superiori a 1.923 euro (circa 25.000 euro di RAL) lo sgravio contributivo raggiunge fino al 7%, mentre per i redditi compresi tra 25.000 e 35.000 euro lordi (2.692 euro mensili) lo sgravio è pari al 6%.',
          'Parallelamente, per i lavoratori con redditi fino a 15.000 euro permane il Trattamento Integrativo della retribuzione (l’erede dell’ex Bonus Renzi da 100 euro mensili, art. 1 del D.L. 3/2020), erogato fino a un importo massimo di 1.200 euro annui a condizione che l’imposta lorda sia superiore alle detrazioni da lavoro spettanti. Questo complesso intreccio di sgravi previdenziali e crediti fiscali spiega perché stipendi lordi modesti mantengano una percentuale di netto in tasca significativamente più elevata rispetto ai redditi apicali.',
        ],
      },
      {
        heading: 'L’Incidenza delle Addizionali Regionali e Comunali all’IRPEF',
        paragraphs: [
          'Nel conteggio finale della busta paga non bisogna trascurare il prelievo degli enti territoriali locali: l’Addizionale Regionale e l’Addizionale Comunale all’IRPEF. L’addizionale regionale varia sensibilmente da regione a regione, oscillando da un minimo dell’1,23% (in Regioni a finanza solida come il Friuli-Venezia Giulia o la Lombardia sui redditi più bassi) fino a superare il 3,33% nelle Regioni sottoposte a piano di rientro dal disavanzo sanitario (come il Lazio o la Campania).',
          'L’addizionale comunale viene stabilita dalla delibera del singolo Comune di residenza anagrafica del dipendente e può raggiungere un massimo dello 0,80% del reddito imponibile (spesso con soglie di esenzione totale per redditi inferiori a 12.000 o 15.000 euro). Queste imposte locali vengono trattenute a saldo e acconto nel cedolino paga attraverso 11 rate mensili (da gennaio a novembre), riducendo ulteriormente il netto mensile rispetto al calcolo teorico della sola IRPEF nazionale.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Stipendio Netto per una RAL di 30.000 € su 13 Mensilità',
        scenario: 'Un lavoratore dipendente del settore privato riceve un’offerta di 30.000,00 € di RAL su 13 mensilità a tempo indeterminato.',
        solution: 'Contributi INPS (9,19%): 30.000 × 0,0919 = 2.757,00 €. Imponibile IRPEF: 30.000 - 2.757 = 27.243,00 €. Essendo interamente sotto i 28.000 €, l’IRPEF lorda è al 23%: 27.243 × 0,23 = 6.265,89 €. Detrazione lavoro dipendente spettante: circa 2.050,00 €. IRPEF netta dovuta: 6.265,89 - 2.050 = 4.215,89 €. Addizionali regionali e comunali stimata (circa 2%): ~545,00 €. Netto annuo = 27.243 - 4.215,89 - 545 = 22.482,11 €. Netto mensile per 13 mensilità = 22.482,11 / 13 = 1.729,39 € netti al mese.',
      },
      {
        title: 'Calcolo Stipendio Netto per Neolaureato con RAL di 24.000 € su 14 Mensilità',
        scenario: 'Un giovane assunto con contratto Commercio di 24.000,00 € di RAL su 14 mensilità.',
        solution: 'Contributi previdenziali IVS: 24.000 × 9,19% = 2.205,60 €. Imponibile IRPEF: 21.794,40 €. IRPEF lorda (23%): 5.012,71 €. Detrazione lavoro dipendente art. 13 TUIR: circa 2.450,00 €. IRPEF netta: 2.562,71 €. Addizionali locali: circa 400,00 €. Netto annuo: 18.831,69 €. Netto mensile ordinario su 14 mensilità: 18.831,69 / 14 = 1.345,12 € al mese (oltre a tredicesima e quattordicesima piene).',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Negoziazione: Valutazione Aumento Contrattuale da 28.000 a 35.000 € di RAL',
        profile: 'Ingegnere junior che riceve una controfferta da un’azienda concorrente.',
        problem:
          'Il professionista percepisce attualmente una RAL di 28.000,00 € (circa 1.630 € netti al mese per 13 mensilità). Riceve una proposta di 35.000,00 € (+7.000 € lordi annui). Vuole sapere esattamente a quanti euro netti in più al mese corrisponda questo incremento stipendiale.',
        calculationSteps: [
          'Situazione A (RAL 28.000 €): Imponibile IRPEF = 25.426,80 €; Netto annuo = 21.200,00 €; Netto mensile (13 mensilità) = 1.630,77 €.',
          'Situazione B (RAL 35.000 €): Imponibile IRPEF = 31.783,50 € (i primi 28.000 tassati al 23%, i restanti 3.783,50 tassati al 35%); Netto annuo = 25.150,00 €; Netto mensile (13 mensilità) = 1.934,61 €.',
          'Differenza netta annuale effettiva: 25.150 - 21.200 = +3.950,00 € netti all’anno.',
          'Differenza netta mensile sul conto corrente: 1.934,61 - 1.630,77 = +303,84 € netti al mese.',
          'Aliquota marginale effettiva assorbita tra tasse e detrazioni minori: (7.000 - 3.950) / 7.000 = 43,57% di prelievo fiscale complessivo sull’aumento.',
        ],
        result: 'A fronte di un aumento lordo di 538 € al mese (+7.000/13), l’incremento netto in tasca è di circa 304 € al mese.',
        lesson:
          'La tassazione marginale italiana riduce l’effetto degli aumenti lordi a causa dell’ingresso nello scaglione al 35% e dell’erosione progressiva delle detrazioni.',
      },
      {
        title: 'Studio di Caso CCNL: Confronto tra 13 Mensilità (Metalmeccanico) e 14 Mensilità (Terziario)',
        profile: 'Impiegata amministrativa che deve scegliere tra due offerte di lavoro con identica RAL di 32.000 euro.',
        problem:
          'La prima proposta adotta il CCNL Metalmeccanico (13 mensilità), mentre la seconda applica il CCNL Commercio e Terziario (14 mensilità). L’impiegata desidera capire quale soluzione offra la migliore liquidità mensile per far fronte alla rata del mutuo casa.',
        calculationSteps: [
          'Netto annuo complessivo identico per entrambe le opzioni: circa 23.600,00 € a parità di detrazioni fiscali.',
          'Opzione 13 mensilità (Metalmeccanico): 23.600 / 13 = 1.815,38 € netti al mese per 12 mesi più tredicesima a dicembre.',
          'Opzione 14 mensilità (Commercio): 23.600 / 14 = 1.685,71 € netti al mese per 12 mesi, più quattordicesima a luglio e tredicesima a dicembre.',
          'Differenziale mensile ordinario: 1.815,38 - 1.685,71 = 129,67 € al mese di liquidità ordinaria in più nella prima opzione.',
        ],
        result: 'Se la priorità è pagare una rata mensile fissa elevata, l’opzione su 13 mensilità offre un flusso di cassa mensile più abbondante; se si preferisce una riserva per le vacanze estive, la quattordicesima è ideale.',
        lesson:
          'A parità di RAL, la ripartizione su 13 o 14 mensilità orienta la gestione dei flussi finanziari familiari.',
      },
    ],
    tableData: {
      title: 'Nuovi Scaglioni di Reddito IRPEF e Aliquote Vigenti in Italia (2024-2026)',
      headers: ['Scaglione di Reddito Imponibile', 'Aliquota Fiscale IRPEF', 'Imposta Dovuta sullo Scaglione', 'Descrizione Categoria Contribuenti'],
      rows: [
        ['Fino a 28.000,00 €', '23%', 'Fino a 6.440,00 €', 'Fascia base (include ex secondo scaglione unificato)'],
        ['Da 28.000,01 a 50.000,00 €', '35%', '23% su 28k + 35% sulla quota eccedente', 'Ceto medio e quadri aziendali'],
        ['Oltre 50.000,00 €', '43%', '14.140 € + 43% sulla quota oltre 50.000 €', 'Dirigenti, manager e professionisti ad alto reddito'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Dividere la RAL direttamente per 12 o 13 per trovare il netto mensile.',
        howToAvoid:
          'La RAL è un valore interamente lordo: per ottenere il netto devi prima sottrarre i contributi previdenziali INPS (9,19%) e poi l’IRPEF netta e le addizionali locali.',
      },
      {
        mistake: 'Credere che superare i 28.000 € di reddito faccia pagare il 35% su tutto lo stipendio.',
        howToAvoid:
          'L’IRPEF è un’imposta progressiva a scaglioni: l’aliquota del 35% si applica unicamente sulla parte di stipendio che eccede i 28.000 euro.',
      },
    ],
    practicalApplications: [
      'Valutazione di proposte di assunzione e lettere d’intenti per cambi di lavoro.',
      'Contrattazione del superminimo individuale assorbibile o non assorbibile in sede di colloquio.',
      'Confronto del netto in busta paga tra contratti su 13 mensilità (Metalmeccanici) e 14 mensilità (Commercio).',
      'Pianificazione del budget familiare e stima della capacità di rimborso per la rata del mutuo.',
    ],
    nlpEntities: [
      {
        name: 'IRPEF (Imposta sul Reddito delle Persone Fisiche)',
        type: 'Imposta Diretta Progressiva',
        description: 'Tributo statale generale che colpisce il reddito complessivo delle persone fisiche con aliquote progressive a scaglioni.',
      },
      {
        name: 'INPS Gestione Lavoratori Dipendenti (IVS)',
        type: 'Ente Previdenziale Pubblico',
        description: 'Gestione previdenziale che incassa i contributi obbligatori del 9,19% per l’invalidità, la vecchiaia e i superstiti.',
      },
      {
        name: 'TUIR (D.P.R. 917/1986)',
        type: 'Testo Unico delle Imposte sui Redditi',
        description: 'Raccolta normativa delle disposizioni fiscali che regolano la determinazione del reddito imponibile e delle detrazioni d’imposta.',
      },
    ],
    glossary: [
      {
        term: 'Retribuzione Annua Lorda (RAL)',
        definition: 'La somma totale delle retribuzioni lorde spettanti al dipendente in un anno prima di qualsiasi trattenuta fiscale o previdenziale.',
      },
      {
        term: 'No Tax Area',
        definition: 'Soglia di reddito annuo (fissata a 8.500 euro per i dipendenti) entro la quale l’IRPEF dovuta viene azzerata dalle detrazioni.',
      },
      {
        term: 'Cuneo Fiscale',
        definition: 'La differenza quantitativa tra il costo totale del lavoro sostenuto dal datore di lavoro e lo stipendio netto intascato dal lavoratore.',
      },
    ],
    limitations:
      'Il calcolo simula la busta paga standard di un lavoratore dipendente a tempo pieno. Eventuali premi di risultato con tassazione agevolata al 5%, fringe benefit o conguagli 730 non sono considerati.',
    faqs: [
      {
        question: 'A quanto ammonta lo stipendio netto mensile con 30.000 euro di RAL?',
        answer:
          'Con una RAL di 30.000 euro nel settore privato su 13 mensilità, lo stipendio netto mensile è di circa 1.720 - 1.750 euro al mese (pari a circa 22.400 euro netti all’anno). Se il contratto prevede 14 mensilità (come nel CCNL Commercio), il netto mensile ordinario scende a circa 1.600 euro al mese, ma si riceve la quattordicesima mensilità a giugno/luglio.',
      },
      {
        question: 'Qual è la differenza tra avere 13 o 14 mensilità sullo stipendio netto?',
        answer:
          'Il totale della RAL annua pattuita non cambia: se hai una RAL di 28.000 euro, riceverai esattamente la medesima cifra netta annuale (circa 21.200 euro). La differenza riguarda esclusivamente la cadenza dei bonifici: con 13 mensilità l’importo mensile è leggermente più alto ed è prevista la tredicesima a dicembre; con 14 mensilità la cifra mensile ordinaria è più bassa ma si riceve un’ulteriore mensilità a giugno (quattordicesima).',
      },
      {
        question: 'Come funzionano i nuovi scaglioni IRPEF?',
        answer:
          'A partire dalla riforma fiscale in vigore per il triennio 2024-2026, gli scaglioni IRPEF sono tre: il 23% per i redditi imponibili fino a 28.000 euro; il 35% per la quota di reddito compresa tra 28.001 e 50.000 euro; il 43% per la sola parte di reddito che supera i 50.000 euro. Chi guadagna 35.000 euro paga quindi il 23% sui primi 28.000 e il 35% solo sui restanti 7.000 euro.',
      },
      {
        question: 'Perché l’Assegno Unico per i figli non è più presente nella busta paga?',
        answer:
          'Dal marzo 2022 l’Assegno Unico e Universale (AUU) ha sostituito integralmente le precedenti detrazioni fiscali per i figli a carico fino a 21 anni e gli assegni al nucleo familiare (ANF) in busta paga. L’Assegno Unico viene erogato direttamente dall’INPS mediante bonifico sul conto corrente del genitore e non compare più come voce di credito nel cedolino dello stipendio.',
      },
      {
        question: 'Cos’è il superminimo e qual è la differenza tra assorbibile e non assorbibile?',
        answer:
          'Il superminimo è una voce retributiva concordata individualmente tra azienda e lavoratore che si somma alla paga base stabilita dal CCNL. Se il superminimo è pattuito come "assorbibile", qualsiasi futuro aumento dei minimi tabellari derivante dai rinnovi sindacali del contratto nazionale ridurrà di pari importo il superminimo, lasciando la retribuzione lorda invariata. Se invece è formalizzato come "non assorbibile", gli aumenti contrattuali si sommano per intero al superminimo.',
      },
      {
        question: 'Come vengono tassati i premi di produzione e i premi di risultato aziendali?',
        answer:
          'I premi di risultato legati a incrementi misurabili di produttività, redditività o qualità aziendale (previsti da accordi sindacali di secondo livello) beneficiano di una speciale tassazione sostitutiva agevolata dell’IRPEF pari al 5% (anziché alle ordinarie aliquote progressive del 23%-43%) fino a un tetto massimo di 3.000 euro annui, riservata ai lavoratori dipendenti con reddito da lavoro dipendente non superiore a 80.000 euro nell’anno precedente.',
      },
      {
        question: 'Cosa sono i fringe benefit e fino a quale importo sono esenti da tasse e contributi?',
        answer:
          'I fringe benefit sono compensi in natura concessi dal datore di lavoro al dipendente, come l’auto aziendale a uso promiscuo, i buoni pasto, le polizze sanitarie o il rimborso delle utenze domestiche di luce e gas. La normativa fiscale stabilisce una soglia di esenzione generale da IRPEF e contributi INPS fino a 1.000 euro annui per la generalità dei dipendenti, elevata a 2.000 euro per i lavoratori con figli fiscalmente a carico.',
      },
      {
        question: 'Come incide il contratto di apprendistato professionalizzante sullo stipendio netto?',
        answer:
          'Il contratto di apprendistato professionalizzante è particolarmente conveniente sul piano retributivo netto: l’aliquota contributiva a carico dell’apprendista è ridotta per legge al 5,84% (rispetto al 9,19% standard dei contratti ordinari). Questa minore trattenuta previdenziale si traduce, a parità di retribuzione lorda imponibile, in un cedolino netto mensile visibilmente più generoso nei primi anni di inserimento lavorativo.',
      },
    ],
    relatedToolSlugs: ['calcolo-tfr', 'calcolo-rata-mutuo', 'calcolo-isee'],
    relatedArticleSlugs: ['da-ral-a-netto-come-si-calcola-lo-stipendio', 'guida-calcolo-tfr-liquidazione'],
  },

  // 29. SIMULATORE ISEE
  'calcolo-isee': {
    slug: 'calcolo-isee',
    h1: 'Simulatore Calcolo ISEE Online: Guida DSU, Parametri Patrimoniali e Scala di Equivalenza',
    introHeading: 'Simula il valore indicativo dell’ISEE ordinario del tuo nucleo familiare',
    introText:
      'L’Indicatore della Situazione Economica Equivalente (ISEE) è il parametro ufficiale adottato dalla Pubblica Amministrazione italiana, dall’INPS, dai Comuni e dalle Università per valutare le reali condizioni economiche dei nuclei familiari che richiedono prestazioni sociali agevolate, bonus governativi, riduzioni delle tasse universitarie, asili nido gratuiti o agevolazioni sulle tariffe di mensa e trasporti. Calcolare in via preventiva una stima attendibile dell’ISEE consente di pianificare le domande di sussidio con tempestività. Questo simulatore didattico elabora la stima dell’ISEE ordinario applicando la formula ministeriale.',
    secondaryIntroText:
      'Istituito dal D.Lgs. 109/1998 e profondamente riformato dal D.P.C.M. 5 dicembre 2013, n. 159, l’ISEE non misura semplicemente il reddito percepito, ma combina in una formula ponderata la componente reddituale (ISR), la componente patrimoniale mobiliare e immobiliare (ISP) e la composizione anagrafica del nucleo familiare tramite la Scala di Equivalenza e le relative maggiorazioni per disabilità o carichi familiari. Il nostro strumento rispetta fedelmente la struttura di calcolo della Dichiarazione Sostitutiva Unica (DSU).',
    formulaSection: {
      formulaTitle: 'La Formula Ufficiale dell’ISEE Ordinario (D.P.C.M. 159/2013)',
      formulaText: 'ISE = ISR (Indicatore Situazione Reddituale) + 20% × ISP (Indicatore Situazione Patrimoniale)\nISEE = ISE / Parametro Scala di Equivalenza (SE)',
      explanation:
        'La formula ministeriale parte dalla determinazione dell’Indicatore della Situazione Economica (ISE), ottenuto sommando l’ISR (redditi complessivi del nucleo al netto delle franchigie di locazione o spese sanitarie) al 20% dell’ISP (patrimonio mobiliare su conti correnti e investimenti oltre le franchigie più il patrimonio immobiliare ai fini IMU al netto dei mutui residui). L’ISE complessivo viene infine diviso per il parametro della Scala di Equivalenza, che assegna un coefficiente numerico in funzione del numero dei componenti del nucleo.',
      steps: [
        'Somma i redditi complessivi IRPEF di tutti i componenti del nucleo familiare (due anni antecedenti alla DSU).',
        'Calcola il saldo e la giacenza media dei conti correnti, libretti e titoli al 31 dicembre (applicando la franchigia mobiliare da 6.000 a 10.000 €).',
        'Determina il valore ai fini IMU degli immobili di proprietà, sottraendo la franchigia sulla prima casa (fino a 52.500 € o valore capitale mutuo residuo).',
        'Somma il 20% del patrimonio complessivo netto ai redditi per ottenere l’ISE.',
        'Dividi l’ISE per il parametro della scala di equivalenza (es. 1,00 per 1 persona; 1,57 per 2; 2,04 per 3; 2,46 per 4; 2,85 per 5 componenti).',
      ],
    },
    howToUse: {
      steps: [
        'Indica il numero totale dei componenti che compongono il tuo nucleo familiare convivente.',
        'Inserisci la somma dei redditi netti o lordi dei membri della famiglia.',
        'Indica il patrimonio mobiliare complessivo (somma dei conti correnti, conti deposito e investimenti).',
        'Inserisci il valore degli immobili posseduti e l’eventuale debito residuo del mutuo.',
        'Visualizza la stima orientativa del tuo ISEE ordinario e le principali fasce di accesso ai bonus sociali.',
      ],
      tips: [
        'La legge di bilancio recente ha previsto l’esclusione dal calcolo dell’ISEE dei Titoli di Stato italiani (BTP, BOT, CCT) e dei buoni postali fruttiferi fino a un tetto massimo di 50.000 euro per nucleo familiare.',
        'Per studenti universitari indipendenti è richiesto che lo studente abbia risieduto fuori dall’abitazione di origine da almeno due anni in un alloggio non di proprietà della famiglia e abbia prodotto un reddito autonomo adeguato.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Scala di Equivalenza e le Maggiorazioni per Minori e Disabilità',
        paragraphs: [
          'La Scala di Equivalenza è il moltiplicatore matematico fondamentale che consente di rendere comparabili i bilanci di famiglie di dimensioni differenti. Il parametro base è fissato a 1,00 per i nuclei composti da una sola persona, sale a 1,57 per le famiglie con 2 componenti, a 2,04 per 3 componenti, a 2,46 per 4 persone e a 2,85 per i nuclei con 5 membri (con un incremento ulteriore di 0,35 per ciascun componente aggiuntivo).',
          'A questi parametri base si aggiungono specifiche maggiorazioni sociali stabilite dall’Allegato 1 del D.P.C.M. 159/2013: una maggiorazione di 0,20 per nuclei con tre o più figli; una maggiorazione di 0,35 per famiglie con almeno 4 figli; una maggiorazione di 0,20 in caso di figli minori in cui entrambi i genitori abbiano svolto attività lavorativa per almeno sei mesi nell’anno; e maggiorazioni specifiche variabili per ciascun componente affetto da disabilità media, grave o non autosufficienza.',
        ],
      },
      {
        heading: 'L’ISEE Universitario (ISEE-U) e lo Status di Studente Indipendente',
        paragraphs: [
          'Per l’accesso alle borse di studio regionali e all’esonero dalle tasse universitarie (No Tax Area studenti fino a 22.000 euro di ISEE parificato), gli atenei italiani richiedono una specifica attestazione denominata ISEE Universitario. Questa attestazione valuta la condizione economica della famiglia di origine anche qualora lo studente abbia trasferito altrove la propria residenza anagrafica, a meno che non soddisfi contemporaneamente due stringenti requisiti legali per essere considerato "studente autonomo o indipendente".',
          'Per essere riconosciuto indipendente, lo studente deve aver risieduto fuori dall’unità abitativa della famiglia di origine da almeno due anni rispetto alla data di presentazione della DSU, in un immobile non appartenente a un membro del nucleo d’origine. Inoltre, deve aver maturato un’adeguata capacità di reddito personale da lavoro dipendente o assimilato fiscalmente dichiarato, non inferiore a 9.000 euro annui. Qualora manchi anche solo uno di questi due requisiti, lo studente viene attratto d’ufficio nel nucleo economico dei genitori.',
        ],
      },
      {
        heading: 'Le Franchigie sul Patrimonio Mobiliare e sull’Abitazione Principale',
        paragraphs: [
          'Il calcolo dell’ISEE mitiga l’impatto del risparmio accumulato e della casa di proprietà attraverso un articolato sistema di franchigie protettive. Sul fronte del patrimonio mobiliare (conti correnti, libretti di risparmio, azioni, obbligazioni e fondi comuni), la normativa accorda una detrazione base di 6.000 euro per i nuclei composti da una sola persona, incrementata di 2.000 euro per ogni componente successivo al primo fino a un tetto massimo di 10.000 euro (maggiorato ulteriormente di 1.000 euro per ciascun figlio a partire dal terzo).',
          'Sul versante immobiliare, il valore ai fini IMU dell’abitazione di residenza del nucleo familiare viene azzerato fino a un valore massimo di 52.500 euro (incrementato di 2.500 euro per ciascun figlio convivente successivo al secondo). Se sulla casa grava un contratto di mutuo ipotecario residuo, la franchigia è alternativa al debito residuo e viene detratto l’importo del capitale ancora da rimborsare alla banca al 31 dicembre, qualora superiore. Queste franchigie evitano che famiglie con una prima casa modesta e modesti risparmi vengano ingiustamente escluse dai sussidi.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Simulato per Famiglia di 3 Persone in Affitto',
        scenario: 'Nucleo composto da genitori e un figlio minore (parametro scala di equivalenza = 2,04). Redditi totali del nucleo pari a 34.000,00 €. Patrimonio mobiliare sui conti di 15.000,00 € (con franchigia di 10.000 €). Nessun immobile di proprietà, canone annuo di locazione pagato di 6.000,00 €.',
        solution: 'ISR (Reddito netto con detrazione affitto fino a 7.000 €): 34.000 - 6.000 = 28.000,00 €. ISP (Patrimonio mobiliare eccedente franchigia): 15.000 - 10.000 = 5.000,00 €. Quota 20% del patrimonio: 5.000 × 0,20 = 1.000,00 €. ISE = 28.000 + 1.000 = 29.000,00 €. ISEE = ISE / 2,04 = 29.000 / 2,04 = 14.215,69 €. L’ISEE stimato è di circa 14.215 €.',
      },
      {
        title: 'Calcolo per Persona Singola Proprietaria di Prima Casa con Mutuo',
        scenario: 'Lavoratore single (parametro SE = 1,00) con reddito annuo di 22.000 €. Conto corrente con saldo di 8.000 € (franchigia 6.000 €). Abitazione con valore catastale IMU di 90.000 € e mutuo residuo di 75.000 €.',
        solution: 'Patrimonio mobiliare netto: 8.000 - 6.000 = 2.000 €. Patrimonio immobiliare netto (valore IMU meno mutuo residuo): 90.000 - 75.000 = 15.000 €. ISP totale: 2.000 + 15.000 = 17.000 €. Quota 20% ISP: 3.400 €. ISE: 22.000 + 3.400 = 25.400 €. ISEE (SE 1,00): 25.400 / 1,00 = 25.400,00 €.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Universitario: Accesso alla "No Tax Area" e Borsa di Studio Regionale',
        profile: 'Famiglia di 4 persone con una figlia immatricolata all’Università degli Studi di Bologna.',
        problem:
          'La studentessa vuole verificare se la famiglia rientri nella No Tax Area universitaria nazionale (fissata per legge a 22.000 € di ISEE parificato) per ottenere l’esenzione totale dal pagamento delle tasse universitarie e concorrere all’assegnazione della borsa di studio per il diritto allo studio (ER.GO).',
        calculationSteps: [
          'Composizione nucleo: 4 componenti (Parametro Scala Equivalenza = 2,46).',
          'Redditi complessivi del nucleo: 38.000,00 €.',
          'Patrimonio mobiliare al netto delle franchigie: 8.000,00 € (quota 20% = 1.600 €).',
          'Patrimonio immobiliare residuo al netto del mutuo sulla prima casa: 12.000,00 € (quota 20% = 2.400 €).',
          'Calcolo ISE: 38.000 + 1.600 + 2.400 = 42.000,00 €.',
          'Calcolo ISEE Universitario: 42.000 / 2,46 = 17.073,17 €.',
        ],
        result: 'Con un ISEE di 17.073 €, la studentessa si colloca ampiamente sotto la soglia dei 22.000 €, conquistando l’esenzione totale dalle tasse di iscrizione e la massima priorità per l’alloggio universitario.',
        lesson:
          'La simulazione preventiva dell’ISEE consente di pianificare le scadenze accademiche e usufruire dei benefici del Diritto allo Studio universitario.',
      },
      {
        title: 'Studio di Caso Familiare: Richiesta Bonus Asilo Nido con ISEE Sotto i 25.000 Euro',
        profile: 'Coppia di neogenitori con due gemelli iscritti all’asilo nido comunale.',
        problem:
          'La retta mensile del nido è di 450 euro a bambino. Per ottenere il rimborso massimo previsto dal Bonus Asilo Nido INPS (pari a 3.000 euro all’anno per ciascun figlio), la famiglia deve attestare un ISEE minorenni non superiore a 25.000 euro.',
        calculationSteps: [
          'Determinazione del parametro di scala: 4 persone (coppia + 2 figli minori) = 2,46.',
          'Verifica della componente reddituale ISR e applicazione della franchigia patrimoniale sui conti correnti.',
          'Elaborazione della DSU precompilata sul portale INPS con rilascio del valore ISEE minorenni attestato a 21.450,00 €.',
          'Presentazione della domanda telematica all’INPS allegando le quietanze di pagamento mensili delle rette.',
        ],
        result: 'La famiglia ottiene il contributo massimo INPS di 6.000 euro complessivi annui (3.000 € a bambino), coprendo oltre il 70% dei costi educativi sostenuti.',
        lesson:
          'Il monitoraggio costante dell’ISEE minorenni sblocca importanti agevolazioni per la prima infanzia e alleggerisce il bilancio familiare.',
      },
    ],
    tableData: {
      title: 'Parametri della Scala di Equivalenza Ufficiale (D.P.C.M. 159/2013)',
      headers: ['Numero Componenti Nucleo Familiare', 'Parametro Base Scala di Equivalenza', 'Maggiorazioni Frequenti Applicabili'],
      rows: [
        ['1 Componente', '1,00', 'Nessuna maggiorazione ordinaria'],
        ['2 Componenti', '1,57', '+0,20 se presente componente con disabilità media'],
        ['3 Componenti', '2,04', '+0,20 se presenti 3 figli a carico'],
        ['4 Componenti', '2,46', '+0,35 se presenti 4 o più figli a carico'],
        ['5 Componenti', '2,85', '+0,20 per entrambi i genitori lavoratori con minori'],
        ['Oltre 5 Componenti', '2,85 + 0,35 per ogni membro in più', '+0,50 per disabilità non autosufficiente'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Pensare che l’ISEE corrisponda semplicemente al reddito lordo o netto della busta paga.',
        howToAvoid:
          'L’ISEE combina redditi di due anni prima, patrimoni mobiliari, immobili e composizione familiare diviso per la scala di equivalenza.',
      },
      {
        mistake: 'Considerare solo il saldo del conto corrente al 31 dicembre ignorando la giacenza media annua.',
        howToAvoid:
          'Per legge si assume il valore maggiore tra il saldo al 31 dicembre e la giacenza media annua del conto corrente.',
      },
    ],
    practicalApplications: [
      'Accesso all’Assegno Unico e Universale (AUU) per figli a carico con importo massimo perequato.',
      'Esenzione totale o parziale dalle tasse universitarie (No Tax Area studenti fino a 22.000 €).',
      'Iscrizione ad asili nido comunali con tariffa agevolata e richiesta del Bonus Asilo Nido INPS.',
      'Richiesta dei Bonus Sociali sulle bollette di energia elettrica, gas metano e servizio idrico integrato.',
    ],
    nlpEntities: [
      {
        name: 'INPS (Portale ISEE Precompilato)',
        type: 'Ente Previdenziale e Gestore ISEE',
        description: 'Istituto che gestisce la banca dati ISEE e rilascia l’attestazione ufficiale telematica tramite DSU precompilata.',
      },
      {
        name: 'D.P.C.M. 5 dicembre 2013, n. 159',
        type: 'Decreto Ministeriale di Riforma ISEE',
        description: 'Regolamento concernente la revisione delle modalità di determinazione e i campi di applicazione dell’ISEE.',
      },
      {
        name: 'Dichiarazione Sostitutiva Unica (DSU)',
        type: 'Dichiarazione Fiscale Ufficiale',
        description: 'Documento che contiene le informazioni anagrafiche, reddituali e patrimoniali necessarie per il rilascio dell’ISEE.',
      },
    ],
    glossary: [
      {
        term: 'Giacenza Media Annua',
        definition: 'La media degli importi a credito sul conto corrente calcolata dividendo la somma dei saldi giornalieri per 365 giorni.',
      },
      {
        term: 'Scala di Equivalenza',
        definition: 'Coefficiente numerico parametrato al numero dei componenti familiari utilizzato per rapportare l’ISE alla dimensione del nucleo.',
      },
      {
        term: 'ISE (Indicatore Situazione Economica)',
        definition: 'Valore assoluto derivante dalla somma tra redditi netti e il 20% dei patrimoni, prima di applicare la scala di equivalenza.',
      },
    ],
    limitations:
      'Questo simulatore ha finalità puramente orientative e didattiche. L’unica attestazione ISEE legalmente valida è quella rilasciata dall’INPS a seguito della presentazione della DSU formale.',
    faqs: [
      {
        question: 'Qual è la differenza principale tra ISE e ISEE?',
        answer:
          'L’ISE (Indicatore della Situazione Economica) è il valore assoluto della ricchezza della famiglia, ottenuto sommando i redditi al 20% dei patrimoni mobiliari e immobiliari. L’ISEE (Indicatore della Situazione Economica Equivalente) è invece il rapporto tra l’ISE e il parametro della Scala di Equivalenza, che tiene conto del numero di persone che compongono la famiglia e delle loro condizioni (minori, disabilità).',
      },
      {
        question: 'Quali documenti servono per calcolare l’ISEE ufficiale presso il CAF o l’INPS?',
        answer:
          'Per la compilazione della DSU servono: i documenti d’identità e codici fiscali di tutti i componenti del nucleo; la dichiarazione dei redditi (Modello 730 o CU) di due anni prima; i saldi e le giacenze medie al 31 dicembre di conti correnti, libretti postali, carte prepagate e investimenti finanziari; la visura catastale degli immobili di proprietà e la quota di mutuo residuo al 31 dicembre; l’eventuale contratto di affitto registrato per chi vive in locazione.',
      },
      {
        question: 'I Titoli di Stato (BTP e Buoni Fruttiferi Postali) sono esclusi dall’ISEE?',
        answer:
          'La Legge di Bilancio ha introdotto l’esclusione dal calcolo dell’ISEE dei titoli di Stato italiani (BOT, BTP, CCT) e dei prodotti finanziari di raccolta del risparmio con obbligo di rimborso assistito dalla garanzia dello Stato (come i Buoni Postali Fruttiferi emessi da Cassa Depositi e Prestiti) fino a un limite complessivo massimo di 50.000 euro per nucleo familiare, previa attuazione del relativo regolamento ministeriale.',
      },
      {
        question: 'Cos’è l’ISEE Corrente e quando è possibile richiederlo?',
        answer:
          'L’ISEE Corrente è una versione aggiornata dell’indicatore calcolata sui redditi e patrimoni degli ultimi 12 mesi (o ultimi 2 mesi per lavoratori dipendenti licenziati), anziché su quelli di due anni prima. Può essere richiesto qualora si sia verificata una variazione della situazione lavorativa (licenziamento, cassa integrazione) o una riduzione superiore al 25% del reddito complessivo del nucleo, oppure una riduzione superiore al 20% della situazione patrimoniale.',
      },
      {
        question: 'In quale data scade l’attestazione ISEE ogni anno?',
        answer:
          'Tutte le attestazioni ISEE ordinarie, universitarie o minorenni rilasciate nel corso dell’anno solare hanno una scadenza unificata fissata per legge al 31 dicembre dell’anno in cui sono state sottoscritte. A partire dal 1° gennaio dell’anno successivo, l’attestazione decade automaticamente ed è necessario presentare una nuova Dichiarazione Sostitutiva Unica (DSU) per non perdere la continuità dei benefici economici come l’Assegno Unico.',
      },
      {
        question: 'Come incide il patrimonio detenuto all’estero nel computo dell’ISEE?',
        answer:
          'I cittadini italiani e stranieri residenti in Italia devono dichiarare obbligatoriamente nella DSU anche tutti i beni patrimoniali posseduti all’estero. I conti correnti e i depositi esteri vanno valorizzati al saldo e giacenza media al 31 dicembre convertiti in Euro al cambio ufficiale, mentre gli immobili esteri concorrono al calcolo sulla base del valore definito ai fini dell’IVIE (Imposta sul Valore degli Immobili all’Estero).',
      },
      {
        question: 'Cosa si intende per ISEE Minorenni per genitori non sposati e non conviventi?',
        answer:
          'L’ISEE Minorenni è la speciale attestazione richiesta per prestazioni destinate ai figli di genitori non coniugati tra loro e con residenze anagrafiche distinte. Qualora il genitore non convivente abbia riconosciuto il figlio ma non versi assegni di mantenimento stabiliti dal giudice e non sia sposato con altri, la sua situazione reddituale e patrimoniale viene inclusa nel calcolo dell’ISEE del minore come "componente attratta" o "genitore aggregato".',
      },
      {
        question: 'Come influiscono le autovetture e i motoveicoli nel calcolo dell’ISEE?',
        answer:
          'Nel Quadro A della DSU è obbligatorio indicare la targa di tutti gli autoveicoli, motoveicoli di cilindrata pari o superiore a 500 cc e imbarcazioni da diporto posseduti dai membri del nucleo alla data di presentazione. Il valore commerciale dei veicoli non viene sommato monetariamente all’ISEE, ma serve all’INPS e all’Agenzia delle Entrate per verificare l’attendibilità fiscale complessiva della famiglia.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-codice-fiscale'],
    relatedArticleSlugs: ['guida-pratica-calcolo-isee', 'da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },

  // 30. CALCOLO RATA MUTUO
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
        'Regola bancaria del merito creditizio: la rata del mutuo non dovrebbe superare il 30%-35% del reddito netto mensile complessivo del nucleo familiare (rapporto Rata/Reddito).',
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
          'Il rapporto rata-reddito misura invece la sostenibilità mensile del pagamento: la rata complessiva non deve eccedere il 30%-35% delle entrate nette mensili dimostrabili del nucleo familiare, tenendo conto anche di eventuali altri finanziamenti attivi (prestiti personali, cessioni del quinto o rate auto). Qualora la rata superi tale soglia, la banca respingerà la domanda o richiederà l’intervento di un terzo fideiussore garante (genitori) con patrimonio capiente.',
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
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-percentuale'],
    relatedArticleSlugs: ['guida-piano-ammortamento-mutuo', 'da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },
};
