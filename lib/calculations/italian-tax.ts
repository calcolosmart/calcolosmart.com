/**
 * CalcoloSmart.com - Modulo Fiscale e Finanziario Italiano
 * 1. Codice Fiscale (Algoritmo Ministero delle Finanze D.M. 23/12/1976)
 * 2. Bollo Auto (Tariffe ACI / Regioni e Superbollo)
 * 3. TFR (Trattamento di Fine Rapporto art. 2120 c.c.)
 * 4. Stipendio Netto (IRPEF 2024/2025/2026, INPS, Detrazioni TUIR art. 13)
 * 5. ISEE Simulazione (D.P.C.M. n. 159/2013)
 * 6. Rata Mutuo (Ammortamento alla Francese)
 */

import { COMUNI_PRINCIPALI } from '@/data/comuni-italiani';

// ==========================================
// 1. GENERATORE CODICE FISCALE
// ==========================================

const DISPARI_CONVERSION: Record<string, number> = {
  '0': 1, '1': 0, '2': 5, '3': 7, '4': 9, '5': 13, '6': 15, '7': 17, '8': 19, '9': 21,
  'A': 1, 'B': 0, 'C': 5, 'D': 7, 'E': 9, 'F': 13, 'G': 15, 'H': 17, 'I': 19, 'J': 21,
  'K': 2, 'L': 4, 'M': 18, 'N': 20, 'O': 11, 'P': 3, 'Q': 6, 'R': 8, 'S': 12, 'T': 14,
  'U': 16, 'V': 10, 'W': 22, 'X': 25, 'Y': 24, 'Z': 23,
};

const PARI_CONVERSION: Record<string, number> = {
  '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
  'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4, 'F': 5, 'G': 6, 'H': 7, 'I': 8, 'J': 9,
  'K': 10, 'L': 11, 'M': 12, 'N': 13, 'O': 14, 'P': 15, 'Q': 16, 'R': 17, 'S': 18, 'T': 19,
  'U': 20, 'V': 21, 'W': 22, 'X': 23, 'Y': 24, 'Z': 25,
};

const RESTO_LETTERA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const MESI_CODICE: Record<number, string> = {
  1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E', 6: 'H',
  7: 'L', 8: 'M', 9: 'P', 10: 'R', 11: 'S', 12: 'T',
};

function estraiConsonantiEVocali(str: string): { consonanti: string[]; vocali: string[] } {
  const clean = str.toUpperCase().replace(/[^A-Z]/g, '');
  const consonanti: string[] = [];
  const vocali: string[] = [];
  const vocaliSet = new Set(['A', 'E', 'I', 'O', 'U']);

  for (const ch of clean) {
    if (vocaliSet.has(ch)) {
      vocali.push(ch);
    } else {
      consonanti.push(ch);
    }
  }

  return { consonanti, vocali };
}

function codiceCognome(cognome: string): string {
  const { consonanti, vocali } = estraiConsonantiEVocali(cognome);
  const arr = [...consonanti, ...vocali, 'X', 'X', 'X'];
  return arr.slice(0, 3).join('');
}

function codiceNome(nome: string): string {
  const { consonanti, vocali } = estraiConsonantiEVocali(nome);
  if (consonanti.length >= 4) {
    // Si prendono la prima, la terza e la quarta consonante
    return `${consonanti[0]}${consonanti[2]}${consonanti[3]}`;
  }
  const arr = [...consonanti, ...vocali, 'X', 'X', 'X'];
  return arr.slice(0, 3).join('');
}

export function calcolaCarattereDiControllo(primi15: string): string {
  let somma = 0;
  for (let i = 0; i < 15; i++) {
    const ch = primi15[i].toUpperCase();
    const pos = i + 1; // 1-indexed (dispari: 1, 3, 5...)
    if (pos % 2 !== 0) {
      somma += DISPARI_CONVERSION[ch] ?? 0;
    } else {
      somma += PARI_CONVERSION[ch] ?? 0;
    }
  }
  const resto = somma % 26;
  return RESTO_LETTERA[resto];
}

export interface CodiceFiscaleParams {
  nome: string;
  cognome: string;
  dataNascita: string; // YYYY-MM-DD
  sesso: 'M' | 'F';
  codiceComune: string; // es: "H501" per Roma
}

export interface CodiceFiscaleResult {
  codiceFiscale: string;
  dettagli: {
    cognomeCodice: string;
    nomeCodice: string;
    annoMeseGiorno: string;
    codiceComune: string;
    carattereControllo: string;
  };
  disclaimer: string;
}

export function generaCodiceFiscale(params: CodiceFiscaleParams): CodiceFiscaleResult {
  const { nome, cognome, dataNascita, sesso, codiceComune } = params;

  if (!nome || !cognome || !dataNascita || !codiceComune) {
    throw new Error('Tutti i campi sono obbligatori per generare il codice fiscale.');
  }

  const [yearStr, monthStr, dayStr] = dataNascita.split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  let day = parseInt(dayStr, 10);

  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    throw new Error('Data di nascita non valida.');
  }

  if (sesso === 'F') {
    day += 40;
  }

  const cognomePart = codiceCognome(cognome);
  const nomePart = codiceNome(nome);
  const annoPart = String(year % 100).padStart(2, '0');
  const mesePart = MESI_CODICE[month] || 'A';
  const giornoPart = String(day).padStart(2, '0');
  const comunePart = codiceComune.toUpperCase().trim();

  const primi15 = `${cognomePart}${nomePart}${annoPart}${mesePart}${giornoPart}${comunePart}`;
  if (primi15.length !== 15) {
    throw new Error('Errore durante la composizione dei primi 15 caratteri del codice fiscale.');
  }

  const controllo = calcolaCarattereDiControllo(primi15);
  const codiceFiscale = `${primi15}${controllo}`;

  return {
    codiceFiscale,
    dettagli: {
      cognomeCodice: cognomePart,
      nomeCodice: nomePart,
      annoMeseGiorno: `${annoPart}${mesePart}${giornoPart}`,
      codiceComune: comunePart,
      carattereControllo: controllo,
    },
    disclaimer:
      'Attenzione: Questo strumento genera il codice fiscale in base all’algoritmo ministeriale ordinario. Non costituisce certificato ufficiale dell’Agenzia delle Entrate e non può prevedere omocodie ufficialmente risolte dall’amministrazione finanziaria.',
  };
}

// ==========================================
// 2. CALCOLO BOLLO AUTO
// ==========================================

export interface BolloAutoParams {
  kw: number;
  classeAmbientale: 'Euro 6' | 'Euro 5' | 'Euro 4' | 'Euro 3' | 'Euro 2' | 'Euro 1' | 'Euro 0';
  regione: string;
  anniVeicolo?: number;
}

export interface BolloAutoResult {
  bolloBase: number;
  superbollo: number;
  totaleDovuto: number;
  tariffaKwBase: number;
  tariffaKwEccedenti: number;
  esenteBollo: boolean;
  dettaglioCalcolo: string;
}

// Maggiorazioni / coefficienti indicativi per regione (es. Campania +10%, Piemonte +10%, Lazio +10%, etc.)
const COEFFICIENTI_REGIONALI: Record<string, { base: number; oltre100: number }> = {
  Lombardia: { base: 2.58, oltre100: 3.87 },
  Lazio: { base: 2.84, oltre100: 4.26 },
  Campania: { base: 2.84, oltre100: 4.26 },
  Piemonte: { base: 2.58, oltre100: 3.87 },
  Veneto: { base: 2.58, oltre100: 3.87 },
  'Emilia-Romagna': { base: 2.58, oltre100: 3.87 },
  Toscana: { base: 2.71, oltre100: 4.07 },
  Puglia: { base: 2.58, oltre100: 3.87 },
  Sicilia: { base: 2.58, oltre100: 3.87 },
  Altra: { base: 2.58, oltre100: 3.87 },
};

export function calcolaBolloAuto(params: BolloAutoParams): BolloAutoResult {
  const { kw, classeAmbientale, regione, anniVeicolo = 1 } = params;

  if (kw <= 0) throw new Error('I kW del veicolo devono essere superiori a 0.');

  const tariffe = COEFFICIENTI_REGIONALI[regione] || COEFFICIENTI_REGIONALI['Altra'];
  let tariffaBase = tariffe.base;
  let tariffaOltre100 = tariffe.oltre100;

  // Classi Euro più vecchie hanno tariffe maggiorate
  if (classeAmbientale === 'Euro 3') {
    tariffaBase = Number((tariffaBase * 1.05).toFixed(2));
    tariffaOltre100 = Number((tariffaOltre100 * 1.05).toFixed(2));
  } else if (classeAmbientale === 'Euro 2' || classeAmbientale === 'Euro 1') {
    tariffaBase = Number((tariffaBase * 1.1).toFixed(2));
    tariffaOltre100 = Number((tariffaOltre100 * 1.1).toFixed(2));
  } else if (classeAmbientale === 'Euro 0') {
    tariffaBase = Number((tariffaBase * 1.2).toFixed(2));
    tariffaOltre100 = Number((tariffaOltre100 * 1.2).toFixed(2));
  }

  let bolloBase = 0;
  if (kw <= 100) {
    bolloBase = kw * tariffaBase;
  } else {
    bolloBase = 100 * tariffaBase + (kw - 100) * tariffaOltre100;
  }

  // Superbollo: 20 €/kW oltre i 185 kW, ridotto per età
  let superbollo = 0;
  if (kw > 185) {
    const kwEccedenti = kw - 185;
    let quotaUnitario = 20;
    if (anniVeicolo >= 20) {
      quotaUnitario = 0;
    } else if (anniVeicolo >= 15) {
      quotaUnitario = 3; // 15% di 20€
    } else if (anniVeicolo >= 10) {
      quotaUnitario = 6; // 30% di 20€
    } else if (anniVeicolo >= 5) {
      quotaUnitario = 12; // 60% di 20€
    }
    superbollo = kwEccedenti * quotaUnitario;
  }

  const totaleDovuto = bolloBase + superbollo;

  return {
    bolloBase: Number(bolloBase.toFixed(2)),
    superbollo: Number(superbollo.toFixed(2)),
    totaleDovuto: Number(totaleDovuto.toFixed(2)),
    tariffaKwBase: tariffaBase,
    tariffaKwEccedenti: tariffaOltre100,
    esenteBollo: false,
    dettaglioCalcolo: `Bollo ordinario per ${kw} kW: ${bolloBase.toFixed(2)}€${
      superbollo > 0 ? ` + Superbollo (${kw - 185} kW eccedenti): ${superbollo.toFixed(2)}€` : ''
    }.`,
  };
}

// ==========================================
// 3. CALCOLO TFR (Trattamento di Fine Rapporto)
// ==========================================

export interface TfrParams {
  retribuzioneAnnuaLorda: number;
  anniServizio: number;
  inflazioneMediaStimata?: number; // es: 2%
}

export interface TfrResult {
  tfrLordoTotale: number;
  tfrNettoStimato: number;
  accantonamentoAnnuoMedio: number;
  rivalutazioneStimata: number;
  ritenutaFiscaleStimata: number;
  dettagli: string;
}

export function calcolaTfr(params: TfrParams): TfrResult {
  const { retribuzioneAnnuaLorda, anniServizio, inflazioneMediaStimata = 2.0 } = params;

  if (retribuzioneAnnuaLorda <= 0 || anniServizio <= 0) {
    throw new Error('La retribuzione e gli anni di servizio devono essere maggiori di zero.');
  }

  // Quota annua indicativa = RAL / 13,5 meno il contributo dello 0,50% per il Fondo di Garanzia.
  const quotaAnnua = Math.max(0, retribuzioneAnnuaLorda / 13.5 - retribuzioneAnnuaLorda * 0.005);
  // Tasso di rivalutazione annuale = 1.5% fisso + 75% dell'inflazione
  const tassoRivalutazione = 0.015 + 0.75 * (inflazioneMediaStimata / 100);

  let fondoCumulato = 0;
  let rivalutazioneTotale = 0;

  for (let anno = 1; anno <= anniServizio; anno++) {
    const rivalutazione = fondoCumulato * tassoRivalutazione;
    // Sulla rivalutazione c'è l'imposta sostitutiva del 17%
    const impostaSostitutivaRivalutazione = rivalutazione * 0.17;
    const rivalutazioneNetta = rivalutazione - impostaSostitutivaRivalutazione;

    rivalutazioneTotale += rivalutazione;
    fondoCumulato += quotaAnnua + rivalutazioneNetta;
  }

  const tfrLordoTotale = quotaAnnua * anniServizio + rivalutazioneTotale;

  // Ipotesi didattica fissa del 24%: non equivale al calcolo ufficiale della tassazione separata ex art. 19 TUIR.
  const aliquotaMediaStimata = 0.24;
  const ritenutaFiscaleStimata = tfrLordoTotale * aliquotaMediaStimata;
  const tfrNettoStimato = tfrLordoTotale - ritenutaFiscaleStimata;

  return {
    tfrLordoTotale: Number(tfrLordoTotale.toFixed(2)),
    tfrNettoStimato: Number(tfrNettoStimato.toFixed(2)),
    accantonamentoAnnuoMedio: Number(quotaAnnua.toFixed(2)),
    rivalutazioneStimata: Number(rivalutazioneTotale.toFixed(2)),
    ritenutaFiscaleStimata: Number(ritenutaFiscaleStimata.toFixed(2)),
    dettagli: `Scenario semplificato su ${anniServizio} anni: quota annua stimata ${quotaAnnua.toFixed(2)}€, rivalutazione media ipotizzata ${(tassoRivalutazione * 100).toFixed(2)}% e aliquota fissa ipotetica 24% sul lordo. Non è una ricostruzione del TFR netto fiscale effettivo.`,
  };
}

// ==========================================
// 4. CALCOLO STIPENDIO NETTO
// ==========================================

export interface StipendioNettoParams {
  ral: number;
  mensilita: 13 | 14;
  addizionaleRegionalePercent?: number; // media ~1.73%
  addizionaleComunalePercent?: number;  // media ~0.8%
}

export interface StipendioNettoResult {
  ral: number;
  contributiInps: number;
  imponibileIrpef: number;
  irpefLorda: number;
  detrazioniLavoroDipendente: number;
  irpefNetta: number;
  addizionaliTotali: number;
  totaleTrattenute: number;
  nettoAnnuo: number;
  nettoMensile: number;
  mensilita: number;
}

export function calcolaStipendioNetto(params: StipendioNettoParams): StipendioNettoResult {
  const { ral, mensilita, addizionaleRegionalePercent = 1.73, addizionaleComunalePercent = 0.8 } = params;

  if (ral <= 0) throw new Error('La Retribuzione Annua Lorda (RAL) deve essere superiore a zero.');

  // Contributi INPS a carico del lavoratore (9.19%)
  const contributiInps = ral * 0.0919;
  const imponibileIrpef = Math.max(0, ral - contributiInps);

  // Scaglioni IRPEF applicabili dal periodo d'imposta 2026
  // 1° scaglione: fino a 28.000 € -> 23%
  // 2° scaglione: da 28.000 a 50.000 € -> 33%
  // 3° scaglione: oltre 50.000 € -> 43%
  let irpefLorda = 0;
  if (imponibileIrpef <= 28000) {
    irpefLorda = imponibileIrpef * 0.23;
  } else if (imponibileIrpef <= 50000) {
    irpefLorda = 28000 * 0.23 + (imponibileIrpef - 28000) * 0.33;
  } else {
    irpefLorda = 28000 * 0.23 + 22000 * 0.33 + (imponibileIrpef - 50000) * 0.43;
  }

  // Detrazioni da lavoro dipendente ex art. 13 TUIR (stima su anno intero).
  // Non vengono modellati pro-rata per giorni di lavoro, redditi complessivi ulteriori o tutte le altre detrazioni/crediti individuali.
  let detrazioniLavoroDipendente = 0;
  if (imponibileIrpef <= 15000) {
    detrazioniLavoroDipendente = 1955;
  } else if (imponibileIrpef <= 28000) {
    detrazioniLavoroDipendente = 1910 + 1190 * ((28000 - imponibileIrpef) / 13000);
  } else if (imponibileIrpef <= 50000) {
    detrazioniLavoroDipendente = 1910 * ((50000 - imponibileIrpef) / 22000);
  }
  if (imponibileIrpef > 25000 && imponibileIrpef <= 35000) {
    detrazioniLavoroDipendente += 65;
  }

  const irpefNetta = Math.max(0, irpefLorda - detrazioniLavoroDipendente);

  // Addizionali regionali e comunali
  const addizionaleRegionale = imponibileIrpef * (addizionaleRegionalePercent / 100);
  const addizionaleComunale = imponibileIrpef * (addizionaleComunalePercent / 100);
  const addizionaliTotali = addizionaleRegionale + addizionaleComunale;

  const totaleTrattenute = contributiInps + irpefNetta + addizionaliTotali;
  const nettoAnnuo = Math.max(0, ral - totaleTrattenute);
  const nettoMensile = nettoAnnuo / mensilita;

  return {
    ral: Number(ral.toFixed(2)),
    contributiInps: Number(contributiInps.toFixed(2)),
    imponibileIrpef: Number(imponibileIrpef.toFixed(2)),
    irpefLorda: Number(irpefLorda.toFixed(2)),
    detrazioniLavoroDipendente: Number(detrazioniLavoroDipendente.toFixed(2)),
    irpefNetta: Number(irpefNetta.toFixed(2)),
    addizionaliTotali: Number(addizionaliTotali.toFixed(2)),
    totaleTrattenute: Number(totaleTrattenute.toFixed(2)),
    nettoAnnuo: Number(nettoAnnuo.toFixed(2)),
    nettoMensile: Number(nettoMensile.toFixed(2)),
    mensilita,
  };
}

// ==========================================
// 5. CALCOLO ISEE (simulatore duale ordinario / prestazioni familiari)
// ==========================================

export interface IseeParams {
  componentiNucleo: number;
  redditoComplessivoFamiliare: number;
  patrimonioMobiliare: number; // conti correnti, titoli, investimenti
  patrimonioImmobiliare: number; // valore IMU immobili oltre casa abitazione
  canoneLocazioneAnnuo?: number;
  disabiliNelNucleo?: number;
}

export interface IseeResult {
  valoreIsee: number;
  valoreIse: number;
  isr: number; // Indicatore Situazione Reddituale
  isp: number; // Indicatore Situazione Patrimoniale
  scalaEquivalenza: number;
  spiegazione: string;
}

export function simulaIsee(params: IseeParams): IseeResult {
  const {
    componentiNucleo,
    redditoComplessivoFamiliare,
    patrimonioMobiliare,
    patrimonioImmobiliare,
    canoneLocazioneAnnuo = 0,
    disabiliNelNucleo = 0,
  } = params;

  if (componentiNucleo < 1) throw new Error('Il nucleo deve comprendere almeno 1 componente.');

  // Scala di equivalenza base (D.P.C.M. 159/2013)
  const scaleBase: Record<number, number> = {
    1: 1.0,
    2: 1.57,
    3: 2.04,
    4: 2.46,
    5: 2.85,
  };
  let scalaEquivalenza =
    scaleBase[componentiNucleo] || 2.85 + 0.35 * (componentiNucleo - 5);

  // Maggiorazione per disabilità (+0.5 per disabile)
  if (disabiliNelNucleo > 0) {
    scalaEquivalenza += disabiliNelNucleo * 0.5;
  }

  // Franchigia patrimonio mobiliare: base 6.000€ + 2.000€ per ogni componente successivo al primo fino a max 10.000€
  const franchigiaMobiliare = Math.min(10000, 6000 + (componentiNucleo - 1) * 2000);
  const patrimonioMobiliareNetto = Math.max(0, patrimonioMobiliare - franchigiaMobiliare);

  // Franchigia affitto max 7.000€
  const franchigiaAffitto = Math.min(7000, canoneLocazioneAnnuo);

  const isr = Math.max(0, redditoComplessivoFamiliare - franchigiaAffitto);
  const isp = patrimonioMobiliareNetto + patrimonioImmobiliare;

  // ISE = ISR + 20% ISP
  const valoreIse = isr + 0.2 * isp;
  const valoreIsee = valoreIse / scalaEquivalenza;

  return {
    valoreIsee: Number(valoreIsee.toFixed(2)),
    valoreIse: Number(valoreIse.toFixed(2)),
    isr: Number(isr.toFixed(2)),
    isp: Number(isp.toFixed(2)),
    scalaEquivalenza: Number(scalaEquivalenza.toFixed(2)),
    spiegazione: `Simulazione ISEE ordinario con scala di equivalenza ${scalaEquivalenza.toFixed(2)} e valore ISE di ${valoreIse.toFixed(2)}€. Non sostituisce la DSU ufficiale rilasciata da CAF o INPS.`,
  };
}


// ==========================================
// 5-bis. ISEE DUALE: ORDINARIO E PRESTAZIONI FAMILIARI
// D.P.C.M. 159/2013; L. 199/2025 art. 1 c. 208; INPS messaggio n. 102/2026
// ==========================================

export interface IseeDualeParams {
  componentiNucleo: number;
  figliConviventi: number;
  /** Somma dei redditi del nucleo come da DSU, prima della deduzione del canone. */
  redditoDsu: number;
  patrimonioMobiliare: number;
  /** Titoli di Stato, buoni e libretti postali inclusi nel mobiliare (esclusi fino a 50.000 €). */
  titoliStatoPostali?: number;
  /** Valore IMU della casa di abitazione di proprietà (0 se in locazione). */
  casaAbitazioneImu?: number;
  mutuoResiduoCasa?: number;
  /** Valore IMU netto (al netto di eventuali mutui) degli altri immobili. */
  altriImmobiliImu?: number;
  /** Canone annuo di locazione registrato; alternativo alla casa di proprietà. */
  canoneLocazioneAnnuo?: number;
  disabiliNelNucleo?: number;
  /** Casa in un Comune capoluogo di Città metropolitana. */
  capoluogoCittaMetropolitana?: boolean;
}

export interface IseeSingoloResult {
  valoreIsee: number;
  valoreIse: number;
  isr: number;
  isp: number;
  scalaEquivalenza: number;
  franchigiaCasa: number;
  casaRilevante: number;
}

export interface IseeDualeResult {
  ordinario: IseeSingoloResult;
  prestazioniFamiliari: IseeSingoloResult;
  franchigiaMobiliare: number;
  patrimonioMobiliareNetto: number;
  titoliEsclusi: number;
  deduzioneCanone: number;
  casaNetta: number;
}

const SCALA_BASE_ISEE: Record<number, number> = { 1: 1.0, 2: 1.57, 3: 2.04, 4: 2.46, 5: 2.85 };

function maggiorazioneFigli(figli: number, familiare: boolean): number {
  if (figli < 2) return 0;
  if (familiare) return figli === 2 ? 0.1 : figli === 3 ? 0.25 : figli === 4 ? 0.4 : 0.55;
  return figli === 2 ? 0 : figli === 3 ? 0.2 : figli === 4 ? 0.35 : 0.5;
}

export function calcolaIseeDuale(params: IseeDualeParams): IseeDualeResult {
  const {
    componentiNucleo,
    figliConviventi,
    redditoDsu,
    patrimonioMobiliare,
    titoliStatoPostali = 0,
    casaAbitazioneImu = 0,
    mutuoResiduoCasa = 0,
    altriImmobiliImu = 0,
    canoneLocazioneAnnuo = 0,
    disabiliNelNucleo = 0,
    capoluogoCittaMetropolitana = false,
  } = params;

  const amounts = [redditoDsu, patrimonioMobiliare, titoliStatoPostali, casaAbitazioneImu,
    mutuoResiduoCasa, altriImmobiliImu, canoneLocazioneAnnuo];
  if (!Number.isInteger(componentiNucleo) || componentiNucleo < 1) {
    throw new Error('Il nucleo deve comprendere almeno 1 componente.');
  }
  if (!Number.isInteger(figliConviventi) || figliConviventi < 0 || figliConviventi > componentiNucleo) {
    throw new Error('I figli conviventi devono essere tra 0 e il numero di componenti.');
  }
  if (!Number.isInteger(disabiliNelNucleo) || disabiliNelNucleo < 0 || disabiliNelNucleo > componentiNucleo) {
    throw new Error('Le persone con disabilità devono essere tra 0 e il numero di componenti.');
  }
  if (amounts.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new Error('Gli importi devono essere numeri pari o superiori a zero.');
  }

  // Deduzione canone (art. 4 c.4): max 7.000 € + 500 € per figlio oltre il secondo;
  // alternativa alla franchigia sulla casa di proprietà, quindi solo senza casa di proprietà.
  const deduzioneCanone = casaAbitazioneImu > 0
    ? 0
    : Math.min(canoneLocazioneAnnuo, 7000 + 500 * Math.max(0, figliConviventi - 2));
  const isr = Math.max(0, redditoDsu - deduzioneCanone);

  // Patrimonio mobiliare (art. 5 c.4-bis e c.6): titoli di Stato/postali esclusi fino a
  // 50.000 € per nucleo; franchigia 6.000 € + 2.000 € per componente oltre il primo
  // (max 10.000 €) + 1.000 € per figlio oltre il secondo.
  const titoliEsclusi = Math.min(titoliStatoPostali, 50000, patrimonioMobiliare);
  const franchigiaMobiliare =
    Math.min(10000, 6000 + (componentiNucleo - 1) * 2000) +
    1000 * Math.max(0, figliConviventi - 2);
  const patrimonioMobiliareNetto = Math.max(
    0,
    patrimonioMobiliare - titoliEsclusi - franchigiaMobiliare,
  );

  const casaNetta = Math.max(0, casaAbitazioneImu - mutuoResiduoCasa);
  const scalaBase =
    SCALA_BASE_ISEE[componentiNucleo] ?? 2.85 + 0.35 * (componentiNucleo - 5);
  const maggiorazioneDisabilita = disabiliNelNucleo * 0.5;

  const singolo = (familiare: boolean): IseeSingoloResult => {
    // Franchigia casa (art. 5 c.2; L. 199/2025 c.208 per le prestazioni familiari):
    // ordinario 52.500 € + 2.500 € per figlio oltre il secondo;
    // familiare 91.500 € (120.000 € capoluoghi metropolitani) + 2.500 € per figlio oltre il primo.
    const franchigiaCasa = familiare
      ? (capoluogoCittaMetropolitana ? 120000 : 91500) +
        2500 * Math.max(0, figliConviventi - 1)
      : 52500 + 2500 * Math.max(0, figliConviventi - 2);
    const casaRilevante = (Math.max(0, casaNetta - franchigiaCasa) * 2) / 3;
    const isp = patrimonioMobiliareNetto + casaRilevante + altriImmobiliImu;
    const valoreIse = isr + 0.2 * isp;
    const scalaEquivalenza =
      scalaBase + maggiorazioneFigli(figliConviventi, familiare) + maggiorazioneDisabilita;
    return {
      valoreIsee: Number((valoreIse / scalaEquivalenza).toFixed(2)),
      valoreIse: Number(valoreIse.toFixed(2)),
      isr: Number(isr.toFixed(2)),
      isp: Number(isp.toFixed(2)),
      scalaEquivalenza: Number(scalaEquivalenza.toFixed(2)),
      franchigiaCasa,
      casaRilevante: Number(casaRilevante.toFixed(2)),
    };
  };

  return {
    ordinario: singolo(false),
    prestazioniFamiliari: singolo(true),
    franchigiaMobiliare,
    patrimonioMobiliareNetto: Number(patrimonioMobiliareNetto.toFixed(2)),
    titoliEsclusi: Number(titoliEsclusi.toFixed(2)),
    deduzioneCanone: Number(deduzioneCanone.toFixed(2)),
    casaNetta: Number(casaNetta.toFixed(2)),
  };
}

// ==========================================
// 6. CALCOLO RATA MUTUO
// ==========================================

export interface MutuoParams {
  prezzoImmobile: number;
  anticipo: number;
  tassoAnnuoPercent: number; // es: 3.5%
  durataAnni: number;        // es: 20
}

export interface AmmortamentoItem {
  mese: number;
  quotaCapitale: number;
  quotaInteressi: number;
  capitaleResiduo: number;
}

export interface MutuoResult {
  importoFinanziato: number;
  rataMensile: number;
  totaleRimborsato: number;
  interessiTotali: number;
  pianoAmmortamentoSintesi: AmmortamentoItem[];
}

export function calcolaRataMutuo(params: MutuoParams): MutuoResult {
  const { prezzoImmobile, anticipo, tassoAnnuoPercent, durataAnni } = params;

  const importoFinanziato = Math.max(0, prezzoImmobile - anticipo);
  if (importoFinanziato <= 0) throw new Error("L'importo finanziato deve essere maggiore di zero.");
  if (tassoAnnuoPercent < 0) throw new Error('Il tasso di interesse non può essere negativo.');
  if (durataAnni <= 0) throw new Error('La durata deve essere di almeno 1 anno.');

  const n = durataAnni * 12; // numero totale rate
  const i = tassoAnnuoPercent / 100 / 12; // tasso mensile

  let rataMensile = 0;
  if (i === 0) {
    rataMensile = importoFinanziato / n;
  } else {
    rataMensile = (importoFinanziato * i) / (1 - Math.pow(1 + i, -n));
  }

  const totaleRimborsato = rataMensile * n;
  const interessiTotali = totaleRimborsato - importoFinanziato;

  // Costruzione piano ammortamento sintetico (prime 12 rate + rate annuali)
  const pianoAmmortamentoSintesi: AmmortamentoItem[] = [];
  let residuo = importoFinanziato;

  for (let m = 1; m <= n; m++) {
    const quotaInteressi = residuo * i;
    const quotaCapitale = rataMensile - quotaInteressi;
    residuo = Math.max(0, residuo - quotaCapitale);

    if (m <= 12 || m % 12 === 0 || m === n) {
      pianoAmmortamentoSintesi.push({
        mese: m,
        quotaCapitale: Number(quotaCapitale.toFixed(2)),
        quotaInteressi: Number(quotaInteressi.toFixed(2)),
        capitaleResiduo: Number(residuo.toFixed(2)),
      });
    }
  }

  return {
    importoFinanziato: Number(importoFinanziato.toFixed(2)),
    rataMensile: Number(rataMensile.toFixed(2)),
    totaleRimborsato: Number(totaleRimborsato.toFixed(2)),
    interessiTotali: Number(interessiTotali.toFixed(2)),
    pianoAmmortamentoSintesi,
  };
}

// ==========================================
// 7. CALCOLO TREDICESIMA (MENSILITÀ AGGIUNTIVA)
// ==========================================

export interface TredicesimaParams {
  // Retribuzione mensile lorda ordinaria (se nota) oppure RAL + mensilità.
  retribuzioneMensileLorda?: number;
  ral?: number;
  mensilita?: 13 | 14;
  mesiMaturati: number; // 1-12 dodicesimi maturati nell'anno
}

export interface TredicesimaResult {
  retribuzioneMensileLorda: number;
  tredicesimaLorda: number;
  contributiInps: number;
  imponibileIrpef: number;
  irpefTrattenuta: number;
  tredicesimaNetta: number;
  aliquotaMedia: number; // trattenute totali / lorda, in percentuale
  mesiMaturati: number;
}

/**
 * Stima indicativa della tredicesima netta.
 * - Lorda pro-rata: retribuzione mensile lorda × mesi maturati / 12.
 * - Contributi INPS a carico del lavoratore: ipotesi standard 9,19%.
 * - IRPEF sulle mensilità aggiuntive ex art. 23, comma 2, lett. b),
 *   DPR 600/1973: scaglioni annui ragguagliati a mese (2026: 23% fino a
 *   2.333,33 € di imponibile, 33% fino a 4.166,67 €, 43% oltre), senza
 *   detrazioni da lavoro dipendente o per familiari.
 * - Addizionali regionale/comunale non trattenute sulla tredicesima:
 *   sono determinate in sede di conguaglio.
 */
export function calcolaTredicesima(params: TredicesimaParams): TredicesimaResult {
  const { mesiMaturati } = params;
  let mensile = params.retribuzioneMensileLorda;
  if (mensile === undefined && params.ral !== undefined) {
    mensile = params.ral / (params.mensilita ?? 13);
  }
  if (mensile === undefined || !Number.isFinite(mensile) || mensile <= 0) {
    throw new Error('Inserisci una retribuzione mensile lorda o una RAL superiore a zero.');
  }
  if (!Number.isInteger(mesiMaturati) || mesiMaturati < 1 || mesiMaturati > 12) {
    throw new Error('I mesi maturati devono essere un numero intero tra 1 e 12.');
  }

  const tredicesimaLorda = (mensile * mesiMaturati) / 12;
  const contributiInps = tredicesimaLorda * 0.0919;
  const imponibileIrpef = Math.max(0, tredicesimaLorda - contributiInps);

  const soglia1 = 28000 / 12; // 2.333,33 €
  const soglia2 = 50000 / 12; // 4.166,67 €
  let irpefTrattenuta = 0;
  if (imponibileIrpef <= soglia1) {
    irpefTrattenuta = imponibileIrpef * 0.23;
  } else if (imponibileIrpef <= soglia2) {
    irpefTrattenuta = soglia1 * 0.23 + (imponibileIrpef - soglia1) * 0.33;
  } else {
    irpefTrattenuta = soglia1 * 0.23 + (soglia2 - soglia1) * 0.33 + (imponibileIrpef - soglia2) * 0.43;
  }

  const tredicesimaNetta = Math.max(0, tredicesimaLorda - contributiInps - irpefTrattenuta);

  return {
    retribuzioneMensileLorda: Number(mensile.toFixed(2)),
    tredicesimaLorda: Number(tredicesimaLorda.toFixed(2)),
    contributiInps: Number(contributiInps.toFixed(2)),
    imponibileIrpef: Number(imponibileIrpef.toFixed(2)),
    irpefTrattenuta: Number(irpefTrattenuta.toFixed(2)),
    tredicesimaNetta: Number(tredicesimaNetta.toFixed(2)),
    aliquotaMedia: Number((((contributiInps + irpefTrattenuta) / tredicesimaLorda) * 100).toFixed(2)),
    mesiMaturati,
  };
}

// ==========================================
// 8. ASSEGNO UNICO E UNIVERSALE (D.Lgs. 230/2021)
// ==========================================

export interface AssegnoUnicoParams {
  anno: 2026 | 2027;
  // ISEE per prestazioni familiari; null = senza ISEE valido (importi minimi).
  isee: number | null;
  figliSotto1Anno: number;
  figli1a3Anni: number;
  figli4a17Anni: number;
  figli18a20Anni: number;
  // Figli minorenni con disabilita', gia' conteggiati nelle fasce di eta'.
  figliDisabilitaMedia: number;
  figliDisabilitaGrave: number;
  figliDisabilitaNonAutosufficienza: number;
  entrambiGenitoriLavorano: boolean;
  madreUnder21: boolean;
}

export interface AssegnoUnicoRiga {
  voce: string;
  importo: number;
}

export interface AssegnoUnicoResult {
  anno: 2026 | 2027;
  senzaIsee: boolean;
  totaleMensile: number;
  importiFascia: {
    minorenne: number;
    figlio18a20: number;
    dalTerzoFiglio: number;
    entrambiLavorano: number;
  };
  dettaglio: AssegnoUnicoRiga[];
}

/**
 * Importi per fascia ISEE 2026 ricostruiti dalla tabella INPS
 * (circolare n. 7 del 30/01/2026, Allegato 1) applicando le rivalutazioni
 * annuali agli importi originari, con le righe di ancoraggio verificate
 * (ISEE 20.000/25.000/30.000/35.000): [minorenne, 18-20 anni, dal terzo
 * figlio, entrambi i
 * genitori lavoratori]. La prima riga vale fino a 17.468,51 euro di ISEE,
 * le successive fasce sono larghe circa 116,46 euro e l'ultima riga vale
 * oltre 46.582,71 euro o senza ISEE. Gli importi 2027 sono stimati
 * applicando l'indice provvisorio +3,2% (decreto 13/11/2026, G.U. 274)
 * e arrotondando ai 10 centesimi, in attesa della circolare INPS.
 */
const ASSEGNO_UNICO_FASCE_2026: [number, number, number, number][] = [
  [203.8,99.1,99.1,34.9], [203.2,98.7,98.7,34.8], [202.7,98.5,98.4,34.7], [202.1,98.2,98.1,34.5], [201.5,97.9,97.7,34.4],
  [201.0,97.6,97.4,34.3], [200.3,97.3,97.1,34.2], [199.8,97.1,96.7,34.0], [199.3,96.7,96.4,33.9], [198.6,96.5,96.1,33.8],
  [197.9,96.2,95.7,33.6], [197.3,95.9,95.4,33.5], [196.8,95.6,95.1,33.4], [196.1,95.3,94.8,33.2], [195.6,95.1,94.3,33.1],
  [195.1,94.8,94.0,32.9], [194.4,94.4,93.7,32.8], [193.9,94.2,93.4,32.5], [193.3,93.9,93.1,32.4], [192.8,93.7,92.7,32.3],
  [192.2,93.4,92.4,32.1], [191.5,93.1,92.1,32.0], [191.0,92.9,91.8,31.8], [190.3,92.5,91.5,31.6], [189.8,92.3,91.2,31.5],
  [189.3,92.0,90.9,31.4], [188.7,91.7,90.4,31.3], [188.1,91.5,90.1,31.1], [187.5,91.2,89.8,31.0], [187.0,91.0,89.5,30.8],
  [186.4,90.6,89.2,30.6], [185.8,90.2,88.9,30.5], [185.2,90.0,88.5,30.4], [184.5,89.7,88.2,30.2], [183.9,89.5,87.9,30.1],
  [183.4,89.2,87.6,30.0], [182.8,88.9,87.3,29.9], [182.2,88.6,87.0,29.7], [181.6,88.3,86.6,29.6], [181.1,88.1,86.3,29.5],
  [180.6,87.8,86.0,29.3], [179.9,87.5,85.7,29.2], [179.4,87.3,85.4,29.1], [178.8,87.0,85.1,29.0], [178.2,86.7,84.7,28.7],
  [177.7,86.4,84.4,28.6], [177.0,86.2,84.1,28.5], [176.4,85.9,83.8,28.3], [175.8,85.6,83.5,28.2], [175.3,85.4,83.1,28.1],
  [174.8,85.1,82.6,27.9], [174.1,84.8,82.2,27.8], [173.6,84.5,81.9,27.7], [173.0,84.2,81.6,27.6], [172.3,84.0,81.3,27.4],
  [171.7,83.7,81.0,27.3], [171.2,83.5,80.6,27.2], [170.7,83.1,80.3,27.0], [169.9,82.6,80.0,26.8], [169.4,82.4,79.7,26.7],
  [168.8,82.1,79.4,26.5], [168.2,81.9,79.1,26.4], [167.7,81.6,78.7,26.3], [167.1,81.3,78.4,26.2], [166.5,81.1,78.1,26.0],
  [165.9,80.8,77.8,25.9], [165.4,80.5,77.5,25.8], [164.9,80.2,77.2,25.6], [164.2,79.9,76.9,25.5], [163.7,79.7,76.5,25.4],
  [163.1,79.4,76.2,25.1], [162.4,79.2,75.8,25.0], [161.9,78.9,75.5,24.8], [161.3,78.5,75.2,24.7], [160.8,78.3,74.9,24.5],
  [160.1,78.0,74.5,24.4], [159.5,77.8,74.2,24.3], [159.0,77.5,73.9,24.1], [158.3,77.2,73.6,24.0], [157.8,77.0,73.3,23.9],
  [157.2,76.6,73.0,23.8], [156.7,76.4,72.6,23.6], [156.1,76.1,72.3,23.5], [155.4,75.8,72.0,23.4], [154.9,75.5,71.7,23.2],
  [154.2,75.2,71.4,23.1], [153.7,75.0,71.1,23.0], [153.2,74.6,70.7,22.7], [152.5,74.4,70.2,22.6], [152.0,74.1,69.9,22.5],
  [151.4,73.8,69.6,22.4], [150.9,73.6,69.3,22.2], [150.2,73.3,69.0,22.1], [149.7,73.1,68.5,22.0], [149.2,72.7,68.2,21.8],
  [148.4,72.4,67.9,21.7], [147.9,72.2,67.6,21.6], [147.3,71.9,67.3,21.4], [146.7,71.7,67.0,21.3], [146.1,71.4,66.6,21.2],
  [145.5,71.1,66.3,21.1], [145.0,70.8,66.0,20.8], [144.3,70.5,65.7,20.7], [143.8,70.2,65.4,20.6], [143.3,69.9,65.1,20.4],
  [142.6,69.6,64.7,20.3], [142.1,69.4,64.4,20.2], [141.5,69.1,64.1,20.0], [140.9,68.9,63.8,19.9], [140.3,68.4,63.5,19.8],
  [139.7,68.1,63.2,19.7], [139.2,67.9,62.8,19.5], [138.5,67.6,62.5,19.4], [138.0,67.4,62.2,19.3], [137.5,67.1,61.9,19.0],
  [136.9,66.7,61.5,18.8], [136.3,66.5,61.2,18.7], [135.7,66.2,60.9,18.6], [135.2,66.0,60.5,18.4], [134.6,65.7,60.2,18.3],
  [133.8,65.5,59.9,18.2], [133.3,65.2,59.6,17.9], [132.7,64.9,59.3,17.8], [132.1,64.6,59.0,17.7], [131.6,64.3,58.6,17.5],
  [131.0,64.1,58.3,17.4], [130.4,63.8,57.9,17.3], [129.8,63.5,57.6,17.2], [129.3,63.3,57.2,17.0], [128.8,63.0,56.9,16.8],
  [128.1,62.7,56.5,16.7], [127.6,62.4,56.2,16.5], [127.0,62.1,55.9,16.4], [126.3,61.9,55.6,16.3], [125.7,61.5,55.3,16.1],
  [125.2,61.3,55.0,16.0], [124.6,61.0,54.6,15.9], [124.0,60.6,54.2,15.8], [123.5,60.4,53.9,15.6], [122.9,60.1,53.6,15.5],
  [122.3,59.9,53.3,15.4], [121.8,59.6,53.0,15.2], [121.1,59.3,52.6,15.1], [120.5,59.1,52.3,15.0], [119.9,58.7,52.0,14.8],
  [119.3,58.5,51.7,14.6], [118.8,58.2,51.4,14.5], [118.1,57.9,51.1,14.4], [117.6,57.7,50.7,14.2], [117.0,57.3,50.4,14.1],
  [116.4,57.1,50.1,14.0], [115.9,56.9,49.8,13.9], [115.3,56.5,49.5,13.7], [114.8,56.2,49.2,13.6], [114.1,55.9,48.8,13.5],
  [113.6,55.7,48.5,13.3], [113.1,55.4,48.2,13.2], [112.4,55.2,47.9,13.1], [111.8,54.8,47.6,12.8], [111.2,54.5,47.3,12.7],
  [110.6,54.2,46.8,12.6], [110.1,53.9,46.5,12.4], [109.5,53.7,46.2,12.3], [109.0,53.4,45.8,12.2], [108.2,53.1,45.5,12.1],
  [107.7,52.9,45.2,11.9], [107.2,52.5,44.8,11.8], [106.5,52.3,44.4,11.7], [106.0,52.0,44.1,11.5], [105.4,51.7,43.8,11.4],
  [104.8,51.5,43.5,11.3], [104.1,51.2,43.2,11.1], [103.6,51.0,42.8,10.8], [103.1,50.6,42.5,10.7], [102.4,50.3,42.2,10.6],
  [101.9,50.1,41.9,10.4], [101.3,49.8,41.6,10.3], [100.7,49.6,41.3,10.2], [100.2,49.3,41.0,10.0], [99.6,49.0,40.6,9.9],
  [99.1,48.7,40.3,9.8], [98.4,48.4,40.0,9.7], [97.9,48.2,39.6,9.5], [97.3,47.9,39.3,9.4], [96.6,47.6,39.0,9.3],
  [96.1,47.4,38.6,9.1], [95.4,47.0,38.3,8.9], [94.9,46.7,38.0,8.8], [94.3,46.4,37.7,8.6], [93.7,46.2,37.4,8.5],
  [93.2,45.9,37.1,8.4], [92.5,45.6,36.7,8.3], [92.0,45.4,36.4,8.1], [91.5,45.1,36.1,8.0], [90.9,44.8,35.8,7.9],
  [90.2,44.4,35.5,7.7], [89.6,44.1,35.2,7.6], [89.1,43.9,34.8,7.5], [88.5,43.6,34.5,7.3], [87.9,43.4,34.2,7.2],
  [87.4,43.1,33.8,7.1], [86.7,42.7,33.5,6.9], [86.2,42.5,33.2,6.7], [85.7,42.2,32.8,6.6], [85.1,42.0,32.4,6.5],
  [84.5,41.7,32.1,6.2], [83.9,41.4,31.7,6.1], [83.4,41.2,31.4,6.0], [82.6,40.8,31.1,5.8], [82.0,40.6,30.7,5.7],
  [81.5,40.3,30.4,5.6], [80.9,40.0,30.1,5.5], [80.3,39.7,29.8,5.3], [79.7,39.4,29.5,5.2], [79.2,39.2,29.2,5.1],
  [78.6,38.8,28.8,4.8], [78.0,38.5,28.5,4.7], [77.5,38.3,28.2,4.6], [76.9,38.0,27.9,4.5], [76.3,37.8,27.6,4.3],
  [75.7,37.5,27.3,4.2], [75.1,37.2,27.0,4.1], [74.5,37.0,26.6,3.9], [73.9,36.6,26.3,3.8], [73.4,36.4,26.0,3.7],
  [72.9,36.1,25.7,3.4], [72.2,35.9,25.4,3.3], [71.7,35.6,25.0,3.2], [71.1,35.3,24.6,3.1], [70.5,35.1,24.3,2.8],
  [69.9,34.7,24.0,2.7], [69.3,34.5,23.7,2.6], [68.6,34.2,23.4,2.4], [68.0,33.9,23.1,2.3], [67.5,33.7,22.7,2.2],
  [67.0,33.4,22.4,2.0], [66.3,33.2,22.1,1.9], [65.8,32.8,21.7,1.8], [65.2,32.4,21.4,1.7], [64.6,32.2,21.1,1.5],
  [64.1,31.8,20.7,1.4], [63.5,31.6,20.4,1.3], [63.0,31.3,20.1,1.1], [62.3,31.0,19.8,0.9], [61.8,30.7,19.5,0.8],
  [61.2,30.4,19.1,0.6], [60.5,30.2,18.7,0.5], [60.0,29.9,18.4,0.4], [59.4,29.6,18.0,0.3], [58.8,29.4,17.7,0.1],
  [58.3,29.1,17.4,0.0], [58.3,29.1,17.4,0.0],
];

const ASSEGNO_UNICO_SOGLIE = {
  2026: { piena: 17468.51, minima: 46582.71 },
  2027: { piena: 18027.5, minima: 48073.36 },
} as const;

function arrotonda10Cent(n: number): number {
  return Math.round(n * 10) / 10;
}

function importiFasciaAssegnoUnico(anno: 2026 | 2027, isee: number | null) {
  const soglie = ASSEGNO_UNICO_SOGLIE[anno];
  let indice: number;
  if (isee === null || isee >= soglie.minima) {
    indice = ASSEGNO_UNICO_FASCE_2026.length - 1;
  } else if (isee <= soglie.piena) {
    indice = 0;
  } else {
    const larghezza = (soglie.minima - soglie.piena) / 250;
    indice = Math.min(250, Math.ceil((isee - soglie.piena) / larghezza));
  }
  const [minorenne, figlio18a20, dalTerzoFiglio, entrambiLavorano] =
    ASSEGNO_UNICO_FASCE_2026[indice];
  if (anno === 2026) return { minorenne, figlio18a20, dalTerzoFiglio, entrambiLavorano };
  const stima = (n: number) => arrotonda10Cent(n * 1.032);
  return {
    minorenne: stima(minorenne),
    figlio18a20: stima(figlio18a20),
    dalTerzoFiglio: stima(dalTerzoFiglio),
    entrambiLavorano: stima(entrambiLavorano),
  };
}

/**
 * Stima indicativa dell'assegno unico mensile.
 * - Importi base e maggiorazioni di fascia dalla tabella INPS 2026;
 *   2027 stimato con indice provvisorio +3,2% (valori dichiarati stime).
 * - Maggiorazioni: +50% sotto 1 anno (qualsiasi ISEE), +50% da 1 a 3 anni
 *   con almeno 3 figli e ISEE entro la soglia massima, dal terzo figlio in
 *   poi, 150 euro fissi con 4 o piu' figli, madre under 21, entrambi i
 *   genitori lavoratori (per minorenne), disabilita' minorenni a importo
 *   fisso per grado.
 * - Non modella requisiti 18-20 anni, ripartizione tra genitori separati,
 *   decorrenze e disabilita' dei figli maggiorenni.
 */
export function calcolaAssegnoUnico(params: AssegnoUnicoParams): AssegnoUnicoResult {
  const conteggi = [
    params.figliSotto1Anno,
    params.figli1a3Anni,
    params.figli4a17Anni,
    params.figli18a20Anni,
    params.figliDisabilitaMedia,
    params.figliDisabilitaGrave,
    params.figliDisabilitaNonAutosufficienza,
  ];
  if (conteggi.some((n) => !Number.isInteger(n) || n < 0 || n > 10)) {
    throw new Error('I numeri di figli devono essere interi tra 0 e 10.');
  }
  const minorenni = params.figliSotto1Anno + params.figli1a3Anni + params.figli4a17Anni;
  const totaleFigli = minorenni + params.figli18a20Anni;
  if (totaleFigli < 1) {
    throw new Error('Inserisci almeno un figlio nelle fasce di eta’.');
  }
  const disabili =
    params.figliDisabilitaMedia +
    params.figliDisabilitaGrave +
    params.figliDisabilitaNonAutosufficienza;
  if (disabili > minorenni) {
    throw new Error('I figli con disabilita’ indicati non possono superare i figli minorenni.');
  }
  if (params.isee !== null && (!Number.isFinite(params.isee) || params.isee < 0)) {
    throw new Error('Inserisci un ISEE valido oppure attiva “Senza ISEE”.');
  }

  const fascia = importiFasciaAssegnoUnico(params.anno, params.isee);
  const dettaglio: AssegnoUnicoRiga[] = [];
  const aggiungi = (voce: string, importo: number) => {
    if (importo > 0) dettaglio.push({ voce, importo: Number(importo.toFixed(2)) });
  };

  aggiungi(
    `Importo base figli minorenni (${minorenni} × ${fascia.minorenne.toFixed(2)} €)`,
    minorenni * fascia.minorenne,
  );
  aggiungi(
    `Importo base figli 18-20 anni (${params.figli18a20Anni} × ${fascia.figlio18a20.toFixed(2)} €)`,
    params.figli18a20Anni * fascia.figlio18a20,
  );
  aggiungi(
    `Maggiorazione +50% figli sotto 1 anno (${params.figliSotto1Anno})`,
    params.figliSotto1Anno * fascia.minorenne * 0.5,
  );
  const sogliaMassima = ASSEGNO_UNICO_SOGLIE[params.anno].minima;
  if (totaleFigli >= 3 && params.isee !== null && params.isee <= sogliaMassima) {
    aggiungi(
      `Maggiorazione +50% figli 1-3 anni, nucleo con 3 o piu' figli (${params.figli1a3Anni})`,
      params.figli1a3Anni * fascia.minorenne * 0.5,
    );
  }
  aggiungi(
    `Maggiorazione dal terzo figlio in poi (${Math.max(0, totaleFigli - 2)} × ${fascia.dalTerzoFiglio.toFixed(2)} €)`,
    Math.max(0, totaleFigli - 2) * fascia.dalTerzoFiglio,
  );
  if (totaleFigli >= 4) aggiungi('Maggiorazione nuclei con quattro o piu’ figli', 150);
  if (params.entrambiGenitoriLavorano) {
    aggiungi(
      `Maggiorazione entrambi i genitori lavoratori (${minorenni} minorenni)`,
      minorenni * fascia.entrambiLavorano,
    );
  }
  const fisso = (valore2026: number) =>
    params.anno === 2026 ? valore2026 : arrotonda10Cent(valore2026 * 1.032);
  if (params.madreUnder21) {
    aggiungi(
      `Maggiorazione madre under 21 (${minorenni} minorenni)`,
      minorenni * fisso(23.3),
    );
  }
  aggiungi('Maggiorazione disabilita’ media', params.figliDisabilitaMedia * fisso(99.1));
  aggiungi('Maggiorazione disabilita’ grave', params.figliDisabilitaGrave * fisso(110.6));
  aggiungi(
    'Maggiorazione disabilita’ non autosufficienza',
    params.figliDisabilitaNonAutosufficienza * fisso(122.3),
  );

  const totaleMensile = dettaglio.reduce((somma, riga) => somma + riga.importo, 0);
  return {
    anno: params.anno,
    senzaIsee: params.isee === null,
    totaleMensile: Number(totaleMensile.toFixed(2)),
    importiFascia: fascia,
    dettaglio,
  };
}
