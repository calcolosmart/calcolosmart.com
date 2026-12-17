import { ToolLandingContent } from './tool-content-types';

const makePdfContent = (data: {
  slug: string;
  h1: string;
  introHeading: string;
  introText: string;
  steps: string[];
  tips: string[];
  explanationHeading: string;
  explanation: string[];
  limitation: string;
  faqs: { question: string; answer: string }[];
  relatedToolSlugs?: string[];
}): ToolLandingContent => ({
  slug: data.slug,
  h1: data.h1,
  introHeading: data.introHeading,
  introText: data.introText,
  secondaryIntroText:
    'Gli strumenti PDF di questa pagina sono eseguiti nel browser. Il sito non carica i file selezionati su un endpoint applicativo per effettuare la lavorazione; durante la normale navigazione possono comunque essere trasmessi dati tecnici e, se l’utente ha prestato il consenso, dati analitici. Consulta le informative Privacy e Cookie per i dettagli.',
  howToUse: {
    steps: data.steps,
    tips: data.tips,
  },
  deepDiveSections: [
    {
      heading: data.explanationHeading,
      paragraphs: data.explanation,
    },
  ],
  practicalExamples: [],
  caseStudies: [],
  commonMistakes: [
    {
      mistake: 'Considerare il risultato come una conversione o una certificazione che lo strumento non offre.',
      howToAvoid: data.limitation,
    },
  ],
  practicalApplications: [
    'Usa lo strumento per operazioni semplici sui file PDF e controlla il documento scaricato prima di condividerlo.',
    'Conserva sempre una copia del file originale, soprattutto prima di unire, dividere o ottimizzare documenti importanti.',
  ],
  nlpEntities: [
    {
      name: 'PDF',
      type: 'Formato documentale',
      description: 'Formato di documento portabile utilizzato per condividere e visualizzare pagine.',
    },
    {
      name: 'Browser',
      type: 'Ambiente di esecuzione',
      description: 'Il programma sul dispositivo in cui vengono eseguite le operazioni dello strumento.',
    },
  ],
  glossary: [
    {
      term: 'Pagina PDF',
      definition: 'Una singola pagina contenuta nel documento.',
    },
    {
      term: 'Metadati',
      definition: 'Informazioni descrittive associate al file, come nome, autore o numero di pagine, quando disponibili.',
    },
  ],
  limitations: data.limitation,
  faqs: data.faqs,
  relatedToolSlugs: data.relatedToolSlugs ?? [],
  relatedArticleSlugs: [],
});

export const PDF_TOOL_CONTENTS: Record<string, ToolLandingContent> = {
  'convertitore-pdf': makePdfContent({
    slug: 'convertitore-pdf',
    h1: 'Generatore PDF da Testo e Lettore di Pagine Online',
    introHeading: 'Crea un PDF da testo oppure controlla alcune informazioni di un PDF esistente',
    introText:
      'Questa pagina offre due funzioni semplici: puoi inserire un titolo e del testo per generare un documento PDF A4, oppure selezionare un PDF già presente sul dispositivo per visualizzarne il nome del file, la dimensione e il numero di pagine. Non è un convertitore di immagini né un editor PDF completo.',
    steps: [
      'Per creare un PDF, inserisci il titolo e il testo nei campi dedicati.',
      'Seleziona “Genera e Scarica PDF” per creare il documento A4.',
      'Per controllare un file esistente, selezionalo con “Ispeziona un PDF esistente”.',
      'Verifica il file scaricato o le informazioni mostrate prima di utilizzarli.',
    ],
    tips: [
      'Il generatore accetta testo semplice: non importa file Word o immagini e non mantiene la formattazione avanzata di un documento Word.',
      'La funzione di ispezione mostra nome del file, dimensione e numero di pagine; non estrae il testo del documento.',
    ],
    explanationHeading: 'Funzioni disponibili e limiti',
    explanation: [
      'Il generatore usa il titolo e il testo inseriti nei campi per creare un nuovo PDF in formato A4. È adatto a note, comunicazioni brevi e documenti testuali semplici. Il layout è generato dallo strumento e non riproduce l’impaginazione di un file già esistente.',
      'La funzione di ispezione carica il PDF nel browser per leggere il numero di pagine e mostrare il nome e la dimensione del file selezionato. Non è un servizio di estrazione del testo, OCR, conversione immagini, firma digitale o certificazione PDF/A.',
    ],
    limitation:
      'Lo strumento crea PDF da testo semplice e legge nome, dimensione e numero di pagine di un PDF. Non converte JPG/PNG, DOC/DOCX o PDF in altri formati e non certifica la conformità PDF/A.',
    faqs: [
      { question: 'Posso convertire immagini JPG o PNG in PDF?', answer: 'No. La funzione attuale genera un PDF da testo semplice e non importa immagini.' },
      { question: 'Posso estrarre il testo da un PDF?', answer: 'No. La funzione di ispezione mostra nome, dimensione e numero di pagine, ma non estrae il testo.' },
      { question: 'Il PDF è creato sul mio dispositivo?', answer: 'La generazione e la lettura del file vengono eseguite nel browser. Il sito non richiede un upload applicativo del documento a un server per queste operazioni.' },
    ],
    relatedToolSlugs: ['crea-pdf-da-testo', 'lettore-metadati-pdf', 'unire-pdf'],
  }),

  'crea-pdf-da-testo': makePdfContent({
    slug: 'crea-pdf-da-testo',
    h1: 'Crea un PDF da Testo Semplice Online',
    introHeading: 'Incolla o scrivi il testo e genera un documento PDF A4',
    introText:
      'Questo strumento crea un documento PDF a partire da un titolo e da testo semplice digitato o incollato nel campo. Puoi copiare il contenuto da un documento Word e inserirlo qui, ma non puoi caricare file DOC o DOCX e la formattazione originale non viene importata.',
    steps: [
      'Inserisci il titolo che vuoi visualizzare nella parte superiore del documento.',
      'Scrivi o incolla il testo nel campo “Corpo del Documento”.',
      'Controlla il contenuto inserito e seleziona “Converti e Scarica PDF”.',
      'Apri il PDF scaricato per controllare interruzioni di pagina e impaginazione.',
    ],
    tips: [
      'Per conservare tabelle, immagini, intestazioni, font e impaginazione di un file Word, esporta il PDF direttamente da Word o LibreOffice.',
      'Questo strumento è adatto a testo semplice e non carica un file DOC/DOCX.',
    ],
    explanationHeading: 'Da testo semplice a PDF',
    explanation: [
      'L’interfaccia richiede un titolo e un corpo testuale. Il contenuto viene impaginato in pagine A4 e salvato in un nuovo file PDF. La funzione non interpreta il formato Office Open XML e non importa automaticamente stili, tabelle, immagini o commenti di Word.',
      'Il risultato è un nuovo documento con impaginazione essenziale. Prima di inviarlo a terzi, apri il file e verifica che il testo, le interruzioni di pagina e i caratteri siano adatti al tuo utilizzo.',
    ],
    limitation:
      'Non è un convertitore DOC/DOCX: accetta solo testo digitato o incollato e genera un PDF con impaginazione semplice. Non preserva formattazione, immagini, tabelle o layout di Word.',
    faqs: [
      { question: 'Posso caricare un file Word?', answer: 'No. Il campo accetta testo digitato o incollato, non file DOC o DOCX.' },
      { question: 'Mantiene il layout originale di Word?', answer: 'No. Il PDF viene impaginato in modo semplice dal generatore e non conserva la formattazione originale.' },
      { question: 'Come converto un DOCX completo?', answer: 'Apri il documento in Microsoft Word o LibreOffice e usa la funzione Esporta o Salva come PDF.' },
    ],
    relatedToolSlugs: ['convertitore-pdf', 'lettore-metadati-pdf'],
  }),

  'lettore-metadati-pdf': makePdfContent({
    slug: 'lettore-metadati-pdf',
    h1: 'Lettore di Informazioni e Metadati PDF',
    introHeading: 'Visualizza il nome, l’autore e il numero di pagine di un PDF',
    introText:
      'Questo strumento legge alcune informazioni di un PDF selezionato: nome file, titolo e autore quando presenti nei metadati del documento, oltre al numero totale di pagine. Non converte il PDF in Word, non estrae il testo e non crea file DOC o DOCX.',
    steps: [
      'Seleziona un file PDF dal tuo dispositivo.',
      'Attendi che il browser legga la struttura del documento.',
      'Controlla il numero di pagine, il titolo e l’autore quando tali metadati sono presenti.',
      'Usa “Ripristina” prima di caricare un altro documento.',
    ],
    tips: [
      'Titolo e autore possono non essere presenti nel PDF; in tal caso verranno indicati come non specificati.',
      'Per modificare il contenuto, apri il documento con un lettore PDF o un software di videoscrittura adatto.',
    ],
    explanationHeading: 'Quali informazioni vengono lette',
    explanation: [
      'Il programma apre il documento con una libreria PDF eseguita nel browser e legge i metadati disponibili nel file, come titolo e autore, insieme al conteggio delle pagine. I metadati possono essere incompleti, errati o assenti e non sono una verifica dell’identità dell’autore.',
      'Il contenuto delle pagine non viene estratto. Il pulsante non produce un documento Word: questa pagina è un lettore di informazioni di base e non un convertitore PDF-to-Word.',
    ],
    limitation:
      'Non estrae testo, tabelle o immagini, non esegue OCR e non crea file Word. Mostra solo alcuni metadati del PDF e il conteggio delle pagine.',
    faqs: [
      { question: 'Converte il PDF in Word?', answer: 'No. Legge solo metadati disponibili e numero di pagine; non genera file Word.' },
      { question: 'Può estrarre il testo da un PDF scansionato?', answer: 'No. Non include OCR né estrazione del testo.' },
      { question: 'Perché il titolo o l’autore non vengono mostrati?', answer: 'Il PDF potrebbe non contenere questi metadati oppure potrebbe averli lasciati vuoti.' },
    ],
    relatedToolSlugs: ['convertitore-pdf', 'crea-pdf-da-testo'],
  }),

  'unisci-pdf': makePdfContent({
    slug: 'unisci-pdf',
    h1: 'Unire File PDF Online',
    introHeading: 'Combina più PDF in un unico documento',
    introText:
      'Seleziona almeno due PDF, ordina i documenti nella sequenza desiderata e crea un nuovo file che contiene le pagine dei file selezionati nell’ordine scelto. Conserva gli originali: il documento unito è una nuova copia.',
    steps: [
      'Seleziona almeno due file PDF dal dispositivo.',
      'Controlla l’elenco dei file e usa i controlli per spostarli in alto o in basso.',
      'Seleziona “Unisci PDF” per creare il documento combinato.',
      'Apri il file scaricato e controlla l’ordine delle pagine.',
    ],
    tips: [
      'L’ordine dei file nell’elenco determina l’ordine delle pagine nel documento finale.',
      'Alcuni PDF protetti o danneggiati potrebbero non essere elaborabili.',
    ],
    explanationHeading: 'Come funziona l’unione',
    explanation: [
      'Il browser apre ciascun file PDF e copia le pagine nel nuovo documento una dopo l’altra. Il programma non carica i documenti su un servizio di conversione remoto di CalcoloSmart.',
      'L’operazione combina le pagine, ma non garantisce di mantenere firme digitali, moduli interattivi, segnalibri o impostazioni speciali presenti nei documenti di origine. Controlla sempre il file risultante.',
    ],
    limitation:
      'L’unione riguarda le pagine PDF. Elementi avanzati come firme digitali, moduli, segnalibri e protezioni potrebbero non essere preservati; PDF danneggiati o non supportati potrebbero fallire.',
    faqs: [
      { question: 'Quanti PDF posso unire?', answer: 'L’interfaccia consente di selezionare più file; l’elaborazione dipende dalla memoria disponibile nel dispositivo.' },
      { question: 'Posso cambiare l’ordine dei documenti?', answer: 'Sì. Usa le frecce accanto ai file per modificarne l’ordine prima dell’unione.' },
      { question: 'Le firme digitali vengono mantenute?', answer: 'Non è garantito. L’unione ricrea il documento copiando le pagine e può invalidare o rimuovere elementi avanzati, comprese le firme.' },
    ],
    relatedToolSlugs: ['dividere-pdf', 'comprimere-pdf', 'convertitore-pdf'],
  }),

  'dividi-pdf': makePdfContent({
    slug: 'dividi-pdf',
    h1: 'Estrarre Pagine e Dividere un PDF Online',
    introHeading: 'Crea un nuovo PDF con le pagine che selezioni',
    introText:
      'Carica un PDF, indica i numeri delle pagine da estrarre e genera un nuovo documento che contiene solo le pagine selezionate. L’originale non viene modificato.',
    steps: [
      'Seleziona il file PDF dal dispositivo.',
      'Inserisci i numeri delle pagine da estrarre secondo le istruzioni dell’interfaccia.',
      'Avvia l’estrazione e scarica il nuovo PDF.',
      'Apri il file prodotto e controlla che le pagine siano quelle desiderate.',
    ],
    tips: [
      'I numeri di pagina partono da 1 e devono rientrare nel numero totale di pagine del documento.',
      'Conserva l’originale, che non viene modificato dallo strumento.',
    ],
    explanationHeading: 'Estrazione di pagine selezionate',
    explanation: [
      'Lo strumento copia nel nuovo PDF le pagine selezionate dal documento di origine. Puoi così creare un estratto con un sottoinsieme delle pagine, senza dover modificare il file originale.',
      'Non è un editor PDF completo: non modifica il testo delle pagine, non effettua OCR e non garantisce di mantenere firme, moduli o segnalibri del documento originale.',
    ],
    limitation:
      'Estrae pagine intere in un nuovo PDF. Non modifica il testo, non estrae singoli paragrafi e potrebbe non preservare firme digitali o funzioni PDF avanzate.',
    faqs: [
      { question: 'Il PDF originale viene modificato?', answer: 'No. Viene creato un nuovo file con le pagine selezionate.' },
      { question: 'Posso estrarre solo un paragrafo?', answer: 'No. Lo strumento lavora su pagine intere, non su porzioni di testo.' },
      { question: 'I numeri delle pagine partono da zero?', answer: 'No. L’interfaccia usa i numeri di pagina a partire da 1.' },
    ],
    relatedToolSlugs: ['unire-pdf', 'convertitore-pdf'],
  }),

  'comprimi-pdf': makePdfContent({
    slug: 'comprimi-pdf',
    h1: 'Ottimizzare la Struttura di un PDF Online',
    introHeading: 'Prova a ridurre il peso del file ricompattando la struttura PDF',
    introText:
      'Lo strumento salva nuovamente il PDF utilizzando gli object stream e rimuove alcuni metadati descrittivi. Il risultato può essere più piccolo, ma la riduzione non è garantita: dipende dalla struttura e dal contenuto del file originale.',
    steps: [
      'Seleziona un file PDF dal dispositivo.',
      'Avvia l’ottimizzazione.',
      'Confronta la dimensione originale con quella del file prodotto.',
      'Scarica il PDF ottimizzato e aprilo per verificare che il contenuto necessario sia presente.',
    ],
    tips: [
      'La funzione non ricampiona o riduce la risoluzione delle immagini e non garantisce una riduzione significativa delle dimensioni.',
      'Conserva l’originale: per alcuni PDF il file risalvato potrebbe avere dimensioni simili a quelle iniziali.',
    ],
    explanationHeading: 'Che cosa viene ottimizzato',
    explanation: [
      'La libreria risalva il documento con object streams e sostituisce o rimuove alcuni metadati descrittivi come titolo, autore, oggetto e parole chiave. Non è un encoder specializzato per comprimere fotografie incorporate e non interviene sulla risoluzione delle immagini.',
      'Il risparmio dipende dal PDF di origine. Se il documento è già ottimizzato o contiene immagini che non vengono ricampionate, la dimensione potrebbe cambiare poco o restare simile. Controlla sempre il risultato prima di sostituire l’originale.',
    ],
    limitation:
      'L’ottimizzazione non garantisce che il file diventi più piccolo; non riduce la risoluzione delle immagini e modifica i metadati descrittivi. Verifica il documento risultante e conserva l’originale.',
    faqs: [
      { question: 'Il PDF sarà sempre più piccolo?', answer: 'No. La riduzione dipende dalla struttura del documento e non è garantita.' },
      { question: 'La qualità delle immagini viene ridotta?', answer: 'Lo strumento non ricampiona le immagini; non è un compressore fotografico con controllo della qualità.' },
      { question: 'I metadati vengono mantenuti?', answer: 'Alcuni metadati come titolo, autore, oggetto e parole chiave vengono rimossi o sostituiti durante l’ottimizzazione.' },
    ],
    relatedToolSlugs: ['unire-pdf', 'dividere-pdf', 'convertitore-pdf'],
  }),
};
