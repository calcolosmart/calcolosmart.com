import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pagina Non Trovata',
  robots: {
    index: false,
    follow: true,
  },
};
import { SearchBar } from '@/components/tools/SearchBar';
import { tools } from '@/data/tools';
import { ArrowRight, Home, Compass } from 'lucide-react';

export default function NotFound() {
  const popularTools = tools.filter((t) => t.popular).slice(0, 6);

  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center py-16 px-4">
      <div className="max-w-2xl w-full text-center">
        <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full mb-4">
          Errore 404
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight mb-4">
          Pagina Non Trovata
        </h1>
        <p className="text-lg text-neutral-600 mb-8 max-w-lg mx-auto">
          La risorsa o il calcolatore che stai cercando non esiste o potrebbe essere stato spostato ad un nuovo indirizzo.
        </p>

        {/* Search */}
        <div className="mb-10 text-left">
          <SearchBar placeholder="Cerca il calcolatore di cui hai bisogno (es. percentuale, bollo, stipendio)..." />
        </div>

        {/* Popular tools links */}
        <div className="border border-neutral-200 rounded-2xl p-6 bg-white shadow-sm text-left mb-8">
          <div className="flex items-center gap-2 mb-4 text-neutral-900 font-bold">
            <Compass className="w-5 h-5 text-primary" />
            <span>Calcolatori più utilizzati</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {popularTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/${tool.slug}`}
                className="flex items-center justify-between p-3 rounded-lg border border-neutral-100 hover:border-primary/40 hover:bg-neutral-50 transition-colors text-sm group"
              >
                <span className="font-medium text-neutral-800 group-hover:text-primary">
                  {tool.name}
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            Torna alla Home
          </Link>
          <Link
            href="/calcolatori"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 bg-white text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
          >
            Tutti i 30 Calcolatori
          </Link>
        </div>
      </div>
    </div>
  );
}
