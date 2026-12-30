'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaSfl } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={eta:'34',isee:'7500',reddito:'6000',scala:'1',componenti:'1',minorenni:'0',disabilita:'0',disabilitaGrave:'0',durata:'8',patrimonioMobiliare:'',patrimonioImmobiliare:''};
export function SflCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [proroga,setProroga]=useState(false);
 const [requisitiAdi,setRequisitiAdi]=useState(false);
 const [adiNonInScala,setAdiNonInScala]=useState(false);
 const [altroSostegno,setAltroSostegno]=useState(false);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaSfl>|null=null;let errorMsg='';
 const required=['eta','isee','reddito','scala','componenti','minorenni','disabilita','disabilitaGrave','durata'] as const;
 if(required.some(k=>parsed[k]===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero. Solo i due campi patrimonio sono facoltativi.';}
 else{try{result=calcolaSfl({eta:parsed.eta as number,isee:parsed.isee as number,redditoFamiliare:parsed.reddito as number,scalaIsee:parsed.scala as number,componentiNucleo:parsed.componenti as number,minorenni:parsed.minorenni as number,componentiDisabilita:parsed.disabilita as number,componentiDisabilitaGrave:parsed.disabilitaGrave as number,patrimonioMobiliare:parsed.patrimonioMobiliare??undefined,patrimonioImmobiliare:parsed.patrimonioImmobiliare??undefined,durataMesi:parsed.durata as number,prorogaCorsoInCorso:proroga,haRequisitiAdi:requisitiAdi,componenteAdiNonInScala:adiNonInScala,riceveAltroSostegnoDisoccupazione:altroSostegno});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`sfl-${k}`}>{label}</label><input id={`sfl-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'sfl-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 const check=(label:string,value:boolean,fn:(v:boolean)=>void)=>(<label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={value} onChange={e=>fn(e.target.checked)}/> {label}</label>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (persona sola, 34 anni, ISEE 7.500 €, reddito familiare 6.000 €, scala ISEE 1, percorso di 8 mesi): sostituiscili con i tuoi dati. L’ISEE e la scala li stimi con il <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">simulatore ISEE</Link>; se nel nucleo c’è un componente fragile confronta l’<Link href="/calcolo-assegno-inclusione/" className="text-blue-700 font-semibold underline">Assegno di Inclusione</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {field('eta','Età del richiedente (anni)','SFL: da 18 a 59 anni')}
   {field('isee','ISEE in corso di validità (€)','Requisito: non superiore a 10.140 €')}
   {field('reddito','Reddito familiare annuo (€)','Deve essere inferiore a 10.140 € × scala ISEE')}
   {field('scala','Scala di equivalenza ISEE','Es. 1 persona sola, 2,04 tre componenti')}
   {field('componenti','Componenti del nucleo','Per il limite patrimonio mobiliare')}
   {field('minorenni','Minorenni nel nucleo','+1.000 € di limite dal terzo')}
   {field('disabilita','Componenti con disabilità','+5.000 € di limite ciascuno')}
   {field('disabilitaGrave','Con disabilità grave/non autosufficienza','+7.500 € di limite ciascuno')}
   {field('durata','Durata percorso/corso (mesi)','Pagati max 12, o 24 con proroga')}
   {field('patrimonioMobiliare','Patrimonio mobiliare (€, facoltativo)','Vuoto = controllo non simulato')}
   {field('patrimonioImmobiliare','Patrimonio immobiliare oltre casa (€, facoltativo)','Limite 30.000 €; vuoto = non simulato')}
   <div className="space-y-2"><span className={labelCls}>Situazione</span>
    {check('A fine mese 12 il corso di formazione è ancora in corso (proroga fino a 24 mesi)',proroga,setProroga)}
    {check('Il nucleo ha i requisiti per l’ADI',requisitiAdi,setRequisitiAdi)}
    {check('Componente di nucleo ADI non calcolato nella scala ADI, percorsi volontari',adiNonInScala,setAdiNonInScala)}
    {check('Ricevo NASpI o altro sostegno pubblico per disoccupazione',altroSostegno,setAltroSostegno)}
   </div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale, normativa vigente al 30 dicembre 2026 (D.L. 48/2023, soglie e importo L. 207/2024). Indennità fissa 500 €/mese (non 350 € pre-2025) solo con effettiva partecipazione e per la durata del percorso, massimo 12 mensilità prorogabili di 12 con corso ancora in corso. ISEE entro 10.140 € e reddito familiare sotto 10.140 € × scala ISEE. Incompatibile con ADI e sostegni per disoccupazione come la NASpI. Non modellati: residenza/cittadinanza, veicoli, condanne, dimissioni volontarie, obbligo scolastico, sanzioni e offerte congrue.</span></div>
  {errorMsg?<div id="sfl-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className={`p-6 rounded-xl border ${result.requisitiSimulatiOk?'bg-emerald-50/70 border-emerald-200 text-emerald-950':'bg-rose-50 border-rose-200 text-rose-950'}`}>
    <span className="text-xs uppercase font-bold tracking-wider">{result.requisitiSimulatiOk?'Supporto Formazione e Lavoro simulato':'Requisiti simulati non rispettati'}</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.importoMensile)} €/mese</div>
    <p className="text-xs mt-2">Totale per {result.mesiPagati} mensilità pagate: {fmt(result.totale)} € (massimo con tetto {result.tettoMesi} mesi: {fmt(result.totaleMassimo)} €). Soglia reddito familiare {fmt(result.sogliaReddito)} €, limite patrimonio mobiliare simulato {fmt(result.limitePatrimonioMobiliare)} €. L’indennità richiede effettiva partecipazione: senza attività il mese non è pagato.</p>
    {result.motiviEsclusione.map(m=><p key={m} className="text-xs mt-1 font-semibold">{m}</p>)}
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1">{a}</p>)}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo SFL</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900">{d.voce.startsWith('Mensilità')?d.importo:`${fmt(d.importo)} €`}</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={`SFL simulato: ${fmt(result.importoMensile)} €/mese per ${result.mesiPagati} mesi = ${fmt(result.totale)} € (soglia reddito ${fmt(result.sogliaReddito)} €)`} label="Copia importo SFL"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setProroga(false);setRequisitiAdi(false);setAdiNonInScala(false);setAltroSostegno(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
