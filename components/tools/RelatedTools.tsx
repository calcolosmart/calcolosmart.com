import React from 'react';
import Link from 'next/link';
import { TOOLS } from '@/data/tools';
import { ARTICLES } from '@/data/articles';
import { ArrowRight, BookOpen, Calculator } from 'lucide-react';

interface RelatedToolsProps {
  currentToolSlug: string;
  relatedToolSlugs: string[];
  relatedArticleSlugs?: string[];
}

export function RelatedTools({
  currentToolSlug,
  relatedToolSlugs,
  relatedArticleSlugs = [],
}: RelatedToolsProps) {
  const relatedTools = TOOLS.filter(
    (t) => relatedToolSlugs.includes(t.slug) && t.slug !== currentToolSlug
  ).slice(0, 4);

  const relatedArticles = ARTICLES.filter((a) =>
    relatedArticleSlugs.includes(a.slug)
  ).slice(0, 3);

  return (
    <div className="my-12 border-t border-slate-200 pt-10">
      {/* Calcolatori correlati */}
      {relatedTools.length > 0 && (
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Altri Calcolatori Correlati Consigliati
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {relatedTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/${tool.slug}/`}
                className="p-4 bg-slate-50 hover:bg-white rounded-lg border border-slate-200 hover:border-blue-300 hover:shadow-xs transition-all group"
              >
                <div className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">
                  {tool.name}
                </div>
                <div className="text-xs text-slate-500 line-clamp-2 mb-3">
                  {tool.shortDescription}
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 group-hover:underline">
                  Vai allo strumento
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Articoli correlati */}
      {relatedArticles.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Guide di Approfondimento dal Blog
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}/`}
                className="p-5 bg-white rounded-lg border border-slate-200 hover:border-teal-400 hover:shadow-sm transition-all group"
              >
                <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  {article.category}
                </span>
                <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 text-sm mb-2 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                  {article.excerpt}
                </p>
                <div className="text-xs font-medium text-teal-600 group-hover:underline flex items-center gap-1">
                  Leggi l’articolo completo
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
