import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolatori Matematici Online: Percentuali, Sconti, IVA e Frazioni',
  description: 'Strumenti gratuiti per calcolare percentuali, sconti, IVA, medie, frazioni e proporzioni, con formule ed esempi pratici.',
  alternates: { canonical: 'https://calcolosmart.com/calcolatori-matematici/' },
};

export default function MathematicalCalculatorsPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'matematici');
  const faqs = [
    { question: 'Quali operazioni posso eseguire?', answer: 'La categoria comprende calcolo percentuale, sconti, scorporo IVA, media aritmetica e ponderata, operazioni con frazioni e proporzioni.' },
    { question: 'I risultati sono adatti a documenti contabili o fiscali?', answer: 'Gli strumenti svolgono calcoli matematici e forniscono risultati orientativi. Per registrazioni contabili, fatture o adempimenti fiscali verifica aliquote, arrotondamenti e regole applicabili alle singole operazioni.' },
    { question: 'Come si calcola uno sconto dopo un altro sconto?', answer: 'Gli sconti successivi si applicano al prezzo già ridotto. Per esempio, 20% seguito da 30% produce un prezzo pari al 56% dell’originale, cioè uno sconto complessivo del 44%.' },
    { question: 'I calcolatori mostrano sempre tutti i passaggi?', answer: 'Le informazioni mostrate dipendono dal singolo strumento. Le formule principali e alcuni esempi sono descritti nelle guide collegate alla pagina.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Calcolatori Matematici', url: '/calcolatori-matematici/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Calcolatori Matematici Online</h1>
        <p className="text-slate-600 leading-relaxed">Usa questi strumenti per risolvere operazioni comuni su percentuali, sconti, IVA, medie, frazioni e proporzioni. Ogni pagina descrive l’operazione supportata e i relativi limiti.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco dei calcolatori matematici">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Come scegliere lo strumento</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Per trovare una percentuale dividi la parte per il totale e moltiplica per 100. Per applicare uno sconto moltiplica il prezzo iniziale per il fattore residuo. Per scorporare l’IVA da un prezzo lordo dividi per 1 più l’aliquota espressa in forma decimale. Le medie ponderate utilizzano pesi differenti, mentre frazioni e proporzioni seguono le regole dell’aritmetica di base.</p>
        <p className="text-sm text-slate-600 leading-relaxed">JavaScript utilizza numeri in virgola mobile: i valori visualizzati possono essere arrotondati. Per importi monetari da registrare in documenti ufficiali, controlla il risultato secondo le regole contabili e fiscali applicabili.</p>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Esempi rapidi per orientarsi</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Tre controlli utili prima di fidarsi di un risultato: uno sconto del 30% su 50 euro lascia 35 euro da pagare (50 × 0,70); scorporare l’IVA al 22% da 122 euro dà un imponibile di 100 euro (122 / 1,22); una media ponderata di voti 28 (9 CFU) e 24 (12 CFU) vale 25,71, non la media semplice 26, perché il secondo esame pesa di più. Se il calcolatore restituisce un valore molto diverso da queste stime a mente, ricontrolla i dati inseriti: nella maggior parte dei casi l’errore è un campo compilato con il valore sbagliato, non la formula.</p>
      </section>
      <section className="space-y-4">
        <FaqAccordion faqs={faqs} title="Informazioni sui calcolatori matematici" />
      </section>
    </div>
  );
}
