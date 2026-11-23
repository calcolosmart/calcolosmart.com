import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Convertitori Online: Peso, Lunghezza, Distanza, Temperatura e Volume | CalcoloSmart',
  description: 'Converti unità di peso, lunghezza, distanza, temperatura e volume. Include un convertitore valutario con tassi statici di esempio.',
  alternates: { canonical: 'https://calcolosmart.com/convertitori/' },
};

export default function ConvertersPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'convertitori');
  const faqs = [
    { question: 'Quali unità di misura posso convertire?', answer: 'Gli strumenti disponibili coprono le conversioni elencate nelle singole pagine: chilogrammi e libbre, centimetri e pollici, chilometri e miglia, temperature e litri/galloni.' },
    { question: 'I fattori di conversione sono valori di mercato?', answer: 'No. Le conversioni di unità fisiche utilizzano fattori matematici fissi. Il convertitore di valuta è diverso: usa tassi statici dimostrativi che non vengono aggiornati in tempo reale.' },
    { question: 'Il convertitore valuta usa i tassi BCE?', answer: 'No. Il convertitore valuta presente sul sito utilizza valori statici di esempio nel codice. Non consulta la Banca Centrale Europea né un feed di mercato e non deve essere usato per pagamenti, fatture o decisioni finanziarie.' },
    { question: 'Come verifico un tasso di cambio per una transazione?', answer: 'Controlla il tasso effettivamente applicato dalla banca, dal circuito della carta o dal fornitore del pagamento nel momento della transazione. Considera anche spread e commissioni.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Convertitori', url: '/convertitori/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Convertitori di Unità Online</h1>
        <p className="text-slate-600 leading-relaxed">Converti grandezze fisiche comuni tra unità metriche e unità utilizzate in altri paesi. La categoria include anche un calcolo valutario dimostrativo basato su tassi statici.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco dei convertitori">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Fattori fissi e tassi variabili</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Le unità di misura fisiche utilizzano rapporti definiti, come 1 pollice pari a 2,54 centimetri. I tassi valutari, invece, cambiano nel tempo e variano anche in base al servizio di pagamento. I valori statici del convertitore di valuta sono soltanto esempi matematici e non sono quotazioni attuali.</p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Domande frequenti</h2>
        <FaqAccordion faqs={faqs} title="Informazioni sui convertitori" />
      </section>
    </div>
  );
}
