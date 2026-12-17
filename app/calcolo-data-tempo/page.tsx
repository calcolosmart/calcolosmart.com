import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolatori di Date e Tempo Online: Giorni, Età e Ore',
  description: 'Calcola differenze tra date, età, giorni lavorativi, settimane, ore e date ottenute aggiungendo o sottraendo intervalli.',
  alternates: { canonical: 'https://calcolosmart.com/calcolo-data-tempo/' },
};

export default function DateTimeCalculatorsPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'data-tempo');
  const faqs = [
    { question: 'Quali calcoli sono disponibili?', answer: 'Puoi calcolare l’età, la differenza tra due date, aggiungere o sottrarre giorni, stimare i giorni lavorativi, calcolare ore e confrontare settimane tra date.' },
    { question: 'Il calcolo dei giorni lavorativi include tutte le festività locali?', answer: 'Il conteggio utilizza le regole e le festività nazionali programmate nello strumento. Non presume di includere tutte le festività patronali, chiusure aziendali, turni o calendari speciali.' },
    { question: 'Posso usare il risultato per una scadenza legale o processuale?', answer: 'Non fare affidamento esclusivamente sul risultato per termini legali, processuali, fiscali o contrattuali. Le regole possono prevedere esclusioni, sospensioni, proroghe e modalità di decorrenza che lo strumento non applica automaticamente. Verifica la disciplina specifica o chiedi a un professionista.' },
    { question: 'Il conteggio delle ore tiene conto di turni notturni e cambi di ora?', answer: 'Lo strumento calcola gli orari inseriti secondo la funzione disponibile nella pagina. I turni che attraversano cambi di fuso, ora legale o regole retributive particolari richiedono una verifica specifica.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Data e Tempo', url: '/calcolo-data-tempo/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Calcolatori di Date e Tempo</h1>
        <p className="text-slate-600 leading-relaxed">Strumenti per conteggi di calendario, età, intervalli tra date, giorni lavorativi, settimane e ore. Scegli la funzione più adatta al calcolo che devi effettuare.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco dei calcolatori di date e tempo">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Calendario e limiti dei conteggi</h2>
        <p className="text-sm text-slate-600 leading-relaxed">I conteggi tra date dipendono dal calendario e dalle opzioni selezionate. Giorni lavorativi e giorni di calendario non sono la stessa cosa: festività locali, turni, ferie, chiusure e regole contrattuali possono cambiare il risultato da usare nella pratica.</p>
        <p className="text-sm text-slate-600 leading-relaxed">Questi strumenti sono utili per pianificazione e stime. Non determinano in modo automatico la data di scadenza di ogni contratto o procedimento giudiziario.</p>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Festività italiane da ricordare</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Nel conteggio dei giorni lavorativi in Italia le festività nazionali ricorrenti sono: 1° gennaio, 6 gennaio, lunedì di Pasquetta (data variabile), 25 aprile, 1° maggio, 2 giugno, 15 agosto, 1° novembre, 8 dicembre, 25 e 26 dicembre. A queste si aggiunge la festa del santo patrono, diversa per Comune. Quando pianifichi una scadenza, verifica sempre se il termine cade in un giorno festivo o nel fine settimana: molti termini contrattuali e amministrativi slittano al primo giorno lavorativo successivo, ma la regola dipende dal tipo di atto.</p>
      </section>
      <section className="space-y-4">
        <FaqAccordion faqs={faqs} title="Informazioni sui calcoli di calendario" />
      </section>
    </div>
  );
}
