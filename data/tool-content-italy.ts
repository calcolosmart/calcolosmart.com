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
    relatedArticleSlugs: ['guida-calcolo-tfr-liquidazione'],
  },
  'calcolo-stipendio-netto': {
    slug: 'calcolo-stipendio-netto',
    h1: 'Simulatore Indicativo Stipendio Netto dal Lordo (RAL) nel 2026',
    introHeading: 'Stima il netto annuo e mensile a partire dalla RAL con ipotesi fiscali dichiarate',
    introText:
      'Il simulatore applica le aliquote IRPEF 2026 del 23% fino a 28.000 euro, 33% sulla quota tra 28.000 e 50.000 euro e 43% oltre 50.000 euro. Sottrae inoltre un’ipotesi contributiva del 9,19%, applica una formula semplificata per la detrazione da lavoro dipendente e consente di inserire percentuali indicative per le addizionali regionali e comunali. Il risultato è una stima di scenario, non un cedolino paga.',
    secondaryIntroText:
      'La busta paga reale dipende dal settore e dal contratto, dalla contribuzione applicabile, dai giorni di lavoro, dal reddito complessivo, dalle detrazioni e dai crediti spettanti, dalle addizionali deliberate dal Comune e dalla Regione e da altri elementi individuali. Il simulatore non copre tutte queste casistiche e non calcola il trattamento integrativo o ogni misura di riduzione del cuneo fiscale.',
    formulaSection: {
      formulaTitle: 'Struttura semplificata del calcolo',
      formulaText: 'Imponibile indicativo = RAL - (RAL × 9,19%)\nIRPEF lorda 2026 = 23% fino a 28.000 € + 33% tra 28.000 e 50.000 € + 43% oltre 50.000 €\nIRPEF netta indicativa = IRPEF lorda - detrazione da lavoro dipendente stimata\nNetto annuo indicativo = RAL - contributi - IRPEF netta - addizionali inserite',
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
        heading: 'Aliquote IRPEF 2026 e progressività',
        paragraphs: [
          'Per il periodo d’imposta 2026 gli scaglioni nazionali utilizzati nel calcolo IRPEF sono: 23% fino a 28.000 euro, 33% sulla parte di reddito superiore a 28.000 e fino a 50.000 euro e 43% sulla parte che supera 50.000 euro. L’imposta è progressiva: l’aliquota superiore si applica solo alla quota ricadente nel relativo scaglione, non a tutto il reddito.',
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
        howToAvoid: 'L’IRPEF è progressiva: il 33% si applica soltanto alla quota tra 28.000 e 50.000 euro.',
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
        answer: 'Usa il 23% fino a 28.000 euro, il 33% sulla quota tra 28.000 e 50.000 euro e il 43% sulla quota oltre 50.000 euro.',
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
    relatedToolSlugs: ['calcolo-tfr', 'calcolo-isee', 'calcolo-rata-mutuo'],
    relatedArticleSlugs: ['da-ral-a-netto-come-si-calcola-lo-stipendio'],
  },
  'calcolo-isee': {
    slug: 'calcolo-isee',
    h1: 'Modello Didattico ISEE Semplificato: Redditi, Patrimoni e Scala Familiare',
    introHeading: 'Comprendi in modo indicativo il rapporto tra redditi, patrimoni e composizione del nucleo',
    introText:
      'Questo strumento è un esercizio didattico che mostra come redditi, patrimonio e scala familiare possono incidere su un indicatore economico. Non calcola un ISEE ordinario valido, non prepara la DSU e non può determinare l’accesso a bonus o prestazioni sociali. Il modello usa poche variabili e alcune ipotesi fisse, mentre il calcolo ufficiale richiede dati e regole molto più articolati.',
    secondaryIntroText:
      'L’ISEE è calcolato secondo il D.P.C.M. 159/2013 e successive modifiche, con redditi e patrimoni riferiti ai periodi previsti dalla DSU, franchigie e maggiorazioni specifiche. Nel 2026 l’INPS ha inoltre introdotto criteri più favorevoli per alcune prestazioni familiari e per l’inclusione, con specifiche regole sulla casa di abitazione e sulla composizione del nucleo. Questo modello non riproduce tali aggiornamenti né le regole particolari delle singole prestazioni.',
    formulaSection: {
      formulaTitle: 'Formula didattica utilizzata dal modello',
      formulaText: 'ISE simulato = reddito inserito - canone di locazione riconosciuto + 20% × patrimonio netto semplificato\nValore simulato = ISE simulato / coefficiente familiare preimpostato',
      explanation:
        'Il calcolatore applica una franchigia fissa al patrimonio mobiliare e riconosce il canone di locazione fino a un limite impostato nel codice. Applica una scala familiare di base e un’aggiunta semplificata per le persone con disabilità. Non calcola tutte le voci reddituali e patrimoniali previste dalla DSU né i trattamenti specifici per figli, disabilità, studenti universitari o prestazioni sociali.',
      steps: [
        'Inserisci un reddito familiare complessivo indicativo.',
        'Inserisci patrimonio mobiliare e patrimonio immobiliare oltre la prima casa.',
        'Indica il canone di locazione annuo, se pertinente.',
        'Inserisci il numero di componenti e il numero di persone con disabilità.',
        'Leggi il risultato come esercizio didattico, non come attestazione o previsione di ammissibilità a bonus.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci il numero dei componenti del nucleo che vuoi rappresentare nell’esempio.',
        'Inserisci il reddito complessivo ipotizzato.',
        'Indica il patrimonio mobiliare e gli immobili oltre la prima casa.',
        'Aggiungi il canone annuo di locazione e le persone con disabilità, se pertinenti allo scenario.',
        'Confronta come variano i valori del modello quando modifichi gli input.',
      ],
      tips: [
        'Non inserire il risultato in una domanda di prestazione e non usarlo per stabilire l’accesso a un beneficio.',
        'L’INPS applica per il 2026 regole specifiche per alcune prestazioni, compresi adeguamenti sulle franchigie della casa di abitazione e sulle maggiorazioni per figli: il modello non li applica.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Perché il calcolo ufficiale è più articolato',
        paragraphs: [
          'La DSU raccoglie informazioni sui componenti del nucleo, sui redditi, sui patrimoni mobiliari e immobiliari, sulle giacenze, sui mutui residui e su ulteriori condizioni familiari. Le regole prevedono franchigie, esclusioni, maggiorazioni e nuclei differenti in funzione della prestazione richiesta. Un modello che considera soltanto alcune variabili non può ricostruire tutti questi passaggi.',
          'Nel 2026 l’INPS ha aggiornato le procedure per specifiche prestazioni familiari e di inclusione, introducendo tra l’altro franchigie più elevate sull’abitazione principale e maggiorazioni legate ai figli. Questi criteri non devono essere generalizzati a ogni tipologia di ISEE e non sono inclusi nella simulazione presente sul sito.',
        ],
      },
      {
        heading: 'Dove ottenere il valore valido',
        paragraphs: [
          'Per il valore ufficiale utilizza la DSU precompilata o il servizio ISEE dell’INPS, oppure chiedi assistenza a un CAF. Per valutare l’ammissibilità a una prestazione, consulta anche i requisiti specifici pubblicati dall’ente che la eroga: una soglia economica non è sempre l’unico criterio richiesto.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Esempio didattico del rapporto tra reddito e patrimonio',
        scenario: 'Si ipotizza un nucleo di tre persone con reddito e patrimoni inseriti nei campi del modello.',
        solution: 'Il modello somma il reddito inserito, sottrae l’eventuale franchigia d’affitto e aggiunge il 20% del patrimonio netto semplificato, quindi divide il risultato per un coefficiente familiare preimpostato. Non è un esempio di DSU reale.',
      },
    ],
    caseStudies: [],
    commonMistakes: [
      {
        mistake: 'Trattare il valore restituito come ISEE ufficiale.',
        howToAvoid: 'Il risultato è una simulazione didattica; richiedi l’attestazione attraverso INPS o CAF.',
      },
      {
        mistake: 'Supporre che tutte le prestazioni utilizzino lo stesso ISEE e le stesse soglie.',
        howToAvoid: 'Consulta i requisiti della prestazione specifica e le regole aggiornate per il 2026.',
      },
      {
        mistake: 'Dimenticare esclusioni, franchigie e maggiorazioni non presenti nei campi del calcolatore.',
        howToAvoid: 'Per un calcolo valido usa tutte le informazioni richieste dalla DSU e il servizio ufficiale.',
      },
    ],
    practicalApplications: [
      'Comprendere in modo didattico il rapporto tra reddito, patrimonio e scala familiare.',
      'Confrontare scenari matematici modificando le poche variabili previste dal modello.',
    ],
    nlpEntities: [
      {
        name: 'ISEE',
        type: 'Indicatore economico',
        description: 'Indicatore utilizzato per valutare la situazione economica dei nuclei familiari ai fini delle prestazioni sociali agevolate.',
      },
      {
        name: 'DSU',
        type: 'Dichiarazione',
        description: 'Dichiarazione Sostitutiva Unica usata per ottenere l’attestazione ISEE.',
      },
    ],
    glossary: [
      {
        term: 'ISR',
        definition: 'Indicatore della situazione reddituale del nucleo familiare.',
      },
      {
        term: 'ISP',
        definition: 'Indicatore della situazione patrimoniale del nucleo familiare.',
      },
      {
        term: 'Scala di equivalenza',
        definition: 'Parametro che rapporta la situazione economica alla composizione del nucleo secondo regole previste dalla disciplina ISEE.',
      },
    ],
    limitations:
      'Il modello è una semplificazione didattica e non applica l’intera disciplina ISEE, le regole specifiche 2026 per alcune prestazioni, tutte le franchigie, i trattamenti, le esclusioni e le maggiorazioni. Non è valido per domande di bonus o prestazioni e non determina l’accesso a benefici.',
    faqs: [
      {
        question: 'Il valore mostrato è un ISEE valido?',
        answer: 'No. È un esercizio didattico basato su poche variabili e non sostituisce la DSU o l’attestazione INPS.',
      },
      {
        question: 'Il modello applica le regole ISEE aggiornate nel 2026?',
        answer: 'No. Non riproduce tutte le nuove regole introdotte per alcune prestazioni familiari e di inclusione nel 2026.',
      },
      {
        question: 'Posso usare il risultato per chiedere un bonus?',
        answer: 'No. Consulta il servizio INPS, un CAF e i requisiti specifici della prestazione.',
      },
    ],
    relatedToolSlugs: ['calcolo-stipendio-netto', 'calcolo-tfr', 'calcolo-rata-mutuo'],
    relatedArticleSlugs: ['guida-pratica-calcolo-isee'],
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
