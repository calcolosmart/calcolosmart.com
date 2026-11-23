'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { TOOLS, Tool } from '@/data/tools';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  placeholder = 'Cerca un calcolatore o uno strumento (es. percentuale, bollo, IVA, mutuo)...',
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter((tool) => {
      const matchName = tool.name.toLowerCase().includes(q);
      const matchDesc = tool.shortDescription.toLowerCase().includes(q);
      const matchKey = tool.primaryKeyword.toLowerCase().includes(q);
      const matchSecondary = tool.secondaryKeywords.some((k) => k.toLowerCase().includes(q));
      return matchName || matchDesc || matchKey || matchSecondary;
    }).slice(0, 8);
  }, [query]);

  // Chiudi cliccando fuori
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full max-w-2xl mx-auto ${className}`}>
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          aria-label="Cerca strumenti e calcolatori"
          className="w-full pl-12 pr-10 py-3.5 bg-white border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl text-slate-800 placeholder-slate-400 text-sm md:text-base shadow-sm transition-all outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            aria-label="Cancella testo"
            className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Risultati a tendina */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          {filteredTools.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider flex justify-between items-center">
                <span>Risultati trovati ({filteredTools.length})</span>
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <CornerDownLeft className="w-3 h-3" /> Seleziona
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {filteredTools.map((tool: Tool) => (
                  <li key={tool.id}>
                    <Link
                      href={`/${tool.slug}/`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-4 py-3 hover:bg-blue-50/70 transition-colors group"
                    >
                      <div>
                        <div className="font-medium text-slate-900 group-hover:text-blue-600 text-sm">
                          {tool.name}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {tool.shortDescription}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pl-3 shrink-0">
                        <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          {tool.categoryName}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-6 text-center text-slate-500 text-sm">
              Nessun calcolatore trovato per &ldquo;<strong>{query}</strong>&rdquo;. Prova a cercare con termini più generici come <em>IVA</em>, <em>percentuale</em>, <em>tempo</em> o <em>mutuo</em>.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
