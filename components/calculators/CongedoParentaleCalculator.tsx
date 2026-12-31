'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaCongedoParentale } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={etaFiglioAnni:'0',retribuzioneMadre:'1800',retribuzionePadre:'1800',mesi80GiaFruiti:'0',mesi30GiaFruiti:'0',mesiMadrePianificati:'3',mesiPadrePianificati:'1'};
export function CongedoParentaleCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [anno,setAnno]=useState<2026|2027>(2027);
 const [ordine,setOrdine]=useState<1|2|3>(1);
 const [fine,setFine]=useState('2027-01-02');
 const [solo,setSolo]=useState(false);
 const [basso,setBasso]=useState(false);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaCongedoParentale>|null=null;let errorMsg='';
 if(Object.values(parsed).some(v=>v===null)||!fine){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaCongedoParentale({anno,ordineFiglio:ordine,fineMaternitaPaternita:fine,etaFiglioAnni:parsed.etaFiglioAnni as number,retribuzioneMadre:parsed.retribuzioneMadre as number,retribuzionePadre:parsed.retribuzionePadre as number,genitoreSolo:solo,mesi80GiaFruiti:parsed.mesi80GiaFruiti as number,mesi30GiaFruiti:parsed.mesi30GiaFruiti as number,mesiMadrePianificati:parsed.mesiMadrePianificati as number,mesiPadrePianificati:parsed.mesiPadrePianificati as number,redditoBassoOltre9:basso});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`congedo-${k}`}>{label}</label><input id={`congedo-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'congedo-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 const choice=<T extends string|number>(id:string,label:string,opts:{value:T;label:string}[],value:T,on:(v:T)=>void,hint?:string)=>(<div><span className={labelCls} id={`${id}-label`}>{label}</span><div className="flex gap-2" role="group" aria-labelledby={`${id}-label`}>{opts.map(o=>(<button key={String(o.value)} type="button" aria-pressed={value===o.value} onClick={()=>on(o.value)} className={`flex-1 py-2.5 px-2 rounded-lg text-xs font-bold border ${value===o.value?'bg-blue-600 text-white border-blue-600':'bg-slate-50 text-slate-700 border-slate-200'}`}>{o.label}</button>))}</div>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (primo figlio, maternità finita il 2 gennaio 2027, retribuzione di riferimento 1.800 € per entrambi, madre 3 mesi e padre 1 mese, 2027 secondo la L. 242/2026): sostituiscili con i tuoi dati. Solo dipendenti. Vedi anche <Link href="/calcolo-bonus-mamme/" className="text-blue-700 font-semibold underline">bonus mamme</Link>, <Link href="/calcolo-bonus-nuovi-nati/" className="text-blue-700 font-semibold underline">bonus nuovi nati</Link> e <Link href="/calcolo-assegno-unico/" className="text-blue-700 font-semibold underline">assegno unico</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {choice('congedo-anno','Regole',[ {value:2026 as const,label:'2026 — legge vigente'},{value:2027 as const,label:'2027 — L. 242/2026, in vigore dal 1° gennaio 2027'}],anno,setAnno,'2027: 4/5/6 mesi all’80% solo se maternità/paternità finisce dopo il 31/12/2026, L. 242/2026 comma 267, circolare INPS in attesa')}
   {choice('congedo-ordine','Ordine del figlio',[{value:1 as const,label:'1° figlio'},{value:2 as const,label:'2° figlio'},{value:3 as const,label:'3° o successivo'}],ordine,setOrdine)}
   <div><label className={labelCls} htmlFor="congedo-fine">Fine maternità/paternità</label><input id="congedo-fine" type="date" value={fine} onChange={e=>setFine(e.target.value)} className={inputCls}/><span className={hintCls}>Data decisiva: dopo il 31/12/2026 per i mesi aggiuntivi 2027</span></div>
   {field('etaFiglioAnni','Età del figlio (anni)','80% solo entro i 6 anni; congedo entro i 14 anni')}
   {field('retribuzioneMadre','Retribuzione mensile madre (€)','Riferimento lordo mensile, ratei tredicesima esclusi')}
   {field('retribuzionePadre','Retribuzione mensile padre (€)','Se genitore solo, il valore non viene usato')}
   {field('mesi80GiaFruiti','Mesi all’80% già fruiti','Per la coppia, non per genitore')}
   {field('mesi30GiaFruiti','Mesi al 30% già fruiti','Mesi pagati già usati dalla coppia')}
   {field('mesiMadrePianificati','Mesi pianificati madre','Massimo 3 mesi non trasferibili all’80%')}
   {field('mesiPadrePianificati','Mesi pianificati padre','Per 4/5/6 mesi servono 1/2/3 mesi dell’altro genitore')}
   <div><span className={labelCls}>Situazione</span><label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={solo} onChange={e=>setSolo(e.target.checked)}/> Genitore solo</label><label className="flex gap-2 text-sm text-slate-700 mt-2"><input type="checkbox" checked={basso} onChange={e=>setBasso(e.target.checked)}/> Reddito individuale sotto 2,5× minimo (oltre 9 mesi)</label></div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale per dipendenti. Legge vigente: 10 mesi per la coppia (11 se il padre ne prende almeno 3), 9 mesi pagati (3 non trasferibili per genitore + 3 condivisi), fino a 3 mesi complessivi all’80% entro i 6 anni del figlio, solo nei mesi non trasferibili (INPS circolari 95/2025 e 130/2026); oltre i 9 mesi 30% solo con reddito individuale sotto 2,5 volte il trattamento minimo. 2027: 4/5/6 mesi all’80% per 1°/2°/3°+ figlio sono nella L. 242/2026, in vigore dal 1° gennaio 2027. Non modellati: ratei tredicesima, integrazioni CCNL, autonomi, congedo a ore.</span></div>
  {errorMsg?<div id="congedo-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">Indennità congedo parentale stimata {result.anno}{result.annoInAttesaDiLegge?' (L. 242/2026, in vigore dal 1° gennaio 2027)':''}</span>
    <div className="text-4xl font-extrabold mt-1">~{fmt(result.totale)} €</div>
    <p className="text-xs mt-2">Mesi all’80% spettanti alla coppia: {result.mesi80Spettanti}; residui {result.mesi80Residui}; applicati nella ripartizione inserita {result.mesi80Applicati} (madre {result.mesi80Madre}, padre {result.mesi80Padre}). Mesi al 30% applicati: {result.mesi30Applicati}. Mesi non pagati: {result.mesiNonPagati}.</p>
    <p className="text-xs mt-1">Madre: 80% = {fmt(result.importo80Madre)} €/mese, 30% = {fmt(result.importo30Madre)} €/mese. Padre: 80% = {fmt(result.importo80Padre)} €/mese, 30% = {fmt(result.importo30Padre)} €/mese.</p>
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1 font-semibold">{a}</p>)}
    <p className="text-xs mt-1">Confronto {result.confrontoAltroAnno.anno}{result.confrontoAltroAnno.anno===2027?' (L. 242/2026, in vigore dal 1° gennaio 2027)':' (legge vigente)'}: ~{fmt(result.confrontoAltroAnno.totale)} € ({result.confrontoAltroAnno.differenza>=0?'+':'−'}{fmt(Math.abs(result.confrontoAltroAnno.differenza))} €).</p>
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo</h4><ul className="text-sm text-slate-700 space-y-1.5">{result.dettaglio.map(r=>(<li key={r.voce} className="flex justify-between gap-4"><span>{r.voce}</span><strong className="text-slate-900">{fmt(r.importo)} €</strong></li>))}</ul><div className="flex justify-end mt-4"><CopyButton textToCopy={`Congedo parentale ${result.anno}${result.annoInAttesaDiLegge?' (L. 242/2026, in vigore dal 1° gennaio 2027)':''} ~${fmt(result.totale)} €, ${result.mesi80Applicati} mesi all'80%`} label="Copia importo congedo parentale"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setAnno(2027);setOrdine(1);setFine('2027-01-02');setSolo(false);setBasso(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
