import React from 'react';
import Link from 'next/link';
import { SearchBar } from '@/components/tools/SearchBar';
import { ToolCard } from '@/components/tools/ToolCard';
import { FaqAccordion } from '@/components/tools/FaqAccordion';
import { TOOLS } from '@/data/tools';
import { CATEGORIES } from '@/data/categories';
import { ARTICLES } from '@/data/articles';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Smartphone,
  Lock,
  ArrowRight,
  Calculator,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export default function HomePage() {
  const popularTools = TOOLS.filter((t) => t.popular);
  const recentArticles = ARTICLES.slice(0, 3);

  const homeFaqs = [
    {
      question: 'I calcolatori di CalcoloSmart sono gratuiti?',
      answer: 'Sì, tutti i 30 calcolatori, convertitori e strumenti PDF su CalcoloSmart.com sono al 100% gratuiti, accessibili senza limiti di utilizzo e non richiedono alcuna registrazione o installazione di software.',
    },
    {
      question: 'I miei documenti PDF e i miei dati personali sono al sicuro?',
      answer: 'Gli strumenti PDF elaborano i file selezionati nel browser e non richiedono il caricamento del documento su un server applicativo di CalcoloSmart. Il sito tratta comunque dati tecnici di navigazione e può utilizzare Google Analytics solo dopo il consenso ai cookie analitici. Consulta le informative Privacy e Cookie per i dettagli.',
    },
    {
      question: 'I calcoli fiscali italiani (IVA, stipendio netto, bollo auto, TFR) sono aggiornati?',
      answer: 'I calcolatori fiscali utilizzano i parametri e le regole descritti nelle rispettive guide e note metodologiche. Le normative e le tariffe possono cambiare e alcune situazioni personali o regionali richiedono verifiche aggiuntive: i risultati sono stime informative e non sostituiscono le fonti ufficiali o il parere di un professionista.',
    },
    {
      question: 'Posso utilizzare gli strumenti da smartphone o tablet?',
      answer: 'Certamente. La piattaforma è stata concepita con un design mobile-first e si adatta perfettamente a schermi di telefoni cellulari Android e iPhone, tablet e computer desktop.',
    },
    {
      question: 'Come posso suggerire un nuovo calcolatore o segnalare un errore?',
      answer: 'Puoi contattare la nostra redazione tecnica tramite la pagina Contatti. Esaminiamo con attenzione ogni segnalazione per migliorare l’accuratezza degli strumenti.',
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-slate-50 pt-16 pb-20 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Piattaforma italiana di calcolatori e utilities online</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Calcolatori e Strumenti <br className="hidden sm:inline" />
            <span className="text-blue-600">Online Gratuiti</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Calcola percentuali, converti unità di misura, gestisci date e documenti PDF. Utilizza i nostri strumenti online gratuiti per ottenere risultati rapidi e precisi, senza installare programmi.
          </p>

          {/* Search bar */}
          <div className="mb-6">
            <SearchBar />
          </div>

          {/* Quick popular tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-400">Strumenti rapidi:</span>
            {popularTools.slice(0, 6).map((tool) => (
              <Link
                key={tool.id}
                href={`/${tool.slug}/`}
                className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors shadow-2xs"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POPULAR TOOLS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              Più Richiesti
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Strumenti Più Utilizzati
            </h2>
          </div>
          <Link
            href="/calcolatori/"
            className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 group"
          >
            Visualizza tutti i 30 strumenti
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="py-16 bg-slate-100/60 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              Esplora per Categoria
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Tutte le Categorie di Strumenti
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Seleziona l’area di tuo interesse per accedere ai calcolatori specifici e alle guide operative.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => {
              const catTools = TOOLS.filter((t) => t.category === cat.id);
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                        {cat.toolCount} Calcolatori
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      <Link href={`/${cat.slug}/`} className="hover:text-blue-600 transition-colors">
                        {cat.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {cat.shortDescription}
                    </p>

                    <ul className="space-y-1.5 border-t border-slate-100 pt-3 mb-4">
                      {catTools.slice(0, 4).map((t) => (
                        <li key={t.id}>
                          <Link
                            href={`/${t.slug}/`}
                            className="text-xs text-slate-700 hover:text-blue-600 flex items-center gap-1.5 transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                            <span>{t.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/${cat.slug}/`}
                    className="pt-3 border-t border-slate-100 text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center justify-between group"
                  >
                    <span>Vedi tutti gli strumenti {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COME FUNZIONA CALCOLOSMART */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
            Semplicità d&rsquo;Uso
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Come Funziona CalcoloSmart
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Tre semplici passaggi per ottenere calcoli immediati e verificati, su qualunque dispositivo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl border border-slate-200/90 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-lg mb-4">
              1
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">
              Scegli lo Strumento
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cerca tramite la barra rapida o seleziona la categoria tra matematica, fisco, date, conversioni o documenti PDF.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/90 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-lg mb-4">
              2
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">
              Inserisci i Tuoi Dati
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Digita numeri, date o carica file PDF. Ogni interfaccia include validazione istantanea per prevenire errori di battitura.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/90 text-center flex flex-col items-center shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg mb-4">
              3
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-2">
              Risultato Immediato e Spiegato
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Visualizza il risultato calcolato con formule, passaggi di dettaglio e pulsante per copiare o scaricare con un clic.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PERCHÉ UTILIZZARE I NOSTRI STRUMENTI */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">
              Affidabilità e Trasparenza
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Perché Utilizzare CalcoloSmart?
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              La piattaforma europea che mette al primo posto l&rsquo;accuratezza, l&rsquo;assenza di distrazioni e la salvaguardia della tua privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
              <Zap className="w-6 h-6 text-amber-400 mb-3" />
              <h3 className="font-bold text-white text-base mb-1">100% Gratuito & Immediato</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nessuna registrazione, nessun abbonamento nascosto e nessun limite al numero di calcoli giornalieri.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
              <Lock className="w-6 h-6 text-emerald-400 mb-3" />
              <h3 className="font-bold text-white text-base mb-1">Privacy Client-Side</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tutti gli strumenti PDF ed elaborazioni numeriche avvengono in locale nel browser, senza salvare file o dati su server terzi.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
              <CheckCircle2 className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-bold text-white text-base mb-1">Normativa Italiana</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Calcolatori fiscali e tributari tarati sulle disposizioni ufficiali dell’Agenzia delle Entrate, ACI, INPS e Codice Civile.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
              <Smartphone className="w-6 h-6 text-indigo-400 mb-3" />
              <h3 className="font-bold text-white text-base mb-1">Design Mobile-First</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Layout pulito, tastiere numeriche ottimizzate e prestazioni ad alta velocità anche con connessioni dati mobili 4G/5G.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ULTIMI ARTICOLI DAL BLOG */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-1">
              Guide e Approfondimenti
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Ultimi Articoli dal Blog
            </h2>
          </div>
          <Link
            href="/blog/"
            className="text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 group"
          >
            Tutti gli articoli del blog
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}/`}
              className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full inline-block mb-3">
                  {article.category}
                </span>
                <h3 className="font-bold text-slate-900 group-hover:text-teal-700 text-base mb-2 transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>{article.readTime} di lettura</span>
                <span className="font-semibold text-teal-600 group-hover:underline inline-flex items-center gap-1">
                  Leggi guida <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FAQ DELLA HOMEPAGE */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FaqAccordion
          faqs={homeFaqs}
          title="Domande Frequenti su CalcoloSmart"
        />
      </section>

      {/* 8. CALL TO ACTION FINALE */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Tutti gli strumenti online di cui hai bisogno
          </h2>
          <p className="text-base text-blue-100 mb-8 max-w-xl mx-auto">
            Accedi subito all&rsquo;elenco completo dei 30 strumenti e inizia a calcolare in modo rapido, gratuito e sicuro.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/calcolatori/"
              className="px-6 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-sm rounded-xl transition-colors shadow-md"
            >
              Esplora Tutti i Calcolatori
            </Link>
            <Link
              href="/blog/"
              className="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm rounded-xl transition-colors border border-blue-500"
            >
              Consulta il Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
