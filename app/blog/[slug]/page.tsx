import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ARTICLES } from '@/data/articles';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FaqAccordion } from '@/components/tools/FaqAccordion';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  Calendar,
  Clock,
  User,
  Calculator,
  ArrowRight,
  BookOpen,
  Share2,
} from 'lucide-react';

// Minimal markdown-ish renderer for article content: headings, hr, bold,
// links and pipe tables (previously tables rendered as raw "| :--- |" text).
function renderArticleContent(content: string): string {
  const inline = (s: string) =>
    s
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(
        /\[([^\]]+)\]\((https?:[^)\s]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline hover:text-teal-700">$1</a>',
      )
      .replace(
        /\[([^\]]+)\]\((\/[^)\s]+)\)/g,
        '<a href="$2" class="underline hover:text-teal-700">$1</a>',
      );
  const cells = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim());
  const isSeparator = (line: string) =>
    line.includes('-') && /^\|?[\s:|-]+\|?$/.test(line.trim());

  return content
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split('\n').filter((l) => l.trim() !== '');
      if (lines.length === 0) return '';
      if (
        lines.length >= 2 &&
        lines[0].trim().startsWith('|') &&
        isSeparator(lines[1])
      ) {
        const head = cells(lines[0])
          .map(
            (c) =>
              `<th class="border border-slate-200 bg-slate-50 px-3 py-2 text-left font-semibold">${inline(c)}</th>`,
          )
          .join('');
        const body = lines
          .slice(2)
          .filter((l) => l.trim().startsWith('|'))
          .map(
            (l) =>
              `<tr>${cells(l)
                .map(
                  (c) =>
                    `<td class="border border-slate-200 px-3 py-2">${inline(c)}</td>`,
                )
                .join('')}</tr>`,
          )
          .join('');
        return `<div class="overflow-x-auto my-6"><table class="w-full border-collapse text-sm"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
      }
      if (lines.length === 1 && lines[0].trim() === '---') {
        return '<hr class="my-8 border-slate-200" />';
      }
      if (lines.length === 1 && lines[0].startsWith('### ')) {
        return `<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2 scroll-mt-24">${inline(lines[0].slice(4))}</h3>`;
      }
      if (lines.length === 1 && lines[0].startsWith('## ')) {
        return `<h2 class="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-4 scroll-mt-24">${inline(lines[0].slice(3))}</h2>`;
      }
      return `<p class="mb-4 leading-relaxed">${inline(lines.join('<br />'))}</p>`;
    })
    .join('\n');
}

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Articolo non trovato',
    };
  }

  const url = `https://calcolosmart.com/blog/${article.slug}/`;

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url,
      siteName: 'CalcoloSmart',
      locale: 'it_IT',
      type: 'article',
      publishedTime: article.publishDate,
      modifiedTime: article.updatedDate,
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const pageUrl = `https://calcolosmart.com/blog/${article.slug}/`;

  // Schema.org Article
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishDate,
    dateModified: article.updatedDate,
    author: {
      '@type': 'Organization',
      name: 'CalcoloSmart',
    },
    publisher: {
      '@type': 'Organization',
      name: 'CalcoloSmart',
      logo: {
        '@type': 'ImageObject',
        url: 'https://calcolosmart.com/favicon.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    inLanguage: 'it-IT',
  };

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
        name: 'Blog',
        item: 'https://calcolosmart.com/blog/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: pageUrl,
      },
    ],
  };

  // Altri articoli consigliati: stessa categoria o stesso strumento, poi i più recenti
  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => {
      const score = (x: typeof a) =>
        (x.category === article.category ? 2 : 0) +
        (x.relatedToolSlug === article.relatedToolSlug ? 1 : 0);
      return score(b) - score(a) || b.updatedDate.localeCompare(a.updatedDate);
    })
    .slice(0, 2);

  const formatDate = (iso: string) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Breadcrumbs
        items={[
          { name: 'Blog', url: '/blog/' },
          { name: article.title, url: `/blog/${article.slug}/` },
        ]}
      />

      <header className="my-8 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{article.category}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {article.title}
        </h1>

        <p className="text-slate-600 text-base leading-relaxed mb-6 font-medium">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1 font-semibold text-slate-700">
            <User className="w-3.5 h-3.5 text-slate-400" />
            {article.author}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            Pubblicato: {formatDate(article.publishDate)}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {article.readTime} di lettura
          </span>
          <span>&bull;</span>
          <span>Aggiornato: {formatDate(article.updatedDate)}</span>
          <span>&bull;</span>
          <Link href="/politica-editoriale/" className="underline hover:text-teal-700">
            Metodo editoriale e fonti
          </Link>
        </div>
      </header>

      {/* Box CTA Calcolatore Correlato */}
      <div className="my-8 p-5 bg-blue-50 border border-blue-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">
              Prova subito lo strumento online gratuito
            </div>
            <div className="text-xs text-slate-600">
              Calcola i tuoi valori istantaneamente con il nostro {article.relatedToolName}.
            </div>
          </div>
        </div>
        <Link
          href={`/${article.relatedToolSlug}/`}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shrink-0 shadow-xs"
        >
          Apri {article.relatedToolName}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Contenuto editoriale dell'articolo */}
      <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-6">
        <div
          dangerouslySetInnerHTML={{
            __html: renderArticleContent(article.content),
          }}
        />
      </div>

      {/* FAQ Articolo se presenti */}
      {article.faqs && article.faqs.length > 0 && !article.content.includes('## Domande frequenti') && (
        <section className="my-12">
          <FaqAccordion
            faqs={article.faqs}
            title="Domande Frequenti su questo Argomento"
          />
        </section>
      )}

      {/* Link Articoli Correlati */}
      {otherArticles.length > 0 && (
        <section className="my-12 border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Continua a Leggere dal Nostro Blog
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherArticles.map((oth) => (
              <Link
                key={oth.slug}
                href={`/blog/${oth.slug}/`}
                className="p-5 bg-white rounded-xl border border-slate-200 hover:border-teal-400 hover:shadow-xs transition-all group"
              >
                <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full inline-block mb-2">
                  {oth.category}
                </span>
                <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 text-sm mb-2 line-clamp-2">
                  {oth.title}
                </h3>
                <span className="text-xs text-teal-600 font-medium inline-flex items-center gap-1 group-hover:underline">
                  Leggi guida &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
