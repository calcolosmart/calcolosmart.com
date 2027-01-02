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
  /** Alimentazione: l'esenzione 2027 richiede benzina o gasolio, anche in combinazione. */
  alimentazione?: 'benzina-gasolio' | 'elettrica' | 'altro';
  /** L'esenzione spetta solo a persone fisiche (L. 242/2026, art. 1, comma 5). */
  personaFisica?: boolean;
  /** true se e' l'unico veicolo agevolabile o il meno potente tra quelli agevolabili. */
  veicoloEsenteDesignato?: boolean;
  /** Veicolo regolarmente assicurato (comma 5). */
  assicurato?: boolean;
  /** Anno del termine ordinario di pagamento: esenzione da scadenze 2027, superbollo 200 kW solo 2027. */
  annoScadenza?: number;
}

export interface BolloAutoResult {
  bolloBase: number;
  /** Bollo ordinario stimato prima dell'eventuale esenzione 2027. */
  bolloOrdinarioStimato: number;
  superbollo: number;
  sogliaSuperbollo: number;
  totaleDovuto: number;
  tariffaKwBase: number;
  tariffaKwEccedenti: number;
  esenteBollo: boolean;
  motivoEsenzione: string;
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
  const { kw, classeAmbientale, regione, anniVeicolo = 1, alimentazione = 'benzina-gasolio', personaFisica = true, veicoloEsenteDesignato = true, assicurato = true, annoScadenza = 2027 } = params;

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

  // Esenzione strutturale dal 2027 (L. 242/2026, art. 1, commi 5-13):
  // un solo veicolo assicurato per persona fisica; autovettura benzina o
  // gasolio, anche in combinazione con altra propulsione, fino a 80 kW,
  // la meno potente se piu' di una. Scadenze ordinarie dal 1/1/2027.
  // Regioni a statuto speciale e province autonome: previo accordo (comma 11).
  const esenteBollo =
    annoScadenza >= 2027 && personaFisica && assicurato && veicoloEsenteDesignato &&
    alimentazione === 'benzina-gasolio' && kw <= 80;
  const motivoEsenzione = esenteBollo
    ? 'Esente dal 2027: persona fisica, veicolo assicurato a benzina o gasolio (anche ibrido) fino a 80 kW, unico o meno potente tra gli agevolabili (L. 242/2026, art. 1, commi 5-13). Nelle Regioni a statuto speciale e nelle province autonome di Trento e Bolzano serve l’accordo con lo Stato (comma 11).'
    : '';

  // Superbollo: 20 €/kW oltre soglia, ridotto per età. Soglia ordinaria
  // 185 kW; per le scadenze ordinarie del solo 2027 sale a 200 kW
  // (L. 242/2026, art. 1, comma 147, in via sperimentale).
  const sogliaSuperbollo = annoScadenza === 2027 ? 200 : 185;
  let superbollo = 0;
  if (kw > sogliaSuperbollo) {
    const kwEccedenti = kw - sogliaSuperbollo;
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

  const bolloOrdinarioStimato = bolloBase;
  const bolloDovuto = esenteBollo ? 0 : bolloBase;
  const totaleDovuto = bolloDovuto + superbollo;

  return {
    bolloBase: Number(bolloDovuto.toFixed(2)),
    bolloOrdinarioStimato: Number(bolloOrdinarioStimato.toFixed(2)),
    superbollo: Number(superbollo.toFixed(2)),
    sogliaSuperbollo,
    totaleDovuto: Number(totaleDovuto.toFixed(2)),
    tariffaKwBase: tariffaBase,
    tariffaKwEccedenti: tariffaOltre100,
    esenteBollo,
    motivoEsenzione,
    dettaglioCalcolo: esenteBollo
      ? `Bollo dovuto 0,00€ per esenzione 2027 (ordinario stimato ${bolloOrdinarioStimato.toFixed(2)}€).`
      : `Bollo ordinario per ${kw} kW: ${bolloBase.toFixed(2)}€${
          superbollo > 0 ? ` + Superbollo (${kw - sogliaSuperbollo} kW oltre ${sogliaSuperbollo} kW): ${superbollo.toFixed(2)}€` : ''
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

  // Scaglioni IRPEF 2027 (L. 242/2026, art. 1, comma 29, solo per il 2027):
  // 23% fino a 28.000 €, 33% oltre 28.000 e fino a 55.000 €, 43% oltre.
  // Nel 2026 il secondo scaglione finiva a 50.000 €; risparmio max 500 €.
  let irpefLorda = 0;
  if (imponibileIrpef <= 28000) {
    irpefLorda = imponibileIrpef * 0.23;
  } else if (imponibileIrpef <= 55000) {
    irpefLorda = 28000 * 0.23 + (imponibileIrpef - 28000) * 0.33;
  } else {
    irpefLorda = 28000 * 0.23 + 27000 * 0.33 + (imponibileIrpef - 55000) * 0.43;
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
 *   DPR 600/1973: scaglioni annui ragguagliati a mese (2027: 23% fino a
 *   2.333,33 € di imponibile, 33% fino a 4.583,33 €, 43% oltre; L. 242/2026
 *   art. 1, comma 29), senza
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
  const soglia2 = 55000 / 12; // 4.583,33 € (2027)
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
 * Importi per fascia ISEE 2026 dalla tabella INPS (circolare n. 7 del
 * 30/01/2026, Allegato 1), 252 righe: [minorenne, 18-20 anni, dal terzo
 * figlio, entrambi i
 * genitori lavoratori]. La prima riga vale fino a 17.468,51 euro di ISEE,
 * le successive fasce sono larghe circa 116,46 euro e l'ultima riga vale
 * oltre 46.582,71 euro o senza ISEE. Gli importi 2027 sono stimati
 * applicando l'indice provvisorio +3,2% (decreto 13/11/2026, G.U. 274)
 * e arrotondando ai 10 centesimi, in attesa della circolare INPS.
 */
const ASSEGNO_UNICO_FASCE_2026: [number, number, number, number][] = [
  [203.8,99.1,99.1,34.9], [203.2,98.9,98.7,34.8], [202.7,98.4,98.3,34.7], [202.1,98.2,98.1,34.5], [201.5,97.9,97.7,34.4],
  [201.0,97.6,97.4,34.3], [200.3,97.4,97.0,34.2], [199.8,97.0,96.6,34.1], [199.3,96.7,96.4,33.8], [198.6,96.4,96.1,33.7],
  [197.9,96.2,95.7,33.6], [197.3,96.0,95.3,33.5], [196.8,95.6,95.0,33.4], [196.1,95.3,94.8,33.2], [195.6,95.0,94.4,33.1],
  [195.1,94.8,94.0,32.9], [194.4,94.5,93.7,32.8], [193.9,94.2,93.4,32.7], [193.3,93.9,93.2,32.4], [192.8,93.6,92.9,32.2],
  [192.2,93.4,92.4,32.1], [191.5,93.2,92.1,32.0], [191.0,92.9,91.8,31.8], [190.3,92.5,91.6,31.6], [189.8,92.2,91.2,31.5],
  [189.3,92.0,90.9,31.4], [188.7,91.8,90.4,31.3], [188.1,91.5,90.1,31.2], [187.5,91.2,89.9,31.0], [187.0,90.9,89.5,30.7],
  [186.4,90.6,89.2,30.6], [185.8,90.3,88.9,30.5], [185.2,90.0,88.5,30.4], [184.5,89.7,88.2,30.2], [183.9,89.4,87.9,30.1],
  [183.4,89.2,87.6,30.0], [182.8,89.0,87.3,29.9], [182.2,88.6,86.9,29.8], [181.6,88.3,86.6,29.6], [181.1,88.0,86.3,29.4],
  [180.6,87.8,86.0,29.3], [179.9,87.6,85.7,29.2], [179.4,87.3,85.3,29.1], [178.8,87.1,85.1,28.8], [178.2,86.6,84.7,28.7],
  [177.7,86.4,84.4,28.6], [177.0,86.2,84.0,28.5], [176.4,85.9,83.7,28.4], [175.8,85.7,83.5,28.2], [175.3,85.3,83.1,28.1],
  [174.8,85.1,82.6,27.9], [174.1,84.8,82.2,27.8], [173.6,84.5,81.9,27.7], [173.0,84.3,81.7,27.5], [172.3,83.9,81.4,27.4],
  [171.7,83.7,81.0,27.3], [171.2,83.5,80.6,27.2], [170.7,83.1,80.3,27.1], [169.9,82.8,80.1,26.8], [169.4,82.3,79.7,26.7],
  [168.8,82.1,79.4,26.5], [168.2,81.9,79.1,26.4], [167.7,81.6,78.7,26.3], [167.1,81.4,78.5,26.1], [166.5,81.0,78.1,26.0],
  [165.9,80.8,77.8,25.9], [165.4,80.5,77.5,25.8], [164.9,80.2,77.2,25.7], [164.2,80.0,76.9,25.5], [163.7,79.6,76.5,25.4],
  [163.1,79.4,76.2,25.1], [162.4,79.2,75.8,25.0], [161.9,78.9,75.4,24.8], [161.3,78.6,75.2,24.6], [160.8,78.2,74.9,24.5],
  [160.1,78.0,74.5,24.4], [159.5,77.8,74.2,24.3], [159.0,77.5,73.8,24.2], [158.3,77.3,73.6,24.0], [157.8,76.9,73.3,23.9],
  [157.2,76.6,73.0,23.8], [156.7,76.4,72.5,23.6], [156.1,76.1,72.2,23.5], [155.4,75.8,72.0,23.3], [154.9,75.4,71.7,23.2],
  [154.2,75.2,71.4,23.1], [153.7,75.0,71.0,23.0], [153.2,74.6,70.6,22.8], [152.5,74.4,70.4,22.6], [152.0,74.1,70.0,22.5],
  [151.4,73.8,69.6,22.4], [150.9,73.6,69.3,22.2], [150.2,73.3,69.0,22.1], [149.7,73.1,68.6,21.9], [149.2,72.7,68.3,21.8],
  [148.4,72.4,67.9,21.7], [147.9,72.2,67.6,21.6], [147.3,71.9,67.3,21.5], [146.7,71.7,67.1,21.3], [146.1,71.4,66.6,21.2],
  [145.5,71.1,66.3,21.1], [145.0,70.8,66.0,20.8], [144.3,70.5,65.7,20.7], [143.8,70.2,65.5,20.5], [143.3,69.9,65.1,20.4],
  [142.6,69.6,64.7,20.3], [142.1,69.4,64.4,20.2], [141.5,69.1,64.1,20.1], [140.9,68.9,63.8,19.9], [140.3,68.4,63.5,19.8],
  [139.7,68.1,63.2,19.7], [139.2,67.9,62.8,19.6], [138.5,67.6,62.4,19.4], [138.0,67.4,62.2,19.1], [137.5,67.1,61.9,19.0],
  [136.9,66.7,61.5,18.8], [136.3,66.5,61.2,18.7], [135.7,66.2,60.7,18.6], [135.2,66.0,60.5,18.4], [134.6,65.7,60.2,18.3],
  [133.8,65.5,59.9,18.2], [133.3,65.2,59.5,18.0], [132.7,64.9,59.2,17.8], [132.1,64.6,59.0,17.6], [131.6,64.3,58.6,17.5],
  [131.0,64.1,58.3,17.4], [130.4,63.8,57.9,17.3], [129.8,63.5,57.6,17.2], [129.3,63.3,57.3,17.0], [128.8,63.0,57.0,16.8],
  [128.1,62.7,56.5,16.7], [127.6,62.4,56.2,16.6], [127.0,62.1,55.9,16.5], [126.3,61.9,55.7,16.2], [125.7,61.5,55.3,16.1],
  [125.2,61.3,55.0,16.0], [124.6,61.0,54.6,15.9], [124.0,60.6,54.2,15.8], [123.5,60.4,54.0,15.6], [122.9,60.1,53.6,15.5],
  [122.3,59.9,53.3,15.4], [121.8,59.6,53.0,15.3], [121.1,59.3,52.6,15.2], [120.5,59.1,52.3,14.8], [119.9,58.7,52.0,14.7],
  [119.3,58.5,51.7,14.6], [118.8,58.3,51.4,14.5], [118.1,57.9,51.0,14.4], [117.6,57.7,50.7,14.2], [117.0,57.3,50.4,14.1],
  [116.4,57.1,50.1,14], [115.9,56.9,49.8,13.9], [115.3,56.4,49.4,13.8], [114.8,56.2,49.2,13.5], [114.1,55.9,48.8,13.4],
  [113.6,55.7,48.5,13.3], [113.1,55.5,48.1,13.2], [112.4,55.1,47.8,13.1], [111.8,54.8,47.6,12.8], [111.2,54.5,47.3,12.7],
  [110.6,54.2,46.8,12.6], [110.1,54,46.4,12.5], [109.5,53.6,46.1,12.4], [109,53.4,45.9,12.1], [108.2,53.1,45.6,12],
  [107.7,52.9,45.2,11.9], [107.2,52.6,44.8,11.8], [106.5,52.2,44.4,11.7], [106,52,44.2,11.5], [105.4,51.7,43.9,11.4],
  [104.8,51.5,43.5,11.3], [104.1,51.3,43.2,11.2], [103.6,50.8,42.8,11.1], [103.1,50.6,42.6,10.6], [102.4,50.3,42.2,10.5],
  [101.9,50.1,41.9,10.4], [101.3,49.9,41.6,10.3], [100.7,49.5,41.3,10.2], [100.2,49.3,41.1,10], [99.6,49,40.6,9.9],
  [99.1,48.7,40.3,9.8], [98.4,48.5,40,9.7], [97.9,48.1,39.6,9.6], [97.3,47.9,39.3,9.3], [96.6,47.6,39,9.2],
  [96.1,47.4,38.6,9.1], [95.4,47.2,38.3,8.9], [94.9,46.6,37.9,8.8], [94.3,46.4,37.7,8.6], [93.7,46.1,37.4,8.5],
  [93.2,45.9,37.1,8.4], [92.5,45.7,36.7,8.3], [92,45.4,36.3,8.2], [91.5,45.1,36.1,8], [90.9,44.6,35.8,7.8],
  [90.2,44.4,35.5,7.7], [89.6,44.2,35.1,7.6], [89.1,43.9,34.7,7.5], [88.5,43.6,34.5,7.3], [87.9,43.3,34.2,7.2],
  [87.4,43.1,33.8,7.1], [86.7,42.8,33.5,6.9], [86.2,42.5,33.2,6.8], [85.7,42.2,32.9,6.6], [85.1,41.9,32.5,6.3],
  [84.5,41.7,32.1,6.2], [83.9,41.5,31.7,6.1], [83.4,41.2,31.4,6], [82.6,40.8,31.2,5.8], [82,40.5,30.7,5.7],
  [81.5,40.3,30.4,5.6], [80.9,40.1,30.1,5.5], [80.3,39.7,29.8,5.4], [79.7,39.4,29.6,5.2], [79.2,39.1,29.2,4.9],
  [78.6,38.8,28.8,4.8], [78,38.6,28.5,4.7], [77.5,38.3,28.2,4.6], [76.9,38,27.9,4.4], [76.3,37.7,27.6,4.3],
  [75.7,37.5,27.3,4.2], [75.1,37.3,27,4.1], [74.5,37,26.5,4], [73.9,36.7,26.3,3.8], [73.4,36.3,26,3.7],
  [72.9,36.1,25.7,3.4], [72.2,35.9,25.4,3.3], [71.7,35.6,24.8,3.2], [71.1,35.4,24.6,3], [70.5,34.9,24.3,2.8],
  [69.9,34.7,24,2.7], [69.3,34.5,23.6,2.6], [68.6,34.2,23.3,2.5], [68,34,23.1,2.3], [67.5,33.6,22.7,2.2],
  [67,33.4,22.4,2], [66.3,33.2,22,1.9], [65.8,32.8,21.7,1.8], [65.2,32.5,21.5,1.6], [64.6,32.1,21.2,1.5],
  [64.1,31.8,20.7,1.4], [63.5,31.6,20.4,1.3], [63,31.3,20.1,1.2], [62.3,31.1,19.9,0.9], [61.8,30.6,19.6,0.8],
  [61.2,30.4,19.1,0.6], [60.5,30.2,18.7,0.5], [60,29.9,18.4,0.4], [59.4,29.7,18.2,0.2], [58.8,29.3,17.7,0.1],
  [58.3,29.1,17.4,0], [58.3,29.1,17.4,0],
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

// ==========================================
// 9. BONUS ASILO NIDO (L. 232/2016, art. 1, comma 355)
// ==========================================

export interface BonusAsiloNidoParams {
  anno: 2026 | 2027;
  /** true: nato dal 1° gennaio 2024; false: nato prima del 2024 (solo 2026). */
  natoDal2024: boolean;
  /** ISEE prestazioni familiari (minorenni) neutralizzato; null = assente/difforme. */
  iseeNeutralizzato: number | null;
  rettaMensile: number;
  mesiRichiesti: number;
}

export interface BonusAsiloNidoResult {
  anno: 2026 | 2027;
  senzaIsee: boolean;
  fascia: string;
  tettoAnnuo: number;
  rataMensileMassima: number;
  rataConguaglio: number;
  rimborsoMensile: number;
  mesiApplicati: number;
  mesiLimitatiA11: boolean;
  totaleRimborso: number;
  costoResiduoMensile: number;
  costoResiduoTotale: number;
  dettaglio: { voce: string; importo: number }[];
}

/**
 * ISEE neutralizzato degli importi di Assegno unico percepiti:
 * ISEE prestazioni familiari − (Assegno unico ÷ parametro scala di
 * equivalenza). Esempio INPS: 41.000 − (3.100 ÷ 3,10) = 40.000 euro.
 */
export function calcolaIseeNeutralizzato(
  iseePrestazioniFamiliari: number,
  assegnoUnicoPercepito: number,
  parametroScalaEquivalenza: number,
): number {
  if (!Number.isFinite(iseePrestazioniFamiliari) || iseePrestazioniFamiliari < 0) {
    throw new Error('L’ISEE per prestazioni familiari non può essere negativo.');
  }
  if (!Number.isFinite(assegnoUnicoPercepito) || assegnoUnicoPercepito < 0) {
    throw new Error('L’Assegno unico percepito non può essere negativo.');
  }
  if (!Number.isFinite(parametroScalaEquivalenza) || parametroScalaEquivalenza <= 0) {
    throw new Error('Il parametro della scala di equivalenza deve essere maggiore di zero.');
  }
  const neutralizzato =
    iseePrestazioniFamiliari - assegnoUnicoPercepito / parametroScalaEquivalenza;
  return Number(Math.max(0, neutralizzato).toFixed(2));
}

/**
 * Importi INPS (scheda servizio e circolare n. 29 del 27/03/2026):
 * nati dal 2024: 3.600 euro/anno (10 rate da 327,27 + 1 da 327,30) con
 * ISEE minorenni neutralizzato fino a 40.000 euro, altrimenti 1.500
 * (10 × 136,37 + 136,30). Nati prima del 2024: 3.000 (10 × 272,73 +
 * 272,70) fino a 25.000,99, 2.500 (10 × 227,27 + 227,30) da 25.001 a
 * 40.000, 1.500 oltre o senza ISEE. Massimo 11 mensilità, mai oltre la
 * retta documentata. Per il 2027 gli importi sono quelli della
 * normativa vigente; le istruzioni INPS 2027 non sono ancora pubblicate
 * e le fasce pre-2024 non si applicano (bambini di 3 anni nel 2026).
 */
export function calcolaBonusAsiloNido(params: BonusAsiloNidoParams): BonusAsiloNidoResult {
  if (params.iseeNeutralizzato !== null && params.iseeNeutralizzato < 0) {
    throw new Error('L’ISEE neutralizzato non può essere negativo.');
  }
  if (!Number.isFinite(params.rettaMensile) || params.rettaMensile <= 0) {
    throw new Error('Inserisci una retta mensile maggiore di zero.');
  }
  if (!Number.isInteger(params.mesiRichiesti) || params.mesiRichiesti < 1) {
    throw new Error('I mesi richiesti devono essere un numero intero da 1 a 11.');
  }
  if (params.anno === 2027 && !params.natoDal2024) {
    throw new Error(
      'Nel 2027 le fasce per i nati prima del 2024 non si applicano: quei bambini compiono 3 anni nel 2026 e il contributo termina ad agosto 2026.',
    );
  }

  const isee = params.iseeNeutralizzato;
  let fascia: string;
  let tettoAnnuo: number;
  let rataMensileMassima: number;
  let rataConguaglio: number;

  if (params.natoDal2024) {
    if (isee !== null && isee <= 40000) {
      fascia = 'Nato dal 1° gennaio 2024, ISEE neutralizzato fino a 40.000 €';
      tettoAnnuo = 3600;
      rataMensileMassima = 327.27;
      rataConguaglio = 327.3;
    } else {
      fascia = 'Nato dal 1° gennaio 2024, ISEE oltre 40.000 €, assente o difforme';
      tettoAnnuo = 1500;
      rataMensileMassima = 136.37;
      rataConguaglio = 136.3;
    }
  } else if (isee !== null && isee <= 25000.99) {
    fascia = 'Nato prima del 2024, ISEE neutralizzato fino a 25.000,99 €';
    tettoAnnuo = 3000;
    rataMensileMassima = 272.73;
    rataConguaglio = 272.7;
  } else if (isee !== null && isee <= 40000) {
    fascia = 'Nato prima del 2024, ISEE neutralizzato da 25.001 a 40.000 €';
    tettoAnnuo = 2500;
    rataMensileMassima = 227.27;
    rataConguaglio = 227.3;
  } else {
    fascia = 'Nato prima del 2024, ISEE oltre 40.000 €, assente o difforme';
    tettoAnnuo = 1500;
    rataMensileMassima = 136.37;
    rataConguaglio = 136.3;
  }

  const mesiApplicati = Math.min(11, params.mesiRichiesti);
  const rimborsoMensile = Math.min(params.rettaMensile, rataMensileMassima);
  const mesiOrdinari = Math.min(mesiApplicati, 10);
  const rimborsoOrdinario = mesiOrdinari * rimborsoMensile;
  const rimborsoConguaglio =
    mesiApplicati === 11 ? Math.min(params.rettaMensile, rataConguaglio) : 0;
  const totaleRimborso = Number((rimborsoOrdinario + rimborsoConguaglio).toFixed(2));
  const costoResiduoMensile = Number((params.rettaMensile - rimborsoMensile).toFixed(2));
  const costoResiduoTotale = Number(
    (params.rettaMensile * mesiApplicati - totaleRimborso).toFixed(2),
  );

  const dettaglio = [
    { voce: `Tetto annuo della fascia (${fascia})`, importo: tettoAnnuo },
    {
      voce: `Rimborso mensile: minore tra retta e rata massima di ${rataMensileMassima.toFixed(2)} €`,
      importo: Number(rimborsoMensile.toFixed(2)),
    },
    {
      voce: `Mensilità ordinarie (${mesiOrdinari} × ${rimborsoMensile.toFixed(2)} €)`,
      importo: Number(rimborsoOrdinario.toFixed(2)),
    },
  ];
  if (mesiApplicati === 11) {
    dettaglio.push({
      voce: `Undicesima mensilità di conguaglio (rata massima ${rataConguaglio.toFixed(2)} €)`,
      importo: Number(rimborsoConguaglio.toFixed(2)),
    });
  }
  dettaglio.push(
    { voce: `Totale rimborso per ${mesiApplicati} mensilità`, importo: totaleRimborso },
    { voce: 'Costo residuo a carico della famiglia, totale', importo: costoResiduoTotale },
  );

  return {
    anno: params.anno,
    senzaIsee: isee === null,
    fascia,
    tettoAnnuo,
    rataMensileMassima,
    rataConguaglio,
    rimborsoMensile: Number(rimborsoMensile.toFixed(2)),
    mesiApplicati,
    mesiLimitatiA11: params.mesiRichiesti > 11,
    totaleRimborso,
    costoResiduoMensile,
    costoResiduoTotale,
    dettaglio,
  };
}

// ==========================================
// 10. BONUS NUOVI NATI (L. 207/2024, art. 1, commi 206-208)
// ==========================================

export interface BonusNuoviNatiParams {
  /** Data di nascita o di ingresso in famiglia, formato YYYY-MM-DD. */
  dataEvento: string;
  /** ISEE prestazioni familiari neutralizzato; null = assente/DSU non presentata. */
  iseeNeutralizzato: number | null;
  /** Figli per lo stesso evento (gemelli = 2 domande). */
  numeroFigli: number;
  /** Data di riferimento per i giorni rimanenti, YYYY-MM-DD (default: oggi). */
  oggi?: string;
}

export interface BonusNuoviNatiResult {
  spettante: boolean;
  motivo: string;
  importoPerFiglio: number;
  numeroFigli: number;
  totale: number;
  senzaIsee: boolean;
  margineSoglia: number | null;
  eccedenzaSoglia: number | null;
  scadenzaDomanda: string;
  giorniRimanenti: number;
  scaduta: boolean;
  eventoPrimaDel2025: boolean;
  evento2027: boolean;
  dettaglio: { voce: string; importo: number }[];
}

function parseDataUtc(value: string, label: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) throw new Error(`${label} non valida: usa il formato AAAA-MM-GG.`);
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (
    d.getUTCFullYear() !== Number(m[1]) ||
    d.getUTCMonth() !== Number(m[2]) - 1 ||
    d.getUTCDate() !== Number(m[3])
  ) {
    throw new Error(`${label} non valida.`);
  }
  return d;
}

/**
 * Bonus nuovi nati INPS (scheda servizio; circolare n. 45 del
 * 10/04/2026 per gli eventi 2026): 1.000 euro una tantum per ciascun
 * minore nato, adottato o in affidamento preadottivo dal 1° gennaio
 * 2025 (art. 1, comma 206, L. 207/2024, senza data di scadenza;
 * finanziamento annuo dal 2026, comma 208). ISEE per specifiche
 * prestazioni familiari applicabile al minore, neutralizzato degli
 * importi di Assegno unico, non superiore a 40.000 euro. A differenza
 * del bonus asilo nido non esiste un importo minimo: senza ISEE
 * valido alla domanda il bonus non spetta. Domanda entro 120 giorni
 * dalla nascita o dall'ingresso in famiglia, a pena di decadenza.
 * Per gli eventi 2027 l'importo e' quello della normativa vigente:
 * le istruzioni INPS 2027 non sono ancora pubblicate.
 */
export function calcolaBonusNuoviNati(params: BonusNuoviNatiParams): BonusNuoviNatiResult {
  if (params.iseeNeutralizzato !== null && (!Number.isFinite(params.iseeNeutralizzato) || params.iseeNeutralizzato < 0)) {
    throw new Error('L’ISEE neutralizzato non può essere negativo.');
  }
  if (!Number.isInteger(params.numeroFigli) || params.numeroFigli < 1 || params.numeroFigli > 4) {
    throw new Error('Il numero di figli per l’evento deve essere un numero intero da 1 a 4.');
  }
  const evento = parseDataUtc(params.dataEvento, 'Data dell’evento');
  const oggi = params.oggi
    ? parseDataUtc(params.oggi, 'Data di riferimento')
    : parseDataUtc(new Date().toISOString().slice(0, 10), 'Data di riferimento');
  const scadenza = new Date(evento.getTime() + 120 * 24 * 60 * 60 * 1000);
  const scadenzaDomanda = scadenza.toISOString().slice(0, 10);
  const giorniRimanenti = Math.round((scadenza.getTime() - oggi.getTime()) / (24 * 60 * 60 * 1000));
  const eventoPrimaDel2025 = evento.getTime() < Date.UTC(2025, 0, 1);
  const evento2027 = evento.getUTCFullYear() >= 2027;
  const isee = params.iseeNeutralizzato;
  const margineSoglia = isee === null ? null : Number((40000 - isee).toFixed(2));
  const eccedenzaSoglia = isee !== null && isee > 40000 ? Number((isee - 40000).toFixed(2)) : null;

  let spettante = false;
  let motivo: string;
  if (eventoPrimaDel2025) {
    motivo = 'Evento prima del 1° gennaio 2025: il bonus spetta solo per nati, adottati o in affidamento preadottivo dal 1° gennaio 2025.';
  } else if (isee === null) {
    motivo = 'Senza ISEE per prestazioni familiari valido (DSU con il minore inclusa) il bonus non spetta: a differenza del bonus asilo nido non esiste un importo minimo.';
  } else if (isee > 40000) {
    motivo = `ISEE neutralizzato sopra la soglia di 40.000 € di ${eccedenzaSoglia?.toFixed(2)} €: il bonus non spetta.`;
  } else {
    spettante = true;
    motivo = 'ISEE neutralizzato entro la soglia di 40.000 €: spetta 1.000 € una tantum per ciascun figlio, con una domanda per figlio entro la scadenza.';
  }
  const totale = spettante ? 1000 * params.numeroFigli : 0;
  const dettaglio = [
    { voce: 'Importo una tantum per figlio (L. 207/2024)', importo: 1000 },
    { voce: `Figli per l’evento (${params.numeroFigli} ${params.numeroFigli === 1 ? 'domanda' : 'domande'})`, importo: params.numeroFigli },
    { voce: 'Totale spettante stimato', importo: totale },
  ];
  if (margineSoglia !== null && margineSoglia >= 0) {
    dettaglio.push({ voce: 'Margine sotto la soglia ISEE di 40.000 €', importo: margineSoglia });
  }
  if (eccedenzaSoglia !== null) {
    dettaglio.push({ voce: 'Eccedenza sopra la soglia ISEE di 40.000 €', importo: eccedenzaSoglia });
  }
  return {
    spettante,
    motivo,
    importoPerFiglio: 1000,
    numeroFigli: params.numeroFigli,
    totale,
    senzaIsee: isee === null,
    margineSoglia,
    eccedenzaSoglia,
    scadenzaDomanda,
    giorniRimanenti,
    scaduta: giorniRimanenti < 0,
    eventoPrimaDel2025,
    evento2027,
    dettaglio,
  };
}

// ==========================================
// 11. BONUS MAMME LAVORATRICI
// (2026: art. 1, comma 207, L. 199/2025; INPS circolare n. 106/2026.
//  2027: L. 242/2026 commi 247-250 in vigore dal 1/1/2027;
//  legge: Senato, Gazzetta Ufficiale e circolare INPS ancora attesi.)
// ==========================================

export type TipoLavoroBonusMamme =
  | 'dipendente-indeterminato'
  | 'dipendente-determinato'
  | 'autonoma'
  | 'domestico';

export interface BonusMammeParams {
  anno: 2026 | 2027;
  /** 2 = due figli; 3 = tre o più figli. */
  numeroFigli: 2 | 3;
  /** Età del figlio più piccolo, in anni (anche decimali). */
  etaFiglioMinore: number;
  tipoLavoro: TipoLavoroBonusMamme;
  /** Reddito da lavoro annuo della madre (non ISEE, non reddito familiare). */
  redditoLavoro: number;
  /** Mesi (o frazioni di mese) lavorati nell'anno, da 1 a 12. */
  mesiLavorati: number;
  /** Data di riferimento per il conto alla rovescia 2026, YYYY-MM-DD. */
  oggi?: string;
}

export type CodiceMotivoBonusMamme =
  | 'spettante'
  | 'lavoro-domestico-escluso'
  | 'eta-oltre-limite'
  | 'esonero-ivs-2026'
  | 'reddito-oltre-limite';

export interface BonusMammeResult {
  anno: 2026 | 2027;
  /** Sempre false: il 2027 e' legge vigente (L. 242/2026, commi 247-250). */
  annoInAttesaDiLegge: boolean;
  spettante: boolean;
  codiceMotivo: CodiceMotivoBonusMamme;
  motivo: string;
  /** Importo per mese o frazione di mese se spettante, altrimenti 0. */
  importoMensile: number;
  /** Importo unitario dell'anno (60 nel 2026, 100 nel 2027 in attesa). */
  importoMensileUnitario: number;
  mesiApplicati: number;
  totale: number;
  tettoAnnuo: number;
  /** Età limite del figlio minore: 10 con 2 figli, 18 con 3 o più. */
  limiteEtaFiglioMinore: number;
  /** false solo nel 2027 con 3+ figli (L. 242/2026: limite rimosso). */
  limiteRedditoApplicabile: boolean;
  /** 40.000 − reddito se il limite si applica, altrimenti null. */
  margineReddito: number | null;
  /** Eccedenza sopra i 40.000 euro, se presente e il limite si applica. */
  eccedenzaReddito: number | null;
  /** true nel ramo 2026 con 3+ figli a tempo indeterminato (esonero IVS). */
  esoneroIvs2026: boolean;
  scadenzaDomanda2026: string;
  giorniAllaScadenza2026: number;
  scadenza2026Superata: boolean;
  confrontoAltroAnno: {
    anno: 2026 | 2027;
    spettante: boolean;
    totale: number;
    /** Totale altro anno − totale anno selezionato. */
    differenza: number;
  };
  dettaglio: { voce: string; importo: number }[];
}

interface BonusMammeCore {
  spettante: boolean;
  codiceMotivo: CodiceMotivoBonusMamme;
  motivo: string;
  totale: number;
}

function valutaBonusMamme(params: BonusMammeParams): BonusMammeCore {
  const unitario = params.anno === 2026 ? 60 : 100;
  const limiteEta = params.numeroFigli === 2 ? 10 : 18;
  const limiteRedditoApplicabile = params.anno === 2026 || params.numeroFigli === 2;
  const attesa2027 =
    params.anno === 2027
      ? ' Importo secondo la L. 242/2026, art. 1, commi 247-250, in vigore dal 1° gennaio 2027; date e modalità della domanda 2027 in attesa di circolare INPS.'
      : '';

  if (params.tipoLavoro === 'domestico') {
    return {
      spettante: false,
      codiceMotivo: 'lavoro-domestico-escluso',
      motivo:
        'Il lavoro domestico è escluso dal bonus mamme: spettano 0 euro anche con reddito entro i 40.000 euro.' +
        attesa2027,
      totale: 0,
    };
  }
  if (params.etaFiglioMinore >= limiteEta) {
    return {
      spettante: false,
      codiceMotivo: 'eta-oltre-limite',
      motivo:
        params.numeroFigli === 2
          ? 'Con 2 figli il bonus spetta finché il figlio minore non compie 10 anni: a 10 anni compiuti non spetta più.'
          : 'Con 3 o più figli il bonus spetta finché il figlio minore non compie 18 anni: a 18 anni compiuti non spetta più.' +
            attesa2027,
      totale: 0,
    };
  }
  if (
    params.anno === 2026 &&
    params.numeroFigli === 3 &&
    params.tipoLavoro === 'dipendente-indeterminato'
  ) {
    return {
      spettante: false,
      codiceMotivo: 'esonero-ivs-2026',
      motivo:
        'Nel 2026, con 3 o più figli e contratto a tempo indeterminato, il bonus mamme non spetta per i mesi a tempo indeterminato: al suo posto vale l’esonero contributivo IVS del 100% della quota a carico della lavoratrice, fino a 3.000 euro l’anno (art. 1, comma 180, L. 213/2023), in scadenza il 31 dicembre 2026. L’importo dell’esonero dipende dalla quota IVS in busta paga e non si ricava dal solo reddito annuo.',
      totale: 0,
    };
  }
  if (limiteRedditoApplicabile && params.redditoLavoro > 40000) {
    const eccedenza = Number((params.redditoLavoro - 40000).toFixed(2));
    return {
      spettante: false,
      codiceMotivo: 'reddito-oltre-limite',
      motivo:
        `Reddito da lavoro sopra il limite di 40.000 euro di ${eccedenza.toFixed(2)} euro: il bonus non spetta. Conta il reddito da lavoro della madre, non l’ISEE né il reddito familiare.` +
        attesa2027,
      totale: 0,
    };
  }
  const totale = unitario * params.mesiLavorati;
  return {
    spettante: true,
    codiceMotivo: 'spettante',
    motivo:
      params.anno === 2026
        ? `Requisiti rispettati: ${unitario} euro per ciascun mese o frazione di mese lavorato nel 2026, erogati dall’INPS in unica soluzione a dicembre 2026 (da gennaio 2027 se l’istruttoria si chiude tardi). Domanda entro il 31 dicembre 2026, o entro il 31 gennaio 2027 solo se il requisito si perfeziona a dicembre 2026.`
        : `Requisiti rispettati secondo la L. 242/2026: ${unitario} euro al mese, con pagamento trimestrale fino a 300 euro.` +
          attesa2027,
    totale,
  };
}

/**
 * Bonus mamme lavoratrici. 2026 (legge vigente, art. 1, comma 207,
 * L. 199/2025; INPS circolare n. 106 del 16/10/2026 e messaggio
 * n. 3343 del 20/10/2026): madri lavoratrici con 2 figli finché il
 * minore compie 10 anni, o 3+ figli finché il minore compie 18 anni;
 * dipendenti pubbliche/private e autonome in gestioni obbligatorie,
 * lavoro domestico escluso; reddito da lavoro annuo della madre fino
 * a 40.000 euro; 60 euro per mese o frazione, massimo 720 euro,
 * non imponibile e irrilevante per l'ISEE. Con 3+ figli a tempo
 * indeterminato nel 2026 non spetta il bonus ma l'esonero IVS
 * (massimo 3.000 euro/anno, scadenza 31/12/2026).
 * 2027 (L. 242/2026, art. 1, commi 247-250, in vigore dal
 * 1/1/2027): 100 euro/mese strutturali, massimo 1.200 euro,
 * pagamento trimestrale, limite di reddito rimosso per 3+ figli
 * (resta 40.000 euro con 2 figli) e ingresso delle madri con 3+
 * figli a tempo indeterminato alla scadenza dell'esonero.
 * L'età è interpretata come "minore di 10/18 anni": a 10 o 18 anni
 * compiuti il requisito cessa.
 */
export function calcolaBonusMamme(params: BonusMammeParams): BonusMammeResult {
  if (params.anno !== 2026 && params.anno !== 2027) {
    throw new Error('L’anno deve essere 2026 o 2027.');
  }
  if (params.numeroFigli !== 2 && params.numeroFigli !== 3) {
    throw new Error('Il numero di figli deve essere 2 oppure 3 (tre o più).');
  }
  if (!Number.isFinite(params.etaFiglioMinore) || params.etaFiglioMinore < 0) {
    throw new Error('L’età del figlio minore non può essere negativa.');
  }
  if (!Number.isFinite(params.redditoLavoro) || params.redditoLavoro < 0) {
    throw new Error('Il reddito da lavoro annuo non può essere negativo.');
  }
  if (
    !Number.isInteger(params.mesiLavorati) ||
    params.mesiLavorati < 1 ||
    params.mesiLavorati > 12
  ) {
    throw new Error('I mesi lavorati devono essere un numero intero da 1 a 12.');
  }
  const tipiValidi: TipoLavoroBonusMamme[] = [
    'dipendente-indeterminato',
    'dipendente-determinato',
    'autonoma',
    'domestico',
  ];
  if (!tipiValidi.includes(params.tipoLavoro)) {
    throw new Error('Tipo di lavoro non valido.');
  }

  const oggi = params.oggi
    ? parseDataUtc(params.oggi, 'Data di riferimento')
    : parseDataUtc(new Date().toISOString().slice(0, 10), 'Data di riferimento');
  const scadenza2026 = parseDataUtc('2026-12-31', 'Scadenza domanda 2026');
  const giorniAllaScadenza2026 = Math.round(
    (scadenza2026.getTime() - oggi.getTime()) / (24 * 60 * 60 * 1000),
  );

  const core = valutaBonusMamme(params);
  const altroAnno: 2026 | 2027 = params.anno === 2026 ? 2027 : 2026;
  const altro = valutaBonusMamme({ ...params, anno: altroAnno });

  const unitario = params.anno === 2026 ? 60 : 100;
  const limiteRedditoApplicabile = params.anno === 2026 || params.numeroFigli === 2;
  const margineReddito = limiteRedditoApplicabile
    ? Number((40000 - params.redditoLavoro).toFixed(2))
    : null;
  const eccedenzaReddito =
    limiteRedditoApplicabile && params.redditoLavoro > 40000
      ? Number((params.redditoLavoro - 40000).toFixed(2))
      : null;

  const dettaglio = [
    {
      voce:
        params.anno === 2026
          ? 'Importo mensile 2026 (legge vigente)'
          : 'Importo mensile 2027 (L. 242/2026)',
      importo: unitario,
    },
    { voce: `Mesi o frazioni di mese lavorati (${params.mesiLavorati})`, importo: params.mesiLavorati },
    { voce: 'Totale spettante stimato', importo: core.totale },
    {
      voce: `Confronto ${altroAnno} (legge vigente): totale stimato`,
      importo: altro.totale,
    },
  ];
  if (margineReddito !== null && margineReddito >= 0) {
    dettaglio.push({ voce: 'Margine sotto il limite di reddito di 40.000 €', importo: margineReddito });
  }
  if (eccedenzaReddito !== null) {
    dettaglio.push({ voce: 'Eccedenza sopra il limite di reddito di 40.000 €', importo: eccedenzaReddito });
  }

  return {
    anno: params.anno,
    annoInAttesaDiLegge: false,
    spettante: core.spettante,
    codiceMotivo: core.codiceMotivo,
    motivo: core.motivo,
    importoMensile: core.spettante ? unitario : 0,
    importoMensileUnitario: unitario,
    mesiApplicati: params.mesiLavorati,
    totale: core.totale,
    tettoAnnuo: unitario * 12,
    limiteEtaFiglioMinore: params.numeroFigli === 2 ? 10 : 18,
    limiteRedditoApplicabile,
    margineReddito,
    eccedenzaReddito,
    esoneroIvs2026: core.codiceMotivo === 'esonero-ivs-2026',
    scadenzaDomanda2026: '2026-12-31',
    giorniAllaScadenza2026,
    scadenza2026Superata: giorniAllaScadenza2026 < 0,
    confrontoAltroAnno: {
      anno: altroAnno,
      spettante: altro.spettante,
      totale: altro.totale,
      differenza: altro.totale - core.totale,
    },
    dettaglio,
  };
}

// ==========================================
// 12. CONGEDO PARENTALE (dipendenti)
// Legge vigente: artt. 32-34 D.Lgs. 151/2001; INPS circolare
// 95/2025 e circolare 130 del 23/12/2026. 2027: testo manovra
// L. 242/2026 commi 267-268 in vigore dal 1/1/2027;
// L. 242/2026 comma 267 in vigore dal 1/1/2027; circolare INPS attesa.
// ==========================================
export interface CongedoParentaleParams {
  anno: 2026 | 2027;
  ordineFiglio: 1 | 2 | 3;
  fineMaternitaPaternita: string;
  etaFiglioAnni: number;
  retribuzioneMadre: number;
  retribuzionePadre: number;
  genitoreSolo: boolean;
  mesi80GiaFruiti: number;
  mesi30GiaFruiti: number;
  mesiMadrePianificati: number;
  mesiPadrePianificati: number;
  redditoBassoOltre9: boolean;
}
export interface CongedoParentaleResult {
  anno: 2026 | 2027; annoInAttesaDiLegge: boolean;
  mesi80Spettanti: number; mesi80Residui: number; mesi80Applicati: number;
  mesi80Madre: number; mesi80Padre: number;
  mesi30Applicati: number; mesiNonPagati: number;
  importo80Madre: number; importo30Madre: number;
  importo80Padre: number; importo30Padre: number;
  totaleMadre: number; totalePadre: number; totale: number;
  mesiAltroGenitoreNecessari: number; avvisi: string[];
  confrontoAltroAnno: { anno: 2026|2027; mesi80Spettanti:number; totale:number; differenza:number };
  dettaglio: { voce:string; importo:number }[];
}
function coreCongedo(p: CongedoParentaleParams) {
  const fine = parseDataUtc(p.fineMaternitaPaternita, 'Data fine maternità/paternità');
  let spettanti = fine > parseDataUtc('2024-12-31','x') ? 3 : fine > parseDataUtc('2023-12-31','x') ? 2 : fine > parseDataUtc('2022-12-31','x') ? 1 : 0;
  if (p.anno === 2027 && fine > parseDataUtc('2026-12-31','x')) spettanti = 3 + p.ordineFiglio;
  const avvisi: string[] = [];
  if (p.anno===2027) avvisi.push('2027 secondo la L. 242/2026, art. 1, comma 267, in vigore dal 1° gennaio 2027; circolare INPS in attesa.');
  if (p.anno===2027 && fine <= parseDataUtc('2026-12-31','x')) avvisi.push('Fine maternità/paternità entro il 31 dicembre 2026: i mesi all’80% aggiuntivi della L. 242/2026 non si applicano, restano le regole precedenti.');
  const residui = Math.max(spettanti - p.mesi80GiaFruiti, 0);
  const pianificati = p.genitoreSolo ? p.mesiMadrePianificati : p.mesiMadrePianificati + p.mesiPadrePianificati;
  let capMadre = Math.min(3, p.mesiMadrePianificati);
  let capPadre = p.genitoreSolo ? 0 : Math.min(3, p.mesiPadrePianificati);
  if (p.etaFiglioAnni >= 14) { avvisi.push('Figlio di 14 anni o più: congedo parentale non più fruibile (finestra fino ai 14 anni).'); capMadre=0; capPadre=0; }
  else if (p.etaFiglioAnni >= 6) { avvisi.push('Figlio di 6 anni o più: i mesi all’80% non sono più fruibili, resta l’indennità al 30% entro i 9 mesi pagati.'); capMadre=0; capPadre=0; }
  if (p.genitoreSolo && spettanti>3) avvisi.push('Genitore solo: la circolare INPS deve confermare se i mesi oltre i 3 si applicano; qui il simulatore applica prudenzialmente il tetto di 3 mesi all’80%.');
  const applicati80 = p.etaFiglioAnni>=14 ? 0 : Math.min(residui, capMadre+capPadre);
  // allocate 80% to higher salary first
  let m80Madre=0,m80Padre=0,rest=applicati80;
  const order = p.retribuzioneMadre>=p.retribuzionePadre ? ['madre','padre'] : ['padre','madre'];
  for (const who of order){ const cap=who==='madre'?capMadre:capPadre; const take=Math.min(cap,rest); if(who==='madre')m80Madre=take; else m80Padre=take; rest-=take; }
  const gia=p.mesi80GiaFruiti+p.mesi30GiaFruiti;
  const pagatiPianificati = p.etaFiglioAnni>=14?0:Math.min(pianificati, Math.max(9-gia,0));
  const oltre = p.etaFiglioAnni>=14?0:Math.max(pianificati-pagatiPianificati,0);
  const oltrePagati = p.redditoBassoOltre9?oltre:0;
  const mesi30 = Math.max(pagatiPianificati-applicati80,0)+oltrePagati;
  const nonPagati = oltre-oltrePagati;
  if (oltre>0) avvisi.push(p.redditoBassoOltre9?'Mesi oltre i 9 pagati al 30% solo con reddito individuale inferiore a 2,5 volte il trattamento minimo (soglia provvisoria 2026: 19.885,13 €, circolare INPS 47/2026).':'Mesi oltre i 9 ordinariamente pagati: senza reddito individuale sotto 2,5 volte il trattamento minimo (soglia provvisoria 2026: 19.885,13 €) sono non pagati.');
  const necessari = p.genitoreSolo?0:Math.max(spettanti-3,0);
  if (!p.genitoreSolo && necessari>0 && p.mesiPadrePianificati<necessari) avvisi.push(`Per raggiungere ${spettanti} mesi all’80% l’altro genitore dipendente deve prendere almeno ${necessari} dei propri mesi non trasferibili: con la ripartizione inserita i mesi all’80% applicati sono ${applicati80}.`);
  if (!p.genitoreSolo && necessari>0 && p.mesiMadrePianificati<3 && p.mesiPadrePianificati>=necessari) avvisi.push('I mesi all’80% stanno solo nei mesi non trasferibili (massimo 3 per genitore): controlla la ripartizione madre/padre.');
  // allocate 30% months: remaining planned per parent, paid cap first to mother then father (documented simplification)
  const restMadre=Math.max(p.mesiMadrePianificati-m80Madre,0);
  const restPadre=p.genitoreSolo?0:Math.max(p.mesiPadrePianificati-m80Padre,0);
  const m30Madre=Math.min(restMadre,mesi30); const m30Padre=Math.min(restPadre,mesi30-m30Madre);
  // if mother planned less, leftover already to father; if still leftover due caps, ignore
  const r2=(n:number)=>Number(n.toFixed(2));
  const totMadre=r2(m80Madre*p.retribuzioneMadre*0.8+m30Madre*p.retribuzioneMadre*0.3);
  const totPadre=r2(m80Padre*p.retribuzionePadre*0.8+m30Padre*p.retribuzionePadre*0.3);
  return {spettanti,residui,applicati80,m80Madre,m80Padre,mesi30,nonPagati,totMadre,totPadre,totale:r2(totMadre+totPadre),necessari,avvisi,m30Madre,m30Padre};
}
export function calcolaCongedoParentale(p: CongedoParentaleParams): CongedoParentaleResult {
  if(p.anno!==2026&&p.anno!==2027) throw new Error('L’anno deve essere 2026 o 2027.');
  if(![1,2,3].includes(p.ordineFiglio)) throw new Error('Ordine del figlio non valido.');
  parseDataUtc(p.fineMaternitaPaternita,'Data fine maternità/paternità');
  if(!Number.isFinite(p.etaFiglioAnni)||p.etaFiglioAnni<0||p.etaFiglioAnni>18) throw new Error('Età del figlio non valida.');
  if(!(p.retribuzioneMadre>0)) throw new Error('La retribuzione della madre deve essere maggiore di zero.');
  if(!p.genitoreSolo&&!(p.retribuzionePadre>0)) throw new Error('La retribuzione del padre deve essere maggiore di zero (o seleziona genitore solo).');
  for(const [v,l] of [[p.mesi80GiaFruiti,'Mesi all’80% già fruiti'],[p.mesi30GiaFruiti,'Mesi al 30% già fruiti'],[p.mesiMadrePianificati,'Mesi madre pianificati'],[p.mesiPadrePianificati,'Mesi padre pianificati']] as const){
    if(!Number.isInteger(v)||v<0||v>11) throw new Error(`${l}: numero intero da 0 a 11.`);
  }
  if(p.mesiMadrePianificati+(p.genitoreSolo?0:p.mesiPadrePianificati)<1) throw new Error('Indica almeno un mese pianificato.');
  if(p.mesi80GiaFruiti+p.mesi30GiaFruiti>11) throw new Error('I mesi già fruiti superano il massimo di 11.');
  const c=coreCongedo(p); const altroAnno: 2026 | 2027 = p.anno===2026?2027:2026;
  const a=coreCongedo({...p,anno:altroAnno});
  const r2=(n:number)=>Number(n.toFixed(2));
  return {anno:p.anno,annoInAttesaDiLegge:false,mesi80Spettanti:c.spettanti,mesi80Residui:c.residui,mesi80Applicati:c.applicati80,mesi80Madre:c.m80Madre,mesi80Padre:c.m80Padre,mesi30Applicati:c.mesi30,mesiNonPagati:c.nonPagati,importo80Madre:r2(p.retribuzioneMadre*0.8),importo30Madre:r2(p.retribuzioneMadre*0.3),importo80Padre:r2(p.retribuzionePadre*0.8),importo30Padre:r2(p.retribuzionePadre*0.3),totaleMadre:c.totMadre,totalePadre:c.totPadre,totale:c.totale,mesiAltroGenitoreNecessari:c.necessari,avvisi:c.avvisi,confrontoAltroAnno:{anno:altroAnno,mesi80Spettanti:a.spettanti,totale:a.totale,differenza:r2(a.totale-c.totale)},dettaglio:[{voce:`Madre: ${c.m80Madre} mesi all’80% + ${c.m30Madre} mesi al 30%`,importo:c.totMadre},{voce:`Padre: ${c.m80Padre} mesi all’80% + ${c.m30Padre} mesi al 30%`,importo:c.totPadre},{voce:'Totale indennità stimata (lorda, ratei esclusi)',importo:c.totale},{voce:`Confronto ${altroAnno} (legge vigente)`,importo:a.totale}]};
}

// ==========================================
// 13. INDENNITA MATERNITA E PATERNITA (dipendenti)
// D.Lgs. 151/2001 artt. 16-29; INPS schede congedo maternita/
// paternita alternativo e congedo paternita obbligatorio
// (verificate 2026-12-26). Maternita 5 mesi all'80%, paternita
// obbligatorio 10/20 giorni lavorativi al 100%.
// ==========================================
export type ArticolazioneMaternita = '2+3' | '1+4' | '0+5';
export interface MaternitaPaternitaParams {
  retribuzioneMadre: number;
  dataPresuntaParto: string;
  articolazione: ArticolazioneMaternita;
  integrazioneCcnl100: boolean;
  retribuzionePadre: number;
  partoPlurimo: boolean;
  giorniLavorativiMesePadre: number;
}
export interface MaternitaPaternitaResult {
  indennitaMensile80: number; totale80: number;
  totaleConCcnl100: number; differenzaMensile: number; differenzaTotale: number;
  inizioMaternita: string; fineMaternita: string;
  mesiPrima: number; mesiDopo: number;
  giorniPaternita: number; valoreGiornoPadre: number; totalePaternita: number;
  inizioFinestraPaternita: string; fineFinestraPaternita: string;
  fineMaternitaDopo31Dic2026: boolean;
  avvisi: string[];
  dettaglio: { voce: string; importo: number }[];
}
function addMesiUtc(d: Date, mesi: number): Date {
  const day = d.getUTCDate();
  const out = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + mesi, 1));
  const last = new Date(Date.UTC(out.getUTCFullYear(), out.getUTCMonth() + 1, 0)).getUTCDate();
  out.setUTCDate(Math.min(day, last));
  return out;
}
const isoUtc = (d: Date) => d.toISOString().slice(0, 10);
export function calcolaMaternitaPaternita(p: MaternitaPaternitaParams): MaternitaPaternitaResult {
  if (!(p.retribuzioneMadre > 0)) throw new Error('La retribuzione della madre deve essere maggiore di zero.');
  if (!(p.retribuzionePadre > 0)) throw new Error('La retribuzione del padre deve essere maggiore di zero.');
  if (!['2+3','1+4','0+5'].includes(p.articolazione)) throw new Error('Articolazione non valida: scegli 2+3, 1+4 o 0+5.');
  if (!Number.isInteger(p.giorniLavorativiMesePadre) || p.giorniLavorativiMesePadre < 15 || p.giorniLavorativiMesePadre > 26)
    throw new Error('Giorni lavorativi al mese del padre: numero intero da 15 a 26.');
  const dpp = parseDataUtc(p.dataPresuntaParto, 'Data presunta del parto');
  const [mesiPrima, mesiDopo] = p.articolazione.split('+').map(Number);
  const inizio = addMesiUtc(dpp, -mesiPrima);
  const fine = addMesiUtc(dpp, mesiDopo);
  const r2 = (n: number) => Number(n.toFixed(2));
  const mensile80 = r2(p.retribuzioneMadre * 0.8);
  const totale80 = r2(mensile80 * 5);
  const totale100 = r2(p.retribuzioneMadre * 5);
  const giorni = p.partoPlurimo ? 20 : 10;
  const valoreGiorno = r2(p.retribuzionePadre / p.giorniLavorativiMesePadre);
  const totalePadre = r2(p.retribuzionePadre / p.giorniLavorativiMesePadre * giorni);
  const avvisi: string[] = [
    'Date stimate sulla data presunta del parto: il giorno del parto si aggiunge ai 5 mesi; parto posticipato aggiunge i giorni tra data presunta ed effettiva, parto anticipato aggiunge i giorni ante partum non goduti dopo il parto, anche oltre i 5 mesi.',
  ];
  if (p.articolazione !== '2+3') avvisi.push('Flessibilità 1+4 e opzione 0+5 richiedono attestazione del medico specialista SSN (o convenzionato) e del medico competente; la documentazione va solo al datore di lavoro (circolare INPS 106/2022).');
  if (p.partoPlurimo) avvisi.push('Parto plurimo/gemellare: la durata della maternità non varia (5 mesi), i giorni di paternità obbligatorio salgono a 20.');
  avvisi.push(p.integrazioneCcnl100
    ? 'Integrazione CCNL al 100% mostrata come ipotesi selezionata: verifica nel tuo contratto collettivo e in busta paga se il datore integra davvero il 20% INPS.'
    : 'Solo indennità INPS all’80%: molti CCNL integrano fino al 100%, ma qui non è assunta nessuna integrazione.');
  const fineDopo = fine > parseDataUtc('2026-12-31', 'x');
  avvisi.push(fineDopo
    ? 'Fine maternità stimata dopo il 31 dicembre 2026: è la condizione, nella L. 242/2026, per i mesi di congedo parentale all’80% aggiuntivi (4/5/6).'
    : 'Fine maternità stimata entro il 31 dicembre 2026: i mesi aggiuntivi di congedo parentale all’80% della L. 242/2026 non si applicano.');
  return {
    indennitaMensile80: mensile80, totale80, totaleConCcnl100: totale100,
    differenzaMensile: r2(p.retribuzioneMadre - mensile80), differenzaTotale: r2(totale100 - totale80),
    inizioMaternita: isoUtc(inizio), fineMaternita: isoUtc(fine), mesiPrima, mesiDopo,
    giorniPaternita: giorni, valoreGiornoPadre: valoreGiorno, totalePaternita: totalePadre,
    inizioFinestraPaternita: isoUtc(addMesiUtc(dpp, -2)), fineFinestraPaternita: isoUtc(addMesiUtc(dpp, 5)),
    fineMaternitaDopo31Dic2026: fineDopo, avvisi,
    dettaglio: [
      { voce: 'Maternità: indennità INPS 80% al mese', importo: mensile80 },
      { voce: 'Maternità: totale 5 mesi all’80%', importo: totale80 },
      { voce: 'Maternità: totale con integrazione CCNL al 100% (se prevista)', importo: totale100 },
      { voce: `Paternità obbligatorio: ${giorni} giorni lavorativi al 100% (stima giornaliera)`, importo: totalePadre },
    ],
  };
}

// ==========================================
// 14. NASpI (indennita di disoccupazione dipendenti)
// D.Lgs. 22/2015 artt. 3-6; INPS circolare 4/2026 (28/01/2026)
// soglia 1.456,72, massimale 1.584,70; circolare 98/2025
// dimissioni rule. 2027: stima +3,2% etichettata, circolare
// INPS attesa fine gennaio 2027 (verificato 2026-12-27).
// ==========================================
export interface NaspiParams {
  anno: 2026 | 2027;
  retribuzioneMediaMensile: number;
  settimaneContribuzione: number;
  settimaneGiaIndennizzate?: number;
  eta55oPiu: boolean;
  dataCessazione?: string;
}
export interface NaspiMese { mese: number; importoMensile: number; giorniPagati: number; importoPagato: number; }
export interface NaspiResult {
  anno: 2026 | 2027; annoStima: boolean;
  soglia: number; massimale: number;
  importoIniziale: number; tettoRaggiunto: boolean;
  requisito13Settimane: boolean;
  durataSettimane: number; durataGiorni: number;
  inizioDecalageMese: number;
  mesi: NaspiMese[]; totaleLordo: number;
  scadenzaDomanda: string | null; decorrenza8Giorno: string | null;
  avvisi: string[];
  dettaglio: { voce: string; importo: number }[];
}
export function calcolaNaspi(p: NaspiParams): NaspiResult {
  if (p.anno !== 2026 && p.anno !== 2027) throw new Error('L’anno deve essere 2026 o 2027.');
  if (!(p.retribuzioneMediaMensile > 0) || p.retribuzioneMediaMensile > 20000) throw new Error('Retribuzione media mensile: valore maggiore di zero (massimo 20.000 €).');
  if (!Number.isInteger(p.settimaneContribuzione) || p.settimaneContribuzione < 0 || p.settimaneContribuzione > 208) throw new Error('Settimane di contribuzione ultimi 4 anni: numero intero da 0 a 208.');
  const gia = p.settimaneGiaIndennizzate ?? 0;
  if (!Number.isInteger(gia) || gia < 0 || gia > 104) throw new Error('Settimane già indennizzate: numero intero da 0 a 104.');
  const r2 = (n: number) => Number(n.toFixed(2));
  const soglia = p.anno === 2026 ? 1456.72 : 1503.34;
  const massimale = p.anno === 2026 ? 1584.70 : 1635.41;
  const grezzo = p.retribuzioneMediaMensile <= soglia
    ? p.retribuzioneMediaMensile * 0.75
    : soglia * 0.75 + (p.retribuzioneMediaMensile - soglia) * 0.25;
  const importoIniziale = r2(Math.min(grezzo, massimale));
  const requisito = p.settimaneContribuzione >= 13;
  const durataSettimane = requisito ? Math.max(0, Math.min(104, p.settimaneContribuzione / 2 - gia)) : 0;
  const durataGiorni = durataSettimane * 7;
  const inizioDecalage = p.eta55oPiu ? 8 : 6;
  const mesi: NaspiMese[] = [];
  let giorniRestanti = durataGiorni;
  for (let mese = 1; giorniRestanti > 0; mese++) {
    const giorniPagati = Math.min(30, giorniRestanti);
    const riduzioni = mese >= inizioDecalage ? mese - inizioDecalage + 1 : 0;
    const importoMensile = r2(importoIniziale * Math.pow(0.97, riduzioni));
    mesi.push({ mese, importoMensile, giorniPagati, importoPagato: r2(importoMensile * giorniPagati / 30) });
    giorniRestanti -= giorniPagati;
  }
  const totaleLordo = r2(mesi.reduce((s, m) => s + m.importoPagato, 0));
  let scadenzaDomanda: string | null = null;
  let decorrenza8Giorno: string | null = null;
  if (p.dataCessazione) {
    const cess = parseDataUtc(p.dataCessazione, 'Data di cessazione');
    scadenzaDomanda = isoUtc(new Date(cess.getTime() + 68 * 86400000));
    decorrenza8Giorno = isoUtc(new Date(cess.getTime() + 8 * 86400000));
  }
  const avvisi: string[] = [];
  if (!requisito) avvisi.push('Requisito non raggiunto: servono almeno 13 settimane di contribuzione contro la disoccupazione nei 4 anni precedenti (art. 3 D.Lgs. 22/2015); con i dati inseriti la durata simulata è zero.');
  avvisi.push('Dal 1° gennaio 2025, chi si è dimesso volontariamente da un tempo indeterminato nei 12 mesi precedenti deve maturare 13 settimane di contribuzione dopo le dimissioni (circolare INPS 98/2025): il simulatore non verifica questo caso.');
  if (p.anno === 2027) avvisi.push('Valori 2027 stimati (+3,2% provvisorio): soglia e massimale ufficiali arriveranno con la circolare INPS attesa a fine gennaio 2027.');
  if (grezzo > massimale) avvisi.push(`Importo limitato al massimale ${p.anno === 2027 ? 'stimato ' : ''}di ${massimale.toLocaleString('it-IT', { minimumFractionDigits: 2 })} € lordi al mese; il décalage si applica anche a chi è al massimale.`);
  avvisi.push('Importi lordi: la NASpI è tassata IRPEF con detrazioni e addizionali, il netto non è calcolato qui. Tabella a mesi di fruizione di 30 giorni, ultimo mese proporzionato: i pagamenti INPS reali seguono i giorni del mese.');
  return {
    anno: p.anno, annoStima: p.anno === 2027, soglia, massimale,
    importoIniziale, tettoRaggiunto: grezzo > massimale,
    requisito13Settimane: requisito, durataSettimane, durataGiorni,
    inizioDecalageMese: inizioDecalage, mesi, totaleLordo,
    scadenzaDomanda, decorrenza8Giorno, avvisi,
    dettaglio: [
      { voce: `Importo iniziale lordo mensile (${p.anno}${p.anno === 2027 ? ', stima' : ' ufficiale INPS'})`, importo: importoIniziale },
      { voce: `Durata: ${durataSettimane} settimane (${durataGiorni} giorni), décalage dal ${inizioDecalage}° mese`, importo: totaleLordo },
      { voce: 'Totale lordo stimato sull’intera durata', importo: totaleLordo },
    ],
  };
}

// ==========================================
// 15. IMU (imposta municipale propria)
// L. 160/2019 art. 1 commi 738-783; MEF Dipartimento delle
// Finanze, pagina Aliquote (verificata 2026-12-28): aliquote
// di legge e margini comunali. L'aliquota vera la decide il
// Comune: qui e un input, mai presentata come quella dell'utente.
// ==========================================
export type TipoImmobileImu = 'seconda-casa' | 'abitazione-principale-lusso' | 'abitazione-principale-esente' | 'pertinenza' | 'negozio-c1' | 'ufficio-a10' | 'terreno-agricolo';
export interface ImuParams {
  tipo: TipoImmobileImu;
  categoria: string;
  renditaCatastale: number;
  aliquotaPercentuale: number;
  quotaPercentuale: number;
  mesiPossesso: number;
  comodatoPrimoGrado?: boolean;
  canoneConcordato?: boolean;
  inagibile?: boolean;
}
export interface ImuResult {
  esente: boolean;
  coefficiente: number;
  baseImponibile: number;
  baseRidotta: number;
  riduzioneBaseApplicata: boolean;
  impostaLorda: number;
  detrazione: number;
  impostaAnnua: number;
  acconto16Giugno: number;
  saldo16Dicembre: number;
  aliquotaDiLegge: number;
  avvisi: string[];
  dettaglio: { voce: string; importo: number }[];
}
export function coefficienteImu(categoria: string): number {
  const c = categoria.trim().toUpperCase().replace(/\s/g, '');
  if (c === 'C/1') return 55;
  if (c === 'A/10' || c === 'D/5') return 80;
  if (c.startsWith('D/')) return 65;
  if (['C/3', 'C/4', 'C/5'].includes(c) || c.startsWith('B/')) return 140;
  if (c.startsWith('A/') || ['C/2', 'C/6', 'C/7'].includes(c)) return 160;
  throw new Error('Categoria catastale non riconosciuta: usa ad esempio A/2, A/8, C/1, C/6 o A/10.');
}
export function calcolaImu(p: ImuParams): ImuResult {
  const tipi: TipoImmobileImu[] = ['seconda-casa', 'abitazione-principale-lusso', 'abitazione-principale-esente', 'pertinenza', 'negozio-c1', 'ufficio-a10', 'terreno-agricolo'];
  if (!tipi.includes(p.tipo)) throw new Error('Tipo di immobile non valido.');
  if (!(p.renditaCatastale > 0) || p.renditaCatastale > 100000) throw new Error('Rendita catastale (o reddito dominicale): valore maggiore di zero.');
  if (!(p.aliquotaPercentuale >= 0) || p.aliquotaPercentuale > 2) throw new Error('Aliquota comunale: percentuale da 0 a 2 (ad esempio 0,86 o 1,06).');
  if (!(p.quotaPercentuale > 0) || p.quotaPercentuale > 100) throw new Error('Quota di possesso: percentuale da 1 a 100.');
  if (!Number.isInteger(p.mesiPossesso) || p.mesiPossesso < 1 || p.mesiPossesso > 12) throw new Error('Mesi di possesso: numero intero da 1 a 12.');
  if (p.comodatoPrimoGrado && (p.tipo === 'abitazione-principale-lusso' || p.tipo === 'abitazione-principale-esente' || p.tipo === 'terreno-agricolo'))
    throw new Error('La riduzione comodato non si applica ad abitazione principale A/1, A/8, A/9 né ai terreni agricoli.');
  if (p.canoneConcordato && (p.tipo === 'terreno-agricolo' || p.tipo.startsWith('abitazione-principale')))
    throw new Error('La riduzione canone concordato riguarda i fabbricati locati, non abitazione principale o terreni.');
  const r2 = (n: number) => Number(n.toFixed(2));
  const aliquotaDiLegge = p.tipo === 'abitazione-principale-lusso' ? 0.5 : p.tipo === 'terreno-agricolo' ? 0.76 : p.tipo === 'abitazione-principale-esente' ? 0 : 0.86;
  const coefficiente = p.tipo === 'terreno-agricolo' ? 135 : coefficienteImu(p.categoria);
  const baseImponibile = r2(p.tipo === 'terreno-agricolo'
    ? p.renditaCatastale * 1.25 * 135
    : p.renditaCatastale * 1.05 * coefficiente);
  const riduzioneBase = Boolean(p.comodatoPrimoGrado || p.inagibile);
  const baseRidotta = r2(riduzioneBase ? baseImponibile / 2 : baseImponibile);
  const esente = p.tipo === 'abitazione-principale-esente';
  let impostaLorda = esente ? 0 : baseRidotta * (p.aliquotaPercentuale / 100) * (p.quotaPercentuale / 100) * (p.mesiPossesso / 12);
  if (p.canoneConcordato && !esente) impostaLorda *= 0.75;
  impostaLorda = r2(impostaLorda);
  const detrazione = p.tipo === 'abitazione-principale-lusso'
    ? r2(Math.min(impostaLorda, 200 * (p.quotaPercentuale / 100) * (p.mesiPossesso / 12)))
    : 0;
  const impostaAnnua = r2(Math.max(0, impostaLorda - detrazione));
  const acconto = r2(impostaAnnua / 2);
  const saldo = r2(impostaAnnua - acconto);
  const avvisi: string[] = [];
  if (esente) avvisi.push('Abitazione principale non di lusso (residenza anagrafica e dimora abituale, categorie diverse da A/1, A/8, A/9): esclusa dall’IMU, comprese le pertinenze fino a una per categoria C/2, C/6, C/7 (commi 740-741 L. 160/2019). Risultato esente, non un errore di calcolo.');
  avvisi.push('L’aliquota vera la decide il Comune con delibera: verifica quella del tuo Comune sul Portale del federalismo fiscale. Il valore precompilato è l’aliquota di legge o un esempio, non necessariamente la tua.');
  const maxComunale = p.tipo === 'abitazione-principale-lusso' ? 0.68 : p.tipo === 'terreno-agricolo' ? 1.06 : 1.14;
  if (!esente && p.aliquotaPercentuale > maxComunale) avvisi.push(`Attenzione: aliquota inserita sopra il massimo comunale previsto per questa fattispecie (${maxComunale.toLocaleString('it-IT')}%, incluso ex maggiorazione TASI dove prevista): ricontrolla la delibera.`);
  if (p.comodatoPrimoGrado && p.inagibile) avvisi.push('Comodato e inagibilità: la riduzione della base del 50% è applicata una sola volta nel simulatore.');
  if (p.comodatoPrimoGrado) avvisi.push('Comodato a parenti in linea retta di 1° grado: base ridotta del 50% solo con contratto registrato e condizioni del comma 747 (tra cui comodante con una sola abitazione in Italia, o seconda nello stesso Comune, e residenza del comodatario nell’immobile); esclusi A/1, A/8, A/9.');
  if (p.canoneConcordato) avvisi.push('Locazione a canone concordato L. 431/1998: imposta ridotta al 75% (comma 760), prima di quota e mesi già applicati nel calcolo.');
  avvisi.push('Versamento in due rate: acconto 16 giugno (metà con aliquote e detrazione dell’anno precedente) e saldo 16 dicembre (conguaglio con aliquote dell’anno in corso), oppure unica soluzione entro il 16 giugno. Qui acconto e saldo sono metà e metà dell’imposta stimata: l’acconto reale può differire se il Comune cambia aliquota.');
  return {
    esente, coefficiente, baseImponibile, baseRidotta,
    riduzioneBaseApplicata: riduzioneBase,
    impostaLorda, detrazione, impostaAnnua,
    acconto16Giugno: acconto, saldo16Dicembre: saldo,
    aliquotaDiLegge, avvisi,
    dettaglio: [
      { voce: p.tipo === 'terreno-agricolo' ? 'Base imponibile (reddito dominicale × 1,25 × 135)' : `Base imponibile (rendita × 1,05 × ${coefficiente})`, importo: baseImponibile },
      ...(riduzioneBase ? [{ voce: 'Base dopo riduzione 50% (comodato/inagibile)', importo: baseRidotta }] : []),
      { voce: `Imposta lorda (aliquota ${p.aliquotaPercentuale.toLocaleString('it-IT')}%, quota ${p.quotaPercentuale}%, ${p.mesiPossesso} mesi${p.canoneConcordato ? ', canone concordato al 75%' : ''})`, importo: impostaLorda },
      ...(detrazione > 0 ? [{ voce: 'Detrazione abitazione principale A/1, A/8, A/9', importo: -detrazione }] : []),
      { voce: esente ? 'IMU annua: esente' : 'IMU annua stimata', importo: impostaAnnua },
      { voce: 'Acconto 16 giugno (metà stimata)', importo: acconto },
      { voce: 'Saldo 16 dicembre (metà stimata)', importo: saldo },
    ],
  };
}

// ==========================================
// 16. Assegno di Inclusione (ADI)
// D.L. 48/2023 artt. 2-3 (conv. L. 85/2023), soglie L. 207/2024:
// ISEE <= 10.140, quota A fino a 6.500 x scala (8.190 nucleo
// soli 67+ / 67+ con disabilita grave), quota B affitto fino a
// 3.640 (1.950), minimo 480/anno art. 3 c.4. Soglia reddito in
// locazione 10.140 x scala: INPS messaggio 595/2025. Rinnovo
// 18+12 senza mese di stop, prima mensilita rinnovo 50%:
// L. 199/2025, INPS messaggio 640/2026 (verificato 2026-12-29).
// ==========================================
export interface AdiParams {
  componentiNucleo: number;
  altriDisabilita: number;
  altri60oPiu: number;
  adultoCarichiCura: boolean;
  altriGraveDisagio: number;
  minorenni: number;
  disabilitaGrave: boolean;
  nucleo67: boolean;
  componenteFragile: boolean;
  redditoFamiliare: number;
  isee: number;
  affittoAnnuo: number;
  patrimonioMobiliare?: number;
  patrimonioImmobiliare?: number;
}
export interface AdiResult {
  scala: number; scalaSenzaCap: number; capScala: number;
  sogliaBase: number; sogliaQuotaA: number; sogliaRedditoAccesso: number;
  quotaAAnnua: number; quotaBAnnua: number; capAffitto: number;
  totaleAnnuo: number; importoMensile: number; primaMensilitaRinnovo: number;
  minimoApplicato: boolean; requisitiSimulatiOk: boolean;
  limitePatrimonioMobiliare: number;
  motiviEsclusione: string[]; avvisi: string[];
  dettaglio: { voce: string; importo: number }[];
}
export function calcolaAdi(p: AdiParams): AdiResult {
  const intFields: [string, number, number][] = [
    ['Componenti del nucleo', p.componentiNucleo, 20],
    ['Altri componenti con disabilità', p.altriDisabilita, 19],
    ['Altri componenti di almeno 60 anni', p.altri60oPiu, 19],
    ['Altri adulti in grave disagio certificato', p.altriGraveDisagio, 19],
    ['Minorenni', p.minorenni, 19],
  ];
  for (const [label, v, max] of intFields)
    if (!Number.isInteger(v) || v < 0 || v > max) throw new Error(`${label}: numero intero da 0 a ${max}.`);
  if (p.componentiNucleo < 1) throw new Error('Componenti del nucleo: almeno 1.');
  if (p.minorenni >= p.componentiNucleo) throw new Error('I minorenni devono essere meno dei componenti totali: serve almeno un adulto richiedente.');
  const money: [string, number][] = [['Reddito familiare annuo', p.redditoFamiliare], ['ISEE', p.isee], ['Affitto annuo', p.affittoAnnuo]];
  for (const [label, v] of money)
    if (!(v >= 0) || v > 500000) throw new Error(`${label}: valore da 0 a 500.000 €.`);
  if (p.patrimonioMobiliare !== undefined && (!(p.patrimonioMobiliare >= 0) || p.patrimonioMobiliare > 1000000))
    throw new Error('Patrimonio mobiliare: valore da 0 a 1.000.000 €, oppure lascia il campo vuoto.');
  if (p.patrimonioImmobiliare !== undefined && (!(p.patrimonioImmobiliare >= 0) || p.patrimonioImmobiliare > 5000000))
    throw new Error('Patrimonio immobiliare: valore da 0 a 5.000.000 €, oppure lascia il campo vuoto.');
  const r2 = (n: number) => Number(n.toFixed(2));
  const scalaSenzaCap = r2(1 + 0.5 * p.altriDisabilita + 0.4 * p.altri60oPiu
    + (p.adultoCarichiCura ? 0.4 : 0) + 0.3 * p.altriGraveDisagio
    + 0.15 * Math.min(2, p.minorenni) + 0.10 * Math.max(0, p.minorenni - 2));
  const capScala = p.disabilitaGrave ? 2.3 : 2.2;
  const scala = Math.min(scalaSenzaCap, capScala);
  const sogliaBase = p.nucleo67 ? 8190 : 6500;
  const sogliaQuotaA = r2(sogliaBase * scala);
  const sogliaRedditoAccesso = r2((p.affittoAnnuo > 0 ? 10140 : sogliaBase) * scala);
  const capAffitto = p.nucleo67 ? 1950 : 3640;
  const quotaAAnnua = r2(Math.max(0, sogliaQuotaA - p.redditoFamiliare));
  const quotaBAnnua = r2(Math.min(p.affittoAnnuo, capAffitto));
  const limitePatrimonioMobiliare = Math.min(10000, 6000 + 2000 * (p.componentiNucleo - 1))
    + 1000 * Math.max(0, p.minorenni - 2) + 5000 * p.altriDisabilita
    + (p.disabilitaGrave ? 2500 : 0);
  const fragile = p.componenteFragile || p.minorenni > 0 || p.altriDisabilita > 0 || p.altri60oPiu > 0 || p.altriGraveDisagio > 0;
  const motivi: string[] = [];
  if (!fragile) motivi.push('Nel nucleo deve esserci almeno un minorenne, una persona con disabilità, una persona di almeno 60 anni o una persona in condizione di svantaggio certificata (art. 2 D.L. 48/2023).');
  if (p.isee > 10140) motivi.push('ISEE in corso di validità superiore a 10.140 €: requisito economico non rispettato. Con minorenni conta l’ISEE per prestazioni familiari e per l’inclusione.');
  if (!(p.redditoFamiliare < sogliaRedditoAccesso)) motivi.push(`Reddito familiare non inferiore alla soglia di accesso simulata (${sogliaRedditoAccesso.toLocaleString('it-IT', { minimumFractionDigits: 2 })} €${p.affittoAnnuo > 0 ? ', 10.140 € × scala per nuclei in locazione' : ''}).`);
  if (p.patrimonioMobiliare !== undefined && p.patrimonioMobiliare > limitePatrimonioMobiliare)
    motivi.push(`Patrimonio mobiliare sopra il limite simulato di ${limitePatrimonioMobiliare.toLocaleString('it-IT')} €.`);
  if (p.patrimonioImmobiliare !== undefined && p.patrimonioImmobiliare > 30000)
    motivi.push('Patrimonio immobiliare (esclusa la casa di abitazione fino a 150.000 € di valore IMU) sopra 30.000 €.');
  const ok = motivi.length === 0;
  const totaleGrezzo = r2(quotaAAnnua + quotaBAnnua);
  const minimoApplicato = ok && totaleGrezzo < 480;
  const totaleAnnuo = ok ? Math.max(480, totaleGrezzo) : 0;
  const importoMensile = r2(totaleAnnuo / 12);
  const avvisi: string[] = [
    'Simulazione non ufficiale con normativa vigente al 31 dicembre 2026: requisiti e importi ADI non risultano modificati dalla L. 242/2026 nelle fonti verificate; ricontrolla su INPS per le istruzioni 2027.',
    'Durata massima 18 mesi continui, rinnovabile per 12 mesi con nuova domanda dal mese successivo all’ultimo pagamento: dal 2026 niente mese di stop, ma la prima mensilità di ogni rinnovo è al 50% (L. 199/2025, messaggio INPS 640/2026). Decorrenza dal mese successivo alla sottoscrizione del Patto di attivazione digitale (PAD).',
    'Reddito familiare ADI non coincide con il reddito in busta paga: si calcola dai dati DSU/ISEE con esclusioni e sommatorie proprie (trattamenti assistenziali detratti, prestazioni in godimento sommate). Il simulatore usa il valore che inserisci.',
    'Nella scala ogni altro componente va contato una sola volta, nella categoria che gli spetta: chi ha sia 60 anni sia disabilità non somma 0,40 + 0,50. Il primo componente vale 1 senza aggiunte.',
  ];
  if (scalaSenzaCap > capScala) avvisi.push(`Scala calcolata ${scalaSenzaCap.toLocaleString('it-IT')} ridotta al tetto ${capScala.toLocaleString('it-IT')}${p.disabilitaGrave ? ' (disabilità grave/non autosufficienza nel nucleo)' : ''}.`);
  if (p.affittoAnnuo > capAffitto) avvisi.push(`Quota B limitata al tetto affitto di ${capAffitto.toLocaleString('it-IT')} €/anno: serve contratto di locazione regolarmente registrato e canone risultante dalla DSU.`);
  if (minimoApplicato) avvisi.push('Applicato il beneficio minimo di 480 €/anno (40 €/mese) previsto dall’art. 3, comma 4, D.L. 48/2023, fermo il possesso dei requisiti.');
  avvisi.push('Non modellati: cittadinanza/residenza 5 anni (ultimi 2 continuativi), veicoli e altre esclusioni, disregard reddito da lavoro fino a 3.000 € lordi/anno in erogazione, ADI-Com, obblighi Patto di inclusione e sanzioni, contributo straordinario, Supporto Formazione e Lavoro.');
  return {
    scala, scalaSenzaCap, capScala, sogliaBase, sogliaQuotaA, sogliaRedditoAccesso,
    quotaAAnnua, quotaBAnnua, capAffitto, totaleAnnuo, importoMensile,
    primaMensilitaRinnovo: r2(importoMensile / 2), minimoApplicato,
    requisitiSimulatiOk: ok, limitePatrimonioMobiliare,
    motiviEsclusione: motivi, avvisi,
    dettaglio: [
      { voce: `Scala di equivalenza ADI (tetto ${capScala.toLocaleString('it-IT')})`, importo: scala },
      { voce: `Soglia quota A (${sogliaBase.toLocaleString('it-IT')} € × scala)`, importo: sogliaQuotaA },
      { voce: 'Quota A annua (integrazione reddito)', importo: quotaAAnnua },
      { voce: `Quota B annua (affitto, tetto ${capAffitto.toLocaleString('it-IT')} €)`, importo: quotaBAnnua },
      ...(minimoApplicato ? [{ voce: 'Minimo di legge 480 €/anno applicato', importo: 480 }] : []),
      { voce: ok ? 'ADI annuo simulato' : 'ADI annuo simulato (requisiti simulati non rispettati)', importo: totaleAnnuo },
      { voce: 'Importo mensile simulato (annuo ÷ 12)', importo: importoMensile },
      { voce: 'Prima mensilità di rinnovo (50%)', importo: r2(importoMensile / 2) },
    ],
  };
}

// ==========================================
// 17. Supporto per la Formazione e il Lavoro (SFL)
// D.L. 48/2023 art. 12 (conv. L. 85/2023), soglie e importo
// L. 207/2024 dal 1/1/2025: ISEE <= 10.140, reddito familiare
// < 10.140 x scala ISEE, indennita 500/mese max 12 mensilita,
// prorogabile di 12 con corso di formazione in corso.
// Verificato scheda INPS SFL 2026-12-30; L. 242/2026
// pubblicata GU 302 del 30/12/2026, nessuna modifica SFL.
// ==========================================
export interface SflParams {
  eta: number;
  isee: number;
  redditoFamiliare: number;
  scalaIsee: number;
  componentiNucleo: number;
  minorenni: number;
  componentiDisabilita: number;
  componentiDisabilitaGrave: number;
  patrimonioMobiliare?: number;
  patrimonioImmobiliare?: number;
  durataMesi: number;
  prorogaCorsoInCorso: boolean;
  haRequisitiAdi: boolean;
  componenteAdiNonInScala: boolean;
  riceveAltroSostegnoDisoccupazione: boolean;
}
export interface SflResult {
  importoMensile: number; mesiPagati: number; tettoMesi: number;
  totale: number; totaleMassimo: number;
  sogliaReddito: number; limitePatrimonioMobiliare: number;
  requisitiSimulatiOk: boolean;
  motiviEsclusione: string[]; avvisi: string[];
  dettaglio: { voce: string; importo: number }[];
}
export function calcolaSfl(p: SflParams): SflResult {
  if (!Number.isInteger(p.eta) || p.eta < 0 || p.eta > 120) throw new Error('Età: numero intero da 0 a 120.');
  const ints: [string, number, number][] = [
    ['Componenti del nucleo', p.componentiNucleo, 20],
    ['Minorenni', p.minorenni, 19],
    ['Componenti con disabilità', p.componentiDisabilita, 20],
    ['Componenti con disabilità grave/non autosufficienza', p.componentiDisabilitaGrave, 20],
    ['Durata del percorso (mesi)', p.durataMesi, 36],
  ];
  for (const [label, v, max] of ints)
    if (!Number.isInteger(v) || v < 0 || v > max) throw new Error(`${label}: numero intero da 0 a ${max}.`);
  if (p.componentiNucleo < 1) throw new Error('Componenti del nucleo: almeno 1.');
  if (p.durataMesi < 1) throw new Error('Durata del percorso: almeno 1 mese.');
  if (!(p.scalaIsee > 0) || p.scalaIsee > 10) throw new Error('Scala di equivalenza ISEE: valore maggiore di 0 e fino a 10 (es. 1, 1,57, 2,04).');
  const money: [string, number][] = [['ISEE', p.isee], ['Reddito familiare annuo', p.redditoFamiliare]];
  for (const [label, v] of money)
    if (!(v >= 0) || v > 500000) throw new Error(`${label}: valore da 0 a 500.000 €.`);
  if (p.patrimonioMobiliare !== undefined && (!(p.patrimonioMobiliare >= 0) || p.patrimonioMobiliare > 1000000))
    throw new Error('Patrimonio mobiliare: valore da 0 a 1.000.000 €, oppure lascia il campo vuoto.');
  if (p.patrimonioImmobiliare !== undefined && (!(p.patrimonioImmobiliare >= 0) || p.patrimonioImmobiliare > 5000000))
    throw new Error('Patrimonio immobiliare: valore da 0 a 5.000.000 €, oppure lascia il campo vuoto.');
  const r2 = (n: number) => Number(n.toFixed(2));
  const sogliaReddito = r2(10140 * p.scalaIsee);
  const limitePatrimonioMobiliare = (p.componentiNucleo === 1 ? 6000 : p.componentiNucleo === 2 ? 8000 : 10000)
    + 1000 * Math.max(0, p.minorenni - 2) + 5000 * p.componentiDisabilita + 7500 * p.componentiDisabilitaGrave;
  const motivi: string[] = [];
  if (p.eta < 18 || p.eta > 59) motivi.push('Il SFL è per singoli componenti di età compresa tra 18 e 59 anni: fuori da questa fascia non spetta (dai 60 anni valuta l’ADI se il nucleo ha i requisiti).');
  if (p.haRequisitiAdi && !p.componenteAdiNonInScala) motivi.push('Chi ha i requisiti per l’Assegno di Inclusione non accede al SFL: eccezione solo per il componente di nucleo ADI che partecipa volontariamente ai percorsi di lavoro e non è calcolato nella scala ADI.');
  if (p.riceveAltroSostegnoDisoccupazione) motivi.push('Il SFL è incompatibile con ADI, Reddito/Pensione di Cittadinanza e ogni altro strumento pubblico di integrazione o sostegno al reddito per la disoccupazione involontaria (quindi anche NASpI).');
  if (p.isee > 10140) motivi.push('ISEE in corso di validità superiore a 10.140 €: requisito economico non rispettato. L’attestazione scade il 31 dicembre: a gennaio rinnova la DSU.');
  if (!(p.redditoFamiliare < sogliaReddito)) motivi.push(`Reddito familiare non inferiore alla soglia di ${sogliaReddito.toLocaleString('it-IT', { minimumFractionDigits: 2 })} € (10.140 € × scala ISEE ${p.scalaIsee.toLocaleString('it-IT')}). Attenzione: pagine vecchie citano ancora 6.000 €, soglia superata dal 2025.`);
  if (p.patrimonioMobiliare !== undefined && !(p.patrimonioMobiliare < limitePatrimonioMobiliare))
    motivi.push(`Patrimonio mobiliare non inferiore al limite simulato di ${limitePatrimonioMobiliare.toLocaleString('it-IT')} € (6.000/8.000/10.000 € per 1/2/3+ componenti, più maggiorazioni).`);
  if (p.patrimonioImmobiliare !== undefined && p.patrimonioImmobiliare > 30000)
    motivi.push('Patrimonio immobiliare ai fini ISEE (esclusa la casa di abitazione fino a 150.000 € di valore IMU) sopra 30.000 €.');
  const ok = motivi.length === 0;
  const tettoMesi = p.prorogaCorsoInCorso ? 24 : 12;
  const mesiPagati = Math.min(p.durataMesi, tettoMesi);
  const totale = ok ? 500 * mesiPagati : 0;
  const avvisi: string[] = [
    'Simulazione non ufficiale con normativa vigente al 31 dicembre 2026 (D.L. 48/2023, soglie e importo L. 207/2024): 500 €/mese, non i 350 € pre-2025 che molte pagine mostrano ancora. La L. 242/2026 non risulta modificare importo e soglie SFL; ricontrolla su INPS per le istruzioni 2027.',
    'L’indennità spetta solo con effettiva partecipazione alle attività (formazione, qualificazione, politiche attive, progetti utili alla collettività, servizio civile universale) e solo per la durata del corso o dell’attività, pena decadenza: senza partecipazione il mese non è pagato.',
    'Massimo 12 mensilità, prorogabili di ulteriori 12 (24 totali, 12.000 €) solo se alla scadenza è ancora in corso un corso di formazione e con aggiornamento del Patto di servizio personalizzato.',
    'Domanda online INPS con DID, registrazione SIISL, Patto di attivazione digitale (almeno 3 agenzie per il lavoro) e Patto di servizio personalizzato al Centro per l’impiego. I requisiti devono restare per tutta la durata.',
  ];
  if (p.durataMesi > tettoMesi) avvisi.push(`Durata inserita ${p.durataMesi} mesi: pagati al massimo ${tettoMesi} mesi${p.prorogaCorsoInCorso ? ' con proroga' : ' senza proroga (attiva la proroga solo se a fine mese 12 il corso di formazione è ancora in corso)'}.`);
  avvisi.push('Non modellati: cittadinanza/residenza 5 anni (ultimi 2 continuativi), veicoli e altre esclusioni, condanne/misure cautelari, dimissioni volontarie nei 12 mesi, obbligo scolastico 18-29 anni, sanzioni/decadenza, offerte congrue, calcolo ADI. Verifica con INPS o Patronato.');
  return {
    importoMensile: ok ? 500 : 0, mesiPagati, tettoMesi, totale, totaleMassimo: 500 * tettoMesi,
    sogliaReddito, limitePatrimonioMobiliare, requisitiSimulatiOk: ok,
    motiviEsclusione: motivi, avvisi,
    dettaglio: [
      { voce: `Soglia reddito familiare (10.140 € × scala ISEE ${p.scalaIsee.toLocaleString('it-IT')})`, importo: sogliaReddito },
      { voce: 'Limite patrimonio mobiliare simulato', importo: limitePatrimonioMobiliare },
      { voce: 'Indennità mensile di partecipazione', importo: ok ? 500 : 0 },
      { voce: `Mensilità pagate (tetto ${tettoMesi})`, importo: mesiPagati },
      { voce: ok ? 'Totale simulato per la durata inserita' : 'Totale simulato (requisiti simulati non rispettati)', importo: totale },
      { voce: `Massimo con tetto ${tettoMesi} mesi`, importo: 500 * tettoMesi },
    ],
  };
}

// ==========================================
// 18. Regime forfettario
// L. 190/2014 art. 1 commi 54-89: reddito = ricavi/compensi
// incassati x coefficiente allegato 4; imposta sostitutiva
// 15% (5% nuova attivita) su reddito meno contributi
// obbligatori versati. Contributi 2026: INPS circ. 8/2026
// Gestione separata 26,07%/24% massimale 122.295; circ.
// 14/2026 artigiani 24% commercianti 24,48% minimale 18.808
// (+7,44 maternita, +1 punto oltre 56.224), riduzione 35%
// commi 77-84 solo artigiani/commercianti, maternita intera.
// Dal 2027 (L. 242/2026, art. 1, commi 30-31): soglia
// 100.000 imposte/addizionali, IVA ferma a 85.000, uscita
// immediata oltre 115.000 imposte / 100.000 IVA; per il
// solo 2027 limite redditi lavoro dipendente 35.000.
// ==========================================
export type GestioneForfettario = 'gestione-separata' | 'gestione-separata-altra' | 'artigiani' | 'commercianti' | 'cassa-altro';
export interface ForfettarioParams {
  ricavi: number;
  coefficiente: number; // percentuale 40-86
  aliquotaImposta: 15 | 5;
  gestione: GestioneForfettario;
  riduzione35: boolean;
  contributiManuali?: number;
  contributiVersati?: number;
}
export interface ForfettarioResult {
  redditoForfettario: number; contributiStimati: number;
  contributiDedotti: number; imponibile: number;
  impostaSostitutiva: number; totaleImpostaContributi: number;
  nettoStimato: number; aliquotaEffettivaPercentuale: number;
  avvisi: string[]; dettaglio: { voce: string; importo: number }[];
}
export function calcolaForfettario(p: ForfettarioParams): ForfettarioResult {
  if (!(p.ricavi > 0) || p.ricavi > 1000000) throw new Error('Ricavi/compensi incassati: valore maggiore di 0 e fino a 1.000.000 €.');
  if (![40, 54, 62, 67, 78, 86].includes(p.coefficiente)) throw new Error('Coefficiente di redditività: scegli una delle percentuali di legge 40, 54, 62, 67, 78 o 86%.');
  if (p.aliquotaImposta !== 15 && p.aliquotaImposta !== 5) throw new Error('Aliquota imposta sostitutiva: 15% ordinaria o 5% nuova attività.');
  if (p.riduzione35 && p.gestione !== 'artigiani' && p.gestione !== 'commercianti')
    throw new Error('La riduzione contributiva del 35% spetta solo ad artigiani e commercianti INPS, non a Gestione separata o casse professionali.');
  if (p.gestione === 'cassa-altro' && p.contributiManuali === undefined)
    throw new Error('Cassa professionale o altra gestione: inserisci i contributi annui stimati a mano.');
  for (const [label, v] of [['Contributi inseriti a mano', p.contributiManuali], ['Contributi già versati nell’anno', p.contributiVersati]] as const)
    if (v !== undefined && (!(v >= 0) || v > 500000)) throw new Error(`${label}: valore da 0 a 500.000 €, oppure lascia il campo vuoto.`);
  const r2 = (n: number) => { const x = n * 100; const f = Math.floor(x); const d = x - f;
    const c = d > 0.5 + 1e-9 ? f + 1 : d < 0.5 - 1e-9 ? f : (f % 2 === 0 ? f : f + 1); return c / 100; };
  const reddito = r2(p.ricavi * p.coefficiente / 100);
  let contributi = 0;
  if (p.gestione === 'gestione-separata' || p.gestione === 'gestione-separata-altra') {
    const aliquota = p.gestione === 'gestione-separata' ? 0.2607 : 0.24;
    contributi = r2(Math.min(reddito, 122295) * aliquota);
  } else if (p.gestione === 'artigiani' || p.gestione === 'commercianti') {
    const aliquota = p.gestione === 'artigiani' ? 0.24 : 0.2448;
    const base = Math.max(reddito, 18808);
    const ivs = aliquota * Math.min(base, 56224) + (aliquota + 0.01) * Math.max(0, base - 56224);
    contributi = r2((p.riduzione35 ? ivs * 0.65 : ivs) + 7.44);
  } else {
    contributi = r2(p.contributiManuali as number);
  }
  const dedotti = r2(Math.min(p.contributiVersati ?? contributi, reddito));
  const imponibile = r2(Math.max(0, reddito - dedotti));
  const imposta = r2(imponibile * p.aliquotaImposta / 100);
  const totale = r2(contributi + imposta);
  const avvisi: string[] = [
    'Simulazione non ufficiale: reddito = incassi × coefficiente di redditività (L. 190/2014, allegato 4, codici ATECO 2007); le spese reali non sono deducibili. Imposta sostitutiva 15% (5% solo per attività davvero nuova, anno di inizio + 4) su reddito meno contributi obbligatori versati nell’anno: sostituisce IRPEF, addizionali e IRAP.',
    'Contributi stimati con valori INPS 2026 (circolari 8/2026 e 14/2026): Gestione separata 26,07% o 24% con altra copertura/pensione, massimale 122.295 €; artigiani 24% e commercianti 24,48% su minimale 18.808 € più 7,44 € di maternità, +1 punto oltre 56.224 €. Le circolari 2027 (gennaio-febbraio) possono rivalutare minimale e massimale.',
    'Soglie dal 2027 (L. 242/2026, art. 1, commi 30-31, in vigore dal 1° gennaio 2027): accesso/permanenza con ricavi o compensi dell’anno precedente entro 100.000 € ai fini delle imposte sui redditi e delle addizionali; per l’IVA la soglia resta 85.000 €, quindi tra 85.000 e 100.000 € si conserva l’imposta sostitutiva ma con obblighi IVA ordinari dall’anno successivo. Uscita immediata nello stesso anno oltre 115.000 € ai fini imposte e oltre 100.000 € ai fini IVA. Per il solo 2027 il limite di redditi da lavoro dipendente e assimilato dell’anno precedente che preclude l’accesso sale a 35.000 € (comma 31), salvo cessazione. Spese per dipendenti/collaboratori entro 20.000 € lordi e altre cause di esclusione da verificare.',
  ];
  if (p.aliquotaImposta === 5) avvisi.push('Aliquota 5% solo se l’attività è davvero nuova: nessuna attività artistica/professionale/d’impresa nei 3 anni precedenti, non mera prosecuzione di lavoro dipendente/autonomo e, in caso di prosecuzione di attività altrui, ricavi dell’anno precedente entro la soglia. Vale per l’anno di inizio e i 4 successivi.');
  if (p.riduzione35) avvisi.push('Riduzione 35% applicata ai contributi IVS artigiani/commercianti (contributo di maternità 7,44 € dovuto per intero): va richiesta all’INPS, entro il 28 febbraio se l’attività è già avviata o subito dopo l’iscrizione se nuova, e comporta meno contributi accreditati ai fini pensionistici. Pagare meno contributi alza l’imponibile e quindi l’imposta.');
  if (p.ricavi > 115000) avvisi.push('Ricavi inseriti oltre 115.000 €: dal 2027 è la soglia di uscita immediata dal forfettario nello stesso anno ai fini delle imposte sui redditi (oltre 100.000 € ai fini IVA), L. 242/2026 commi 30-31. Il calcolo resta una simulazione aritmetica, non la conferma di poter restare nel regime.');
  else if (p.ricavi > 100000) avvisi.push('Ricavi inseriti oltre 100.000 €: sopra la soglia 2027 ai fini imposte (uscita dall’anno successivo; immediata ai fini IVA oltre 100.000 €, L. 242/2026 commi 30-31).');
  else if (p.ricavi > 85000) avvisi.push('Ricavi inseriti oltre 85.000 €: entro la soglia 2027 ai fini imposte (100.000 €), ma sopra la soglia IVA di 85.000 €: obblighi IVA ordinari dall’anno successivo (L. 242/2026 commi 30-31).');
  if ((p.gestione === 'artigiani' || p.gestione === 'commercianti') && reddito < 18808)
    avvisi.push('Reddito forfettario sotto il minimale INPS 2026 di 18.808 €: artigiani e commercianti pagano comunque il contributo fisso sul minimale (4.521,36 € artigiani, 4.611,64 € commercianti, maternità inclusa, prima dell’eventuale riduzione 35%).');
  if (p.contributiVersati !== undefined) avvisi.push('Imponibile calcolato deducendo i contributi già versati inseriti, non quelli stimati dovuti: la deduzione spetta per i contributi obbligatori versati nell’anno, fino a capienza del reddito. Il totale mostrato resta imposta + contributi stimati dovuti.');
  avvisi.push('Non modellati: acconti e saldo con scadenze F24, fatturazione elettronica, operazioni intra-UE e reverse charge, aliquote delle casse professionali, confronto con il regime ordinario, spese reali, cause di esclusione (inclusi redditi da lavoro dipendente/pensione oltre 35.000 € per l’accesso 2027, comma 31 L. 242/2026, salvo cessazione). Verifica con un commercialista.');
  return {
    redditoForfettario: reddito, contributiStimati: contributi,
    contributiDedotti: dedotti, imponibile, impostaSostitutiva: imposta,
    totaleImpostaContributi: totale, nettoStimato: r2(p.ricavi - totale),
    aliquotaEffettivaPercentuale: r2(totale / p.ricavi * 100), avvisi,
    dettaglio: [
      { voce: `Reddito forfettario (incassi × ${p.coefficiente}%)`, importo: reddito },
      { voce: 'Contributi previdenziali stimati dovuti (valori 2026)', importo: contributi },
      { voce: 'Contributi dedotti dall’imponibile (versati)', importo: dedotti },
      { voce: 'Imponibile imposta sostitutiva', importo: imponibile },
      { voce: `Imposta sostitutiva ${p.aliquotaImposta}%`, importo: imposta },
      { voce: 'Totale imposta + contributi stimati', importo: totale },
      { voce: 'Netto stimato prima delle spese reali (incassi − totale)', importo: r2(p.ricavi - totale) },
    ],
  };
}

export type TipoContrattoCedolare = 'libero' | 'concordato' | 'negozio-c1' | 'affitto-breve';
export type AnnoStipulaCedolare = 'prima-2027' | '2027' | 'proroga-rinnovo-2027';
export interface CedolareParams {
  canoneMensile: number; tipo: TipoContrattoCedolare; annoStipula: AnnoStipulaCedolare;
  comuneQualificato: boolean; inquilinoUnder36: boolean; capoluogoCittaMetropolitana: boolean;
  superficieMq?: number; secondaUnitaBreve: boolean; contrattoInterrottoAntiAbuse: boolean;
  quotaPercentuale: number; mesiAnno: number; altroReddito: number; addizionaliPercentuale: number;
}
function irpef2027(reddito: number) {
  if (reddito <= 0) return 0;
  return Math.min(reddito, 28000) * 0.23 + Math.max(0, Math.min(reddito, 55000) - 28000) * 0.33 + Math.max(0, reddito - 55000) * 0.43;
}
export function calcolaCedolareSecca(p: CedolareParams) {
  const r2 = (n: number) => Number(n.toFixed(2));
  if (!(p.canoneMensile > 0)) throw new Error('Inserisci un canone mensile maggiore di zero.');
  if (!(p.quotaPercentuale > 0 && p.quotaPercentuale <= 100)) throw new Error('La quota di proprietà deve essere tra 1 e 100%.');
  if (!Number.isInteger(p.mesiAnno) || p.mesiAnno < 1 || p.mesiAnno > 12) throw new Error('I mesi nell’anno devono essere un intero tra 1 e 12.');
  if (p.altroReddito < 0) throw new Error('L’altro reddito non può essere negativo.');
  if (p.addizionaliPercentuale < 0 || p.addizionaliPercentuale > 10) throw new Error('Le addizionali stimate devono essere tra 0 e 10%.');
  if (p.tipo === 'negozio-c1' && (p.superficieMq === undefined || !(p.superficieMq > 0))) throw new Error('Inserisci la superficie del negozio in metri quadrati.');
  const canoneAnnuo = r2(p.canoneMensile * 12);
  const avvisi: string[] = [
    'Simulazione non ufficiale: la cedolare secca sostituisce IRPEF, addizionali, imposta di registro e bollo su contratto, proroghe e risoluzione; in cambio il locatore rinuncia agli aggiornamenti del canone, incluso ISTAT. Nessuna deduzione per spese di agenzia, riparazioni o interessi del mutuo.',
    'Aliquote 2027 secondo L. 242/2026, art. 1, commi 23-24 (GU n. 302 del 30 dicembre 2026, in vigore dal 1° gennaio 2027): conta la data di stipula, non l’inizio della locazione; un contratto firmato a dicembre 2026 con decorrenza 2027 non rientra nelle aliquote ridotte né nei negozi C/1.',
  ];
  let aliquota: number | null = null; let motivo = '';
  if (p.tipo === 'libero') { aliquota = 21; motivo = 'Canone libero: aliquota ordinaria 21%.'; }
  else if (p.tipo === 'affitto-breve') {
    aliquota = p.secondaUnitaBreve ? 26 : 21;
    motivo = p.secondaUnitaBreve ? 'Affitto breve, seconda unità: 26%.' : 'Affitto breve, unità scelta al 21%.';
    avvisi.push('Locazioni brevi (fino a 30 giorni): 21% su una unità a scelta e 26% sulla seconda; dal 2026 oltre 2 appartamenti l’anno l’attività si presume imprenditoriale e la cedolare non si applica (Agenzia delle Entrate). CIN e ritenuta delle piattaforme non modellati in dettaglio.');
  } else if (p.tipo === 'concordato') {
    if (!p.comuneQualificato) { aliquota = 21; motivo = 'Canone concordato fuori dai comuni qualificati: cedolare ordinaria 21%, non l’aliquota ridotta.'; }
    else if (p.annoStipula === '2027' && p.contrattoInterrottoAntiAbuse) {
      aliquota = 10; motivo = 'Anti-abuso: contratto in corso al 30 settembre 2026 interrotto prima della scadenza tra le stesse parti (o nuovo conduttore residente/domiciliato o stesso nucleo familiare): aliquote 5%/1% escluse, resta il 10%.';
    } else if (p.annoStipula === '2027') {
      aliquota = p.inquilinoUnder36 ? 1 : 5;
      motivo = p.inquilinoUnder36
        ? 'Canone concordato stipulato nel 2027 con conduttore sotto i 36 anni alla stipula: 1% sui canoni dovuti dal 2027 al 2031, primo rinnovo incluso entro il 2031.'
        : 'Canone concordato stipulato nel 2027: 5% sui canoni dovuti dal 2027 al 2031, primo rinnovo incluso entro il 2031.';
    } else {
      aliquota = 10;
      motivo = p.annoStipula === 'proroga-rinnovo-2027'
        ? 'Contratto prorogato o rinnovato nel 2027: le aliquote 5%/1% non si applicano (comma 23, n. 6), resta il 10%.'
        : 'Canone concordato stipulato prima del 2027: aliquota 10%.';
    }
  } else {
    if (p.annoStipula !== '2027') motivo = 'Negozio C/1: la cedolare vale solo per contratti stipulati nel 2027; proroghe e rinnovi del 2027 sono esclusi. Resta la tassazione ordinaria IRPEF.';
    else if ((p.superficieMq as number) > 200) motivo = 'Negozio C/1 oltre 200 mq (pertinenze escluse): fuori dal perimetro della cedolare 2027. Resta la tassazione ordinaria IRPEF.';
    else if (p.contrattoInterrottoAntiAbuse) motivo = 'Anti-abuso: contratto non scaduto in corso al 30 settembre 2026 tra gli stessi soggetti per lo stesso immobile, interrotto prima della scadenza naturale: cedolare C/1 non applicabile.';
    else {
      aliquota = p.capoluogoCittaMetropolitana ? 10 : 21;
      motivo = p.capoluogoCittaMetropolitana
        ? 'Negozio C/1 fino a 200 mq stipulato nel 2027 in comune capoluogo di città metropolitana: 10%.'
        : 'Negozio C/1 fino a 200 mq stipulato nel 2027: 21%.';
      avvisi.push('Per i negozi C/1 il conduttore deve usare l’immobile esclusivamente per impresa commerciale, arte o professione e il locatore deve essere persona fisica fuori dall’esercizio di impresa, arte o professione. La legge non fissa un limite di anni per i C/1 come il 2031 dei concordati: durata e casi limite (contratto scaduto e rifatto con lo stesso inquilino) attendono chiarimenti dell’Agenzia delle Entrate.');
    }
  }
  const quota = p.quotaPercentuale / 100; const frazioneAnno = p.mesiAnno / 12;
  const impostaAnnua = aliquota === null ? null : r2(canoneAnnuo * aliquota / 100 * quota * frazioneAnno);
  const nettoAnnuo = impostaAnnua === null ? null : r2(canoneAnnuo * quota * frazioneAnno - impostaAnnua);
  let acconto: number | null = null; let accontoDettaglio = '';
  if (impostaAnnua !== null) {
    if (impostaAnnua <= 51.65) { acconto = 0; accontoDettaglio = 'Imposta entro 51,65 €: nessun acconto, solo saldo.'; }
    else if (impostaAnnua < 257.52) { acconto = impostaAnnua; accontoDettaglio = 'Acconto 100% in unica soluzione entro il 30 novembre (imposta sotto 257,52 €), se dovuta sulla base dell’anno precedente; saldo entro il 30 giugno successivo.'; }
    else { acconto = impostaAnnua; accontoDettaglio = `Acconto 100% dell’imposta dell’anno precedente: prima rata 40% (${r2(impostaAnnua * 0.4).toLocaleString('it-IT', { minimumFractionDigits: 2 })} €) entro il 30 giugno (30 luglio con +0,40%), seconda rata 60% (${r2(impostaAnnua * 0.6).toLocaleString('it-IT', { minimumFractionDigits: 2 })} €) entro il 30 novembre; saldo entro il 30 giugno successivo (+0,40% entro il 30 luglio). Codici F24: 1840 acconto prima rata, 1841 acconto seconda rata o unica soluzione, 1842 saldo.`; }
    avvisi.push('Nel primo anno di opzione per la cedolare non c’è acconto, perché manca la base dell’anno precedente: si paga il saldo. Lo split mostrato stima l’acconto a regime pari all’imposta calcolata.');
  }
  const concordatoQualificato = p.tipo === 'concordato' && p.comuneQualificato;
  const baseOrdinaria = r2(canoneAnnuo * (concordatoQualificato ? 0.665 : 0.95) * quota * frazioneAnno);
  const irpefOrdinaria = r2(irpef2027(p.altroReddito + baseOrdinaria) - irpef2027(p.altroReddito));
  const addizionali = r2(baseOrdinaria * p.addizionaliPercentuale / 100);
  const registroMeta = r2(canoneAnnuo * (concordatoQualificato ? 0.7 : 1) * 0.02 / 2 * quota * frazioneAnno);
  const totaleOrdinario = r2(irpefOrdinaria + addizionali + registroMeta);
  avvisi.push('Confronto ordinario stimato: base 95% del canone (66,5% = 95% × 70% per canone concordato in comune qualificato), scaglioni IRPEF 2027 (23% fino a 28.000 €, 33% fino a 55.000 € solo per il 2027, 43% oltre) applicati in modo marginale sopra l’altro reddito inserito, addizionali alla percentuale inserita (stima, non un’aliquota nazionale) e metà dell’imposta di registro del 2% (base 70% per i concordati). Non modellati: rendita catastale rivalutata come reddito minimo, società locatrici, sublocazione, A/10 e contratti non abitativi diversi dal C/1 2027, transitori e studenti alle aliquote ridotte (da confermare con chiarimenti Agenzia).');
  return {
    canoneAnnuo, aliquotaPercentuale: aliquota, cedolareApplicabile: aliquota !== null, motivo,
    impostaAnnua, nettoAnnuo, nettoMensile: nettoAnnuo === null ? null : r2(nettoAnnuo / 12),
    accontoStimato: acconto, accontoDettaglio,
    confrontoOrdinario: { baseImponibile: baseOrdinaria, irpef: irpefOrdinaria, addizionali, metaImpostaRegistro: registroMeta, totale: totaleOrdinario },
    risparmioVsOrdinario: impostaAnnua === null ? null : r2(totaleOrdinario - impostaAnnua),
    avvisi,
    dettaglio: [
      { voce: 'Canone annuo', importo: canoneAnnuo },
      ...(impostaAnnua === null ? [] : [{ voce: `Cedolare secca ${aliquota}% (quota e mesi applicati)`, importo: impostaAnnua }]),
      { voce: 'Tassazione ordinaria stimata (IRPEF + addizionali + metà registro)', importo: totaleOrdinario },
    ],
  };
}

export type ZonaClimatica = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export type UsoGasBonus = 'ac' | 'r' | 'acr';
export interface BonusSocialeParams {
  iseeOrdinario: number; figliCarico: number; componenti: number;
  luce: boolean; gas: boolean; gasUso: UsoGasBonus; zona: ZonaClimatica;
  acqua: boolean; tari: boolean; tariAnnuaDovuta?: number;
  teleriscaldamento: boolean; teleUso: 'r' | 'acr';
  intestataLuce: boolean; intestataGas: boolean; intestataAcqua: boolean; intestataTari: boolean; intestataTele: boolean;
  meseAttestazione: number; annoAttestazione: number;
}
// ARERA delibera 543/2026/R/com, Tabelle 1-2-4 XLSX transcribed cell-by-cell 2027-01-02.
const BONUS_LUCE_2027 = [
  { maxComponenti: 2, annuo: 200.75, giornaliero: 0.55 },
  { maxComponenti: 4, annuo: 262.80, giornaliero: 0.72 },
  { maxComponenti: Infinity, annuo: 288.35, giornaliero: 0.79 },
];
// [annuo, Q1 €/die, Q2, Q3, Q4]; trimestri 90/91/92/92 giorni, somma = annuo.
const BONUS_GAS_2027: Record<string, Record<1 | 2, Record<UsoGasBonus, number[]>>> = {
  AB: { 1: { ac: [52.83, 0.21, 0.11, 0.09, 0.17], r: [86.00, 0.70, 0.00, 0.00, 0.25], acr: [127.02, 0.84, 0.10, 0.08, 0.38] },
        2: { ac: [77.42, 0.31, 0.16, 0.14, 0.24], r: [93.24, 0.76, 0.00, 0.00, 0.27], acr: [159.77, 1.00, 0.15, 0.13, 0.48] } },
  C: { 1: { ac: [52.83, 0.21, 0.11, 0.09, 0.17], r: [110.67, 0.76, 0.05, 0.00, 0.41], acr: [151.68, 0.91, 0.14, 0.08, 0.54] },
       2: { ac: [77.42, 0.31, 0.16, 0.14, 0.24], r: [127.00, 0.87, 0.06, 0.00, 0.47], acr: [190.78, 1.11, 0.20, 0.12, 0.67] } },
  D: { 1: { ac: [52.83, 0.21, 0.11, 0.09, 0.17], r: [150.69, 0.96, 0.11, 0.00, 0.59], acr: [190.78, 1.11, 0.20, 0.08, 0.71] },
       2: { ac: [77.42, 0.31, 0.16, 0.14, 0.24], r: [174.29, 1.11, 0.13, 0.00, 0.68], acr: [238.07, 1.35, 0.27, 0.12, 0.88] } },
  E: { 1: { ac: [52.83, 0.21, 0.11, 0.09, 0.17], r: [174.55, 1.00, 0.09, 0.00, 0.83], acr: [238.27, 1.29, 0.19, 0.08, 1.06] },
       2: { ac: [77.42, 0.31, 0.16, 0.14, 0.24], r: [199.09, 1.14, 0.11, 0.00, 0.94], acr: [238.31, 1.25, 0.23, 0.12, 1.02] } },
  F: { 1: { ac: [52.83, 0.21, 0.11, 0.09, 0.17], r: [174.59, 0.95, 0.15, 0.03, 0.79], acr: [239.22, 1.24, 0.26, 0.11, 1.02] },
       2: { ac: [77.42, 0.31, 0.16, 0.14, 0.24], r: [199.15, 1.08, 0.17, 0.04, 0.90], acr: [238.35, 1.20, 0.29, 0.15, 0.98] } },
};
export function calcolaBonusSocialeBollette(p: BonusSocialeParams) {
  const r2 = (n: number) => Number(n.toFixed(2));
  if (!(p.iseeOrdinario >= 0)) throw new Error('Inserisci un ISEE ordinario valido (0 o più).');
  if (!Number.isInteger(p.figliCarico) || p.figliCarico < 0 || p.figliCarico > 20) throw new Error('I figli a carico devono essere un intero tra 0 e 20.');
  if (!Number.isInteger(p.componenti) || p.componenti < 1 || p.componenti > 20) throw new Error('I componenti del nucleo devono essere un intero tra 1 e 20.');
  if (!Number.isInteger(p.meseAttestazione) || p.meseAttestazione < 1 || p.meseAttestazione > 12) throw new Error('Il mese di attestazione deve essere tra 1 e 12.');
  if (p.tari && (p.tariAnnuaDovuta === undefined || !(p.tariAnnuaDovuta >= 0))) throw new Error('Inserisci la TARI/tariffa annua dovuta (0 se nessuna).');
  const soglia = p.figliCarico >= 4 ? 20000 : 9796;
  const eligible = p.iseeOrdinario <= soglia;
  const margine = r2(soglia - p.iseeOrdinario);
  const avvisi: string[] = [
    'Simulazione non ufficiale: soglie ISEE ordinario 9.796 € (20.000 € con almeno 4 figli a carico), delibera ARERA 2/2026/R/com, invariate nel 2027; importi luce/gas/teleriscaldamento 2027 dalla delibera ARERA 543/2026/R/com del 30 dicembre 2026 (Tabelle 1, 2 e 4). Non conta l’ISEE per prestazioni familiari neutralizzato usato per assegno unico e bonus nuovi nati: conta l’attestazione ISEE ordinario da DSU.',
    'Nessuna domanda per il disagio economico: DSU all’INPS, attestazione sotto soglia, il Sistema Informativo Integrato individua le forniture intestate ai componenti del nucleo. Bonus per 12 mesi, nuova DSU ogni anno; un solo bonus per servizio per nucleo. Importi annui pieni: con DSU a metà anno il credito è proporzionato ai giorni (luce a compensazione giornaliera, gas con tariffe giornaliere trimestrali).',
    'Il bonus luce è circa il 30% della spesa dell’utente medio imposte incluse e il gas circa il 15% al netto delle imposte: non sono il 30%/15% della tua bolletta.',
  ];
  if (!eligible) avvisi.push(`ISEE ordinario sopra la soglia di ${soglia.toLocaleString('it-IT')} €${p.figliCarico >= 4 ? ' (famiglia con almeno 4 figli a carico)' : ''}: nessun bonus sociale per disagio economico. Attenzione: 4 componenti non significa 4 figli a carico.`);
  const zeroIntestazione = (servizio: string) => avvisi.push(`${servizio}: fornitura non intestata a un componente del nucleo ISEE (es. contratto del proprietario di casa in affitto): bonus non riconosciuto su quella fornitura, importo azzerato.`);
  const fasciaLuce = BONUS_LUCE_2027.find(f => p.componenti <= f.maxComponenti) as typeof BONUS_LUCE_2027[number];
  let luceAnnuo = 0;
  if (eligible && p.luce) { if (p.intestataLuce) luceAnnuo = fasciaLuce.annuo; else zeroIntestazione('Luce'); }
  const zonaKey = (p.zona === 'A' || p.zona === 'B') ? 'AB' : p.zona;
  const classeGas: 1 | 2 = p.componenti <= 4 ? 1 : 2;
  const rigaGas = BONUS_GAS_2027[zonaKey][classeGas][p.gasUso];
  const giorniTrimestri = [90, 91, 92, 92];
  let gasAnnuo = 0; let gasTrimestri = [0, 0, 0, 0];
  if (eligible && p.gas) {
    if (p.intestataGas) { gasAnnuo = rigaGas[0]; gasTrimestri = giorniTrimestri.map((g, i) => r2(g * rigaGas[i + 1])); }
    else zeroIntestazione('Gas');
  }
  if (p.gas) avvisi.push('Gas: solo gas naturale di rete (niente GPL/bombole), contatore di classe non superiore a G6, uso cottura/acqua calda e/o riscaldamento; fornitura attiva o sospesa per morosità. Il credito è stagionale: tariffe giornaliere trimestrali più alte in inverno, mai una media mensile piatta. Fornitura condominiale/centralizzata: contributo una tantum con bonifico domiciliato, non sconto in bolletta (qui solo segnalato, non modellato nel dettaglio).');
  let acquaLitriGiorno = 0;
  if (eligible && p.acqua) { if (p.intestataAcqua) acquaLitriGiorno = 50 * p.componenti; else zeroIntestazione('Acqua'); }
  if (p.acqua) avvisi.push('Acqua: 50 litri a persona al giorno gratuiti (acquedotto, fognatura, depurazione), uso domestico residente; il valore in euro dipende dalle tariffe locali del gestore, non esiste un importo nazionale.');
  let tariSconto = 0;
  if (eligible && p.tari) {
    if (p.intestataTari) tariSconto = r2((p.tariAnnuaDovuta as number) * 0.25);
    else zeroIntestazione('TARI/rifiuti');
  }
  if (p.tari) avvisi.push(`TARI/rifiuti: sconto 25% della TARI o tariffa corrispettiva dovuta per l’anno di competenza dell’attestazione (${p.annoAttestazione}), una sola utenza domestica per nucleo intestata a un componente (non necessariamente residente), mai sopra la spesa effettiva; senza addebito TARI niente bonus. Erogazione l’anno successivo (${p.annoAttestazione + 1}), di norma nel documento di riscossione emesso entro il 30 giugno: tieni separati anno attestazione, anno spesa e anno erogazione. Base da inserire: importo dovuto al netto di IVA se dovuta, ricalcoli di anni precedenti e voci estranee al servizio rifiuti.`);
  // Tabella 4 teleriscaldamento = righe gas riscaldamento / acqua calda+riscaldamento.
  const rigaTele = BONUS_GAS_2027[zonaKey][classeGas][p.teleUso];
  let teleAnnuo = 0;
  if (eligible && p.teleriscaldamento) { if (p.intestataTele) teleAnnuo = rigaTele[0]; else zeroIntestazione('Teleriscaldamento'); }
  if (p.teleriscaldamento) avvisi.push('Teleriscaldamento: stesse soglie ISEE, importi 2027 della Tabella 4 ARERA uguali alle righe gas riscaldamento/acqua calda+riscaldamento; primo accredito entro ottobre 2027 per 2026 e gennaio-giugno 2027 insieme, in bolletta per i clienti diretti e con bonifico per i condominiali (delibera 385/2026/R/tlr). L’importo mostrato è l’annualità 2027.');
  const contributoVolontarioFlag = !eligible && p.iseeOrdinario <= 25000;
  if (contributoVolontarioFlag) avvisi.push('Contributo volontario venditori (2026-2027): con ISEE fino a 25.000 € e senza bonus sociale, il venditore di luce può (non deve) riconoscere uno sconto pari alla componente PE sui consumi del primo bimestre, se quel bimestre non supera 0,5 MWh e i 12 mesi precedenti restano sotto 3 MWh (max circa 60 €). Non è un diritto e non è sommato al totale.');
  avvisi.push('Il contributo straordinario di 115 € era solo per il 2026 (titolari del bonus elettrico al 21 febbraio 2026): nel 2027 non si ripete. Bonus disagio fisico (apparecchiature elettromedicali salvavita): a domanda al Comune/CAF con certificato ASL, senza limite ISEE, 204,40-649,70 €/anno nel 2027 (Tabella 3) — qui solo segnalato, non modellato. Non modellati: forniture indirette/condominiali nel dettaglio, riduzioni comunali, ISEE corrente, GPL e altri combustibili, elenco venditori aderenti al contributo volontario.');
  const mesi = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  const meseNome = (offset: number) => mesi[(p.meseAttestazione - 1 + offset) % 12];
  const timing = eligible ? {
    luceGas: `attestazione a ${mesi[p.meseAttestazione - 1]} ${p.annoAttestazione}: sconto in bolletta circa 3-4 mesi dopo (${meseNome(3)}-${meseNome(4)}), per 12 mesi`,
    acqua: `acqua circa 6 mesi dopo l’attestazione (${meseNome(6)})`,
    tari: p.tari ? `TARI: sconto sulla spesa ${p.annoAttestazione} erogato nel ${p.annoAttestazione + 1}` : '',
    tele: p.teleriscaldamento ? 'teleriscaldamento: primo accredito entro ottobre 2027 (2026 + gennaio-giugno 2027)' : '',
  } : { luceGas: '', acqua: '', tari: '', tele: '' };
  const totaleLuceGas = r2(luceAnnuo + gasAnnuo);
  return {
    eligible, soglia, margine,
    luce: { annuo: luceAnnuo, giornaliero: eligible && p.luce && p.intestataLuce ? fasciaLuce.giornaliero : 0, ogni30Giorni: eligible && p.luce && p.intestataLuce ? r2(fasciaLuce.giornaliero * 30) : 0 },
    gas: { annuo: gasAnnuo, trimestri: gasTrimestri, tariffeGiornaliere: rigaGas.slice(1) },
    acqua: { litriGiorno: acquaLitriGiorno, litriAnno: acquaLitriGiorno * 365, metriCubiAnno: r2(acquaLitriGiorno * 365 / 1000) },
    tari: { sconto: tariSconto, annoSpesa: p.annoAttestazione, annoErogazione: p.annoAttestazione + 1 },
    teleriscaldamento: { annuo: teleAnnuo },
    totaleLuceGas, contributoVolontarioFlag, timing, avvisi,
    dettaglio: [
      ...(p.luce ? [{ voce: `Bonus luce 2027 (${p.componenti} componenti)`, importo: luceAnnuo }] : []),
      ...(p.gas ? [{ voce: `Bonus gas 2027 (zona ${p.zona}, ${p.componenti <= 4 ? 'fino a 4' : 'oltre 4'} componenti)`, importo: gasAnnuo }] : []),
      { voce: 'Totale annuo luce + gas', importo: totaleLuceGas },
      ...(p.teleriscaldamento ? [{ voce: 'Bonus teleriscaldamento, annualità 2027 (accredito entro ott 2027)', importo: teleAnnuo }] : []),
      ...(p.tari ? [{ voce: `Sconto TARI 25% (spesa ${p.annoAttestazione}, erogato ${p.annoAttestazione + 1})`, importo: tariSconto }] : []),
    ],
  };
}
