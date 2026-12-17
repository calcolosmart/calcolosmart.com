import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contatti e Assistenza Tecnica',
  description:
    'Contatta il team di CalcoloSmart per domande sui calcolatori, segnalazioni tecniche e proposte di nuovi strumenti online gratuiti.',
  alternates: {
    canonical: 'https://calcolosmart.com/contatti/',
  },
};
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Mail, ShieldCheck } from 'lucide-react';

export default function ContactsPage() {
  return (
    <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: 'Contatti', url: '/contatti/' }]} />

      <header className="my-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Contatti e Assistenza Tecnica
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Hai una domanda su un calcolo? Desideri segnalare un miglioramento o proporre l&rsquo;aggiunta di un nuovo strumento online? Puoi metterti in contatto con il team di CalcoloSmart.com tramite email.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-slate-900 text-sm mb-1">Email di Contatto</h2>
          <p className="text-xs text-slate-600 leading-relaxed mb-2">
            Per informazioni generali, collaborazioni e segnalazioni tecniche:
          </p>
          <a href="mailto:info@calcolosmart.com" className="text-xs font-mono font-semibold text-blue-600 break-all hover:underline">
            info@calcolosmart.com
          </a>
          <span className="text-[10px] text-slate-400 block mt-1">
            (Casella gestita dal lunedì al venerdì)
          </span>
        </div>

        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 leading-relaxed space-y-2">
          <span className="font-bold text-slate-900 block flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Tutela della Privacy
          </span>
          <p>
            I dati comunicati via email saranno trattati per gestire la richiesta e secondo quanto descritto nella Privacy Policy. Evita di inviare informazioni personali o documenti non necessari alla richiesta.
          </p>
        </div>
      <section className="my-8 p-6 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="font-bold text-slate-900 text-base mb-3">Dati del gestore del sito</h2>
        <address className="not-italic text-sm text-slate-600 leading-relaxed">
          <strong className="text-slate-900">DJK Grafica S.r.l.</strong><br />
          Via Salaria 256<br />
          00015 Monterotondo (RM), Italia<br />
          P. IVA: IT01101190575
        </address>
        <p className="mt-3 text-xs text-slate-600">
          Per richieste relative al trattamento dei dati personali: <a href="mailto:privacy@calcolosmart.com" className="text-blue-600 hover:underline">privacy@calcolosmart.com</a>.
        </p>
      </section>
      </div>
    </div>
  );
}
