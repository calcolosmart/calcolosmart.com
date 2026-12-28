'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { calcolaImu, type TipoImmobileImu } from '@/lib/calculations/italian-tax';
import { CopyButton } from '@/components/tools/CopyButton';
import { RotateCcw, AlertCircle, Landmark } from 'lucide-react';
const fmt=(n:number)=>n.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
function parseNum(v:string){const n=v.trim().replace(/\s/g,'').replace(/\./g,'').replace(',','.');if(n==='')return null;const p=Number(n);return Number.isFinite(p)?p:null;}
const TIPI:{value:TipoImmobileImu;label:string;categorie:string[];aliquota:string}[]=[
 {value:'seconda-casa',label:'Seconda casa / altro fabbricato',categorie:['A/2','A/3','A/4','A/5','A/6','A/7','B/1','C/2','C/3','D/2'],aliquota:'0,86'},
 {value:'abitazione-principale-esente',label:'Abitazione principale (non A/1, A/8, A/9) — esente',categorie:['A/2','A/3','A/4','A/5','A/6','A/7'],aliquota:'0'},
 {value:'abitazione-principale-lusso',label:'Abitazione principale A/1, A/8 o A/9',categorie:['A/1','A/8','A/9'],aliquota:'0,5'},
 {value:'pertinenza',label:'Pertinenza (C/2, C/6, C/7)',categorie:['C/2','C/6','C/7'],aliquota:'0,86'},
 {value:'negozio-c1',label:'Negozio C/1',categorie:['C/1'],aliquota:'0,86'},
 {value:'ufficio-a10',label:'Ufficio A/10',categorie:['A/10'],aliquota:'0,86'},
 {value:'terreno-agricolo',label:'Terreno agricolo',categorie:['terreno'],aliquota:'0,76'},
];
const EXAMPLE={rendita:'800',aliquota:'1,06',quota:'100',mesi:'12'};
export function ImuCalculator(){
 const [tipo,setTipo]=useState<TipoImmobileImu>('seconda-casa');
 const [categoria,setCategoria]=useState('A/2');
 const [fields,setFields]=useState(EXAMPLE);
 const [comodato,setComodato]=useState(false);
 const [canone,setCanone]=useState(false);
 const [inagibile,setInagibile]=useState(false);
 const tipoInfo=TIPI.find(t=>t.value===tipo)!;
 const cambiaTipo=(v:TipoImmobileImu)=>{const info=TIPI.find(t=>t.value===v)!;setTipo(v);setCategoria(info.categorie[0]);setFields(f=>({...f,aliquota:info.aliquota}));};
 const set=(k:keyof typeof EXAMPLE)=>(e:React.ChangeEvent<HTMLInputElement>)=>setFields(f=>({...f,[k]:e.target.value}));
 const parsed=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,parseNum(v)])) as Record<keyof typeof EXAMPLE,number|null>;
 let result:ReturnType<typeof calcolaImu>|null=null;let errorMsg='';
 if(Object.values(parsed).some(v=>v===null)){errorMsg='Compila tutti i campi richiesti: un campo vuoto non vale zero.';}
 else{try{result=calcolaImu({tipo,categoria,renditaCatastale:parsed.rendita as number,aliquotaPercentuale:parsed.aliquota as number,quotaPercentuale:parsed.quota as number,mesiPossesso:parsed.mesi as number,comodatoPrimoGrado:comodato,canoneConcordato:canone,inagibile});}catch(e:any){errorMsg=e.message;}}
 const inputCls='w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none';
 const labelCls='block text-xs font-semibold uppercase text-slate-500 mb-1.5';
 const hintCls='text-[11px] text-slate-500 block mt-0.5';
 const field=(k:keyof typeof EXAMPLE,label:string,hint?:string)=>(<div><label className={labelCls} htmlFor={`imu-${k}`}>{label}</label><input id={`imu-${k}`} type="text" inputMode="decimal" value={fields[k]} aria-invalid={errorMsg!==''} aria-describedby={errorMsg?'imu-error':undefined} onChange={set(k)} className={inputCls}/>{hint?<span className={hintCls}>{hint}</span>:null}</div>);
 return(<div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
  <p className="text-xs text-slate-500 mb-5">Valori precompilati: esempio della guida (seconda casa A/2, rendita 800 €, aliquota comunale di esempio 1,06%, quota 100%, 12 mesi): sostituiscili con i tuoi dati. La rendita è sulla visura catastale (Agenzia delle Entrate); l’aliquota vera la decide il Comune: verifica la delibera del tuo Comune sul Portale del federalismo fiscale, non usare l’esempio come fosse la tua. Casa e patrimonio contano anche nell’<Link href="/calcolo-isee/" className="text-blue-700 font-semibold underline">ISEE</Link>; per l’acquisto confronta la <Link href="/calcolo-rata-mutuo/" className="text-blue-700 font-semibold underline">rata del mutuo</Link>. Decimali con la virgola.</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-6">
   <div><label className={labelCls} htmlFor="imu-tipo">Tipo di immobile</label><select id="imu-tipo" value={tipo} onChange={e=>cambiaTipo(e.target.value as TipoImmobileImu)} className={inputCls}>{TIPI.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select><span className={hintCls}>Cambiando tipo, aliquota torna a quella di legge</span></div>
   <div><label className={labelCls} htmlFor="imu-categoria">Categoria catastale</label><select id="imu-categoria" value={categoria} onChange={e=>setCategoria(e.target.value)} className={inputCls}>{tipoInfo.categorie.map(c=><option key={c} value={c}>{c==='terreno'?'Terreno (reddito dominicale)':c}</option>)}</select><span className={hintCls}>Determina il coefficiente moltiplicatore</span></div>
   {field('rendita',tipo==='terreno-agricolo'?'Reddito dominicale (€)':'Rendita catastale (€)','Al 1° gennaio, da visura catastale')}
   {field('aliquota','Aliquota comunale (%)','Di legge: altri fabbricati 0,86%, A/1-A/8-A/9 0,5%, terreni 0,76%. Verifica la delibera del tuo Comune')}
   {field('quota','Quota di possesso (%)','100 se proprietario unico')}
   {field('mesi','Mesi di possesso','1-12; mese intero se possesso oltre metà dei giorni')}
   <div><span className={labelCls}>Riduzioni</span>
    <label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={comodato} onChange={e=>setComodato(e.target.checked)}/> Comodato a parente 1° grado (base −50%)</label>
    <label className="flex gap-2 text-sm text-slate-700 mb-1"><input type="checkbox" checked={canone} onChange={e=>setCanone(e.target.checked)}/> Canone concordato (imposta al 75%)</label>
    <label className="flex gap-2 text-sm text-slate-700"><input type="checkbox" checked={inagibile} onChange={e=>setInagibile(e.target.checked)}/> Inagibile/inabitabile (base −50%)</label>
   </div>
  </div>
  <div className="mb-5 p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-lg flex items-start gap-2"><AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><span>Simulazione non ufficiale. Base fabbricati: rendita × 1,05 × coefficiente di categoria (A e C/2-C/6-C/7: 160; B e C/3-C/4-C/5: 140; A/10 e D/5: 80; D: 65; C/1: 55); terreni: reddito dominicale × 1,25 × 135 (L. 160/2019 commi 740-754, aliquote MEF Dipartimento delle Finanze). Abitazione principale non A/1-A/8-A/9 esente; A/1-A/8-A/9 aliquota di legge 0,5% con detrazione 200 €. L’aliquota comunale è un input: verifica la delibera del tuo Comune sul Portale del federalismo fiscale. Non modellati: aree fabbricabili, gruppo D quota Stato nel versamento, esenzioni terreni montani/CD-IAP, AIRE, codici tributo F24, ravvedimento.</span></div>
  {errorMsg?<div id="imu-error" role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm">{errorMsg}</div>:result?(<div className="space-y-4" aria-live="polite">
   <div className="p-6 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
    <span className="text-xs uppercase font-bold tracking-wider">{result.esente?'IMU: esente (abitazione principale)':'IMU annua stimata'}</span>
    <div className="text-4xl font-extrabold mt-1">{fmt(result.impostaAnnua)} €{result.esente?'':'/anno'}</div>
    <p className="text-xs mt-2">Base imponibile {fmt(result.baseImponibile)} €{result.riduzioneBaseApplicata?`, ridotta a ${fmt(result.baseRidotta)} €`:''} (coefficiente {result.coefficiente}).{result.detrazione>0?` Detrazione ${fmt(result.detrazione)} € applicata.`:''} Acconto 16 giugno stimato {fmt(result.acconto16Giugno)} €, saldo 16 dicembre stimato {fmt(result.saldo16Dicembre)} €.</p>
    {result.avvisi.map(a=><p key={a} className="text-xs mt-1 font-semibold">{a}</p>)}
   </div>
   <div className="border border-slate-200 rounded-xl bg-slate-50 p-5 overflow-x-auto"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5"><Landmark className="w-4 h-4 text-slate-500"/>Dettaglio del calcolo</h4>
    <table className="w-full text-sm text-slate-700"><tbody>{result.dettaglio.map(d=>(<tr key={d.voce} className="border-t border-slate-200"><td className="py-1 pr-3">{d.voce}</td><td className="py-1 font-semibold text-slate-900 text-right">{fmt(d.importo)} €</td></tr>))}</tbody></table>
    <div className="flex justify-end mt-4"><CopyButton textToCopy={result.esente?'IMU: abitazione principale esente (non A/1, A/8, A/9)':`IMU annua stimata: ${fmt(result.impostaAnnua)} € (acconto 16 giugno ${fmt(result.acconto16Giugno)} €, saldo 16 dicembre ${fmt(result.saldo16Dicembre)} €)`} label="Copia importo IMU"/></div></div>
  </div>):null}
  <div className="pt-4 border-t border-slate-100 flex justify-end mt-4"><button type="button" onClick={()=>{setTipo('seconda-casa');setCategoria('A/2');setFields(EXAMPLE);setComodato(false);setCanone(false);setInagibile(false);}} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"><RotateCcw className="w-3.5 h-3.5"/>Ripristina esempio</button></div>
 </div>);
}
