import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ARTICLES } from '@/data/articles';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BookOpen, Calendar, Clock, ArrowRight, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog e Guide Pratiche: Guide al Calcolo, Fisco, Conversioni e PDF | CalcoloSmart',
  description:
    'Leggi gli approfondimenti e le guide pratiche di CalcoloSmart.com: come calcolare percentuali e sconti, scorporo IVA, stipendio netto dalla RAL, unione di PDF e conversioni di misura.',
  alternates: {
    canonical: 'https://calcolosmart.com/blog/',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Blog e Guide', url: '/blog/' }]} />

      <header className="my-8 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Guide Operative e Approfondimenti</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Blog e Guide Pratiche di Calcolo
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Articoli dettagliati, formule commentate ed esempi concreti per comprendere al meglio i meccanismi matematici, la normativa fiscale italiana, le conversioni di misura e la sicurezza nella gestione dei file digitali.
        </p>
      </header>

      {/* Griglia Articoli */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="bg-white rounded-2xl border border-slate-200/90 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
          >
            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span className="font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                  {article.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="font-bold text-slate-900 group-hover:text-teal-700 text-lg mb-2.5 transition-colors leading-snug">
                <Link href={`/blog/${article.slug}/`}>
                  {article.title}
                </Link>
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                {article.excerpt}
              </p>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {article.author}
              </span>
              <Link
                href={`/blog/${article.slug}/`}
                className="font-semibold text-teal-600 group-hover:underline inline-flex items-center gap-1"
              >
                Leggi guida
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
