'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Calculator,
  Percent,
  Calendar,
  ArrowRightLeft,
  FileText,
  Landmark,
  BookOpen,
  ChevronDown,
  Scale,
} from 'lucide-react';
import { TOOLS } from '@/data/tools';

const legalLinks = [
  { name: 'Chi Siamo', href: '/chi-siamo/' },
  { name: 'Contatti e Assistenza', href: '/contatti/' },
  { name: 'Politica Editoriale', href: '/politica-editoriale/' },
  { name: 'Privacy Policy', href: '/privacy-policy/' },
  { name: 'Cookie Policy', href: '/cookie-policy/' },
  { name: 'Termini e Condizioni', href: '/termini-e-condizioni/' },
  { name: 'Disclaimer', href: '/disclaimer/' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalMenuOpen, setLegalMenuOpen] = useState(false);
  const legalMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!legalMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (legalMenuRef.current && !legalMenuRef.current.contains(event.target as Node)) {
        setLegalMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLegalMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [legalMenuOpen]);

  const navLinks = [
    { name: 'Matematici', href: '/calcolatori-matematici/', icon: Percent, category: 'matematici' },
    { name: 'Data e Tempo', href: '/calcolo-data-tempo/', icon: Calendar, category: 'data-tempo' },
    { name: 'Convertitori', href: '/convertitori/', icon: ArrowRightLeft, category: 'convertitori' },
    { name: 'Strumenti PDF', href: '/strumenti-pdf/', icon: FileText, category: 'strumenti-pdf' },
    { name: 'Calcolatori Italiani', href: '/calcolatori-italiani/', icon: Landmark, category: 'italiani' },
    { name: 'Blog', href: '/blog/', icon: BookOpen, category: null },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="CalcoloSmart - Home"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs group-hover:bg-blue-700 transition-colors">
              <Calculator className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                Calcolo<span className="text-blue-600">Smart</span>
              </span>
              <span className="hidden sm:inline text-[10px] text-slate-500 font-medium tracking-tight -mt-1">
                Calcoli semplici, risultati immediati
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Navigazione principale">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const toolsInCategory = link.category ? TOOLS.filter(t => t.category === link.category) : [];
              
              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className="px-2.5 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{link.name}</span>
                    {toolsInCategory.length > 0 && <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                  </Link>
                  
                  {toolsInCategory.length > 0 && (
                    <div className="absolute top-full left-0 pt-2 hidden group-hover:block w-60">
                      <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                        {toolsInCategory.map(tool => (
                          <Link key={tool.slug} href={`/${tool.slug}/`} className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                            {tool.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="relative" ref={legalMenuRef}>
              <button
                type="button"
                onClick={() => setLegalMenuOpen((open) => !open)}
                aria-expanded={legalMenuOpen}
                aria-haspopup="true"
                aria-controls="menu-info-legale"
                className="px-2.5 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors flex items-center gap-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <Scale className="w-4 h-4 text-slate-400" />
                <span>Info e Legale</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${legalMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {legalMenuOpen && (
                <div id="menu-info-legale" className="absolute top-full right-0 pt-2 w-60">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                    {legalLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setLegalMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action: Tutti gli strumenti */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/calcolatori/"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-blue-600 transition-colors shadow-xs"
            >
              Tutti i 30 Strumenti
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu di navigazione'}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-1 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-2">
            Categorie di Strumenti
          </div>
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center text-slate-600">
                  <Icon className="w-4 h-4" />
                </div>
                <span>{link.name}</span>
              </Link>
            );
          })}
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 pt-4 pb-2">
            Info e Legale
          </div>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center text-slate-600">
                <Scale className="w-4 h-4" />
              </div>
              <span>{link.name}</span>
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <Link
              href="/calcolatori/"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center py-2.5 px-4 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-xs"
            >
              Esplora tutti i 30 Calcolatori
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
