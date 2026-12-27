'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaNaspi } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtData=(iso:string)=>{const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`;};
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={retribuzioneMedia:'1800',settimane:'156',settimaneGia:'0'};
export function NaspiCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [anno,setAnno]=useState<2026|2027>(2026);
 const [eta55,setEta55]=useState(false);
 const [cessazione,setCessazione]=useState('2026-12-31');
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaNaspi>|null=null;let errorMsg='';
 if(Object.values(parsed).some(v=>v===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaNaspi({anno,retribuzioneMediaMensile:parsed.retribuzioneMedia as number,settimaneContribuzione:parsed.settimane as number,settimaneGiaIndennizzate:parsed.settimaneGia as number,eta55oPiu:eta55,dataCessazione:cessazione||undefined});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`naspi-${k}`}>{label}</label><input id={`naspi-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'naspi-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (retribuzione media 1.800 €, 156 settimane di contribuzione, cessazione 31/12/2026, valori ufficiali 2026): sostituiscili con i tuoi dati. La retribuzione media INPS è imponibili previdenziali ultimi 4 anni ÷ settimane × 4,33: se conosci solo RAL o stipendio mensile, usalo come approssimazione e confronta con il <Link href="/calcolo-stipendio-netto/" className="text-blue-700 font-semibold underline">calcolo stipendio netto</Link> e la <Link href="/calcolo-tredicesima/" className="text-blue-700 font-semibold underline">tredicesima</Link>. La NASpI conta nei redditi <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">ISEE</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {field('retribuzioneMedia','Retribuzione media mensile lorda (€)','Imponibili 4 anni ÷ settimane × 4,33')}
   {field('settimane','Settimane contribuzione ultimi 4 anni','Minimo 13; massimo utile 208')}
   {field('settimaneGia','Settimane già indennizzate','Da precedenti NASpI, 0 se nessuna')}
   <div><span className={labelCls} id="naspi-anno-label">Anno valori</span><div className="flex gap-2" role="group" aria-labelledby="naspi-anno-label">{([2026,2027] as const).map(a=>(<button key={a} type="button" aria-pressed={anno===a} onClick={()=>setAnno(a)} className={`flex-1 py-2.5 px-2 rounded-lg text-xs font-bold border ${anno===a?'bg-blue-600 text-white border-blue-600':'bg-slate-50 text-slate-700 border-slate-200'}`}>{a===2026?'2026 ufficiale':'2027 stima'}</button>))}</div><span className={hintCls}>2027: stima +3,2%, circolare INPS attesa fine gennaio</span></div>
   <div><label className={labelCls} htmlFor="naspi-cessazione">Data cessazione (facoltativa)</label><input id="naspi-cessazione" type="date" value={cessazione} onChange={e=>setCessazione(e.target.value)} className={inputCls}/><span className={hintCls}>Per scadenza domanda 68 giorni e decorrenza</span></div>
   <div><span className={labelCls}>Età alla domanda</span><label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={eta55} onChange={e=>setEta55(e.target.checked)}/> Almeno 55 anni (décalage dall’8° mese)</label></div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale, importi lordi. NASpI dipendenti con disoccupazione involontaria e almeno 13 settimane di contribuzione nei 4 anni precedenti (D.Lgs. 22/2015 artt. 3-6). 2026 ufficiale INPS circolare 4/2026: 75% fino a soglia 1.456,72 €, più 25% dell’eccedenza, massimo 1.584,70 €/mese; riduzione 3% al mese dal 6° mese di fruizione, dall’8° se 55+ alla domanda; durata metà delle settimane, massimo 104. Valori 2027 solo stimati (+3,2%) finché INPS non pubblica la circolare. Non modellati: netto IRPEF, cumulo redditi, DIS-COLL, agricoli, sospensione/decadenza.</span></div>
  {errorMsg?<div id="naspi-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">NASpI lorda mensile iniziale {result.anno}{result.annoStima?' (stima)':' (ufficiale INPS)'}</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.importoIniziale)} €/mese</div>
    <p className="text-xs mt-2">Soglia {fmt(result.soglia)} €, massimale {fmt(result.massimale)} €{result.tettoRaggiunto?' (tetto raggiunto)':''}. Durata simulata: {result.durataSettimane} settimane ({result.durataGiorni} giorni), décalage −3%/mese dal {result.inizioDecalageMese}° mese. Totale lordo stimato: {fmt(result.totaleLordo)} €.</p>
    {result.scadenzaDomanda?<p className="text-xs mt-1">Domanda entro 68 giorni dalla cessazione: scadenza {fmtData(result.scadenzaDomanda)} a pena di decadenza. Se presenti domanda entro l’8° giorno, decorrenza dal {result.decorrenza8Giorno?fmtData(result.decorrenza8Giorno):''}; altrimenti dal giorno dopo la domanda.</p>:null}
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1 font-semibold">{a}</p>)}
   </div>
   {result.mesi.length>0?<div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Tabella mese per mese con décalage (mesi di 30 giorni)</h4>
    <table className="w-full text-sm text-slate-700"><thead><tr className="text-left text-xs uppercase text-slate-500"><th className="py-1 pr-3">Mese</th><th className="py-1 pr-3">Importo mensile lordo</th><th className="py-1 pr-3">Giorni pagati</th><th className="py-1">Pagato</th></tr></thead>
    <tbody>{result.mesi.map(m=>(<tr key={m.mese} className="border-t border-slate-200"><td className="py-1 pr-3">{m.mese}°</td><td className="py-1 pr-3">{fmt(m.importoMensile)} €</td><td className="py-1 pr-3">{m.giorniPagati}</td><td className="py-1 font-semibold text-slate-900">{fmt(m.importoPagato)} €</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={`NASpI ${result.anno}${result.annoStima?' stima':''}: ${fmt(result.importoIniziale)} € lordi/mese iniziali, durata ${result.durataSettimane} settimane, totale lordo stimato ${fmt(result.totaleLordo)} €`} label="Copia importo NASpI"/></div></div>:null}
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setAnno(2026);setEta55(false);setCessazione('2026-12-31');}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
