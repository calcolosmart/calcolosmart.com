import React from 'react';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { ToolCard } from '@/components/tools/ToolCard';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';

export const metadata: Metadata = {
  title: 'Calcolatori Italiani: Codice Fiscale, Bollo, Stipendio, ISEE, Assegno Unico e Bonus Mamme',
  description: 'Strumenti informativi per codice fiscale, bollo auto, stipendio netto, tredicesima, TFR, ISEE, assegno unico, bonus asilo nido, bonus nuovi nati, bonus mamme lavoratrici, congedo parentale, indennità maternità e paternità, NASpI, IMU, assegno di inclusione, supporto formazione e lavoro, regime forfettario, cedolare secca, bonus sociale bollette e rata di un mutuo.',
  alternates: { canonical: 'https://calcolosmart.com/calcolatori-italiani/' },
};

export default function ItalianCalculatorsPage() {
  const tools = TOOLS.filter((tool) => tool.category === 'italiani');
  const faqs = [
    { question: 'I calcolatori fiscali sono strumenti ufficiali?', answer: 'No. CalcoloSmart è un sito indipendente. I risultati sono stime o simulazioni informative e non sostituiscono attestazioni, conteggi o comunicazioni emessi da Agenzia delle Entrate, INPS, ACI, Regioni, Comuni o istituti finanziari.' },
    { question: 'Quali aliquote IRPEF sono utilizzate nel simulatore stipendio?', answer: 'La logica del simulatore usa gli scaglioni 2027 (L. 242/2026, comma 29, solo per il 2027): 23% fino a 28.000 euro, 33% oltre 28.000 e fino a 55.000 euro, 43% oltre 55.000 euro. Nel 2026 il secondo scaglione finiva a 50.000 euro. Il netto effettivo dipende anche da contributi, detrazioni, addizionali locali, contratto, mensilità e altre componenti che il modello semplificato può non rappresentare.' },
    { question: 'Il simulatore ISEE calcola l’attestazione ufficiale?', answer: 'No. Simula ISEE ordinario e per prestazioni familiari con franchigie e maggiorazioni principali, ma non compila la DSU né verifica i requisiti delle singole prestazioni. Per l’attestazione valida utilizza il servizio INPS o rivolgiti a un CAF.' },
    { question: 'Il calcolo del bollo auto è valido per tutte le Regioni?', answer: 'No. Le tariffe e le agevolazioni dipendono dalla Regione, dalla categoria e dalle caratteristiche del veicolo. Il tool fornisce una stima orientativa con parametri semplificati; verifica l’importo effettivo sul portale ACI o sul servizio tributario regionale.' },
    { question: 'Il TFR netto è un calcolo fiscale definitivo?', answer: 'No. La tassazione separata dipende dalla storia reddituale e dai dati effettivi del rapporto di lavoro. Il simulatore usa un’ipotesi semplificata e non determina l’imposta definitiva dovuta.' },
    { question: 'Il calcolatore mutuo include tutte le spese bancarie?', answer: 'No. La rata è una simulazione matematica del piano di ammortamento sulla base del capitale, del tasso e della durata inseriti. Non include necessariamente istruttoria, perizia, assicurazioni, imposte o altre spese che concorrono al TAEG.' },
  ];

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ name: 'Calcolatori Italiani', url: '/calcolatori-italiani/' }]} />
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Calcolatori Italiani</h1>
        <p className="text-slate-600 leading-relaxed">Strumenti informativi per alcune operazioni fiscali, retributive e finanziarie di uso comune in Italia. Le regole possono variare per anno, Regione, Comune, contratto e situazione personale: controlla sempre le fonti ufficiali prima di prendere decisioni.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Elenco dei calcolatori italiani">
        {tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Fonti e limiti</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Per verifiche ufficiali consulta Agenzia delle Entrate per le imposte, INPS per previdenza e ISEE, ACI e i portali regionali per il bollo auto, e la banca o l’intermediario per le condizioni di mutuo. La presenza di una fonte normativa in una guida non significa che lo strumento sia certificato o approvato dall’ente citato.</p>
        <p className="text-sm text-slate-600 leading-relaxed">Alcuni calcolatori utilizzano ipotesi medie o formule semplificate. Per esempio, il netto in busta paga, il TFR, l’ISEE e il bollo possono dipendere da elementi non inclusi nei campi di input.</p>
      </section>
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Come leggere i risultati fiscali</h2>
        <p className="text-sm text-slate-600 leading-relaxed">Ogni strumento di questa categoria dichiara le proprie ipotesi prima del risultato: ad esempio lo stipendio netto usa scaglioni IRPEF e contributi standard senza addizionali locali personalizzate, il bollo applica coefficienti regionali semplificati e il simulatore ISEE non sostituisce la DSU e l’assegno unico usa le fasce INPS con stima 2027 dichiarata il bonus asilo nido gli importi INPS 2026 con 2027 secondo la normativa vigente il bonus nuovi nati i 1.000 euro con scadenza di 120 giorni e il bonus mamme i 100 euro al mese 2027 sul reddito da lavoro della madre secondo la L. 242/2026 (60 euro nel 2026) e il congedo parentale i mesi all’80% e al 30% per dipendenti (4/5/6 mesi all’80% nel 2027 secondo la L. 242/2026) e l’indennità maternità e paternità i 5 mesi all’80% e i 10/20 giorni al 100% per dipendenti, la NASpI con valori INPS 2026 e stima 2027 dichiarata, l’IMU con aliquota comunale come input da verificare l’assegno di inclusione con ISEE entro 10.140 euro e quote A/B e il supporto formazione e lavoro con indennità fissa di 500 euro al mese secondo normativa vigente e la cedolare secca con le aliquote 2027 della L. 242/2026 (concordato stipulato nel 2027 al 5% o 1% under 36, negozi C/1 al 21% o 10% nei capoluoghi di città metropolitana) e il bonus sociale bollette con soglie ISEE ordinario 9.796/20.000 euro e importi ARERA 2027 (delibera 543/2026/R/com). Usa i risultati per orientarti e per preparare le domande giuste, poi verifica l’importo ufficiale sul portale dell’ente competente o con un professionista: una differenza anche piccola nelle ipotesi può spostare il risultato di decine di euro.</p>
      </section>
      <section className="space-y-4">
        <FaqAccordion faqs={faqs} title="Informazioni sui calcolatori italiani" />
      </section>
    </div>
  );
}
