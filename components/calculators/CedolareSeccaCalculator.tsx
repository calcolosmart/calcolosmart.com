'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaCedolareSecca, type TipoContrattoCedolare, type AnnoStipulaCedolare } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={canone:'800',superficie:'120',quota:'100',mesi:'12',altroReddito:'35000',addizionali:'2'};
export function CedolareSeccaCalculator(){
 const [tipo,setTipo]=useState<TipoContrattoCedolare>('concordato');
 const [anno,setAnno]=useState<AnnoStipulaCedolare>('2027');
 const [fields,setFields]=useState(EXAMPLE);
 const [comune,setComune]=useState(true);
 const [under36,setUnder36]=useState(false);
 const [metro,setMetro]=useState(false);
 const [seconda,setSeconda]=useState(false);
 const [antiAbuse,setAntiAbuse]=useState(false);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaCedolareSecca>|null=null;let errorMsg='';
 const required:(keyof typeof EXAMPLE)[]=['canone','quota','mesi','altroReddito','addizionali',...(tipo==='negozio-c1'?['superficie' as const]:[])];
 if(required.some(k=>parsed[k]===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaCedolareSecca({canoneMensile:parsed.canone as number,tipo,annoStipula:anno,comuneQualificato:comune,inquilinoUnder36:under36,capoluogoCittaMetropolitana:metro,superficieMq:parsed.superficie??undefined,secondaUnitaBreve:seconda,contrattoInterrottoAntiAbuse:antiAbuse,quotaPercentuale:parsed.quota as number,mesiAnno:parsed.mesi as number,altroReddito:parsed.altroReddito as number,addizionaliPercentuale:parsed.addizionali as number});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`cedolare-${k}`}>{label}</label><input id={`cedolare-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'cedolare-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (canone concordato 800 €/mese stipulato nel 2027 in comune qualificato: cedolare 5% = 480 €/anno, contro 960 € al vecchio 10% e 96 € con inquilino under 36). Sostituiscili con i tuoi dati. Conta la data di <strong>stipula</strong>, non l’inizio della locazione. Per l’immobile confronta anche l’<Link href="/calcolo-imu/" className="text-blue-700 font-semibold underline">IMU</Link> (canone concordato: imposta ridotta al 75%) e, se affitti come attività, il <Link href="/calcolo-regime-forfettario/" className="text-blue-700 font-semibold underline">regime forfettario</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   <div><label className={labelCls} htmlFor="cedolare-tipo">Tipo di contratto</label><select id="cedolare-tipo" value={tipo} onChange={e=>setTipo(e.target.value as TipoContrattoCedolare)} className={inputCls}>
    <option value="libero">Abitativo canone libero (es. 4+4)</option>
    <option value="concordato">Abitativo canone concordato</option>
    <option value="negozio-c1">Negozio C/1 (solo stipula 2027)</option>
    <option value="affitto-breve">Affitto breve (fino a 30 giorni)</option>
   </select><span className={hintCls}>Libero 21%; concordato 10%, 5%/1% se stipulato nel 2027</span></div>
   <div><label className={labelCls} htmlFor="cedolare-anno">Stipula del contratto</label><select id="cedolare-anno" value={anno} onChange={e=>setAnno(e.target.value as AnnoStipulaCedolare)} className={inputCls}>
    <option value="prima-2027">Stipulato prima del 2027</option>
    <option value="2027">Stipulato nel 2027</option>
    <option value="proroga-rinnovo-2027">Prorogato o rinnovato nel 2027</option>
   </select><span className={hintCls}>Proroghe/rinnovi 2027 esclusi dalle nuove aliquote</span></div>
   {field('canone','Canone mensile (€)','Canone di locazione, senza spese condominiali')}
   {tipo==='negozio-c1'?field('superficie','Superficie negozio (mq)','Escluse le pertinenze; cedolare solo fino a 200 mq'):null}
   {field('quota','Quota di proprietà (%)','100 se proprietario unico')}
   {field('mesi','Mesi di locazione nell’anno','1-12')}
   {field('altroReddito','Altro reddito annuo (€)','Per il confronto IRPEF marginale; 0 se nessuno')}
   {field('addizionali','Addizionali stimate (%)','Stima regionale+comunale per il confronto, non un’aliquota nazionale')}
   <div><span className={labelCls}>Condizioni</span>
    {tipo==='concordato'?<label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={comune} onChange={e=>setComune(e.target.checked)}/> Comune qualificato (alta tensione abitativa ecc.)</label>:null}
    {tipo==='concordato'?<label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={under36} onChange={e=>setUnder36(e.target.checked)}/> Inquilino under 36 alla stipula (1% se 2027)</label>:null}
    {tipo==='negozio-c1'?<label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={metro} onChange={e=>setMetro(e.target.checked)}/> Capoluogo di città metropolitana (10%)</label>:null}
    {tipo==='affitto-breve'?<label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={seconda} onChange={e=>setSeconda(e.target.checked)}/> Seconda unità in affitto breve (26%)</label>:null}
    {(tipo==='concordato'||tipo==='negozio-c1')?<label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={antiAbuse} onChange={e=>setAntiAbuse(e.target.checked)}/> Contratto in corso al 30/09/2026 interrotto prima della scadenza e rifatto (anti-abuso)</label>:null}
   </div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale secondo L. 242/2026, art. 1, commi 23-24 (GU n. 302 del 30 dicembre 2026). Concordato stipulato nel 2027 in comune qualificato: 5% sui canoni 2027-2031, 1% con conduttore under 36 alla stipula, primo rinnovo incluso entro il 2031; proroghe/rinnovi 2027 e interruzioni anti-abuso esclusi. Negozio C/1 fino a 200 mq stipulato nel 2027: 21%, 10% nei capoluoghi di città metropolitana, inquilino solo per impresa/arte/professione. La cedolare sostituisce IRPEF, addizionali, registro e bollo; rinunci agli aggiornamenti ISTAT (dal 2027 basta una clausola nel contratto registrato, comma 24). Non modellati: società locatrici, sublocazione, A/10, rendita catastale come reddito minimo, CIN/ritenuta piattaforme in dettaglio, transitori e studenti alle aliquote ridotte da confermare.</span></div>
  {errorMsg?<div id="cedolare-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">{result.cedolareApplicabile?`Cedolare secca ${result.aliquotaPercentuale}% stimata`:'Cedolare secca non applicabile a questo caso'}</span>
    <div className="text-4xl font-extrabold mt-1">{result.impostaAnnua===null?'—':`${fmt(result.impostaAnnua)} €/anno`}</div>
    <p className="text-xs mt-2">{result.motivo}</p>
    {result.nettoAnnuo!==null?<p className="text-xs mt-1">Netto dopo cedolare {fmt(result.nettoAnnuo)} €/anno ({fmt(result.nettoMensile as number)} €/mese medi). {result.accontoDettaglio}</p>:null}
    <p className="text-xs mt-1">Confronto ordinario stimato: {fmt(result.confrontoOrdinario.totale)} €/anno (IRPEF {fmt(result.confrontoOrdinario.irpef)} € su base {fmt(result.confrontoOrdinario.baseImponibile)} €, addizionali {fmt(result.confrontoOrdinario.addizionali)} €, metà registro {fmt(result.confrontoOrdinario.metaImpostaRegistro)} €){result.risparmioVsOrdinario!==null?`; differenza a favore della cedolare ${fmt(result.risparmioVsOrdinario)} €`:''}.</p>
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900 text-right">{fmt(d.importo)} €</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={result.impostaAnnua===null?`Cedolare secca non applicabile: ${result.motivo}`:`Cedolare secca ${result.aliquotaPercentuale}% stimata: ${fmt(result.impostaAnnua)} €/anno su canone annuo ${fmt(result.canoneAnnuo)} € (netto ${fmt(result.nettoAnnuo as number)} €/anno)`} label="Copia importo cedolare"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setTipo('concordato');setAnno('2027');setFields(EXAMPLE);setComune(true);setUnder36(false);setMetro(false);setSeconda(false);setAntiAbuse(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
