import { ToolLandingContent } from './tool-content-types';

export const MATH_TOOL_CONTENTS: Record<string, ToolLandingContent> = {
  // 1. CALCOLO PERCENTUALE
  'calcolo-percentuale': {
    slug: 'calcolo-percentuale',
    h1: 'Calcolo Percentuale Online: Formule, Variazione e Percentuale Inversa',
    introHeading: 'Tutto ciò che devi sapere sul calcolo delle percentuali nel quotidiano e nel lavoro',
    introText:
      'Il calcolo della percentuale rappresenta una delle competenze aritmetiche basilari più utilizzate in assoluto nel lavoro, nello studio e nella gestione economica familiare. Comprendere la relazione quantitativa tra una frazione e l’intero permette di interpretare statistiche, valutare rendimenti finanziari, verificare sconti commerciali e controllare aumenti contrattuali in busta paga. Questo strumento online gratuito elimina qualunque margine di ambiguità e calcola all’istante la percentuale diretta, la variazione relativa e il calcolo inverso.',
    secondaryIntroText:
      'La notazione percentuale affonda le proprie radici nel commercio dell’antica Roma, dove le tasse sulle aste venivano riscosse in centesimi di valore scambiato. Nel mondo moderno globalizzato, l’impiego dei centesimi decimali costituisce la metrica universale con cui vengono comunicati l’inflazione ISTAT, i tassi di interesse della BCE e i bilanci aziendali. Attraverso questa guida approfondita analizzeremo ogni singola sfaccettatura del calcolo percentuale, fornendo dimostrazioni algebriche rigorose, esempi pratici ed errori cognitivi da evitare.',
    formulaSection: {
      formulaTitle: 'Formulazione Algebrica Ufficiale del Calcolo Percentuale',
      formulaText: 'Valore Percentuale (P) = (Totale Base (N) × Percentuale (%)) / 100',
      explanation:
        'L’equazione fondamentale della percentuale scaturisce dalla proporzione matematica P : N = r : 100, dove P rappresenta il valore parziale cercato, N è la quantità totale di riferimento e r è il tasso percentuale espresso in centesimi. Risolvendo la proporzione per il medio incognito o l’estremo, si possono ricavare con precisione assoluta tutte le grandezze derivate. Nelle applicazioni informatiche e nei fogli di calcolo professionali, la divisione per 100 viene spesso anticipata convertendo il tasso percentuale in numero decimale puro.',
      steps: [
        'Identifica con chiarezza la base totale di riferimento N su cui calcolare l’aliquota.',
        'Determina il tasso percentuale r da applicare (ad esempio 15, 22 o 35).',
        'Moltiplica il totale N per il tasso r per ottenere il valore complessivo del prodotto.',
        'Dividi il risultato per 100 per determinare la quota parziale esatta corrispondente.',
      ],
    },
    howToUse: {
      steps: [
        'Seleziona una delle tre modalità disponibili nel modulo in alto: Calcolo Percentuale Diretta, Variazione Percentuale tra Due Valori oppure Valore Inverso.',
        'Inserisci il primo valore numerico richiesto nel campo designato, utilizzando la virgola o il punto per i decimali.',
        'Digita il secondo parametro (percentuale desiderata o valore finale) per consentire l’elaborazione immediata.',
        'Osserva il risultato visualizzato istantaneamente in tempo reale con il riepilogo dettagliato di tutti i passaggi intermedi.',
        'Utilizza il comodo pulsante di copia negli appunti per incollare il risultato ottenuto nella tua relazione o preventivo.',
      ],
      tips: [
        'Per calcolare a mente il 10% di qualsiasi numero basta spostare la virgola di una posizione verso sinistra, mentre per ottenere il 5% è sufficiente dimezzare il risultato del 10%.',
        'Quando si sommano aumenti percentuali successivi (ad esempio inflazione anno su anno), non bisogna mai sommare algebricamente le percentuali ma moltiplicare i rispettivi fattori di capitalizzazione montante.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'I Tre Grandi Modelli del Calcolo Percentuale e le Loro Applicazioni',
        paragraphs: [
          'Nell’analisi numerica quotidiana non esiste un solo tipo di problema percentuale, bensì tre configurazioni algebriche distinte che rispondono a domande operative differenti. La prima configurazione è il calcolo diretto, in cui si desidera estrarre una specifica frazione centesimale da un valore complessivo noto. Questa operazione viene svolta continuamente quando si calcola l’IVA del 22% su un imponibile di vendita o la commissione spettante a un agente di commercio.',
          'La seconda configurazione fondamentale riguarda la variazione percentuale (nota anche come tasso di crescita o variazione relativa), che misura lo scostamento tra un valore iniziale e un valore finale. Questo indice è cruciale in economia e finanza per valutare se il fatturato aziendale, il costo della vita o il prezzo delle materie prime sia aumentato o diminuito rispetto all’anno precedente. Una variazione positiva indica un incremento, mentre un segno negativo riflette una contrazione o un ribasso di mercato.',
          'La terza configurazione è il calcolo inverso, indispensabile quando si conosce il valore finale (magari comprensivo di imposte o rincari) e si intende risalire alla base originaria di partenza. Molti consumatori e professionisti commettono l’errore madornale di applicare la percentuale di detrazione sul valore finale, dimenticando che la base imponibile di partenza era inferiore. Comprendere questa asimmetria tra calcolo diretto e inverso previene ammanchi di cassa e perdite economiche rilevanti.',
        ],
        subsections: [
          {
            subHeading: 'La Regola del Tre Semplice Applicata ai Centesimi',
            paragraphs: [
              'Ogni calcolo di percentuale si fonda sulla celebre proporzione della regola del tre semplice, insegnata nelle scuole secondarie per risolvere problemi di proporzionalità diretta. Se cento unità di misura contengono un determinato tasso, quante unità ne conterrà la quantità reale esaminata? La proporzione formale si scrive come 100 : r = Totale : Quota.',
              'Applicando la proprietà fondamentale delle proporzioni, secondo cui il prodotto dei medi è costantemente uguale al prodotto degli estremi, la formula si dimostra in modo ineccepibile. Questa formulazione consente di risolvere anche i casi più complessi in cui la percentuale sia superiore al 100%, come accade nel raddoppio o nella triplicazione di un valore iniziale.',
            ],
            listItems: [
              '100 corrisponde alla totalità astratta presa come riferimento convenzionale.',
              'r rappresenta il tasso percentuale concordato o misurato.',
              'Totale è la cifra iniziale o valore assoluto del campione analizzato.',
              'Quota è l’equivalente numerico reale corrispondente alla quota percentuale.',
            ],
          },
        ],
      },
      {
        heading: 'L’Asimmetria tra Aumento e Riduzione Percentuale: Una Trappola Diffusa',
        paragraphs: [
          'Uno dei bias cognitivi più ingannevoli nell’aritmetica popolare riguarda la perfetta reversibilità apparente delle percentuali, che nella realtà matematica non esiste. Se il prezzo di un titolo azionario o di un capo d’abbigliamento scende del 50%, non basterà un aumento del 50% per riportarlo al livello originario, bensì servirà un incremento del 100%. Questo fenomeno deriva dal fatto che la percentuale di decremento viene calcolata su una base più grande, mentre il successivo aumento si applica su una base ormai ridotta.',
          'Allo stesso modo, se uno stipendio subisce un incremento del 20% e l’anno successivo viene ridotto del 20%, il lavoratore non torna alla situazione economica di partenza ma subisce una perdita netta del 4%. Ad esempio, partendo da 1.000 euro, un aumento del 20% porta la cifra a 1.200 euro; una successiva diminuzione del 20% su 1.200 euro sottrae 240 euro, lasciando soltanto 960 euro. Essere consapevoli di questa divergenza è vitale nella contrattazione lavorativa e nella gestione dei portafogli di investimento.',
          'Nei contesti di inflazione elevata monitorati dall’ISTAT o dalla Banca Centrale Europea, questa asimmetria spiega perché la perdita del potere d’acquisto non venga ripristinata automaticamente da incrementi nominali apparentemente identici. Per contrastare gli effetti composti dell’inflazione, le aziende devono ricorrere a calcoli composti pluriennali, utilizzando formule di rivalutazione ponderata conformi agli indici FOI.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo dell’IVA 22% su un Servizio Professionale',
        scenario:
          'Un consulente informatico emette una fattura con un compenso imponibile concordato di 1.850,00 €. Deve calcolare l’imposta sul valore aggiunto al 22% da addebitare al committente.',
        solution:
          'Moltiplicando l’imponibile per 22 e dividendo per 100 (1.850 × 22 / 100) si ottiene un’IVA pari a 407,00 €. Il totale lordo da saldare sarà dunque 1.850 + 407 = 2.257,00 €.',
      },
      {
        title: 'Variazione Percentuale del Fatturato Trimestrale',
        scenario:
          'Un negozio online ha registrato un fatturato di 45.000 € nel primo trimestre dell’anno precedente e di 58.500 € nello stesso periodo dell’anno in corso.',
        solution:
          'La differenza assoluta è pari a 58.500 - 45.000 = +13.500 €. Dividendo per la base iniziale (13.500 / 45.000 = 0,30) e moltiplicando per 100 si ottiene una crescita del +30,00%.',
      },
      {
        title: 'Percentuale di Partecipazione Societaria',
        scenario:
          'In una società a responsabilità limitata con capitale sociale deliberato di 120.000 €, un socio conferisce una quota pari a 18.000 €.',
        solution:
          'La percentuale di quote possedute si determina dividendo il conferimento per il capitale totale: (18.000 / 120.000) × 100 = 15,00% del capitale sociale con diritto di voto.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Aziendale: Redditività del Margine Commerciale vs Ricarico',
        profile: 'Azienda commerciale operante nella distribuzione al dettaglio di articoli per la casa.',
        problem:
          'Il responsabile acquisti compra un prodotto a 80,00 € e decide di applicare un ricarico del 25% sul costo di acquisto, credendo erroneamente che il margine di profitto sulle vendite sia del 25%. Quando il direttore finanziario esamina il conto economico, riscontra una discrepanza tra il margine atteso e l’utile effettivo registrato.',
        calculationSteps: [
          'Prezzo di acquisto originario (costo del venduto): 80,00 €.',
          'Applicazione del ricarico del 25%: 80 × 0,25 = 20,00 € di utile lordo unitario.',
          'Prezzo di vendita al pubblico fissato dall’azienda: 80,00 + 20,00 = 100,00 €.',
          'Calcolo del margine effettivo sul prezzo di vendita: (20,00 / 100,00) × 100 = 20,00%.',
          'Conclusione numerica: a fronte di un ricarico del 25%, il margine commerciale reale è soltanto del 20%.',
        ],
        result:
          'L’azienda realizza un margine del 20% sul fatturato anziché del 25%, con una differenza di 5 punti percentuali che su volumi elevati incide pesantemente sulla sostenibilità aziendale.',
        lesson:
          'Il ricarico si calcola sul costo del bene, mentre il margine commerciale percentuale si calcola sul ricavo di vendita. Confondere queste due percentuali è uno degli errori più frequenti nella gestione d’impresa.',
      },
      {
        title: 'Studio di Caso Personale: Sconto Promozionale Cumulativo nei Saldi Invernali',
        profile: 'Consumatore privato durante la campagna promozionale di fine stagione.',
        problem:
          'Un cliente acquista una giacca dal prezzo di listino di 200,00 €. Il cartellino indica uno sconto del 30% per i saldi di stagione e un ulteriore coupon sconto fedeltà del 20% alla cassa. Il cliente ipotizza di pagare la giacca con uno sconto cumulato del 50%, pagandola 100,00 €.',
        calculationSteps: [
          'Prezzo iniziale di cartellino: 200,00 €.',
          'Primo sconto saldi del 30%: 200 × 0,30 = 60,00 € di risparmio; nuovo prezzo = 140,00 €.',
          'Secondo sconto fedeltà del 20% applicato sul prezzo già scontato: 140 × 0,20 = 28,00 € di ulteriore risparmio.',
          'Prezzo effettivo finale pagato alla cassa: 140,00 - 28,00 = 112,00 €.',
          'Risparmio complessivo ottenuto: 60,00 + 28,00 = 88,00 €.',
          'Sconto percentuale reale calcolato sul prezzo originario: (88 / 200) × 100 = 44,00%.',
        ],
        result:
          'Il cliente paga 112,00 € con uno sconto reale del 44%, anziché i 100,00 € corrispondenti all’ipotetico sconto sommato del 50%.',
        lesson:
          'Gli sconti commerciali successivi si applicano sempre a cascata sul prezzo residuo e non devono mai essere sommati algebricamente tra loro.',
      },
    ],
    tableData: {
      title: 'Tabella Comparativa delle Conversioni Frazione-Decimale-Percentuale',
      description: 'Valori di equivalenza immediata utilizzati nelle stime rapide e nel commercio quotidiano.',
      headers: ['Frazione Semplice', 'Valore Decimale', 'Percentuale Esatta', 'Regola Mentale Rapida'],
      rows: [
        ['1/2', '0,500', '50,00%', 'Dimezzare il valore di partenza'],
        ['1/3', '0,333...', '33,33%', 'Dividere per 3 (un terzo esatto)'],
        ['1/4', '0,250', '25,00%', 'Dimezzare due volte consecutive'],
        ['1/5', '0,200', '20,00%', 'Dividere per 10 e raddoppiare'],
        ['1/8', '0,125', '12,50%', 'Dimezzare un quarto (1/4 diviso 2)'],
        ['1/10', '0,100', '10,00%', 'Spostare la virgola a sinistra di 1 posto'],
        ['1/20', '0,050', '5,00%', 'Calcolare il 10% e dividerlo per 2'],
        ['1/50', '0,020', '2,00%', 'Calcolare l’1% e raddoppiare'],
        ['1/100', '0,010', '1,00%', 'Spostare la virgola a sinistra di 2 posti'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Sommare direttamente percentuali che si riferiscono a basi differenti.',
        explanation:
          'Se un bene costa 100 € e subisce prima un rincaro del 10% e poi un rincaro del 20%, il prezzo finale non è 130 € ma 132 €.',
        howToAvoid:
          'Calcola ogni variazione percentuale a catena sul nuovo valore maturato, oppure moltiplica i coefficienti (1,10 × 1,20 = 1,32).',
      },
      {
        mistake: 'Confondere i punti percentuali con la variazione percentuale relativa.',
        explanation:
          'Se un tasso di interesse sale dal 2% al 3%, è aumentato di 1 punto percentuale, ma la crescita relativa è del 50%.',
        howToAvoid:
          'Specifica sempre se ti riferisci alla differenza aritmetica assoluta (punti) o al tasso di variazione relativo sul valore iniziale.',
      },
      {
        mistake: 'Applicare la formula dello sconto per calcolare il valore originario senza imposte.',
        explanation:
          'Sottrarre il 22% dal totale lordo di una fattura non restituisce l’imponibile corretto perché la base di calcolo è diversa.',
        howToAvoid:
          'Per risalire alla base originaria dividi il valore lordo per il coefficiente di maggiorazione (1 + aliquota/100), ad esempio 1,22 per l’IVA al 22%.',
      },
    ],
    practicalApplications: [
      'Contabilità e Fisco: calcolo di imposte, accise, ritenute d’acconto, detrazioni IRPEF e contributi previdenziali.',
      'Finanza Personale: valutazione degli interessi su conti deposito, TAN e TAEG di mutui e rendimenti di fondi pensione.',
      'Commercio al Dettaglio ed E-commerce: determinazione di sconti promozionali, margini operativi lordi e ricarichi di listino.',
      'Scienza e Statistica: analisi demografiche ISTAT, tassi di campionamento medico ed elaborazione di sondaggi demoscopici.',
      'Gestione Risorse Umane: calcolo del turnover aziendale, incrementi retributivi dei contratti collettivi e quote di assenteismo.',
    ],
    nlpEntities: [
      {
        name: 'ISTAT (Istituto Nazionale di Statistica)',
        type: 'Ente Statistico Governativo',
        description: 'Organo responsabile della rilevazione degli indici dei prezzi al consumo e dei tassi percentuali di inflazione in Italia.',
      },
      {
        name: 'BCE (Banca Centrale Europea)',
        type: 'Istituzione Finanziaria Sovranazionale',
        description: 'Autorità che fissa i tassi percentuali di interesse per la politica monetaria dell’Eurozona.',
      },
      {
        name: 'Regola del Tre Semplice',
        type: 'Standard Matematico Fondamentale',
        description: 'Algoritmo algebrico di proporzionalità diretta utilizzato per risolvere problemi con incognite percentuali.',
      },
    ],
    glossary: [
      {
        term: 'Tasso Percentuale',
        definition: 'Rapporto numerico riferito a cento unità, rappresentato dal simbolo % e utilizzato come moltiplicatore della base.',
      },
      {
        term: 'Variazione Relativa',
        definition: 'Differenza percentuale tra un valore consuntivo e un valore preventivo, rapportata alla grandezza iniziale.',
      },
      {
        term: 'Punto Percentuale',
        definition: 'Unità di misura utilizzata per esprimere la differenza aritmetica assoluta tra due tassi percentuali diversi.',
      },
      {
        term: 'Fattore di Montante',
        definition: 'Coefficiente pari a (1 + r/100) che permette di ottenere con una sola moltiplicazione il valore finale incrementato.',
      },
    ],
    limitations:
      'I calcoli forniti da questo strumento online hanno finalità informative e didattiche. Nelle transazioni commerciali e bancarie reali, occorre considerare le regole di arrotondamento all’eurocentesimo stabilite dalle norme contabili vigenti e dagli usi contrattuali.',
    faqs: [
      {
        question: 'Come si calcola la percentuale di un numero in modo semplice?',
        answer:
          'Per calcolare la percentuale di un numero basta moltiplicare il valore di partenza per il tasso percentuale desiderato e dividere il prodotto per 100. Ad esempio, per trovare il 20% di 150 si calcola (150 × 20) / 100 = 30. Nei calcoli veloci con la calcolatrice è sufficiente moltiplicare direttamente per il valore decimale equivalente, che in questo caso corrisponde a 0,20.',
      },
      {
        question: 'Qual è la differenza tra aumento percentuale e punti percentuali?',
        answer:
          'I punti percentuali indicano la sottrazione aritmetica diretta tra due percentuali, mentre l’aumento percentuale misura la variazione proporzionale rispetto al punto di partenza. Se il tasso di disoccupazione passa dal 10% al 12%, è aumentato di 2 punti percentuali, ma in termini relativi la crescita è stata del 20% (poiché 2 rispetto a 10 corrisponde a un quinto esatto). Questa distinzione è fondamentale per evitare interpretazioni errate di notizie economiche e finanziarie.',
      },
      {
        question: 'Come si calcola la percentuale inversa quando si conosce il totale maggiorato?',
        answer:
          'Per calcolare il valore originario partendo da una cifra già maggiorata da una percentuale, non bisogna mai sottrarre la percentuale direttamente dal totale finale. La procedura corretta consiste nel dividere il valore finale per 1 più la percentuale espressa in frazione decimale (1 + r/100). Ad esempio, se un importo di 122 euro include il 22% di imposta, la base originaria è 122 / 1,22 = 100 euro esatti.',
      },
      {
        question: 'Come si calcola la percentuale tra due numeri per sapere che quota rappresenta uno rispetto all’altro?',
        answer:
          'Per scoprire che quota percentuale rappresenta un numero rispetto a un altro, si divide il valore parziale per il valore totale e si moltiplica il quoziente ottenuto per 100. Ad esempio, se su 80 partecipanti a un concorso pubblico ne sono risultati idonei 28, si calcola (28 / 80) × 100 = 35%. Il 35% del gruppo ha dunque superato con successo la prova di selezione.',
      },
      {
        question: 'Come si calcola uno sconto del 30% su un prezzo di listino?',
        answer:
          'Per calcolare uno sconto del 30% esistono due procedure equivalenti. La prima prevede di calcolare il 30% del prezzo e sottrarlo dal valore originario (ad esempio su 70 euro, 70 × 0,30 = 21 euro di sconto; 70 - 21 = 49 euro). Il metodo più rapido consiste invece nel moltiplicare direttamente il prezzo iniziale per la quota residua che si deve pagare, ossia il 70% (70 × 0,70 = 49 euro).',
      },
      {
        question: 'Perché la somma di due sconti del 20% non equivale a uno sconto del 40%?',
        answer:
          'Due sconti percentuali consecutivi non si possono sommare algebricamente perché il secondo sconto viene calcolato su una base imponibile già ridotta dal primo sconto. Se un prodotto costa 100 euro, il primo sconto del 20% riduce il prezzo a 80 euro. Il secondo sconto del 20% toglie il 20% di 80 euro, ovvero 16 euro, portando il prezzo finale a 64 euro (equivalente a uno sconto totale del 36% e non del 40%).',
      },
      {
        question: 'Come convertire una frazione numerica in percentuale?',
        answer:
          'Per trasformare qualsiasi frazione numerica in percentuale è sufficiente eseguire la divisione tra il numeratore e il denominatore, moltiplicando poi il quoziente decimale ottenuto per 100. Ad esempio, data la frazione 3/8, dividendo 3 per 8 si ottiene 0,375. Moltiplicando 0,375 per 100 si ottiene il 37,5%, che corrisponde con precisione al valore percentuale della frazione considerata.',
      },
      {
        question: 'Come calcolare la variazione percentuale quando il valore iniziale è negativo?',
        answer:
          'Quando il valore iniziale di un indicatore economico o aziendale è negativo (come nel caso di una perdita di bilancio), la formula tradizionale della variazione percentuale richiede di utilizzare il valore assoluto della base al denominatore. La formula corretta diventa quindi ((Valore Finale - Valore Iniziale) / |Valore Iniziale|) × 100. In questo modo si preserva la corretta direzione economica dell’incremento o del decremento.',
      },
    ],
    relatedToolSlugs: ['calcolo-sconto', 'scorporo-iva', 'calcolo-proporzioni'],
    relatedArticleSlugs: ['come-calcolare-percentuale', 'come-funziona-lo-scorporo-iva'],
  },

  // 2. CALCOLO SCONTO
  'calcolo-sconto': {
    slug: 'calcolo-sconto',
    h1: 'Calcolo Sconto Online: Prezzo Finale, Risparmio Reale e Saldi',
    introHeading: 'Guida definitiva per calcolare gli sconti durante lo shopping e le trattative commerciali',
    introText:
      'Il calcolo dello sconto è una delle operazioni matematiche più frequenti durante i periodi di saldi stagionali, il Black Friday, gli acquisti su store online e le negoziazioni di fornitura aziendale. Valutare rapidamente la convenienza di un ribasso permette di evitare acquisti impulsivi, verificare la correttezza del prezzo applicato alla cassa e pianificare il budget con massima trasparenza. Questo calcolatore gratuito determina in tempo reale il prezzo finale scontato, l’importo esatto risparmiato e il prezzo originario a partire da una tariffa già ribassata.',
    secondaryIntroText:
      'La disciplina degli sconti commerciali in Italia è regolamentata rigorosamente dal Codice del Consumo e dalle normative regionali sul commercio, che impongono l’obbligo di esporre chiaramente il prezzo precedente più basso applicato negli ultimi trenta giorni (Direttiva UE Omnibus). Conoscere le formule matematiche dello sconto consente a consumatori e commercianti di dialogare in piena trasparenza, scongiurando finti ribassi e discrepanze di cassa.',
    formulaSection: {
      formulaTitle: 'Formule Matematiche dello Sconto Commerciale',
      formulaText: 'Prezzo Scontato = Prezzo Originale × (1 - Sconto% / 100)\nRisparmio Assoluto = Prezzo Originale × (Sconto% / 100)',
      explanation:
        'Il calcolo dello sconto si fonda sulla sottrazione della frazione percentuale dal totale unitario. Il termine (1 - Sconto% / 100) prende il nome di coefficiente di moltiplicazione o fattore di decurtazione. Moltiplicando il prezzo di cartellino direttamente per questo coefficiente, si ottiene in un unico passaggio il prezzo effettivo da corrispondere al venditore, senza necessità di eseguire la sottrazione in un secondo momento.',
      steps: [
        'Prendi nota del prezzo originario di listino esposto sul cartellino o sul catalogo.',
        'Individua la percentuale di sconto concessa (ad esempio 30%, 40% o 50%).',
        'Moltiplica il prezzo di partenza per la percentuale e dividi per 100 per ottenere il risparmio.',
        'Sottrai il risparmio dal prezzo iniziale per determinare il prezzo finale da saldare.',
      ],
    },
    howToUse: {
      steps: [
        'Inserisci il prezzo originario di partenza nel primo campo del calcolatore.',
        'Digita la percentuale di sconto promessa dalla promozione o dal venditore.',
        'Se hai un secondo sconto o coupon cumulabile, utilizza l’opzione doppio sconto per simulare il calcolo a cascata.',
        'Verifica immediatamente l’importo netto che pagherai e il risparmio effettivo in euro.',
        'Confronta diverse percentuali per individuare la soglia di massima convenienza del tuo acquisto.',
      ],
      tips: [
        'Un metodo fulmineo a mente per calcolare il 30% di sconto: moltiplica il prezzo per 0,7. Ad esempio, per una spesa di 50 euro, 50 × 0,7 = 35 euro.',
        'Se il cartellino riporta "Prendi 3 paghi 2", lo sconto percentuale effettivo sull’intero carrello corrisponde a un terzo del totale, ovvero al 33,33%.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Sconto Diretto, Sconto Cassa e Sconto a Cascata: Differenze Strutturali',
        paragraphs: [
          'Nel commercio al minuto e nei contratti B2B esistono diverse tipologie di sconto con modalità di computo ben distinte. Lo sconto mercantile semplice è quello applicato direttamente sul prezzo di listino di un singolo articolo per renderlo più competitivo sul mercato o per svuotare le giacenze di magazzino. Si tratta della formula più intuitiva per il consumatore finale, dove la riduzione percentuale si applica una sola volta sulla base imponibile esposta.',
          'Nelle relazioni aziendali tra fornitori e distributori si ricorre frequentemente allo sconto finanziario per pronta cassa, riconosciuto qualora la fattura venga saldata entro termini brevissimi (ad esempio entro 10 giorni dall’emissione). Questo sconto premia la liquidità immediata e consente all’azienda acquirente di abbattere il costo effettivo dei beni acquistati, riducendo al contempo il rischio di credito per il fornitore.',
          'La terza variante, particolarmente complessa, è lo sconto a catena o "a cascata", indicato tipicamente con notazioni del tipo "30% + 10% + 5%". Ciascuna percentuale non viene sommata aritmeticamente alla precedente, ma viene calcolata sull’importo residuo risultante dall’applicazione dello sconto immediatamente anteriore. Questo meccanismo genera un ribasso complessivo sensibilmente inferiore rispetto alla somma algebrica delle singole percentuali.',
        ],
      },
      {
        heading: 'La Direttiva Europea Omnibus e la Tutela dai Falsi Saldi',
        paragraphs: [
          'Negli ultimi anni il legislatore europeo ha introdotto norme molto severe per contrastare il fenomeno dei rincari fittizi che precedono i periodi di saldo, recepiti in Italia con il Decreto Legislativo n. 26/2023 di attuazione della Direttiva UE 2019/2161 (Direttiva Omnibus). Tale normativa stabilisce che ogni annuncio di riduzione di prezzo deve obbligatoriamente indicare il prezzo più basso praticato dal professionista nei 30 giorni precedenti l’inizio dell’offerta promozionale.',
          'Questa disposizione impedisce ai commercianti disonesti di gonfiare artificialmente il prezzo di listino nei giorni antecedenti al Black Friday per poi pubblicizzare ribassi apparentemente straordinari del 50% o del 70%. Grazie alla trasparenza imposta dall’AGCM (Autorità Garante della Concorrenza e del Mercato), i consumatori possono ora confrontare lo sconto reale con il prezzo storico effettivo dell’articolo.',
          'L’utilizzo del nostro calcolatore online consente di verificare all’istante la coerenza numerica tra il prezzo barrato, il prezzo scontato e la percentuale dichiarata dal negozio fisico o dal portale e-commerce, individuando immediatamente eventuali discrepanze matematiche o arrotondamenti ingannevoli.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Acquisto di un Elettrodomestico con Sconto Saldi 35%',
        scenario: 'Una lavatrice ha un prezzo iniziale di cartellino di 480,00 €. Il punto vendita applica uno sconto promozionale del 35%.',
        solution: 'Il risparmio ammonta a 480 × 0,35 = 168,00 €. Il prezzo finale pagato dal cliente sarà 480 - 168 = 312,00 €.',
      },
      {
        title: 'Verifica Inversa dello Sconto Reale Applicato',
        scenario: 'Un paio di scarpe costava originariamente 120,00 € e viene proposto in saldo a 84,00 €. Si vuole calcolare la percentuale esatta di sconto.',
        solution: 'La differenza di prezzo è 120 - 84 = 36,00 €. Dividendo per il prezzo iniziale: (36 / 120) × 100 = 30,00% di sconto effettivo.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Commerciale: Confronto tra Promozione "3x2" e Sconto Secco 30%',
        profile: 'Consumatore che deve acquistare prodotti di consumo per la cura della casa.',
        problem:
          'Il consumatore deve acquistare tre flaconi di detersivo dal prezzo unitario di 10,00 € ciascuno. Il Supermercato A offre la promozione "Prendi 3 Paghi 2", mentre il Supermercato B propone uno sconto secco del 30% su ogni singolo flacone. Si vuole capire quale offerta sia più vantaggiosa.',
        calculationSteps: [
          'Prezzo teorico per 3 flaconi a prezzo pieno: 10 × 3 = 30,00 €.',
          'Supermercato A (Offerta 3x2): il cliente paga solo 2 flaconi, quindi 20,00 € totali. Sconto effettivo = (10 / 30) × 100 = 33,33%.',
          'Supermercato B (Sconto 30% su ciascun pezzo): prezzo unitario = 7,00 €; spesa totale per 3 pezzi = 21,00 €. Sconto effettivo = 30,00%.',
          'Differenza monetaria a favore del Supermercato A: 1,00 € di risparmio ulteriore acquistando tutti e 3 i pezzi.',
        ],
        result:
          'La formula 3x2 garantisce un risparmio effettivo del 33,33%, risultando leggermente più vantaggiosa rispetto allo sconto del 30%, a patto che il consumatore necessiti effettivamente di tutti e tre i prodotti.',
        lesson:
          'Le promozioni a volume sono convenienti solo quando si consuma l’intera quantità acquistata, altrimenti lo sconto unitario secco evita sprechi e immobilizzazioni inutili di denaro.',
      },
    ],
    tableData: {
      title: 'Tabella Rapida di Risparmio su Importi Standard nei Saldi',
      headers: ['Prezzo Listino', 'Sconto 20%', 'Sconto 30%', 'Sconto 40%', 'Sconto 50%', 'Sconto 70%'],
      rows: [
        ['25,00 €', '20,00 € (-5 €)', '17,50 € (-7,50 €)', '15,00 € (-10 €)', '12,50 € (-12,50 €)', '7,50 € (-17,50 €)'],
        ['50,00 €', '40,00 € (-10 €)', '35,00 € (-15 €)', '30,00 € (-20 €)', '25,00 € (-25 €)', '15,00 € (-35 €)'],
        ['100,00 €', '80,00 € (-20 €)', '70,00 € (-30 €)', '60,00 € (-40 €)', '50,00 € (-50 €)', '30,00 € (-70 €)'],
        ['150,00 €', '120,00 € (-30 €)', '105,00 € (-45 €)', '90,00 € (-60 €)', '75,00 € (-75 €)', '45,00 € (-105 €)'],
        ['200,00 €', '160,00 € (-40 €)', '140,00 € (-60 €)', '120,00 € (-80 €)', '100,00 € (-100 €)', '60,00 € (-140 €)'],
        ['300,00 €', '240,00 € (-60 €)', '210,00 € (-90 €)', '180,00 € (-120 €)', '150,00 € (-150 €)', '90,00 € (-210 €)'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Pensare che un doppio sconto del 30% + 20% equivalga a uno sconto del 50%.',
        howToAvoid:
          'Ricorda che il secondo sconto del 20% si calcola sul prezzo già ribassato del 30%. Lo sconto totale reale è del 44%.',
      },
      {
        mistake: 'Non verificare il prezzo di partenza prima dell’applicazione dello sconto.',
        howToAvoid:
          'Verifica sempre il prezzo precedente praticato dal commerciante per accertarti che il prezzo di listino non sia stato incrementato artificiosamente.',
      },
    ],
    practicalApplications: [
      'Shopping durante i saldi invernali ed estivi e le campagne promozionali promozionali come il Black Friday.',
      'Contrattazione delle condizioni di acquisto nei canali di fornitura all’ingrosso e distribuzione B2B.',
      'Valutazione di coupon sconto digitali e codici promozionali nei carrelli dei negozi di e-commerce.',
      'Gestione di campagne promozionali e liquidazioni totali per rinnovo locali da parte dei commercianti.',
    ],
    nlpEntities: [
      {
        name: 'AGCM (Autorità Garante della Concorrenza e del Mercato)',
        type: 'Autorità Indipendente di Vigilanza',
        description: 'Ente che vigila sulle pratiche commerciali scorrette e sulla trasparenza dei prezzi e degli sconti pubblicizzati in Italia.',
      },
      {
        name: 'Direttiva UE Omnibus (2019/2161)',
        type: 'Normativa Comunitaria',
        description: 'Direttiva europea recepita in Italia che obbliga a mostrare il prezzo più basso applicato negli ultimi 30 giorni prima di uno sconto.',
      },
    ],
    glossary: [
      {
        term: 'Prezzo Barrato',
        definition: 'Prezzo di listino originario esposto a fini comparativi prima dell’applicazione del ribasso promozionale.',
      },
      {
        term: 'Sconto a Cascata',
        definition: 'Applicazione progressiva di più aliquote di sconto in sequenza, calcolate ciascuna sul valore residuo parziale.',
      },
      {
        term: 'Sconto Cassa',
        definition: 'Abbuono percentuale concesso dal venditore in caso di pagamento tempestivo o contestuale alla fornitura.',
      },
    ],
    limitations:
      'I calcoli sono effettuati con precisione matematica standard. Nei punti vendita fisici e nei sistemi POS possono sussistere regole di arrotondamento all’eurocentesimo stabilite dalle condizioni generali di vendita.',
    faqs: [
      {
        question: 'Come posso calcolare rapidamente lo sconto a mente senza calcolatrice?',
        answer:
          'Il metodo più veloce per calcolare a mente lo sconto consiste nel moltiplicare la cifra per la percentuale tolto lo zero, dividendo poi per 10. Ad esempio, per calcolare il 20% di sconto su 60 euro, moltiplica 6 × 2 = 12 euro di sconto, ottenendo un prezzo finale di 48 euro. Se lo sconto è del 15%, calcola prima il 10% (spostando la virgola) e aggiungi la sua metà esatta.',
      },
      {
        question: 'Come si calcola il prezzo originale prima dello sconto?',
        answer:
          'Per risalire al prezzo di listino di partenza conoscendo solo il prezzo finale scontato e la percentuale applicata, devi dividere il prezzo scontato per (1 - Sconto/100). Ad esempio, se hai pagato una camicia 42 euro con uno sconto del 30%, la formula è 42 / 0,70 = 60 euro. Il prezzo originario di cartellino era dunque esattamente pari a 60 euro.',
      },
      {
        question: 'Che differenza c’è tra sconto e ricarico?',
        answer:
          'Lo sconto è una diminuzione calcolata sul prezzo di vendita finale esposto al pubblico, mentre il ricarico è la maggiorazione percentuale applicata sul costo di acquisto per determinare il prezzo di vendita. Uno sconto del 20% riduce il prezzo di vendita, mentre un ricarico del 20% aumenta il costo del bene. Le due operazioni non sono speculari e coinvolgono basi di calcolo completamente differenti.',
      },
      {
        question: 'Cosa prevede la legge italiana sulla trasparenza dei saldi?',
        answer:
          'In conformità con il Decreto Legislativo n. 26/2023 che ha recepito la direttiva europea Omnibus, i commercianti devono obbligatoriamente esporre il prezzo iniziale, la percentuale di sconto e il prezzo finale. Inoltre, il prezzo barrato deve corrispondere obbligatoriamente al prezzo più basso applicato dal commerciante nei trenta giorni precedenti l’avvio della campagna di sconti.',
      },
      {
        question: 'Cosa significa la dicitura "Sconto del 50% sul secondo capo"?',
        answer:
          'Questa frequente offerta promozionale non equivale a uno sconto del 50% su tutta la spesa, ma garantisce un risparmio massimo del 25% sul totale complessivo dei due articoli. Se entrambi i capi costano 50 euro ciascuno (totale 100 euro), il secondo viene pagato 25 euro, portando la spesa a 75 euro (ovvero il 25% di sconto reale su 100 euro). Se il secondo capo costa meno del primo, lo sconto effettivo totale sarà ancora inferiore.',
      },
      {
        question: 'Come funziona l’arrotondamento dello sconto per i centesimi?',
        answer:
          'Nel commercio al dettaglio in Italia, i prezzi scontati vengono solitamente arrotondati al secondo decimale (eurocent) secondo la regola standard: per difetto se il terzo decimale è inferiore a 5, per eccesso se è pari o superiore a 5. Nei pagamenti in contanti nei negozi fisici, il totale finale della cassa può inoltre essere soggetto all’arrotondamento ai 5 centesimi più vicini, per effetto della dismissione delle monetine da 1 e 2 centesimi.',
      },
      {
        question: 'Lo sconto influisce sul diritto di recesso o sulla garanzia legale?',
        answer:
          'Assolutamente no. Gli articoli acquistati a prezzo scontato o durante i periodi di saldi godono esattamente della medesima garanzia legale di conformità di 24 mesi prevista dal Codice del Consumo italiano per i beni venduti a prezzo pieno. In caso di prodotto difettoso o non conforme, il consumatore ha diritto alla riparazione, alla sostituzione o al rimborso integrale dell’importo speso.',
      },
    ],
    relatedToolSlugs: ['calcolo-percentuale', 'scorporo-iva'],
    relatedArticleSlugs: ['come-calcolare-percentuale', 'come-funziona-lo-scorporo-iva'],
  },

  // 3. SCORPORO IVA
  'scorporo-iva': {
    slug: 'scorporo-iva',
    h1: 'Scorporo IVA Online: Calcolo Imponibile e Imposta (22%, 10%, 5%, 4%)',
    introHeading: 'Come scorporare l’IVA dal totale fattura o scontrino secondo le norme tributarie italiane',
    introText:
      'Lo scorporo dell’IVA è una procedura contabile e fiscale fondamentale con cui si isola l’imponibile netto dall’imposta sul valore aggiunto contenuta all’interno di un prezzo lordo complessivo. Questa operazione è indispensabile per liberi professionisti, titolari di partita IVA, commercianti, contabili e consumatori che necessitano di conoscere il costo reale di un bene o servizio al netto del tributo erariale. Grazie al nostro calcolatore conforme alla disciplina del D.P.R. 633/1972, puoi scorporare istantaneamente qualsiasi importo con le aliquote ufficiali vigenti.',
    secondaryIntroText:
      'In Italia, l’IVA è un’imposta indiretta sui consumi che colpisce il valore aggiunto prodotto in ciascuna fase del ciclo distributivo, gravando infine sul consumatore finale. Nelle transazioni B2B tra soggetti passivi d’imposta, l’IVA rappresenta una partita di giro neutra, motivo per cui la contabilità aziendale registra esclusivamente l’imponibile di ricavo o di costo. Scorporare con precisione millimetrica l’imposta evita sanzioni tributarie e garantisce la corretta liquidazione periodica all’Agenzia delle Entrate.',
    formulaSection: {
      formulaTitle: 'Formule Ufficiali per lo Scorporo dell’Imposta sul Valore Aggiunto',
      formulaText: 'Imponibile Netto = Totale Lordo / (1 + Aliquota IVA / 100)\nImporto IVA = Totale Lordo - Imponibile Netto',
      explanation:
        'L’errore più grossolano commesso dai non addetti ai lavori è sottrarre la percentuale di aliquota (ad esempio il 22%) direttamente dal prezzo lordo finale. Tale procedura è matematicamente scorretta perché l’aliquota IVA nasce per essere applicata sull’imponibile netto e non sul lordo. La formula algebrica corretta discende dalla proporzione 100 : (100 + Aliquota) = Imponibile : Totale Lordo, che risolta per l’imponibile fornisce la divisione per 1,22 (per l’aliquota ordinaria al 22%).',
      steps: [
        'Prendi l’importo totale comprensivo di imposta (prezzo al pubblico o totale fattura).',
        'Individua l’aliquota IVA corretta applicata alla specifica categoria merceologica (22%, 10%, 5% o 4%).',
        'Dividi il totale per il divisore corrispondente: 1,22 (IVA 22%), 1,10 (IVA 10%), 1,05 (IVA 5%) o 1,04 (IVA 4%).',
        'Ottieni l’imponibile netto e ricava l’IVA esatta sottraendo l’imponibile dal totale iniziale.',
      ],
    },
    howToUse: {
      steps: [
        'Seleziona la modalità operativa: "Scorpora IVA da Totale Lordo" o "Aggiungi IVA su Imponibile Netto".',
        'Inserisci l’importo numerico di riferimento nell’apposito campo.',
        'Seleziona una delle quattro aliquote IVA vigenti in Italia (22% ordinaria, 10% ridotta turismo/ristorazione, 5% agevolata sociale, 4% minima per prima necessità).',
        'Visualizza la scomposizione immediata tra imponibile netto, imposta esatta e totale lordo verificato.',
        'Copia i dati con un clic per inserirli direttamente nella tua fattura elettronica o registro contabile.',
      ],
      tips: [
        'Divisori mnemonici immediati: per scorporare il 22% dividi per 1,22; per scorporare il 10% dividi per 1,10; per scorporare il 4% dividi per 1,04.',
        'Attenzione all’arrotondamento contabile: ai sensi dell’art. 21 del D.P.R. 633/1972, l’imposta nella fattura elettronica deve essere arrotondata al centesimo di euro per ciascuna aliquota.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Le Quattro Aliquote IVA Vigenti in Italia e i Settori di Applicazione',
        paragraphs: [
          'Il sistema tributario italiano contempla attualmente quattro distinte aliquote IVA, strutturate per modulare la pressione fiscale in base al rilievo sociale e di prima necessità dei beni e servizi commercializzati. L’aliquota ordinaria al 22% è quella a carattere generale e si applica a tutti i beni e le prestazioni di servizi che non beneficiano espressamente di una disposizione di favore o di esenzione specifica.',
          'L’aliquota ridotta al 10% è riservata prevalentemente al settore turistico-alberghiero, ai servizi di somministrazione di alimenti e bevande in bar e ristoranti, alle ristrutturazioni edilizie di recupero del patrimonio abitativo e a specifiche forniture energetiche ad uso domestico. L’aliquota agevolata al 5% è stata introdotta per beni di primaria rilevanza igienico-sanitaria, prodotti per la prima infanzia e trasporti urbani collettivi marittimi e lacuali.',
          'L’aliquota minima al 4% è infine destinata ai generi di primissima necessità e alla tutela del diritto allo studio e all’abitazione. Rientrano nell’aliquota del 4% gli alimenti essenziali (pane, latte, pasta, formaggi), i libri, i giornali periodici, l’acquisto della prima casa non di lusso e gli ausili tecnici per persone con disabilità motoria o sensoriale ai sensi della Legge 104/1992.',
        ],
      },
      {
        heading: 'Il Meccanismo della Rivalsa e della Detrazione: Perché lo Scorporo è Vitale',
        paragraphs: [
          'Per comprendere appieno la necessità dello scorporo IVA occorre analizzare il funzionamento della detrazione dell’imposta a credito e del debito IVA verso l’Erario. Un’impresa o un professionista incassa l’IVA a debito dai propri clienti mediante l’istituto giuridico della rivalsa, ma versa all’Erario unicamente la differenza tra l’IVA incassata e l’IVA assolta sugli acquisti inerenti l’attività (IVA a credito).',
          'Quando un professionista acquista un computer o un software a un prezzo esposto al pubblico lordo, deve necessariamente scorporare l’IVA per registrare l’imponibile nel registro degli acquisti e far valere il proprio diritto alla detrazione dell’imposta nella liquidazione periodica mensile o trimestrale. Inserire un costo lordo comprensivo di imposta tra le spese indeducibili provocherebbe errori sostanziali nella determinazione del reddito d’impresa.',
        ],
        subsections: [
          {
            subHeading: 'Gestione dell’IVA ad Esigibilità Differita e Meccanismo dello Split Payment',
            paragraphs: [
              'Nelle transazioni commerciali concluse con la Pubblica Amministrazione italiana trova applicazione il meccanismo dello split payment, disciplinato dall’articolo 17-ter del D.P.R. 633/1972. In base a questo regime speciale, l’ente pubblico acquirente versa al fornitore unicamente l’imponibile netto della fattura, trattenendo l’importo dell’imposta sul valore aggiunto per versarlo direttamente all’Erario statale. Questo meccanismo impone al professionista o all’impresa fornitrice di scorporare l’IVA con assoluta esattezza contabile, pur non incassandola materialmente sul proprio conto corrente bancario.',
              'Un regime complementare di grande rilevanza è rappresentato dall’IVA per cassa (o ad esigibilità differita), disciplinata dall’articolo 32-bis del Decreto Legge 83/2012. Con questo istituto l’imposta diviene esigibile per l’Erario soltanto nel momento dell’effettivo incasso della fattura da parte del committente, anziché alla data di emissione formale del documento contabile. Questa facoltà tutela la liquidità finanziaria delle piccole e medie imprese, evitando l’anticipo di somme non ancora riscosse ma richiedendo una rigorosa tracciabilità delle scadenze di pagamento.',
            ],
          },
          {
            subHeading: 'Inversione Contabile (Reverse Charge) nel Settore Edile e Tecnologico',
            paragraphs: [
              'Il meccanismo del reverse charge (o inversione contabile) previsto dall’articolo 17 del D.P.R. 633/1972 deroga espressamente al principio generale della rivalsa tributaria ordinaria. In questo schema giuridico il fornitore emette una fattura senza addebito di imposta, indicando la specifica dicitura normativa che trasferisce l’obbligo impositivo in capo al committente o acquirente aziendale. Quest’ultimo è tenuto a integrare il documento ricevuto applicando l’aliquota IVA vigente e annotandolo sia nel registro delle vendite che in quello degli acquisti.',
              'Tale procedura è obbligatoria nel comparto dell’edilizia per prestazioni di subappalto, nonché nella cessione di telefoni cellulari, microprocessori, console da gioco e rottami metallici industriali. L’applicazione corretta dell’inversione contabile neutralizza il debito d’imposta per il committente attraverso la contemporanea registrazione a credito, a condizione che l’attività sia pienamente inerente. La violazione delle regole di reverse charge comporta sanzioni tributarie proporzionali stabilite con precisione dall’Agenzia delle Entrate.',
            ],
          },
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Scorporo IVA 22% da Scontrino di Materiale d’Ufficio',
        scenario: 'Un lavoratore autonomo acquista cancelleria per lo studio pagando uno scontrino totale di 146,40 € con IVA ordinaria.',
        solution:
          'Imponibile = 146,40 / 1,22 = 120,00 €. L’IVA detraibile assolta sull’acquisto ammonta a 146,40 - 120,00 = 26,40 €.',
      },
      {
        title: 'Scorporo IVA 10% da Conto Ristorante per Spesa di Rappresentanza',
        scenario: 'Un agente di commercio paga una cena di lavoro con clienti del valore complessivo di 275,00 € con IVA al 10%.',
        solution:
          'Imponibile deducibile = 275,00 / 1,10 = 250,00 €. L’IVA esatta relativa alla somministrazione è pari a 25,00 €.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Fiscale: Preventivo B2B a Forfettario vs Ordinario',
        profile: 'Fornitore di servizi grafici e marketing per aziende.',
        problem:
          'Un’agenzia comunica a un cliente un compenso di 1.220,00 € "IVA inclusa". Il cliente, che gestisce una PMI in regime ordinario, chiede quale sia l’effettivo costo a carico dell’azienda, sapendo che può portare l’IVA in detrazione nella liquidazione trimestrale.',
        calculationSteps: [
          'Prezzo complessivo preventivato con IVA: 1.220,00 €.',
          'Applicazione della formula di scorporo con aliquota 22%: 1.220,00 / 1,22 = 1.000,00 € di imponibile netto.',
          'Imposta sul valore aggiunto addebitata in fattura: 1.220,00 - 1.000,00 = 220,00 €.',
          'Riconoscimento dell’IVA a credito: l’azienda versa 1.220 € ma recupera 220 € dalla liquidazione IVA.',
          'Costo effettivo di bilancio a carico dell’azienda cliente: 1.000,00 € esatti.',
        ],
        result:
          'L’azienda cliente sostiene un costo reale di 1.000,00 €, mentre i 220,00 € di IVA rappresentano una partita di giro finanziaria neutra.',
        lesson:
          'Nelle transazioni tra partite IVA è fondamentale indicare sempre l’imponibile e l’aliquota separatamente per evitare fraintendimenti sul costo aziendale effettivo.',
      },
    ],
    tableData: {
      title: 'Quadro Sinottico delle Aliquote IVA in Italia (D.P.R. 633/1972)',
      headers: ['Aliquota', 'Tipologia', 'Settori Tipici di Applicazione', 'Divisore di Scorporo'],
      rows: [
        ['22%', 'Ordinaria', 'Beni di consumo, elettronica, automobili, consulenze, abbigliamento', '1,22'],
        ['10%', 'Ridotta', 'Ristorazione, hotel, interventi edilizi di recupero, bollette domestiche', '1,10'],
        ['5%', 'Super-Ridotta', 'Prodotti per igiene intima e infanzia, erbe aromatiche, trasporto lagunare', '1,05'],
        ['4%', 'Minima', 'Generi di prima necessità (pane, latte), libri, prima casa, sussidi Legge 104', '1,04'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Moltiplicare il prezzo lordo per 0,22 e sottrarre il risultato per scorporare l’IVA al 22%.',
        explanation: 'Sottrarre il 22% da 122 € darebbe 95,16 € anziché il corretto imponibile di 100 €.',
        howToAvoid: 'Dividi sempre il prezzo lordo per 1,22 invece di sottrarre il 22%.',
      },
      {
        mistake: 'Applicare l’aliquota ordinaria su beni o interventi edilizi agevolati.',
        explanation: 'Fatturare al 22% una prestazione soggetta per legge al 10% o al 4% crea un debito d’imposta indebito.',
        howToAvoid: 'Verifica sempre la tabella A allegata al D.P.R. 633/1972 o richiedi la dichiarazione di agevolazione al committente.',
      },
    ],
    practicalApplications: [
      'Emissione e registrazione di fatture elettroniche nel Sistema di Interscambio (SDI) dell’Agenzia delle Entrate.',
      'Calcolo della liquidazione IVA mensile o trimestrale per imprese e lavoratori autonomi.',
      'Verifica dei prezzi di listino al pubblico durante gare d’appalto e preventivazioni aziendali.',
      'Controllo dei costi deducibili e dell’IVA detraibile sulle note spese dei dipendenti in trasferta.',
    ],
    nlpEntities: [
      {
        name: 'Agenzia delle Entrate',
        type: 'Amministrazione Tributaria',
        description: 'Ente pubblico che gestisce l’accertamento, la riscossione e i controlli sulla corretta applicazione dell’IVA in Italia.',
      },
      {
        name: 'D.P.R. 26 ottobre 1972, n. 633',
        type: 'Testo Unico Fiscale',
        description: 'Decreto istitutivo della disciplina dell’Imposta sul Valore Aggiunto nell’ordinamento giuridico italiano.',
      },
      {
        name: 'Sistema di Interscambio (SDI)',
        type: 'Infrastruttura Telematica Fiscale',
        description: 'Piattaforma informatica statale che riceve, controlla e inoltra le fatture elettroniche tra soggetti privati e verso la PA.',
      },
    ],
    glossary: [
      {
        term: 'Imponibile IVA',
        definition: 'Valore monetario del bene o servizio su cui si calcola l’imposta mediante l’applicazione dell’aliquota percentuale.',
      },
      {
        term: 'Diritto di Rivalsa',
        definition: 'Obbligo e diritto del fornitore di addebitare l’IVA dovuta all’Erario al cliente acquirente o committente.',
      },
      {
        term: 'IVA a Credito',
        definition: 'Imposta assolta dall’imprenditore o professionista sugli acquisti aziendali, compensabile con l’IVA a debito.',
      },
    ],
    limitations:
      'Il calcolatore esegue simulazioni matematiche basate sulle aliquote legali ordinarie. Per operazioni soggette a regimi speciali (reverse charge, split payment, regime del margine, esenzione ex art. 10) consulta il tuo commercialista di fiducia.',
    faqs: [
      {
        question: 'Perché non posso semplicemente togliere il 22% dal totale per scorporare l’IVA?',
        answer:
          'Non si può togliere il 22% dal totale lordo perché l’IVA è un’imposta calcolata sull’imponibile netto di partenza, non sul totale finale. Se un oggetto costa 100 euro di imponibile, l’IVA al 22% è 22 euro e il totale fa 122 euro. Se togliessi il 22% da 122 euro, toglieresti 26,84 euro, arrivando a un imponibile errato di 95,16 euro. La procedura corretta è dividere per 1,22.',
      },
      {
        question: 'Qual è il divisore esatto per scorporare l’IVA al 10%?',
        answer:
          'Il divisore matematico esatto per scorporare l’aliquota IVA ridotta del 10% è 1,10. Dividendo qualsiasi importo lordo per 1,10 si ottiene immediatamente l’imponibile netto privo di imposta. Sottraendo poi l’imponibile dal totale iniziale si isola con precisione al centesimo l’importo dell’IVA al 10% da versare o portare in detrazione.',
      },
      {
        question: 'Come funziona l’arrotondamento dell’IVA nella fattura elettronica?',
        answer:
          'Secondo le specifiche tecniche dell’Agenzia delle Entrate per la fattura elettronica, l’imposta deve essere arrotondata al centesimo di euro per ciascun castelletto di aliquota. Se il terzo decimale è pari o superiore a 5 si arrotonda per eccesso al centesimo superiore, mentre se è inferiore a 5 si arrotonda per difetto. La somma degli imponibili e delle imposte deve coincidere esattamente con il totale fattura trasmesso.',
      },
      {
        question: 'I contribuenti forfettari devono applicare o scorporare l’IVA?',
        answer:
          'I titolari di partita IVA che aderiscono al regime forfettario sono esonerati dall’addebito dell’IVA in fattura ai sensi della Legge 190/2014, operando in franchigia d’imposta. Di conseguenza non addebitano IVA sulle proprie parcelle e non possono detrarre l’IVA assolta sugli acquisti dei beni e servizi necessari per la propria attività, registrando l’intero importo lordo come costo.',
      },
      {
        question: 'Che cosa significa l’espressione "IVA inclusa"?',
        answer:
          'L’espressione "IVA inclusa" indica che il prezzo comunicato all’acquirente comprende già l’imposta sul valore aggiunto corrispondente alla vigente aliquota di legge. Nei rapporti commerciali verso i consumatori finali (B2C), l’indicazione del prezzo con IVA inclusa è obbligatoria per legge per garantire la massima trasparenza sul costo effettivo sostenuto.',
      },
      {
        question: 'Come si scorpora l’IVA quando su uno scontrino ci sono aliquote miste?',
        answer:
          'Quando uno scontrino commerciale o una fattura contengono prodotti soggetti ad aliquote IVA differenti (ad esempio il 4% per il pane e il 22% per i prodotti detergenti), lo scorporo non può avvenire sul totale cumulato. È necessario raggruppare i subtotali per ciascuna aliquota e applicare a ciascun gruppo il rispettivo divisore specifico (1,04 e 1,22).',
      },
      {
        question: 'Che cosa succede se si applica un’aliquota IVA errata in fattura?',
        answer:
          'L’applicazione di un’aliquota IVA inferiore a quella dovuta comporta il recupero dell’imposta evasa da parte dell’Agenzia delle Entrate con applicazione di sanzioni amministrative pecuniarie e interessi di mora. Qualora invece sia stata applicata un’aliquota superiore per errore, l’eccedenza d’imposta deve essere comunque versata all’Erario a meno che non si emetta tempestivamente una nota di variazione di credito (nota di accredito).',
      },
      {
        question: 'Quali differenze sussistono tra aliquota IVA al 4% ed esenzione IVA ex articolo 10?',
        answer:
          'L’aliquota al 4% è un’imposta ridotta che genera comunque imponibile e diritto alla piena detrazione dell’IVA sugli acquisti a monte. Le operazioni esenti ai sensi dell’articolo 10 del D.P.R. 633/1972, come le prestazioni sanitarie e formative, non prevedono alcun addebito d’imposta. Tuttavia, l’esenzione limita fortemente il diritto alla detrazione dell’IVA assolta sugli acquisti attraverso il meccanismo del pro-rata generale.',
      },
      {
        question: 'Come si calcola la detrazione parziale dell’IVA sui beni ad uso promiscuo?',
        answer:
          'Per i beni aziendali utilizzati sia per scopi lavorativi sia per finalità private (come automobili aziendali o telefoni cellulari), la normativa fiscale prevede una detrazione forfettaria ridotta al 40%. Lo scorporo dell’IVA dal totale della spesa avviene secondo la normale formula algebrica con divisore 1,22. Successivamente, l’imprenditore porta in detrazione soltanto il 40% dell’imposta calcolata, imputando il restante 60% come costo indetraibile.',
      },
      {
        question: 'Che cos’è lo status di esportatore abituale e come incide sul calcolo dell’IVA?',
        answer:
          'Gli operatori economici che effettuano consistenti vendite all’estero maturano la qualifica di esportatori abituali secondo l’articolo 8 del D.P.R. 633/1972. Questa qualifica consente loro di acquistare beni e servizi in Italia senza addebito di imposta entro un tetto massimo annuo denominato plafond IVA. Per usufruire di questa agevolazione, l’esportatore deve trasmettere telematicamente all’Agenzia delle Entrate una formale dichiarazione d’intento prima dell’effettuazione degli acquisti.',
      },
    ],
    relatedToolSlugs: ['calcolo-percentuale', 'calcolo-sconto', 'calcolo-stipendio-netto'],
    relatedArticleSlugs: ['come-funziona-lo-scorporo-iva', 'come-calcolare-percentuale'],
  },

  // 4. CALCOLO MEDIA
  'calcolo-media': {
    slug: 'calcolo-media',
    h1: 'Calcolo Media Online: Aritmetica, Ponderata ed Esami Universitari (CFU)',
    introHeading: 'Tutto ciò che serve per calcolare medie statistiche e voti di laurea con precisione',
    introText:
      'Il calcolo della media è il metodo statistico più comune per sintetizzare una serie di dati quantitativi in un unico valore rappresentativo. In ambito universitario e scolastico, determinare con esattezza la media ponderata degli esami in base ai crediti formativi (CFU) è indispensabile per prevedere il voto base di partenza della tesi di laurea e verificare l’accesso a borse di studio o master. Questo calcolatore versatile consente di elaborare all’istante medie aritmetiche semplici, medie ponderate per pesi e crediti, mediana e deviazione standard.',
    secondaryIntroText:
      'In campo scientifico, finanziario e aziendale, la media aritmetica da sola può risultare fuorviante se non accompagnata dalla valutazione dei pesi relativi o degli scostamenti. Un esame universitario da 12 CFU ha un impatto quantitativo triplo rispetto a un esame da 4 CFU; allo stesso modo, nel portafoglio di un investitore, il rendimento dei singoli asset deve essere ponderato sulla base del capitale effettivamente investito. Conoscere le differenze tra media semplice e media ponderata evita stime erronee e garantisce una pianificazione ottimale.',
    formulaSection: {
      formulaTitle: 'Formulazione Algebrica: Media Semplice vs Media Ponderata',
      formulaText: 'Media Aritmetica (M) = (x₁ + x₂ + ... + xₙ) / n\nMedia Ponderata (M_p) = (x₁·p₁ + x₂·p₂ + ... + xₙ·pₙ) / (p₁ + p₂ + ... + pₙ)',
      explanation:
        'Nella media aritmetica semplice ogni valore x possiede lo stesso peso unitario, per cui la somma degli elementi viene divisa per il numero totale degli elementi n. Nella media ponderata (o media pesata), ogni singolo dato x viene moltiplicato per il proprio coefficiente di peso p (come i CFU universitari o le quantità acquistate), e la somma di questi prodotti parziali viene divisa per la somma complessiva di tutti i pesi impiegati.',
      steps: [
        'Elenca tutti i valori numerici della serie da analizzare (voti, stipendi, prezzi, misurazioni).',
        'Se si tratta di una media ponderata, associa a ciascun valore il rispettivo peso o numero di crediti.',
        'Moltiplica ciascun valore per il proprio peso specifico e calcola la somma totale dei prodotti.',
        'Dividi la somma dei prodotti per la somma dei pesi per ottenere la media ponderata definitiva.',
      ],
    },
    howToUse: {
      steps: [
        'Scegli tra "Media Aritmetica Semplice" e "Media Ponderata (Pesi / Crediti CFU)" con i pulsanti in alto.',
        'Inserisci un valore per campo; usa "Aggiungi valore" o "Aggiungi riga" per altre voci. I decimali possono usare la virgola (es. 27,5). I valori precompilati sono un esempio: sostituiscili con i tuoi.',
        'Per gli esami universitari inserisci voto e CFU in ogni riga. La lode non ha un campo dedicato: se il tuo ateneo la conteggia come 31, inserisci 31 come voto.',
        'Leggi il risultato aggiornato in tempo reale: media semplice con somma, mediana, minimo e massimo, oppure media ponderata con totale pesi e base di laurea su 110.',
        'Usa "Copia Media" per copiare il risultato. Non è disponibile l’esportazione della tabella dei voti.',
      ],
      tips: [
        'Per convertire la media ponderata universitaria in voto di partenza di laurea in 110esimi, moltiplica la media per 11 e dividi per 3 (Formula: Voto Base = Media × 110 / 30).',
        'La mediana è un indicatore di sintesi più robusto della media quando la serie di dati presenta valori estremi anomali (outlier).',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Come Calcolare il Voto Base di Laurea a Partire dalla Media Ponderata',
        paragraphs: [
          'In tutti gli atenei italiani conformi alla riforma universitaria del D.M. 270/2004, il voto di accesso alla prova finale di laurea (laurea triennale o magistrale) viene determinato a partire dalla media ponderata dei voti conseguiti nei singoli esami di profitto, parametrati sui rispettivi CFU. I crediti formativi misurano il carico di lavoro complessivo dell’insegnamento (un credito equivale a 25 ore di impegno tra lezioni e studio individuale).',
          'La formula standard nazionale per rapportare la media in trentesimi alla base di laurea in centodecimi è la seguente: Voto Base = (Media Ponderata × 110) / 30. Ad esempio, uno studente con una media ponderata di 27,45 su 30 si presenterà alla commissione di laurea con un punteggio di partenza pari a 100,65 su 110, al quale verranno poi sommati i punti attribuiti per la tesi, l’eventuale percorso all’estero Erasmus e la regolarità negli anni di corso.',
          'Ciascuna università italiana può prevedere nel proprio regolamento didattico specifiche clausole di favore, come lo scarto automatico degli esami con i voti più bassi (bonus di depurazione) o l’attribuzione di punteggi aggiuntivi per le lodi conseguite. È sempre opportuno consultare la guida dello studente del proprio corso di laurea per conoscere le regole precise di arrotondamento.',
        ],
      },
      {
        heading: 'Media Geometrica e Media Armonica: Applicazioni Finanziarie e Fisiche',
        paragraphs: [
          'Oltre alla comune media aritmetica, l’analisi quantitativa avanzata si avvale di altre medie pitagoriche fondamentali, tra cui spiccano la media geometrica e la media armonica. La media geometrica si calcola estraendo la radice n-esima del prodotto di n valori positivi ed è la misura canonica per valutare tassi percentuali di crescita e rendimenti finanziari composti distribuiti su più anni. L’utilizzo della media aritmetica semplice in ambito azionario tende a sovrastimare sistematicamente la reale performance cumulata del capitale.',
          'La media armonica si calcola invece dividendo il numero di osservazioni per la somma dei reciproci dei singoli valori considerati. Questa metrica è indispensabile nelle scienze fisiche e nell’ingegneria dei trasporti per calcolare velocità medie di crociera su tratte di pari lunghezza a velocità variabili. In ambito finanziario, la media armonica rappresenta il metodo matematico corretto per determinare il prezzo medio ponderato di acquisto di quote di fondi comuni o azioni secondo la logica del Dollar Cost Averaging.',
        ],
      },
      {
        heading: 'La Mediana e la Dispersione Statistica: Quando la Media Semplice Inganna',
        paragraphs: [
          'Un limite metodologico ben noto della media aritmetica risiede nella sua estrema vulnerabilità alla presenza di valori anomali estremi, definiti comunemente outlier. Se in un gruppo di dieci lavoratori nove percepiscono uno stipendio mensile di 1.400 euro e uno guadagna 25.000 euro, la media aritmetica risulterà superiore a 3.700 euro, offrendo una visione totalmente distorta del benessere economico reale del gruppo. Per ovviare a questo bias, gli istituti di statistica come l’ISTAT e l’OCSE affiancano costantemente alla media il calcolo della mediana.',
          'La mediana è definita come il valore numerico che si posiziona esattamente al centro di una distribuzione ordinata, lasciando il 50% delle osservazioni al di sotto e il restante 50% al di sopra. Parallelamente alla mediana, il calcolo della deviazione standard (o scarto quadratico medio) quantifica il grado di dispersione dei dati attorno al baricentro medio. Una deviazione standard contenuta indica un campione omogeneo e compatto, mentre un valore elevato segnala forte disuguaglianza e dispersione delle rilevazioni.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo Media Ponderata di Tre Esami Universitari',
        scenario:
          'Uno studente universitario supera Diritto Privato (voto 28, 9 CFU), Economia Aziendale (voto 24, 12 CFU) e Lingua Inglese (voto 30, 6 CFU).',
        solution:
          'Somma prodotti: (28×9) + (24×12) + (30×6) = 252 + 288 + 180 = 720. Somma crediti: 9 + 12 + 6 = 27 CFU. Media Ponderata = 720 / 27 = 26,67. Voto base di laurea = (26,67 × 110) / 30 = 97,78 su 110.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Accademico: L’Impatto di un Esame da 12 CFU rispetto a uno da 6 CFU',
        profile: 'Studentessa al terzo anno del corso di laurea in Ingegneria.',
        problem:
          'La studentessa ha una media ponderata attuale di 26,50 su 120 CFU già acquisiti. Deve sostenere gli ultimi due esami: Meccanica Razionale (12 CFU) e Tirocinio Specialistico (6 CFU). Vuole capire come un eventuale 30 e lode nel corso da 12 CFU influenzi il voto base finale rispetto a un 30 conseguito nel corso da 6 CFU.',
        calculationSteps: [
          'Punteggio ponderato pregresso: 26,50 × 120 = 3.180 punti cumulati.',
          'Ipotesi A (Voto 30 nell’esame da 12 CFU): nuovo punteggio = 3.180 + (30 × 12) = 3.540; nuovi crediti = 132; nuova media = 3.540 / 132 = 26,82.',
          'Ipotesi B (Voto 30 nell’esame da 6 CFU): nuovo punteggio = 3.180 + (30 × 6) = 3.360; nuovi crediti = 126; nuova media = 3.360 / 126 = 26,67.',
          'Confronto: l’esame da 12 CFU sposta la media di ben 0,32 punti in trentesimi (pari a oltre 1,17 punti di laurea su 110), esattamente il doppio rispetto all’insegnamento da 6 CFU.',
        ],
        result:
          'L’esame da 12 CFU ha un impatto determinante sul voto di laurea, dimostrando la necessità di dedicare proporzionalmente più tempo di preparazione agli insegnamenti con crediti maggiori.',
        lesson:
          'Nel calcolo ponderato, gli insegnamenti con peso elevato fungono da veri e propri catalizzatori della media complessiva.',
      },
    ],
    tableData: {
      title: 'Tabella di Corrispondenza: Media Ponderata su 30 e Voto Base di Laurea su 110',
      headers: ['Media Ponderata / 30', 'Voto Base / 110', 'Fascia di Merito', 'Punti Tesi Medi per Raggiungere 110'],
      rows: [
        ['30,00', '110,00', 'Eccellente con lode potenziale', '0 punti (già a punteggio massimo)'],
        ['29,00', '106,33', 'Ottimo', '4 punti tesi'],
        ['28,00', '102,67', 'Distinto', '8 punti tesi'],
        ['27,00', '99,00', 'Buono', '11 punti tesi'],
        ['26,00', '95,33', 'Discreto', 'Accesso a lode precluso nella maggior parte degli atenei'],
        ['25,00', '91,67', 'Sufficiente Superiore', 'Punteggio di sicurezza per concorsi'],
        ['24,00', '88,00', 'Sufficiente Medio', 'Obiettivo minimo per accesso a master specialistici'],
        ['22,00', '80,67', 'Sufficiente', 'Soglia minima per completamento studi'],
        ['18,00', '66,00', 'Minimo Legale', 'Punteggio base minimo ammissibile'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Calcolare la media aritmetica semplice degli esami universitari ignorando i CFU.',
        howToAvoid:
          'Utilizza sempre la media ponderata moltiplicando ogni voto per i relativi crediti formativi dell’insegnamento.',
      },
      {
        mistake: 'Includere nella media le idoneità senza voto numerico (es. idoneità linguistica o tirocini).',
        howToAvoid:
          'Le idoneità assegnano crediti per il conseguimento del titolo ma non hanno un voto in trentesimi e vanno escluse dal calcolo della media.',
      },
    ],
    practicalApplications: [
      'Valutazione accademica e calcolo del voto di partenza della laurea triennale e magistrale in Italia.',
      'Calcolo del Prezzo Medio Ponderato (PMP) delle giacenze di magazzino nei principi contabili OIC.',
      'Ponderazione del rendimento del portafoglio titoli in gestione patrimoniale e finanza quantitativa.',
      'Statistica sociale e demografica nelle rilevazioni campionarie ISTAT ed Eurostat.',
    ],
    nlpEntities: [
      {
        name: 'CFU (Credito Formativo Universitario)',
        type: 'Unità di Misura Didattica',
        description: 'Misura quantitativa del carico di lavoro dello studente nell’ordinamento universitario italiano (pari a 25 ore di impegno).',
      },
      {
        name: 'D.M. 270/2004 (Riforma Universitaria)',
        type: 'Decreto Ministeriale',
        description: 'Provvedimento normativo che disciplina l’autonomia didattica degli atenei e la struttura dei corsi di laurea in Italia.',
      },
    ],
    glossary: [
      {
        term: 'Media Ponderata',
        definition: 'Media calcolata moltiplicando ciascun valore per un coefficiente di peso proporzionale alla sua rilevanza quantitativa.',
      },
      {
        term: 'Mediana',
        definition: 'Valore centrale che divide esattamente a metà una serie di dati ordinati in senso crescente.',
      },
      {
        term: 'Deviazione Standard',
        definition: 'Indice di dispersione statistica che misura quanto i singoli valori si discostano mediamente dalla media complessiva.',
      },
    ],
    limitations:
      'I criteri di attribuzione del punteggio per la lode (30 o 31) e i bonus di tesi variano in base al regolamento del singolo corso di laurea.',
    faqs: [
      {
        question: 'Come si calcola la media ponderata degli esami universitari?',
        answer:
          'Per calcolare la media ponderata universitaria devi moltiplicare il voto conseguito in ciascun esame per il rispettivo numero di crediti formativi (CFU). Successivamente si sommano tutti i prodotti ottenuti e si divide il totale complessivo per il numero totale di crediti degli esami considerati. Il valore risultante esprime con esattezza la media ponderata su base 30.',
      },
      {
        question: 'Come si calcola il voto di partenza della laurea a partire dalla media?',
        answer:
          'La formula standard applicata nella quasi totalità degli atenei italiani consiste nel moltiplicare la media ponderata per 110 e dividere il risultato per 30 (oppure moltiplicare direttamente per 3,6667). Ad esempio, con una media ponderata di 27,00, il voto base di laurea corrisponderà esattamente a 99,00 su 110. A questa base la commissione aggiungerà i punti per la dissertazione della tesi.',
      },
      {
        question: 'Come viene conteggiata la lode nel calcolo della media?',
        answer:
          'Il trattamento della lode dipende strettamente dal regolamento didattico approvato dal proprio Ateneo. Molte università assegnano alla lode un valore convenzionale di 31 o 30,5 punti nel computo ponderato; altri atenei non alterano il valore matematico di 30, ma prevedono un punteggio forfettario aggiuntivo sul voto finale di laurea (ad esempio 0,5 o 1 punto ogni tre lodi conseguite).',
      },
      {
        question: 'Le idoneità (come i corsi di lingua o i tirocini) fanno media?',
        answer:
          'No, le prove che prevedono come esito un giudizio di idoneità (o approvato/non approvato) senza attribuzione di voto numerico in trentesimi non rientrano nel calcolo della media ponderata. I relativi CFU vengono regolarmente acquisiti e conteggiati nel computo dei crediti necessari per conseguire il titolo di studio, ma non influenzano la media.',
      },
      {
        question: 'Qual è la differenza principale tra media aritmetica e media ponderata?',
        answer:
          'Nella media aritmetica semplice ogni elemento della lista ha la medesima importanza indipendentemente dalla sua grandezza, e si divide semplicemente per il numero di elementi. Nella media ponderata ogni dato viene pesato in base a un coefficiente specifico di rilevanza, cosicché gli elementi con peso maggiore esercitano un’influenza quantitativa superiore sul risultato finale.',
      },
      {
        question: 'Cosa significa che la mediana è più resistente della media agli outlier?',
        answer:
          'La media aritmetica è molto sensibile ai valori eccezionalmente alti o bassi presenti nel campione (chiamati outlier), che possono distorcerla pesantemente. La mediana, rappresentando semplicemente l’elemento che occupa la posizione centrale nella serie ordinata, non subisce l’influenza dei valori estremi e fornisce una fotografia più veritiera del valore tipico del gruppo.',
      },
      {
        question: 'Come si calcola la media ponderata nei bilanci aziendali (Prezzo Medio Ponderato)?',
        answer:
          'Nei principi contabili italiani (OIC 13), il costo delle rimanenze di magazzino viene spesso stimato con il metodo del Prezzo Medio Ponderato (PMP). Si moltiplica la quantità di ciascun lotto di acquisto per il rispettivo prezzo unitario di acquisto, sommando i valori ottenuti e dividendo per il totale complessivo dei pezzi presenti a magazzino. Questo criterio evita fluttuazioni artificiose dell’utile dovute alla volatilità dei prezzi di fornitura nel corso dell’anno.',
      },
      {
        question: 'Qual è la regola per calcolare la media se ci sono esami con giudizio di idoneità?',
        answer:
          'Nei piani di studio universitari italiani, gli esami superati con semplice idoneità (come i tirocini formativi o le prove linguistiche B2) assegnano i relativi crediti formativi ma non hanno un voto numerico in trentesimi. Di conseguenza, tali CFU vengono regolarmente sommati per raggiungere i 180 crediti della triennale o i 120 della magistrale, ma devono essere rigorosamente esclusi dal numeratore e dal denominatore della formula della media ponderata. Inserire erroneamente uno zero o un 30 per queste prove altererebbe gravemente il calcolo del voto base di laurea.',
      },
      {
        question: 'Che relazione algebrica esiste tra media aritmetica, geometrica e armonica?',
        answer:
          'Tra le tre medie classiche pitagoriche sussiste una disuguaglianza fondamentale valida per qualsiasi insieme di numeri positivi: la media armonica è sempre minore o uguale alla media geometrica, che a sua volta è sempre minore o uguale alla media aritmetica. L’uguaglianza esatta tra le tre medie si verifica unicamente nel caso limite in cui tutti i numeri della serie siano perfettamente identici tra loro. Questa proprietà è ampiamente impiegata nell’analisi di bilancio per verificare la coerenza interna dei multipli di valutazione aziendale.',
      },
    ],
    relatedToolSlugs: ['calcolo-percentuale', 'calcolo-proporzioni'],
    relatedArticleSlugs: ['come-calcolare-percentuale'],
  },

  // 5. CALCOLO FRAZIONI
  'calcolo-frazioni': {
    slug: 'calcolo-frazioni',
    h1: 'Calcolo Frazioni Online: Somma, Sottrazione, Moltiplicazione e Divisione',
    introHeading: 'Risolvi ed esegui operazioni con le frazioni con passaggi intermedi e semplificazione algebrica',
    introText:
      'Il calcolo con le frazioni rappresenta uno dei pilastri fondamentali dell’aritmetica e dell’algebra razionale. Saper operare con numeratori e denominatori, calcolare il minimo comune multiplo (mcm), determinare il massimo comune divisore (MCD) e ridurre una frazione ai minimi termini è indispensabile per la risoluzione di problemi scientifici, ricette di cucina, dosaggi farmaceutici e computi metrici ingegneristici. Questo strumento automatico esegue all’istante qualsiasi operazione tra due o più frazioni, mostrando tutti i passaggi intermedi spiegati punto per punto.',
    secondaryIntroText:
      'Le frazioni esprimono una relazione quantitativa esatta tra una parte e l’intero che i numeri decimali periodici non sempre riescono a riprodurre con fedeltà. Ad esempio, il valore razionale 1/3 equivale al numero decimale periodico infinito 0,333..., che se troncato introduce inevitabili imprecisioni di calcolo. Lavorare direttamente con i numeri frazionari garantisce la massima precisione algebrica sia in ambito accademico che nelle scienze applicate.',
    formulaSection: {
      formulaTitle: 'Formule Fondamentali delle Quattro Operazioni con Frazioni',
      formulaText: 'Somma/Sottrazione: a/b ± c/d = (a·d ± b·c) / (b·d)\nMoltiplicazione: (a/b) · (c/d) = (a·c) / (b·d)\nDivisione: (a/b) : (c/d) = (a/b) · (d/c) = (a·d) / (b·c)',
      explanation:
        'Per sommare o sottrarre due frazioni con denominatore diverso è necessario ricondurle al medesimo denominatore comune calcolando il minimo comune multiplo (mcm) tra i denominatori. Per la moltiplicazione si moltiplicano tra loro i numeratori e tra loro i denominatori, effettuando preliminarmente le opportune semplificazioni in croce. Per la divisione si moltiplica la prima frazione per l’inverso reciproco della seconda.',
      steps: [
        'Inserisci il numeratore e il denominatore della prima frazione (il denominatore non può mai essere zero).',
        'Seleziona il segno operativo desiderato: addizione (+), sottrazione (-), moltiplicazione (×) o divisione (÷).',
        'Inserisci i valori della seconda frazione.',
        'Esamina il passaggio del minimo comune multiplo e la semplificazione algebrica finale.',
      ],
    },
    howToUse: {
      steps: [
        'Digita i valori numerici nei campi dedicati a numeratore e denominatore.',
        'Scegli l’operazione matematica dal menu a tendina o dai selettori rapidi.',
        'Clicca su Calcola per ottenere il risultato in forma di frazione ridotta ai minimi termini.',
        'Consulta il valore decimale equivalente visualizzato subito sotto il risultato frazionario.',
        'Verifica se la frazione ottenuta è propria, impropria o apparente.',
      ],
      tips: [
        'Prima di moltiplicare numeratori e denominatori grandi, applica sempre la semplificazione in croce dividendo numeratori e denominatori opposti per i loro divisori comuni.',
        'Una frazione con numeratore e denominatore uguali (es. 7/7) vale sempre 1.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'Minimo Comune Multiplo (mcm) e Massimo Comune Divisore (MCD)',
        paragraphs: [
          'La corretta esecuzione delle operazioni con le frazioni richiede la padronanza di due concetti fondamentali della teoria dei numeri: il Massimo Comune Divisore (MCD) e il Minimo Comune Multiplo (mcm). Il Massimo Comune Divisore tra due o più numeri naturali è il più grande numero intero che divide esattamente ciascuno di essi senza resto. Esso viene impiegato per semplificare una frazione e ridurla ai minimi termini, dividendo contemporaneamente numeratore e denominatore per il loro MCD.',
          'Il Minimo Comune Multiplo è invece il più piccolo numero intero positivo che sia multiplo comune di tutti i denominatori considerati. Nel calcolo algebrico della somma o della differenza di frazioni, il mcm assume il ruolo di minimo comune denominatore, consentendo di convertire le frazioni originarie in frazioni equivalenti omogenee pronte per essere sommate.',
          'Il metodo più efficiente per determinare sia l’MCD che il mcm si basa sulla scomposizione in fattori primi dei numeri: per l’MCD si moltiplicano i soli fattori comuni con l’esponente più piccolo, mentre per il mcm si moltiplicano tutti i fattori comuni e non comuni considerati con l’esponente più grande.',
        ],
      },
      {
        heading: 'Frazioni Continue e Approssimazioni Razionali nell’Ingegneria di Precisione',
        paragraphs: [
          'Nell’analisi matematica e nella computazione ingegneristica, le frazioni continue rappresentano una delle tecniche più eleganti per approssimare costanti irrazionali come Pi Greco o il numero di Nepero. Una frazione continua esprime un numero reale attraverso una successione gerarchica di frazioni annidate, i cui denominatori sono costituiti da numeri interi positivi. Questa rappresentazione fornisce le migliori approssimazioni razionali possibili, note storicamente come convergenti di Lagrange.',
          'Nelle applicazioni industriali di lavorazione meccanica e progettazione ottica, le macchine a controllo numerico (CNC) non possono lavorare con infiniti decimali irrazionali. Gli ingegneri utilizzano quindi le frazioni convergenti per impostare ingranaggi, passi di filettatura e frequenze di campionamento con margini di tolleranza infinitesimi. Ad esempio, la frazione razionale 355/113 approssima Pi Greco con un errore inferiore a tre decimillesimi di milionesimo, offrendo una precisione formidabile.',
        ],
      },
      {
        heading: 'Numeri Misti, Frazioni Negative e Regole dei Segni nell’Algebra Razionale',
        paragraphs: [
          'Un aspetto cruciale nell’aritmetica pratica è la conversione tra frazioni improprie e numeri misti, ovvero espressioni composte da una parte intera affiancata da una frazione propria. Questa notazione è universalmente diffusa nel sistema di misura anglosassone per lunghezze e chiavi meccaniche (come 1 pollice e 3/8) e nella cucina internazionale. Per convertire un numero misto in frazione impropria si moltiplica la parte intera per il denominatore e si aggiunge il numeratore, ponendo il risultato sopra il denominatore originario.',
          'La gestione dei segni algebrici nelle frazioni segue rigorosamente la regola dei segni della moltiplicazione e divisione aritmetica. Una frazione con un segno meno davanti (o al numeratore) esprime una quantità negativa dell’insieme dei numeri razionali Q. Se sia il numeratore che il denominatore sono preceduti dal segno meno, i due segni si annullano a vicenda trasformando la frazione in una grandezza strettamente positiva.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Somma di Frazioni con Denominatori Diversi: 2/3 + 3/4',
        scenario: 'Si devono sommare due frazioni con denominatori 3 e 4.',
        solution: 'Il mcm tra 3 e 4 è 12. Convertendo: 2/3 = 8/12 e 3/4 = 9/12. La somma dei numeratori è 8 + 9 = 17. Risultato: 17/12 (frazione impropria, pari a 1,4167).',
      },
      {
        title: 'Divisione di Frazioni con Semplificazione in Croce: 15/8 ÷ 25/12',
        scenario: 'Un tecnico deve dividere una misura frazionaria di 15/8 di pollice per un fattore di riduzione pari a 25/12.',
        solution: 'Si inverte la seconda frazione: (15/8) × (12/25). Semplificando in croce il 15 e il 25 per 5 (diventano 3 e 5) e l’8 e il 12 per 4 (diventano 2 e 3), si moltiplica (3×3) / (2×5) = 9/10, pari esattamente a 0,90 pollici decimali.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Pratico: Dosaggio Proporzionale in Pasticceria Professionale',
        profile: 'Chef pasticciere che deve riadattare le dosi di una ricetta per una teglia differente.',
        problem:
          'Una ricetta tradizionale per 4 persone richiede 3/4 di tazza di zucchero e 2/3 di tazza di burro. Lo chef deve preparare il dolce per 6 persone, aumentando le dosi di una volta e mezza (moltiplicando per la frazione 3/2).',
        calculationSteps: [
          'Moltiplicazione per lo zucchero: (3/4) × (3/2) = (3 × 3) / (4 × 2) = 9/8 di tazza (pari a 1 tazza intera più 1/8).',
          'Moltiplicazione per il burro: (2/3) × (3/2) = (2 × 3) / (3 × 2) = 6/6 = 1 tazza intera esatta.',
          'Risultato: lo chef sa esattamente che gli serviranno 9/8 di tazza di zucchero e 1 tazza esatta di burro, senza approssimazioni decimali che potrebbero sbilanciare l’impasto.',
        ],
        result: 'I dosaggi rimangono chimicamente bilanciati preservando la consistenza e la lievitazione ottimale del dolce.',
        lesson:
          'Nelle scienze alimentari e chimiche, il mantenimento delle proporzioni frazionarie previene errori di pesatura cumulativi.',
      },
      {
        title: 'Studio di Caso Ingegneristico: Rapporti di Riduzione nei Riduttori Meccanici',
        profile: 'Ingegnere progettista di trasmissioni meccatroniche per veicoli elettrici.',
        problem:
          'Un motore elettrico compie 6.000 giri al minuto (RPM) e deve azionare un asse ruota che non può superare gli 800 RPM. Il riduttore è composto da due stadi di ingranaggi in cascata con rapporti frazionari di 2/5 e 1/3.',
        calculationSteps: [
          'Rapporto di trasmissione combinato: (2/5) × (1/3) = (2 × 1) / (5 × 3) = 2/15.',
          'Applicazione del rapporto di riduzione alla velocità angolare del motore: 6.000 × (2/15) = 12.000 / 15 = 800 RPM esatti.',
          'Verifica della coppia motrice: la coppia sull’asse finale aumenta esattamente con il rapporto reciproco 15/2 = 7,5 volte la coppia nominale del rotore.',
        ],
        result: 'L’asse ruota ruota esattamente alla velocità di progetto di 800 RPM con incremento di coppia conforme ai requisiti dinamici del veicolo.',
        lesson:
          'La moltiplicazione sequenziale di frazioni irriducibili permette di calcolare cinematismi complessi senza scarti di arrotondamento numerico.',
      },
    ],
    tableData: {
      title: 'Classificazione e Tipologie delle Frazioni Numeriche',
      headers: ['Tipologia Frazione', 'Caratteristica Numerica', 'Esempio Reale', 'Valore Rispetto a 1'],
      rows: [
        ['Frazione Propria', 'Numeratore minore del denominatore', '3/5', 'Minore di 1 (< 1)'],
        ['Frazione Impropria', 'Numeratore maggiore del denominatore', '7/4', 'Maggiore di 1 (> 1)'],
        ['Frazione Apparente', 'Numeratore multiplo esatto del denominatore', '12/4 (= 3)', 'Numero intero esatto'],
        ['Frazione Unitaria', 'Numeratore pari a 1', '1/6', 'Quota elementare'],
        ['Frazioni Equivalenti', 'Rappresentano la stessa quantità numerica', '2/4 e 1/2', 'Identico valore decimale'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Sommare direttamente i numeratori e i denominatori tra loro (es. 1/2 + 1/3 = 2/5).',
        howToAvoid:
          'Non sommare mai i denominatori! Trova prima il minimo comune multiplo tra i denominatori e trasforma le frazioni in equivalenti.',
      },
      {
        mistake: 'Tentare di dividere per zero ponendo un denominatore uguale a 0.',
        howToAvoid:
          'In matematica la divisione per zero è indefinita e priva di senso logico. Il denominatore deve sempre essere diverso da zero.',
      },
    ],
    practicalApplications: [
      'Scienze culinarie e ricettazione professionale per il ricalcolo di dosaggi e porzioni.',
      'Edilizia e carpenteria: misurazioni in frazioni di pollice (1/2", 3/8", 5/16") su progetti tecnici internazionali.',
      'Dosaggi farmacologici e preparazione di soluzioni chimiche ponderali in laboratorio.',
      'Didattica scolastica e preparazione a test di ammissione universitari scientifici (TOLC, Medicina, Ingegneria).',
    ],
    nlpEntities: [
      {
        name: 'Minimo Comune Multiplo (mcm)',
        type: 'Concetto della Teoria dei Numeri',
        description: 'Il più piccolo intero positivo divisibile per ciascuno dei numeri interi dati.',
      },
      {
        name: 'Massimo Comune Divisore (MCD)',
        type: 'Concetto della Teoria dei Numeri',
        description: 'Il più grande intero positivo che divide ciascuno dei numeri interi assegnati.',
      },
    ],
    glossary: [
      {
        term: 'Numeratore',
        definition: 'Il numero posto sopra la linea di frazione, che indica quante parti dell’intero vengono considerate.',
      },
      {
        term: 'Denominatore',
        definition: 'Il numero posto sotto la linea di frazione, che indica in quante parti uguali è stato suddiviso l’intero.',
      },
      {
        term: 'Reciproco (o Inverso)',
        definition: 'La frazione ottenuta scambiando reciprocamente la posizione del numeratore con quella del denominatore.',
      },
    ],
    limitations:
      'Il calcolatore opera con numeri razionali ed interi. Non accetta denominatori pari a zero ed elabora i risultati con semplificazione algebrica automatica.',
    faqs: [
      {
        question: 'Come si sommano due frazioni con denominatore diverso?',
        answer:
          'Per sommare due frazioni con denominatore diverso bisogna innanzitutto trovare il minimo comune multiplo (mcm) tra i due denominatori. Si trasforma poi ciascuna frazione nella corrispondente frazione equivalente avente il mcm come nuovo denominatore. Infine, si sommano semplicemente i nuovi numeratori ottenuti mantenendo inalterato il denominatore comune, semplificando se possibile.',
      },
      {
        question: 'Come si esegue la divisione tra due frazioni?',
        answer:
          'La divisione tra due frazioni si risolve trasformando l’operazione in una moltiplicazione. Si mantiene invariata la prima frazione e la si moltiplica per la frazione reciproca (inversa) della seconda, scambiando numeratore e denominatore di quest’ultima. Ad esempio, per fare (2/3) ÷ (4/5) si calcola (2/3) × (5/4) = 10/12, che semplificato per 2 diventa 5/6.',
      },
      {
        question: 'Cosa significa ridurre una frazione ai minimi termini?',
        answer:
          'Ridurre una frazione ai minimi termini significa semplificarla in modo che il numeratore e il denominatore non abbiano più alcun divisore comune all’infuori del numero 1 (diventando numeri primi tra loro). L’operazione si effettua dividendo sia il numeratore che il denominatore per il loro Massimo Comune Divisore (MCD). Una frazione ridotta ai minimi termini è detta irriducibile.',
      },
      {
        question: 'Perché il denominatore di una frazione non può mai essere zero?',
        answer:
          'In matematica la divisione per zero è un’operazione impossibile e priva di significato aritmetico. La frazione a/b rappresenta la ricerca di quel numero che moltiplicato per b restituisce a. Se b fosse uguale a zero, nessun numero moltiplicato per zero potrebbe mai restituire un numero diverso da zero, rendendo la frazione matematicamente indefinita.',
      },
      {
        question: 'Come convertire una frazione in numero decimale?',
        answer:
          'Per convertire qualsiasi frazione in un numero decimale è sufficiente eseguire la normale operazione di divisione tra il numeratore e il denominatore. A seconda della natura dei fattori primi del denominatore, il risultato potrà essere un numero decimale limitato (es. 1/4 = 0,25), un numero periodico semplice (es. 1/3 = 0,333...) oppure un numero periodico misto (es. 1/6 = 0,1666...).',
      },
      {
        question: 'Come si trasforma un numero misto in frazione impropria?',
        answer:
          'Per trasformare un numero misto (come 2 interi e 3/5) in una frazione impropria, si moltiplica la parte intera per il denominatore della frazione e si addiziona il numeratore. Il valore ottenuto diventa il nuovo numeratore, mentre il denominatore resta invariato. Nell’esempio specifico: (2 × 5) + 3 = 13, per cui il numero misto equivale esattamente alla frazione impropria 13/5.',
      },
      {
        question: 'Qual è il trucco per semplificare le moltiplicazioni di frazioni (semplificazione in croce)?',
        answer:
          'La semplificazione in croce consiste nel verificare se il numeratore della prima frazione e il denominatore della seconda frazione (oppure viceversa) condividono un divisore comune. Dividendo entrambi i termini per tale divisore prima di moltiplicare, si riducono notevolmente le dimensioni dei numeri in gioco. Questo accorgimento evita di dover svolgere calcoli complessi con cifre a tre o quattro cifre alla fine dell’operazione.',
      },
      {
        question: 'Che cosa rappresenta una frazione apparente?',
        answer:
          'Una frazione apparente è una frazione in cui il numeratore è un multiplo esatto del denominatore o coincide con esso. Sebbene abbia la struttura grafica tipica di una frazione, il suo valore effettivo è un numero intero naturale o relativo privo di parte frazionaria. Ad esempio, le frazioni 8/4, 15/3 e 7/7 sono tutte frazioni apparenti e corrispondono rispettivamente agli interi 2, 5 e 1.',
      },
      {
        question: 'Come si confrontano due frazioni per stabilire quale sia la maggiore?',
        answer:
          'Per confrontare due frazioni aventi denominatore differente si possono seguire due metodi matematici equivalenti. Il primo consiste nel ricondurle al minimo comune denominatore: la frazione con il numeratore più alto sarà la maggiore. Il secondo metodo, più veloce, è la moltiplicazione a croce: per confrontare a/b e c/d si confrontano i prodotti a·d e b·c; se a·d è maggiore di b·c, allora la prima frazione a/b è maggiore della seconda.',
      },
    ],
    relatedToolSlugs: ['calcolo-proporzioni', 'calcolo-percentuale'],
    relatedArticleSlugs: ['come-calcolare-percentuale'],
  },

  // 6. CALCOLO PROPORZIONI
  'calcolo-proporzioni': {
    slug: 'calcolo-proporzioni',
    h1: 'Calcolo Proporzioni Online: Trova l’Incognita X con la Proprietà Fondamentale',
    introHeading: 'Risolvi proporzioni dirette e inverse e trova l’incognita X in un istante',
    introText:
      'Il calcolo delle proporzioni è uno degli strumenti matematici più potenti e versatili per determinare valori sconosciuti mediante relazioni di uguaglianza tra due rapporti. Che si tratti di ridimensionare le dimensioni di una fotografia mantenendo l’aspect ratio, ricalcolare una mappa topografica in scala, convertire valute o dosare ingredienti, le proporzioni permettono di risolvere qualsiasi problema di proporzionalità in modo rigoroso. Questo risolutore online trova all’istante l’incognita X in qualsiasi posizione (medio o estremo), mostrando l’intero svolgimento algebrico.',
    secondaryIntroText:
      'Introdotta sin dall’antichità da Euclide nei celebri Elementi, la teoria delle proporzioni costituisce la base su cui poggiano la geometria dei triangoli simili, il disegno tecnico e la prospettiva artistica del Rinascimento italiano. Nelle applicazioni moderne di programmazione e web design, le proporzioni governano il responsive design (CSS fluid typography e ratio dei video 16:9). Padroneggiare le proporzioni consente di gestire qualsiasi scala metrica senza distorsioni.',
    formulaSection: {
      formulaTitle: 'La Proprietà Fondamentale delle Proporzioni Matematiche',
      formulaText: 'Se A : B = C : D, allora A × D = B × C\nSe X è un medio: X = (A × D) / C\nSe X è un estremo: X = (B × C) / A',
      explanation:
        'In ogni proporzione valida, il prodotto dei medi (i due termini centrali B e C) è costantemente uguale al prodotto degli estremi (i due termini esterni A e D). Da questo assioma algebrico discende la regola operativa per trovare l’incognita X: se l’incognita è un medio, essa è uguale al prodotto degli estremi diviso per l’altro medio; se l’incognita è un estremo, essa è uguale al prodotto dei medi diviso per l’altro estremo.',
      steps: [
        'Imposta la proporzione indicando quali termini sono noti e quale casella ospita l’incognita X.',
        'Moltiplica tra loro i due termini opposti noti (i due medi o i due estremi).',
        'Dividi il prodotto ottenuto per il termine singolo rimanente.',
        'Ottieni il valore esatto di X espresso in frazione e in numero decimale.',
      ],
    },
    howToUse: {
      steps: [
        'Scegli la posizione della tua incognita X nella catena A : B = C : D.',
        'Inserisci i tre valori numerici conosciuti nei rispettivi campi di input.',
        'Verifica l’equazione visualizzata in anteprima per controllare che la relazione rispecchi il tuo problema reale.',
        'Premi sul pulsante di risoluzione per visualizzare il risultato finale di X.',
        'Consulta i passaggi algebrici dettagliati con la spiegazione del prodotto dei medi e degli estremi.',
      ],
      tips: [
        'Se hai un’immagine con risoluzione 1920×1080 (16:9) e vuoi ridurne la larghezza a 1280 pixel, imposta la proporzione 1920 : 1080 = 1280 : X per trovare l’altezza proporzionata di 720 pixel.',
      ],
    },
    deepDiveSections: [
      {
        heading: 'La Regola del Tre Semplice Diretto e Inverso',
        paragraphs: [
          'La risoluzione di problemi pratici con le proporzioni prende tradizionalmente il nome di regola del tre semplice, poiché a partire da tre grandezze note si perviene alla determinazione della quarta grandezza incognita. Tuttavia, prima di impostare la proporzione algebrica, è indispensabile accertarsi se la relazione che lega le grandezze sia di proporzionalità diretta o di proporzionalità inversa.',
          'Si parla di proporzionalità diretta quando all’aumentare di una grandezza, anche l’altra cresce nella medesima misura (ad esempio, più chilometri percorre un veicolo, più carburante consuma). In questo caso la proporzione si imposta con l’uguaglianza diretta dei rapporti: Quantità1 : Costo1 = Quantità2 : Costo2.',
          'Si ha invece proporzionalità inversa quando al crescere di una grandezza l’altra decresce in misura proporzionale (ad esempio, più operai lavorano contemporaneamente alla costruzione di un manufatto, meno giorni saranno necessari per ultimare l’opera). Nelle proporzioni inverse il prodotto delle grandezze rimane costante, per cui la proporzione va impostata invertendo l’ordine del secondo rapporto.',
        ],
      },
      {
        heading: 'La Proporzionalità Inversa nelle Grandezze Fisiche e nei Processi Produttivi',
        paragraphs: [
          'La proporzionalità inversa governa numerosi fenomeni della termodinamica classica, della meccanica e della pianificazione industriale moderna. Un esempio emblematico è rappresentato dalla Legge di Boyle-Mariotte per i gas ideali, secondo cui a temperatura costante il prodotto della pressione per il volume di un gas rimane rigorosamente immutato. All’aumentare della pressione applicata a un fluido gassoso, il volume occupato si contrae in misura esattamente speculare e proporzionale.',
          'Nel contesto dell’organizzazione del lavoro e della logistica manifatturiera, la relazione tra tempo di evasione dell’ordine e numero di macchinari o risorse dedicate segue una curva iperbolica di proporzionalità inversa. Se sei centri di lavoro completano un lotto produttivo in 18 ore, nove macchinari identici impiegheranno 12 ore, secondo la costante di produzione k = 108 ore-macchina. Ignorare la natura inversa della proporzione e applicare formule dirette produrrebbe stime aziendali catastroficamente errate.',
        ],
      },
      {
        heading: 'La Sezione Aurea e le Proporzioni Armoniche nell’Architettura e nell’Arte',
        paragraphs: [
          'Fin dai tempi dell’antica Grecia, la ricerca della perfezione geometrica ha condotto allo studio della proporzione aurea o divina proportione, formalizzata matematicamente dal numero irrazionale phi (circa 1,618). La sezione aurea si ottiene dividendo un segmento in due parti disuguali tali che il rapporto tra l’intero segmento e la parte maggiore sia esattamente identico al rapporto tra la parte maggiore e la parte minore. Questa specifica proporzione è visibile nelle facciate del Partenone di Atene e nelle celebri tavole prospettiche di Leonardo da Vinci.',
          'Nel design contemporaneo, la proporzione aurea viene utilizzata per definire la gerarchia visiva dei layout digitali, le griglie editoriali dei periodici e le proporzioni tipografiche dei titoli web. Rapportando la dimensione dei caratteri e gli spazi bianchi secondo il fattore 1,618, i grafici ottengono composizioni visive che risultano istintivamente armoniose e facili da leggere per l’occhio umano. Le proporzioni algebriche costituiscono dunque il punto d’incontro ideale tra rigore scientifico ed estetica applicata.',
        ],
      },
    ],
    practicalExamples: [
      {
        title: 'Calcolo di una Scala Cartografica Topografica: 1 : 25.000',
        scenario: 'Su una mappa escursionistica in scala 1 : 25.000 la distanza tra due rifugi alpini misura 6 cm sulla carta. Qual è la distanza reale sul terreno?',
        solution: 'Proporzione: 1 : 25.000 = 6 : X. X = (25.000 × 6) / 1 = 150.000 cm. Convertendo in metri e chilometri: 150.000 cm = 1.500 metri = 1,5 chilometri reali.',
      },
      {
        title: 'Dosaggio Farmacologico Pediatrico in Base al Peso Corporeo',
        scenario: 'Un farmaco antipiretico prevede un dosaggio standard di 15 mg di principio attivo per ogni kg di peso corporeo del bambino. Un piccolo paziente pesa 14 kg.',
        solution: 'Si imposta la proporzione: 15 : 1 = X : 14. Applicando la regola dell’estremo incognito: X = (15 × 14) / 1 = 210 mg di principio attivo da somministrare per dose singola.',
      },
    ],
    caseStudies: [
      {
        title: 'Studio di Caso Grafico: Ridimensionamento Risoluzioni Video per Web Design',
        profile: 'Sviluppatore web e graphic designer.',
        problem:
          'Il designer ha creato un layout video per un sito istituzionale in cui il riquadro del player video deve avere una larghezza fissa di 850 pixel. Il filmato originale è in formato cinematografico panoramico 16:9. Si deve stabilire l’altezza esatta per evitare bande nere orizzontali o deformazioni dei fotogrammi.',
        calculationSteps: [
          'Rapporto di aspetto (Aspect Ratio) di partenza: 16 : 9.',
          'Impostazione della proporzione con la nuova larghezza: 16 : 9 = 850 : X.',
          'Applicazione della proprietà fondamentale (X è un estremo): X = (9 × 850) / 16.',
          'Moltiplicazione dei medi: 9 × 850 = 7.650.',
          'Divisione per l’estremo noto: 7.650 / 16 = 478,125 pixel.',
          'Arrotondamento all’intero più vicino per rendering video: 478 pixel.',
        ],
        result: 'Il player video impostato a 850×478 pixel preserva perfettamente l’aspect ratio 16:9 senza distorsioni anamorfiche.',
        lesson:
          'Nel web design e nella grafica digitale, le proporzioni algebriche sono il meccanismo matematico che garantisce la fluidità responsive dei layout.',
      },
      {
        title: 'Studio di Caso Chimico: Diluizione di Soluzioni Disinfettanti Ospedaliere',
        profile: 'Farmacista ospedaliero addetto alla preparazione di presidi medico-chirurgici.',
        problem:
          'Occorre preparare 5 litri di soluzione disinfettante al 2% a partire da una soluzione concentrata commerciale al 10%. Il farmacista deve calcolare l’esatto quantitativo di concentrato da prelevare e diluire in acqua distillata.',
        calculationSteps: [
          'Relazione di conservazione della massa soluta: Volume Iniziale × Concentrazione Iniziale = Volume Finale × Concentrazione Finale.',
          'Impostazione della proporzione inversa: V_iniziale : 5 = 2 : 10.',
          'Calcolo del medio incognito: V_iniziale = (5 × 2) / 10 = 10 / 10 = 1,00 litro.',
          'Quantitativo di diluente: Volume acqua distillata = 5 - 1 = 4 litri.',
        ],
        result: 'Prelevando 1 litro di concentrato e aggiungendo 4 litri di acqua distillata si ottengono 5 litri di soluzione esattamente al 2%.',
        lesson:
          'Nelle diluizioni volumetriche, le proporzioni algebriche inverse garantiscono l’efficacia microbica e la sicurezza dei pazienti.',
      },
    ],
    tableData: {
      title: 'Proporzioni di Formato Standard (Aspect Ratio) nel Cinema e Digitale',
      headers: ['Nome Formato', 'Rapporto Proporzione', 'Risoluzione Tipica', 'Ambito Principale d’Uso'],
      rows: [
        ['Sedici Noni (16:9)', '16 : 9 (1,78:1)', '1920 × 1080 (Full HD)', 'Televisione, YouTube, monitor moderni'],
        ['Quattro Terzi (4:3)', '4 : 3 (1,33:1)', '1024 × 768 (XGA)', 'Vecchi televisori CRT, tablet, iPad'],
        ['Panoramico Anamorfico', '21 : 9 (2,39:1)', '2560 × 1080 (Ultrawide)', 'Cinema e film di produzione hollywoodiana'],
        ['Quadrato (1:1)', '1 : 1 (1,00:1)', '1080 × 1080', 'Post Instagram e foto profilo social'],
        ['Verticale Reel/Stories', '9 : 16 (0,56:1)', '1080 × 1920', 'TikTok, Instagram Reels, YouTube Shorts'],
      ],
    },
    commonMistakes: [
      {
        mistake: 'Applicare una proporzione diretta a un problema di proporzionalità inversa.',
        howToAvoid:
          'Chiediti sempre: se la prima grandezza raddoppia, anche la seconda raddoppia (diretta) oppure si dimezza (inversa)?',
      },
      {
        mistake: 'Invertire la corrispondenza delle unità di misura tra i rapporti.',
        howToAvoid:
          'Assicurati che i termini omologhi abbiano la stessa unità di misura (es. converti tutti i valori in centimetri o tutti in metri prima di calcolare).',
      },
    ],
    practicalApplications: [
      'Disegno tecnico, architettura e cartografia: calcolo di scale metriche e planimetrie catastali.',
      'Web design e montaggio video: rispetto degli aspect ratio di immagini e riquadri responsive.',
      'Farmacologia e chimica: diluizioni di sostanze attive e soluzioni saline concentrate.',
      'Economia e cambio valute: calcolo di tassi di conversione tra monete differenti.',
    ],
    nlpEntities: [
      {
        name: 'Proprietà Fondamentale delle Proporzioni',
        type: 'Assioma Matematico',
        description: 'Teorema che stabilisce l’uguaglianza algebrica tra il prodotto dei medi e il prodotto degli estremi.',
      },
      {
        name: 'Aspect Ratio',
        type: 'Standard Grafico e Video',
        description: 'Rapporto matematico proporzionale tra la larghezza e l’altezza di un’immagine o di uno schermo.',
      },
    ],
    glossary: [
      {
        term: 'Medi',
        definition: 'I due termini centrali in una proporzione scritta nella forma canonica A : B = C : D (ovvero i termini B e C).',
      },
      {
        term: 'Estremi',
        definition: 'I due termini periferici in una proporzione scritta nella forma canonica A : B = C : D (ovvero i termini A e D).',
      },
      {
        term: 'Rapporto',
        definition: 'Il quoziente ottenuto dividendo il primo termine (antecedente) per il secondo termine (conseguente).',
      },
    ],
    limitations:
      'Il calcolatore presuppone relazioni di proporzionalità lineare tra le grandezze esaminate. Non è applicabile a relazioni non lineari, logaritmiche o esponenziali.',
    faqs: [
      {
        question: 'Come si risolve una proporzione con la X all’interno?',
        answer:
          'Per risolvere una proporzione e trovare il valore dell’incognita X si applica la proprietà fondamentale: il prodotto dei medi è uguale al prodotto degli estremi. Se la X si trova tra i medi, si moltiplicano i due estremi e si divide per l’altro medio noto. Se la X si trova invece tra gli estremi, si moltiplicano i due medi e si divide per l’altro estremo conosciuto.',
      },
      {
        question: 'Che differenza c’è tra proporzionalità diretta e inversa?',
        answer:
          'Nella proporzionalità diretta il rapporto tra le due grandezze si mantiene costante: se una raddoppia, raddoppia anche l’altra (ad esempio prezzo e quantità acquistata). Nella proporzionalità inversa è invece il prodotto tra le due grandezze a rimanere costante: se una raddoppia, l’altra si dimezza (ad esempio velocità di viaggio e tempo impiegato per percorrere la stessa distanza).',
      },
      {
        question: 'Come si calcola la scala grafica di una mappa o planimetria?',
        answer:
          'Una scala cartografica come 1 : 50.000 esprime una proporzione in cui 1 centimetro sulla carta equivale a 50.000 centimetri nella realtà (pari a 500 metri). Per calcolare la distanza reale, si moltiplica la misura rilevata sul foglio per il fattore di scala; per convertire una misura reale nella dimensione sul disegno, si divide la misura reale per il fattore di scala.',
      },
      {
        question: 'Cosa sono le proprietà dell’invertire e del permutare?',
        answer:
          'Sono proprietà algebriche delle proporzioni. La proprietà dell’invertire stabilisce che scambiando ogni antecedente con il proprio conseguente la proporzione resta valida (se A:B = C:D, allora B:A = D:C). La proprietà del permutare stabilisce che scambiando tra loro i soli medi o i soli estremi la relazione di uguaglianza continua a essere verificata.',
      },
      {
        question: 'Che cos’è una proporzione continua?',
        answer:
          'Una proporzione continua è una proporzione in cui i due medi (o i due estremi) coincidono con la stessa grandezza numerica, assumendo la forma algebrica A : X = X : B. In tale configurazione il termine incognito ripetuto X prende il nome di medio proporzionale tra A e B. Per determinare il valore di X si calcola la radice quadrata del prodotto degli estremi: X = radice_quadrata(A × B).',
      },
      {
        question: 'Come funziona la proprietà del comporre e dello scomporre?',
        answer:
          'La proprietà del comporre stabilisce che in ogni proporzione la somma del primo e del secondo termine sta al primo (o al secondo) come la somma del terzo e del quarto sta al terzo (o al quarto). Analogamente, la proprietà dello scomporre applica la medesima relazione utilizzando la differenza tra antecedente e conseguente. Queste proprietà sono utilissime quando si conosce la somma o la differenza di due quantità incognite.',
      },
      {
        question: 'In che modo le proporzioni vengono usate per ricalcolare ricette culinarie?',
        answer:
          'Quando una ricetta gastronomica è dosata per 4 persone e si intende cucinare per 10 invitati, si calcola il fattore moltiplicatore dividendo 10 per 4 (pari a 2,5). Questo fattore deriva direttamente dalla proporzione 4 : dose_iniziale = 10 : X. Moltiplicando la grammatura di ogni singolo ingrediente per 2,5 si ottiene la composizione calibrata del piatto preservando l’equilibrio aromatico originario.',
      },
      {
        question: 'Perché l’aspetto ratio 16:9 è diventato lo standard mondiale?',
        answer:
          'Il formato 16:9 (pari al rapporto decimale 1,78:1) è stato introdotto nei primi anni ‘90 come compromesso geometrico tra i formati televisivi tradizionali 4:3 e i formati cinematografici panoramici 2,39:1. Questo rapporto di proporzione ottimizza il campo visivo orizzontale della visione binoculare umana. Attualmente è lo standard universale per monitor, televisori, laptop e piattaforme di streaming ad alta definizione.',
      },
    ],
    relatedToolSlugs: ['calcolo-frazioni', 'calcolo-percentuale'],
    relatedArticleSlugs: ['come-calcolare-percentuale'],
  },
};
