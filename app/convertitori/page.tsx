import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Convertitori Online: Peso, Lunghezza, Distanza, Temperatura e Volume',
  description: 'Converti unità di peso, lunghezza, distanza, temperatura e volume. Include un convertitore valutario con tassi di riferimento BCE.',
  alternates: { canonical: 'https://calcolosmart.com/convertitori/' },
};

export default function ConvertersPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'convertitori');
  const faqs = [
    { question: 'Quali unità di misura posso convertire?', answer: 'Gli strumenti disponibili coprono le conversioni elencate nelle singole pagine: chilogrammi e libbre, centimetri e pollici, chilometri e miglia, temperature e litri/galloni.' },
    { question: 'I fattori di conversione sono valori di mercato?', answer: 'No. Le conversioni di unità fisiche utilizzano fattori matematici fissi. Il convertitore di valuta è diverso: usa i tassi di riferimento giornalieri della BCE, che cambiano ogni giorno lavorativo.' },
    { question: 'Il convertitore valuta usa i tassi BCE?', answer: 'Sì: carica i tassi di riferimento giornalieri della Banca Centrale Europea (via Frankfurter) e mostra la data del tasso. Non sono quotazioni in tempo reale e non includono spread o commissioni di banche e servizi di pagamento.' },
    { question: 'Come verifico un tasso di cambio per una transazione?', answer: 'Controlla il tasso effettivamente applicato dalla banca, dal circuito della carta o dal fornitore del pagamento nel momento della transazione. Considera anche spread e commissioni.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Convertitori', url: '/convertitori/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Convertitori di Unità Online</h1>
        <p className="text-slate-600 leading-relaxed">Converti grandezze fisiche comuni tra unità metriche e unità utilizzate in altri paesi. La categoria include anche un convertitore valutario basato sui tassi di riferimento giornalieri della BCE.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco dei convertitori">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Fattori fissi e tassi variabili</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Le unità di misura fisiche utilizzano rapporti definiti, come 1 pollice pari a 2,54 centimetri. I tassi valutari, invece, cambiano nel tempo e variano anche in base al servizio di pagamento. Il convertitore di valuta usa i tassi di riferimento BCE del giorno lavorativo più recente: sono un riferimento ufficiale, ma il cambio applicato da banche e carte include spread e commissioni.</p>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Conversioni frequenti in viaggio e in cucina</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Alcuni riferimenti pratici: 1 libbra vale circa 0,45 kg, quindi un bagaglio da 50 libbre pesa circa 22,7 kg; 1 pollice vale 2,54 cm, quindi uno schermo da 55 pollici ha una diagonale di circa 140 cm; 100 km/h corrispondono a circa 62 miglia orarie; 350 °F, temperatura comune nelle ricette statunitensi, equivalgono a circa 177 °C. Per le valute, invece, non esiste un fattore fisso: usa il tasso di riferimento BCE del giorno e considera spread e commissioni del tuo operatore.</p>
      </section>
      <section className="space-y-4">
        <FaqAccordion faqs={faqs} title="Informazioni sui convertitori" />
      </section>
    </div>
  );
}
