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
