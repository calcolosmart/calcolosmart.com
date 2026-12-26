'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaMaternitaPaternita, type ArticolazioneMaternita } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtData=(iso:string)=>{const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`;};
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={retribuzioneMadre:'1800',retribuzionePadre:'1800',giorniLavorativiMesePadre:'22'};
export function MaternitaPaternitaCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [dpp,setDpp]=useState('2027-03-15');
 const [articolazione,setArticolazione]=useState<ArticolazioneMaternita>('2+3');
 const [ccnl,setCcnl]=useState(false);
 const [plurimo,setPlurimo]=useState(false);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaMaternitaPaternita>|null=null;let errorMsg='';
 if(Object.values(parsed).some(v=>v===null)||!dpp){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaMaternitaPaternita({retribuzioneMadre:parsed.retribuzioneMadre as number,dataPresuntaParto:dpp,articolazione,integrazioneCcnl100:ccnl,retribuzionePadre:parsed.retribuzionePadre as number,partoPlurimo:plurimo,giorniLavorativiMesePadre:parsed.giorniLavorativiMesePadre as number});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`matpat-${k}`}>{label}</label><input id={`matpat-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'matpat-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (retribuzione 1.800 € per entrambi, data presunta parto 15/03/2027, articolazione 2+3, solo INPS 80%): sostituiscili con i tuoi dati. Solo dipendenti. La data di fine maternità alimenta il <Link href="/calcolo-congedo-parentale/" className="text-blue-700 font-semibold underline">calcolo congedo parentale</Link>; vedi anche <Link href="/calcolo-bonus-nuovi-nati/" className="text-blue-700 font-semibold underline">bonus nuovi nati</Link> e <Link href="/calcolo-bonus-mamme/" className="text-blue-700 font-semibold underline">bonus mamme</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {field('retribuzioneMadre','Retribuzione mensile madre (€)','Riferimento lordo mensile, ratei tredicesima esclusi')}
   <div><label className={labelCls} htmlFor="matpat-dpp">Data presunta del parto</label><input id="matpat-dpp" type="date" value={dpp} onChange={e=>setDpp(e.target.value)} className={inputCls}/><span className={hintCls}>Le date sono stimate su questa data</span></div>
   <div><span className={labelCls} id="matpat-art-label">Articolazione maternità</span><div className="flex gap-2" role="group" aria-labelledby="matpat-art-label">{(['2+3','1+4','0+5'] as ArticolazioneMaternita[]).map(a=>(<button key={a} type="button" aria-pressed={articolazione===a} onClick={()=>setArticolazione(a)} className={`flex-1 py-2.5 px-2 rounded-lg text-xs font-bold border ${articolazione===a?'bg-blue-600 text-white border-blue-600':'bg-slate-50 text-slate-700 border-slate-200'}`}>{a}</button>))}</div><span className={hintCls}>1+4 e 0+5 richiedono attestazioni mediche</span></div>
   {field('retribuzionePadre','Retribuzione mensile padre (€)','Per i 10/20 giorni al 100%')}
   {field('giorniLavorativiMesePadre','Giorni lavorativi/mese padre','Ipotesi per la stima giornaliera, di solito 22')}
   <div><span className={labelCls}>Opzioni</span><label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={ccnl} onChange={e=>setCcnl(e.target.checked)}/> Integrazione CCNL fino al 100% (verifica il contratto)</label><label className="flex gap-2 text-sm text-slate-700 mt-2"><input type="checkbox" checked={plurimo} onChange={e=>setPlurimo(e.target.checked)}/> Parto plurimo/gemellare (paternità 20 giorni)</label></div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale per dipendenti. Maternità: 5 mesi all’80% della retribuzione media globale giornaliera (artt. 16-23 D.Lgs. 151/2001, INPS), di regola 2 mesi prima e 3 dopo la data presunta; flessibilità 1+4 o 0+5 con attestazioni mediche al solo datore (circolare INPS 106/2022). Paternità obbligatorio: 10 giorni lavorativi al 100%, 20 per parto plurimo, da 2 mesi prima della data presunta a 5 mesi dopo il parto (art. 27-bis). Non modellati: interdizione anticipata/prorogata, paternità alternativo, autonome/Gestione separata, ratei nella base giornaliera.</span></div>
  {errorMsg?<div id="matpat-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">Indennità maternità INPS 80% stimata</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.indennitaMensile80)} €/mese</div>
    <p className="text-xs mt-2">Totale 5 mesi all’80%: {fmt(result.totale80)} €. Differenza vs retribuzione piena: −{fmt(result.differenzaMensile)} €/mese, −{fmt(result.differenzaTotale)} € in 5 mesi. Con integrazione CCNL al 100% (solo se prevista dal contratto): {fmt(result.totaleConCcnl100)} €.</p>
    <p className="text-xs mt-1">Maternità stimata {result.mesiPrima}+{result.mesiDopo}: dal {fmtData(result.inizioMaternita)} al {fmtData(result.fineMaternita)} (giorno del parto a sé, date sulla data presunta).</p>
    <p className="text-xs mt-1">Paternità obbligatorio: {result.giorniPaternita} giorni lavorativi al 100% ≈ {fmt(result.totalePaternita)} € (stima {fmt(result.valoreGiornoPadre)} €/giorno), fruibili dal {fmtData(result.inizioFinestraPaternita)} al {fmtData(result.fineFinestraPaternita)}, anche non consecutivi e durante la maternità.</p>
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1 font-semibold">{a}</p>)}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo</h4><ul className="text-sm text-slate-700 space-y-1.5">{result.dettaglio.map(r=>(<li key={r.voce} className="flex justify-between gap-4"><span>{r.voce}</span><strong className="text-slate-900">{fmt(r.importo)} €</strong></li>))}</ul><div className="flex justify-end mt-4"><CopyButton textToCopy={`Maternità 80% ${fmt(result.indennitaMensile80)} €/mese, totale 5 mesi ${fmt(result.totale80)} €, fine stimata ${fmtData(result.fineMaternita)}; paternità ${result.giorniPaternita} giorni ≈ ${fmt(result.totalePaternita)} €`} label="Copia importo maternità e paternità"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setDpp('2027-03-15');setArticolazione('2+3');setCcnl(false);setPlurimo(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
