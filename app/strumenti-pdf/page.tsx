import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Strumenti PDF Online: Crea, Unisci, Dividi e Ottimizza PDF',
  description: 'Strumenti PDF eseguiti nel browser: crea PDF da testo, visualizza informazioni, modifica metadati, unisci file, estrai pagine e ottimizza la struttura.',
  alternates: { canonical: 'https://calcolosmart.com/strumenti-pdf/' },
};

export default function PdfToolsPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'strumenti-pdf');
  const faqs = [
    { question: 'I miei file vengono caricati su un server di conversione?', answer: 'Le operazioni dei tool PDF vengono eseguite nel browser e il codice non invia il documento a un endpoint applicativo di CalcoloSmart per la lavorazione. Il browser deve comunque scaricare la pagina e le librerie necessarie; la normale navigazione può inoltre generare richieste tecniche e, previo consenso, richieste analitiche.' },
    { question: 'Posso convertire un file Word completo in PDF?', answer: 'Lo strumento denominato “Crea PDF da Testo” accetta testo digitato o incollato. Non importa file DOC o DOCX e non conserva impaginazione, tabelle, immagini o stili di Word.' },
    { question: 'Posso convertire un PDF in Word?', answer: 'No. La pagina precedentemente denominata “Da PDF a Word” ora consente di leggere e modificare alcuni metadati del PDF. Non estrae il testo delle pagine e non crea un file Word.' },
    { question: 'La compressione riduce sempre le dimensioni del PDF?', answer: 'No. La funzione di ottimizzazione salva nuovamente la struttura del file e rimuove alcuni metadati descrittivi. Non ricampiona le immagini e non garantisce che il documento finale sia più piccolo.' },
    { question: 'Posso spostare singole pagine prima di unire i PDF?', answer: 'Lo strumento di unione consente di cambiare l’ordine dei file prima di unirli. Non offre un editor per spostare, ruotare o eliminare singole pagine all’interno dei file.' },
    { question: 'Gli strumenti funzionano offline?', answer: 'Non è garantito. La pagina e le librerie devono essere caricate nel browser; la disponibilità offline dipende dalle risorse già presenti nella cache e dal comportamento del browser.' },
    { question: 'Gli strumenti generano file PDF/A o firme digitali?', answer: 'No. Le funzioni disponibili non certificano la conformità PDF/A e non applicano firme digitali qualificate. Per documenti destinati alla conservazione o a depositi ufficiali, verifica le specifiche richieste.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Strumenti PDF', url: '/strumenti-pdf/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Strumenti PDF Online</h1>
        <p className="text-slate-600 leading-relaxed">Usa strumenti nel browser per creare PDF da testo, controllare o modificare alcuni metadati, unire documenti, estrarre pagine e ottimizzare la struttura di un file. Ogni pagina descrive le funzioni realmente disponibili e i relativi limiti.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco degli strumenti PDF">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Elaborazione nel browser e limiti</h2>
        <p className="text-sm text-slate-600 leading-relaxed">I documenti selezionati vengono elaborati nel browser e non caricati su un servizio di conversione di CalcoloSmart. Questo non equivale a una certificazione generale di sicurezza o conformità normativa: evita di utilizzare dispositivi condivisi per file riservati e conserva sempre l’originale.</p>
        <p className="text-sm text-slate-600 leading-relaxed">Le funzioni non sono un editor PDF completo. Non garantiscono la conservazione di firme digitali, moduli interattivi, segnalibri, profili PDF/A o altri elementi avanzati presenti nel file di origine.</p>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Quale strumento usare</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Se devi inviare più documenti come un unico allegato, unisci i PDF nell’ordine di lettura e controlla il risultato prima dell’invio. Se ti serve solo una parte di un documento lungo, estrai l’intervallo di pagine invece di inviare l’intero file. Per creare un documento semplice da testo, genera il PDF A4 dallo strumento dedicato; per sapere quante pagine contiene un file o quali metadati dichiara, usa il lettore metadati. Nessuno di questi strumenti converte file Word né estrae il testo: per un DOCX completo, esporta il PDF da Word o LibreOffice.</p>
      </section>
      <section className="space-y-4">
        <FaqAccordion faqs={faqs} title="Informazioni sugli strumenti PDF" />
      </section>
    </div>
  );
}
