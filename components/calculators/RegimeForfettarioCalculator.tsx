'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaForfettario, GestioneForfettario } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const EXAMPLE={ricavi:'50000',contributiManuali:'',contributiVersati:''};
const ATTIVITA=[
 {coeff:78,label:'78% — Professionali, scientifiche, tecniche, sanitarie, istruzione, finanziarie/assicurative'},
 {coeff:67,label:'67% — Altre attività economiche'},
 {coeff:40,label:'40% — Commercio, industrie alimentari, alloggio e ristorazione, ambulante alimenti'},
 {coeff:54,label:'54% — Commercio ambulante altri prodotti'},
 {coeff:62,label:'62% — Intermediari del commercio (agenti e rappresentanti)'},
 {coeff:86,label:'86% — Costruzioni e attività immobiliari'},
];
export function RegimeForfettarioCalculator(){
 const [fields,setFields]=useState(EXAMPLE);
 const [coeff,setCoeff]=useState(78);
 const [aliquota,setAliquota]=useState<15|5>(15);
 const [gestione,setGestione]=useState<GestioneForfettario>('gestione-separata');
 const [riduzione,setRiduzione]=useState(false);
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const ricavi=parseNum(fields.ricavi);
 let result:ReturnType<typeof calcolaForfettario>|null=null;let errorMsg='';
 if(ricavi===null){errorMsg='Inserisci i ricavi o compensi incassati: un campo vuoto non vale zero.';}
 else{try{result=calcolaForfettario({ricavi,coefficiente:coeff,aliquotaImposta:aliquota,gestione,riduzione35:riduzione&&(gestione==='artigiani'||gestione==='commercianti'),contributiManuali:parseNum(fields.contributiManuali)??undefined,contributiVersati:parseNum(fields.contributiVersati)??undefined});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (professionista, incassi 50.000 €, coefficiente 78%, Gestione separata, imposta 15%): sostituiscili con i tuoi dati. Confronta con lo <Link href="/calcolo-stipendio-netto/" className="text-blue-700 font-semibold underline">stipendio netto da dipendente</Link> e lo <Link href="/calcolo-iva/" className="text-blue-700 font-semibold underline">scorporo IVA</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
   <div><label className={labelCls} htmlFor="forf-ricavi">Ricavi/compensi incassati annui (€)</label><input id="forf-ricavi" type="text" inputMode="decimal" value={fields.ricavi} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'forf-error':undefined} onChange={set('ricavi')} className={inputCls}/><span className={hintCls}>Principio di cassa: conta l’incassato, non il fatturato</span></div>
   <div><label className={labelCls} htmlFor="forf-attivita">Attività e coefficiente di redditività</label><select id="forf-attivita" value={coeff} onChange={e=>setCoeff(Number(e.target.value))} className={inputCls}>{ATTIVITA.map(a=><option key={a.coeff} value={a.coeff}>{a.label}</option>)}</select><span className={hintCls}>Allegato 4 L. 190/2014, codici ATECO 2007: verifica il tuo codice</span></div>
   <div><label className={labelCls} htmlFor="forf-aliquota">Aliquota imposta sostitutiva</label><select id="forf-aliquota" value={aliquota} onChange={e=>setAliquota(Number(e.target.value) as 15|5)} className={inputCls}><option value={15}>15% — ordinaria</option><option value={5}>5% — nuova attività (anno di inizio + 4, se spetta)</option></select><span className={hintCls}>Il 5% richiede attività davvero nuova: vedi avvisi sotto</span></div>
   <div><label className={labelCls} htmlFor="forf-gestione">Gestione previdenziale</label><select id="forf-gestione" value={gestione} onChange={e=>setGestione(e.target.value as GestioneForfettario)} className={inputCls}>
    <option value="gestione-separata">Gestione separata INPS 26,07% (senza altra copertura)</option>
    <option value="gestione-separata-altra">Gestione separata 24% (pensionato o altra copertura)</option>
    <option value="artigiani">Artigiani INPS 24% (minimale 18.808 €)</option>
    <option value="commercianti">Commercianti INPS 24,48% (minimale 18.808 €)</option>
    <option value="cassa-altro">Cassa professionale o altro (contributi a mano)</option></select><span className={hintCls}>Valori contributivi INPS 2026, circolari 8 e 14/2026</span></div>
   {(gestione==='artigiani'||gestione==='commercianti')&&<div className="space-y-2"><span className={labelCls}>Riduzione contributiva</span><label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={riduzione} onChange={e=>setRiduzione(e.target.checked)}/> Riduzione 35% artigiani/commercianti richiesta all’INPS (meno pensione accreditata)</label></div>}
   {gestione==='cassa-altro'&&<div><label className={labelCls} htmlFor="forf-manuali">Contributi annui stimati (€)</label><input id="forf-manuali" type="text" inputMode="decimal" value={fields.contributiManuali} onChange={set('contributiManuali')} className={inputCls}/><span className={hintCls}>Obbligatorio per cassa professionale o altra gestione</span></div>}
   <div><label className={labelCls} htmlFor="forf-versati">Contributi già versati nell’anno (€, facoltativo)</label><input id="forf-versati" type="text" inputMode="decimal" value={fields.contributiVersati} onChange={set('contributiVersati')} className={inputCls}/><span className={hintCls}>Vuoto = dedotti i contributi stimati dovuti</span></div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale. Soglia vigente 85.000 € e uscita immediata oltre 100.000 €. La legge di bilancio 2027 approvata dal Senato il 29 dicembre 2026 (soglia 100.000 € imposte, IVA 85.000 €, uscita 115.000/100.000 €) al 30 dicembre 2026 non risulta ancora pubblicata in Gazzetta Ufficiale: non è ancora legge vigente. Contributi con valori INPS 2026. Spese reali non deducibili; netto prima delle spese.</span></div>
  {errorMsg?<div id="forf-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">Imposta sostitutiva simulata {aliquota}%</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.impostaSostitutiva)} €</div>
    <p className="text-xs mt-2">Reddito forfettario {fmt(result.redditoForfettario)} €, contributi stimati {fmt(result.contributiStimati)} €, totale imposta + contributi {fmt(result.totaleImpostaContributi)} € ({fmt(result.aliquotaEffettivaPercentuale)}% degli incassi). Netto stimato prima delle spese reali: {fmt(result.nettoStimato)} €.</p>
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1">{a}</p>)}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo forfettario</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900">{fmt(d.importo)} €</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={`Regime forfettario simulato: reddito ${fmt(result.redditoForfettario)} €, contributi ${fmt(result.contributiStimati)} €, imposta ${aliquota}% ${fmt(result.impostaSostitutiva)} €, totale ${fmt(result.totaleImpostaContributi)} €`} label="Copia calcolo forfettario"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setFields(EXAMPLE);setCoeff(78);setAliquota(15);setGestione('gestione-separata');setRiduzione(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
