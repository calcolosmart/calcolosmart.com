import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { TOOL_CONTENTS } from '@/data/tool-content';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import CalculatorDispatcher from '@/components/calculators/CalculatorDispatcher';
import { FaqAccordion } from '@/components/tools/FaqAccordion';
import { RelatedTools } from '@/components/tools/RelatedTools';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  Calculator,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Table as TableIcon,
  ShieldCheck,
  FileText,
  Building2,
  BookmarkCheck,
} from 'lucide-react';

interface ToolPageProps {
  params: Promise<{
    toolSlug: string;
  }>;
}

// Genera i parametri statici per tutti gli strumenti
const OFFICIAL_SOURCES: Record<string, { label: string; url: string }> = {
  'calcolo-bollo-auto': { label: 'ACI (Automobile Club d’Italia)', url: 'https://www.aci.it/' },
  'generatore-codice-fiscale': { label: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/' },
  'calcolo-isee': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-assegno-unico': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-bonus-asilo-nido': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-bonus-nuovi-nati': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-bonus-mamme': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-congedo-parentale': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-indennita-maternita-paternita': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-naspi': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-assegno-inclusione': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-supporto-formazione-lavoro': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-regime-forfettario': { label: 'Agenzia delle Entrate e INPS', url: 'https://www.agenziaentrate.gov.it/' },
  'calcolo-cedolare-secca': { label: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/' },
  'calcolo-bonus-sociale-bollette': { label: 'ARERA', url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti' },
  'calcolo-imu': { label: 'MEF Dipartimento delle Finanze', url: 'https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Imposta-municipale-propria-IMU/disciplina-del-tributo/aliquote' },
  'calcolo-tfr': { label: 'INPS', url: 'https://www.inps.it/' },
  'calcolo-stipendio-netto': { label: 'Agenzia delle Entrate e INPS', url: 'https://www.agenziaentrate.gov.it/' },
  'calcolo-tredicesima': { label: 'Agenzia delle Entrate e INPS', url: 'https://www.agenziaentrate.gov.it/' },
  'calcolo-rata-mutuo': { label: 'Banca d’Italia', url: 'https://www.bancaditalia.it/' },
  'convertitore-valuta': { label: 'Banca Centrale Europea (tassi di riferimento)', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.it.html' },
};

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({
    toolSlug: tool.slug,
  }));
}

// Genera i metadati SEO specifici per ciascuno strumento
export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { toolSlug } = await params;
  const tool = TOOLS.find((t) => t.slug === toolSlug);

  if (!tool) {
    return {
      title: 'Strumento non trovato',
    };
  }

  const url = `https://calcolosmart.com/${tool.slug}/`;

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url,
      siteName: 'CalcoloSmart',
      locale: 'it_IT',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.metaTitle,
      description: tool.metaDescription,
    },
    keywords: [tool.primaryKeyword, ...tool.secondaryKeywords],
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { toolSlug } = await params;
  const tool = TOOLS.find((t) => t.slug === toolSlug);
  const content = TOOL_CONTENTS[toolSlug];

  if (!tool || !content) {
    notFound();
  }

  const pageUrl = `https://calcolosmart.com/${tool.slug}/`;

  // Schema.org WebApplication
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    url: pageUrl,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    description: tool.metaDescription,
    inLanguage: 'it-IT',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
  };

  // Schema.org Breadcrumbs
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://calcolosmart.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tool.categoryName,
        item: `https://calcolosmart.com/${tool.categorySlug}/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: pageUrl,
      },
    ],
  };

  // Schema.org FAQPage
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="py-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Structured data injection */}
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { name: tool.categoryName, url: `/${tool.categorySlug}/` },
          { name: tool.name, url: `/${tool.slug}/` },
        ]}
      />

      {/* Header Sezione */}
      <header className="my-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
          <Calculator className="w-3.5 h-3.5" />
          <span>{tool.categoryName}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {content.h1}
        </h1>

        <div className="max-w-2xl text-slate-600 text-base leading-relaxed">
          <p>{content.introText.split('. ')[0]}.</p>
        </div>
      </header>

      {/* INTERFACCIA CALCOLATORE INTERATTIVO */}
      <section className="my-8" aria-label={`Interfaccia ${tool.name}`}>
        <p className="text-xs text-slate-500 mb-3">
          I valori precompilati sono un esempio da sostituire con i tuoi dati. Se svuoti un campo,
          il risultato non è valido finché non inserisci un numero: i campi vuoti non valgono zero.
        </p>
        {OFFICIAL_SOURCES[tool.slug] && (
          <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong>Simulazione non ufficiale.</strong> {content.limitations}{' '}
            Per il conteggio valido fai riferimento a{' '}
            <a
              href={OFFICIAL_SOURCES[tool.slug].url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline hover:text-amber-950"
            >
              {OFFICIAL_SOURCES[tool.slug].label}
            </a>
            .
          </div>
        )}
        <CalculatorDispatcher slug={tool.slug} />
      </section>

      {/* CONTENUTO EDITORIALE MONOGRAFICO (2000+ PAROLE) */}
      <article className="prose prose-slate max-w-none my-12 space-y-10">
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
          <div className="space-y-3 text-slate-600 text-base leading-relaxed">
            <p>{content.introText}</p>
            {content.secondaryIntroText && <p>{content.secondaryIntroText}</p>}
          </div>
        </section>
        {/* Come Utilizzare lo Strumento */}
        <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
            Come Utilizzare questo Calcolatore
          </h2>
          <ol className="list-decimal list-inside space-y-3 text-slate-700 text-sm leading-relaxed mb-6">
            {content.howToUse.steps.map((step, idx) => (
              <li key={idx} className="pl-1">
                <strong>Passo {idx + 1}:</strong> {step}
              </li>
            ))}
          </ol>
          {content.howToUse.tips.length > 0 && (
            <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl text-xs sm:text-sm text-blue-900 space-y-1.5">
              <span className="font-semibold flex items-center gap-1.5 text-blue-800">
                <Lightbulb className="w-4 h-4 text-blue-600" /> Suggerimenti pratici della redazione:
              </span>
              {content.howToUse.tips.map((tip, idx) => (
                <p key={idx} className="leading-relaxed">{tip}</p>
              ))}
            </div>
          )}
        </section>

        {/* Sezioni Monografiche di Approfondimento (Deep Dive) */}
        {content.deepDiveSections && content.deepDiveSections.map((sec, sIdx) => (
          <section key={sIdx} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {p}
              </p>
            ))}

            {/* Sottosezioni H3 */}
            {sec.subsections && sec.subsections.map((sub, subIdx) => (
              <div key={subIdx} className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
                  <BookmarkCheck className="w-4 h-4 text-blue-600" />
                  {sub.subHeading}
                </h3>
                {sub.paragraphs.map((subP, subPIdx) => (
                  <p key={subPIdx} className="text-slate-600 text-sm leading-relaxed">
                    {subP}
                  </p>
                ))}
                {sub.listItems && sub.listItems.length > 0 && (
                  <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 pl-2">
                    {sub.listItems.map((item, lIdx) => (
                      <li key={lIdx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}

        {/* Formule Matematiche e Dimostrazione */}
        {content.formulaSection && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              {content.formulaSection.formulaTitle}
            </h2>
            <div className="p-4 bg-slate-900 text-emerald-400 font-mono text-sm sm:text-base rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">
              {content.formulaSection.formulaText}
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {content.formulaSection.explanation}
            </p>
            {content.formulaSection.steps && content.formulaSection.steps.length > 0 && (
              <div className="pt-2">
                <h3 className="font-bold text-slate-800 text-sm mb-2">Passaggi algebrici di risoluzione:</h3>
                <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600">
                  {content.formulaSection.steps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        )}

        {/* Casi Studio Reali Risolti Numericamente */}
        {content.caseStudies && content.caseStudies.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-600" />
              Casi Studio Reali con Svolgimento Numerico
            </h2>
            <div className="space-y-6">
              {content.caseStudies.map((cs, cIdx) => (
                <div key={cIdx} className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="font-bold text-slate-900 text-base">{cs.title}</h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-medium">
                      {cs.profile}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong>Il problema operativo:</strong> {cs.problem}
                  </p>
                  <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-1.5 font-mono text-slate-800">
                    <span className="font-sans font-bold block text-slate-900 mb-1">Passaggi di calcolo svolti:</span>
                    {cs.calculationSteps.map((step, sIdx) => (
                      <div key={sIdx} className="pl-2 border-l-2 border-blue-500">
                        {step}
                      </div>
                    ))}
                  </div>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs sm:text-sm text-emerald-900">
                    <strong>Esito e Risultato finale:</strong> {cs.result}
                  </div>
                  <p className="text-xs text-slate-500 italic">
                    💡 <strong>Insegnamento pratico:</strong> {cs.lesson}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tabella Comparativa / Dati di Benchmark */}
        {content.tableData && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <TableIcon className="w-5 h-5 text-indigo-600" />
              {content.tableData.title}
            </h2>
            {content.tableData.description && (
              <p className="text-xs sm:text-sm text-slate-600 mb-4">{content.tableData.description}</p>
            )}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm divide-y divide-slate-200">
                <thead className="bg-slate-50 text-slate-700 font-semibold">
                  <tr>
                    {content.tableData.headers.map((h, idx) => (
                      <th key={idx} className="px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {content.tableData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-2.5 text-slate-700 font-medium">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Esempi Pratici Supplementari */}
        {content.practicalExamples.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-600" />
              Esempi Pratici di Calcolo Quotidiano
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.practicalExamples.map((ex, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">{ex.title}</h3>
                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                      <strong>Scenario:</strong> {ex.scenario}
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-blue-700 bg-white p-2.5 rounded-lg border border-slate-200 font-mono">
                    {ex.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Errori Comuni da Evitare */}
        {content.commonMistakes.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              Errori Comuni nel Calcolo e Come Evitarli
            </h2>
            <div className="space-y-3">
              {content.commonMistakes.map((m, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 text-xs sm:text-sm space-y-1">
                  <span className="font-bold text-rose-900 block">
                    ❌ Errore frequente: {m.mistake}
                  </span>
                  {m.explanation && (
                    <p className="text-slate-600 text-xs leading-relaxed">{m.explanation}</p>
                  )}
                  <span className="text-slate-800 block pt-1">
                    ✔️ <strong>Come evitarlo:</strong> {m.howToAvoid}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Ambiti di Applicazione Pratica */}
        {content.practicalApplications.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Ambiti e Contesti di Utilizzo Quotidiano
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
              {content.practicalApplications.map((app, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                  <span className="leading-relaxed">{app}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Entità Istituzionali e Standard Normativi (NLP & Topical Authority) */}
        {content.nlpEntities && content.nlpEntities.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Istituzioni di Riferimento e Standard Normativi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {content.nlpEntities.map((ent, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">{ent.name}</span>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      {ent.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ent.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Glossario Terminologico Specialistico */}
        {content.glossary && content.glossary.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-indigo-600" />
              Glossario dei Termini Tecnici e Notazioni
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              {content.glossary.map((g, idx) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <dt className="font-bold text-slate-900 mb-1">{g.term}</dt>
                  <dd className="text-slate-600 text-xs leading-relaxed">{g.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Limiti e Avvertenze */}
        <section className="p-4 sm:p-5 bg-slate-100/90 rounded-2xl text-xs text-slate-600 border border-slate-200 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <strong className="block text-slate-800 mb-1">Avvertenze di conformità e limitazioni dello strumento:</strong>
            {content.limitations}
          </div>
        </section>
      </article>

      {/* SEZIONE FAQ SPECIFICHE PER QUESTO STRUMENTO (10+ FAQ) */}
      <FaqAccordion
        faqs={content.faqs}
        title={`Domande Frequenti su ${tool.name}`}
      />

      {/* STRUMENTI E ARTICOLI CORRELATI (INTERNAL LINKING) */}
      <RelatedTools
        currentToolSlug={tool.slug}
        relatedToolSlugs={content.relatedToolSlugs}
        relatedArticleSlugs={content.relatedArticleSlugs}
      />
    </div>
  );
}
