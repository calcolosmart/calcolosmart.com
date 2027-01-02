'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaBonusSocialeBollette, type UsoGasBonus, type ZonaClimatica } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={isee:'8500',figli:'2',componenti:'4',tari:'320'};
const MESI=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
export function BonusSocialeBolletteCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [servizi,setServizi]=useState({luce:true,gas:true,acqua:true,tari:true,tele:false});
 const [intestate,setIntestate]=useState({luce:true,gas:true,acqua:true,tari:true,tele:true});
 const [gasUso,setGasUso]=useState<UsoGasBonus>('acr');
 const [teleUso,setTeleUso]=useState<'r'|'acr'>('acr');
 const [zona,setZona]=useState<ZonaClimatica>('D');
 const [mese,setMese]=useState(1);
 const [anno,setAnno]=useState(2027);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaBonusSocialeBollette>|null=null;let errorMsg='';
 const required:(keyof typeof EXAMPLE)[]=['isee','figli','componenti',...(servizi.tari?['tari' as const]:[])];
 if(required.some(k=>parsed[k]===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaBonusSocialeBollette({iseeOrdinario:parsed.isee as number,figliCarico:parsed.figli as number,componenti:parsed.componenti as number,luce:servizi.luce,gas:servizi.gas,gasUso,zona,acqua:servizi.acqua,tari:servizi.tari,tariAnnuaDovuta:parsed.tari??undefined,teleriscaldamento:servizi.tele,teleUso,intestataLuce:intestate.luce,intestataGas:intestate.gas,intestataAcqua:intestate.acqua,intestataTari:intestate.tari,intestataTele:intestate.tele,meseAttestazione:mese,annoAttestazione:anno});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`bonus-sociale-${k}`}>{label}</label><input id={`bonus-sociale-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'bonus-sociale-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 const check=(label:string,checked:boolean,onChange:(v:boolean)=>void)=>(<label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/> {label}</label>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (nucleo di 4 componenti, 2 figli a carico, ISEE ordinario 8.500 €, zona climatica D, gas per tutti gli usi, TARI 320 €: luce 262,80 € + gas 190,78 € = <strong>453,58 €/anno</strong>, più sconto TARI 80 € erogato l’anno successivo). Sostituiscili con i tuoi dati. Conta l’<strong>ISEE ordinario</strong>, non quello per prestazioni familiari: stimalo prima della DSU con il <Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">simulatore ISEE</Link>. Se sei in affitto, controlla anche la <Link href="/calcolo-cedolare-secca/" className="text-blue-700 font-semibold underline">cedolare secca</Link> e l’intestazione delle forniture. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   {field('isee','ISEE ordinario (€)','Da attestazione DSU; soglia 9.796 €, o 20.000 € con almeno 4 figli a carico')}
   {field('figli','Figli a carico','4 componenti non significa 4 figli a carico')}
   {field('componenti','Componenti del nucleo','Come indicati nella DSU')}
   <div><span className={labelCls}>Servizi attivi</span>
    {check('Luce',servizi.luce,v=>setServizi(s=>({...s,luce:v})))}
    {check('Gas naturale',servizi.gas,v=>setServizi(s=>({...s,gas:v})))}
    {check('Acqua',servizi.acqua,v=>setServizi(s=>({...s,acqua:v})))}
    {check('TARI / tariffa rifiuti',servizi.tari,v=>setServizi(s=>({...s,tari:v})))}
    {check('Teleriscaldamento',servizi.tele,v=>setServizi(s=>({...s,tele:v})))}
   </div>
   <div><span className={labelCls}>Intestata a un componente del nucleo?</span>
    {servizi.luce?check('Luce intestata al nucleo',intestate.luce,v=>setIntestate(s=>({...s,luce:v}))):null}
    {servizi.gas?check('Gas intestato al nucleo',intestate.gas,v=>setIntestate(s=>({...s,gas:v}))):null}
    {servizi.acqua?check('Acqua intestata al nucleo',intestate.acqua,v=>setIntestate(s=>({...s,acqua:v}))):null}
    {servizi.tari?check('TARI intestata al nucleo',intestate.tari,v=>setIntestate(s=>({...s,tari:v}))):null}
    {servizi.tele?check('Teleriscaldamento intestato al nucleo',intestate.tele,v=>setIntestate(s=>({...s,tele:v}))):null}
    <span className={hintCls}>Contratto del proprietario di casa = nessun bonus su quella fornitura</span>
   </div>
   {(servizi.gas||servizi.tele)?<div><label className={labelCls} htmlFor="bonus-sociale-zona">Zona climatica</label><select id="bonus-sociale-zona" value={zona} onChange={e=>setZona(e.target.value as ZonaClimatica)} className={inputCls}>
    <option value="A">A (più calda)</option><option value="B">B</option><option value="C">C</option><option value="D">D</option><option value="E">E</option><option value="F">F (più fredda)</option>
   </select><span className={hintCls}>Non sai la zona? È quella del Comune della fornitura: cercala nella tabella delle zone climatiche del tuo Comune o chiedi al venditore</span></div>:null}
   {servizi.gas?<div><label className={labelCls} htmlFor="bonus-sociale-gas-uso">Uso del gas</label><select id="bonus-sociale-gas-uso" value={gasUso} onChange={e=>setGasUso(e.target.value as UsoGasBonus)} className={inputCls}>
    <option value="ac">Acqua calda e/o cottura</option>
    <option value="r">Solo riscaldamento</option>
    <option value="acr">Acqua calda/cottura + riscaldamento</option>
   </select><span className={hintCls}>Solo gas naturale di rete, contatore fino a G6</span></div>:null}
   {servizi.tele?<div><label className={labelCls} htmlFor="bonus-sociale-tele-uso">Uso teleriscaldamento</label><select id="bonus-sociale-tele-uso" value={teleUso} onChange={e=>setTeleUso(e.target.value as 'r'|'acr')} className={inputCls}>
    <option value="r">Solo riscaldamento</option>
    <option value="acr">Acqua calda + riscaldamento</option>
   </select></div>:null}
   {servizi.tari?field('tari','TARI/tariffa annua dovuta (€)','Anno di competenza, al netto di IVA e ricalcoli; sconto 25% erogato l’anno dopo'):null}
   <div><label className={labelCls} htmlFor="bonus-sociale-mese">Mese attestazione ISEE</label><select id="bonus-sociale-mese" value={mese} onChange={e=>setMese(Number(e.target.value))} className={inputCls}>
    {MESI.map((m,i)=>(<option key={m} value={i+1}>{m}</option>))}
   </select><span className={hintCls}>Per stimare quando arriva il primo sconto</span></div>
   <div><label className={labelCls} htmlFor="bonus-sociale-anno">Anno attestazione ISEE</label><select id="bonus-sociale-anno" value={anno} onChange={e=>setAnno(Number(e.target.value))} className={inputCls}>
    <option value={2026}>2026</option><option value={2027}>2027</option>
   </select><span className={hintCls}>La TARI si sconta l’anno successivo</span></div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale: soglie ISEE ordinario 9.796 € / 20.000 € con almeno 4 figli a carico (delibera ARERA 2/2026/R/com), importi 2027 luce, gas e teleriscaldamento dalla delibera ARERA 543/2026/R/com del 30 dicembre 2026. Nessuna domanda: DSU all’INPS e sconto automatico per 12 mesi sulle forniture intestate a un componente del nucleo. Il contributo di 115 € era solo 2026 e non si ripete. Non modellati: disagio fisico a domanda, forniture condominiali nel dettaglio, riduzioni comunali, ISEE corrente, GPL.</span></div>
  {errorMsg?<div id="bonus-sociale-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className={`p-6 rounded-xl border ${result.eligible?'bg-emerald-50/70 border-emerald-200 text-emerald-950':'bg-rose-50/70 border-rose-200 text-rose-950'}`}>
    <span className="text-xs uppercase font-bold tracking-wider">{result.eligible?`Bonus sociale spettante (ISEE entro ${fmt(result.soglia)} €, margine ${fmt(result.margine)} €)`:`Bonus sociale non spettante (ISEE sopra ${fmt(result.soglia)} €)`}</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.totaleLuceGas)} €/anno <span className="text-base font-semibold">luce + gas</span></div>
    {result.eligible?<p className="text-xs mt-2">Luce {fmt(result.luce.annuo)} €/anno ({fmt(result.luce.ogni30Giorni)} € ogni 30 giorni) · Gas {fmt(result.gas.annuo)} €/anno, a trimestri: {result.gas.trimestri.map(t=>fmt(t)+' €').join(' · ')} (gen-mar · apr-giu · lug-set · ott-dic).{servizi.acqua?` Acqua gratuita: ${result.acqua.litriGiorno} litri/giorno, ${fmt(result.acqua.metriCubiAnno)} m³/anno (valore in euro secondo tariffe locali).`:''}{servizi.tari?` Sconto TARI ${fmt(result.tari.sconto)} € sulla spesa ${result.tari.annoSpesa}, erogato nel ${result.tari.annoErogazione} (non sommato al totale luce+gas).`:''}{servizi.tele?` Teleriscaldamento annualità 2027: ${fmt(result.teleriscaldamento.annuo)} €, primo accredito entro ottobre 2027.`:''}</p>:null}
    {result.eligible?<p className="text-xs mt-1">Tempi: {result.timing.luceGas}; {result.timing.acqua}{result.timing.tari?`; ${result.timing.tari}`:''}{result.timing.tele?`; ${result.timing.tele}`:''}.</p>:result.contributoVolontarioFlag?<p className="text-xs mt-2">Con ISEE fino a 25.000 € il venditore di luce può riconoscere il contributo volontario (non un diritto, non sommato qui): vedi avvisi sotto.</p>:null}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900 text-right">{fmt(d.importo)} €</td></tr>))}</tbody></table>
    <ul className="text-xs text-slate-600 mt-4 space-y-1 list-disc pl-4">{result.avvisi.map(a=>(<li key={a.slice(0,60)}>{a}</li>))}</ul>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={result.eligible?`Bonus sociale bollette 2027 stimato: luce ${fmt(result.luce.annuo)} €/anno + gas ${fmt(result.gas.annuo)} €/anno = ${fmt(result.totaleLuceGas)} €/anno${servizi.tari?`, sconto TARI ${fmt(result.tari.sconto)} € erogato nel ${result.tari.annoErogazione}`:''} (ISEE ordinario entro ${fmt(result.soglia)} €)`:`Bonus sociale non spettante: ISEE ordinario sopra la soglia di ${fmt(result.soglia)} €`} label="Copia importo bonus"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setServizi({luce:true,gas:true,acqua:true,tari:true,tele:false});setIntestate({luce:true,gas:true,acqua:true,tari:true,tele:true});setGasUso('acr');setTeleUso('acr');setZona('D');setMese(1);setAnno(2027);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
