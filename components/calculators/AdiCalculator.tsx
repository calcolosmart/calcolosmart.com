'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaAdi } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={componenti:'2',altriDisabilita:'0',altri60:'0',altriDisagio:'0',minorenni:'1',reddito:'4000',isee:'8000',affitto:'4800',patrimonioMobiliare:'',patrimonioImmobiliare:''};
export function AdiCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [carichiCura,setCarichiCura]=useState(true);
 const [disabilitaGrave,setDisabilitaGrave]=useState(false);
 const [nucleo67,setNucleo67]=useState(false);
 const [fragile,setFragile]=useState(true);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaAdi>|null=null;let errorMsg='';
 const required=['componenti','altriDisabilita','altri60','altriDisagio','minorenni','reddito','isee','affitto'] as const;
 if(required.some(k=>parsed[k]===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero. Solo i due campi patrimonio sono facoltativi.';}
 else{try{result=calcolaAdi({componentiNucleo:parsed.componenti as number,altriDisabilita:parsed.altriDisabilita as number,altri60oPiu:parsed.altri60 as number,adultoCarichiCura:carichiCura,altriGraveDisagio:parsed.altriDisagio as number,minorenni:parsed.minorenni as number,disabilitaGrave,nucleo67,componenteFragile:fragile,redditoFamiliare:parsed.reddito as number,isee:parsed.isee as number,affittoAnnuo:parsed.affitto as number,patrimonioMobiliare:parsed.patrimonioMobiliare??undefined,patrimonioImmobiliare:parsed.patrimonioImmobiliare??undefined});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`adi-${k}`}>{label}</label><input id={`adi-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'adi-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 const check=(label:string,value:boolean,fn:(v:boolean)=>void)=>(<label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={value} onChange={e=>fn(e.target.checked)}/> {label}</label>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (genitore solo con figlio sotto i 3 anni, reddito familiare 4.000 €, ISEE 8.000 €, affitto 4.800 €/anno): sostituiscili con i tuoi dati. L’ISEE lo stimi con il <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">simulatore ISEE</Link> (con minorenni conta quello per prestazioni familiari e per l’inclusione); per i figli confronta anche l’<Link href="/calcolo-assegno-unico/" className="text-blue-700 font-semibold underline">assegno unico</Link>. Nella scala ogni altro componente va contato una sola volta. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {field('componenti','Componenti del nucleo','Richiedente incluso')}
   {field('minorenni','Minorenni nel nucleo','+0,15 i primi due, +0,10 dal terzo')}
   {field('altriDisabilita','Altri con disabilità/non autosufficienza','Oltre il primo: +0,50 ciascuno')}
   {field('altri60','Altri di almeno 60 anni','Oltre il primo: +0,40 ciascuno')}
   {field('altriDisagio','Altri adulti in grave disagio certificato','+0,30 ciascuno, programma certificato')}
   {field('reddito','Reddito familiare annuo ADI (€)','Dai dati DSU, non la busta paga')}
   {field('isee','ISEE in corso di validità (€)','Requisito: non superiore a 10.140 €')}
   {field('affitto','Affitto annuo registrato (€)','0 se non in locazione; quota B fino a 3.640 €')}
   {field('patrimonioMobiliare','Patrimonio mobiliare (€, facoltativo)','Vuoto = controllo non simulato')}
   {field('patrimonioImmobiliare','Patrimonio immobiliare oltre casa (€, facoltativo)','Limite 30.000 €; vuoto = non simulato')}
   <div className="space-y-2"><span className={labelCls}>Caratteristiche del nucleo</span>
    {check('Un adulto con carichi di cura (+0,40)',carichiCura,setCarichiCura)}
    {check('Disabilità grave/non autosufficienza (tetto scala 2,3)',disabilitaGrave,setDisabilitaGrave)}
    {check('Nucleo soli 67+ (o 67+ con disabilità grave)',nucleo67,setNucleo67)}
    {check('Almeno un componente fragile (minore, disabilità, 60+, svantaggio)',fragile,setFragile)}
   </div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale, normativa vigente al 29 dicembre 2026 (D.L. 48/2023 artt. 2-3, soglie L. 207/2024). Quota A: integrazione del reddito fino a 6.500 € × scala di equivalenza ADI (8.190 € per nuclei soli 67+ o 67+ con disabilità grave), quota B affitto registrato fino a 3.640 €/anno (1.950 €), minimo 480 €/anno. ISEE non superiore a 10.140 €. Durata 18 mesi, rinnovo 12 mesi senza mese di stop con prima mensilità al 50%. Non modellati: residenza/cittadinanza, veicoli ed esclusioni, disregard lavoro 3.000 €, ADI-Com, obblighi e sanzioni, SFL.</span></div>
  {errorMsg?<div id="adi-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className={`p-6 rounded-xl border ${result.requisitiSimulatiOk?'bg-emerald-50/70 border-emerald-200 text-emerald-950':'bg-rose-50 border-rose-200 text-rose-950'}`}>
    <span className="text-xs uppercase font-bold tracking-wider">{result.requisitiSimulatiOk?'Assegno di Inclusione mensile simulato':'Requisiti simulati non rispettati'}</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.importoMensile)} €/mese</div>
    <p className="text-xs mt-2">Scala ADI {result.scala.toLocaleString('it-IT')} (tetto {result.capScala.toLocaleString('it-IT')}), soglia quota A {fmt(result.sogliaQuotaA)} €/anno. Quota A {fmt(result.quotaAAnnua)} €/anno + quota B affitto {fmt(result.quotaBAnnua)} €/anno{result.minimoApplicato?', con minimo di legge 480 €/anno':''} = {fmt(result.totaleAnnuo)} €/anno. Prima mensilità di rinnovo al 50%: {fmt(result.primaMensilitaRinnovo)} €.</p>
    {result.motiviEsclusione.map(m=><p key={m} className="text-xs mt-1 font-semibold">{m}</p>)}
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1">{a}</p>)}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo ADI</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900">{fmt(d.importo)}{d.voce.startsWith('Scala')?'':' €'}</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={`ADI simulato: ${fmt(result.importoMensile)} €/mese (quota A ${fmt(result.quotaAAnnua)} €/anno + quota B ${fmt(result.quotaBAnnua)} €/anno, scala ${result.scala.toLocaleString('it-IT')}); prima mensilità rinnovo ${fmt(result.primaMensilitaRinnovo)} €`} label="Copia importo ADI"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setCarichiCura(true);setDisabilitaGrave(false);setNucleo67(false);setFragile(true);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
