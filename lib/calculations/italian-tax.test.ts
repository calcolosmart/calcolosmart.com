import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generaCodiceFiscale,
  calcolaCarattereDiControllo,
  calcolaBolloAuto,
  calcolaTfr,
  calcolaStipendioNetto,
  simulaIsee,
  calcolaIseeDuale,
  calcolaRataMutuo,
  calcolaTredicesima,
  calcolaAssegnoUnico,
} from './italian-tax';

test('calcolaCarattereDiControllo generates correct control character', () => {
  // Esempio noto: Mario Rossi nato a Roma 10/01/1980 M -> RSSMRA80A10H501 -> Control character is W
  // RSS MRA 80A10 H501
  const cin = calcolaCarattereDiControllo('RSSMRA80A10H501');
  assert.equal(cin, 'W');
});

test('generaCodiceFiscale produces valid 16-character code', () => {
  const res = generaCodiceFiscale({
    nome: 'Mario',
    cognome: 'Rossi',
    dataNascita: '1980-01-10',
    sesso: 'M',
    codiceComune: 'H501',
  });
  assert.equal(res.codiceFiscale, 'RSSMRA80A10H501W');
});

test('calcolaBolloAuto computes standard and superbollo', () => {
  // 100 kW in Lombardia: 100 * 2.58 = 258
  const base = calcolaBolloAuto({
    kw: 100,
    classeAmbientale: 'Euro 6',
    regione: 'Lombardia',
  });
  assert.equal(base.bolloBase, 258);
  assert.equal(base.superbollo, 0);

  // 200 kW (15 kW over 185 kW) in Lombardia
  const superB = calcolaBolloAuto({
    kw: 200,
    classeAmbientale: 'Euro 6',
    regione: 'Lombardia',
    anniVeicolo: 2,
  });
  assert.equal(superB.superbollo, 15 * 20); // 300€
});

test('calcolaTfr computes gross and net estimate', () => {
  const tfr = calcolaTfr({
    retribuzioneAnnuaLorda: 27000,
    anniServizio: 5,
  });
  assert.ok(tfr.tfrLordoTotale > 10000);
  assert.ok(tfr.tfrNettoStimato > 7500);
});

test('calcolaStipendioNetto computes Italian IRPEF 2024/2025/2026', () => {
  const net = calcolaStipendioNetto({
    ral: 30000,
    mensilita: 13,
  });
  assert.ok(net.nettoAnnuo > 20000 && net.nettoAnnuo < 25000);
  assert.ok(net.nettoMensile > 1500 && net.nettoMensile < 2000);
});

test('simulaIsee calculates ISE and ISEE', () => {
  const isee = simulaIsee({
    componentiNucleo: 3,
    redditoComplessivoFamiliare: 35000,
    patrimonioMobiliare: 15000,
    patrimonioImmobiliare: 0,
  });
  assert.ok(isee.valoreIsee > 10000);
  assert.equal(isee.scalaEquivalenza, 2.04);
});


test('calcolaIseeDuale matches verified ordinario/familiare example', () => {
  // Nucleo 4, 2 figli, ISR 30.000, mobiliare 15.000 (franchigia 10.000),
  // casa IMU 150.000, mutuo 40.000 -> casa netta 110.000.
  // Ordinario: casa rilevante (110.000-52.500)*2/3=38.333,33; ISP 43.333,33;
  // ISE 38.666,67; scala 2,46 -> 15.718,16.
  // Familiare: franchigia 91.500+2.500=94.000; casa rilevante 10.666,67;
  // ISP 15.666,67; ISE 33.133,33; scala 2,56 -> 12.942,71.
  const r = calcolaIseeDuale({
    componentiNucleo: 4,
    figliConviventi: 2,
    redditoDsu: 30000,
    patrimonioMobiliare: 15000,
    casaAbitazioneImu: 150000,
    mutuoResiduoCasa: 40000,
  });
  assert.equal(r.ordinario.valoreIsee, 15718.16);
  assert.equal(r.prestazioniFamiliari.valoreIsee, 12942.71);
  assert.equal(r.ordinario.scalaEquivalenza, 2.46);
  assert.equal(r.prestazioniFamiliari.scalaEquivalenza, 2.56);
  assert.equal(r.franchigiaMobiliare, 10000);
});

test('calcolaIseeDuale applies titoli exclusion, canone cap and capoluogo franchigia', () => {
  const r = calcolaIseeDuale({
    componentiNucleo: 3,
    figliConviventi: 3,
    redditoDsu: 20000,
    patrimonioMobiliare: 80000,
    titoliStatoPostali: 60000,
    canoneLocazioneAnnuo: 9000,
  });
  assert.equal(r.titoliEsclusi, 50000);
  assert.equal(r.deduzioneCanone, 7500);
  assert.equal(r.ordinario.isr, 12500);
  const metro = calcolaIseeDuale({
    componentiNucleo: 2,
    figliConviventi: 1,
    redditoDsu: 25000,
    patrimonioMobiliare: 0,
    casaAbitazioneImu: 130000,
    capoluogoCittaMetropolitana: true,
  });
  assert.equal(metro.prestazioniFamiliari.franchigiaCasa, 120000);
  assert.equal(metro.prestazioniFamiliari.casaRilevante, 6666.67);
});

test('calcolaRataMutuo calculates French amortization mortgage installment', () => {
  // 100,000 € at 3% for 20 years (240 months)
  const mutuo = calcolaRataMutuo({
    prezzoImmobile: 125000,
    anticipo: 25000,
    tassoAnnuoPercent: 3.0,
    durataAnni: 20,
  });
  assert.equal(mutuo.importoFinanziato, 100000);
  // Monthly installment around 554.60 €
  assert.equal(Math.round(mutuo.rataMensile), 555);
  assert.ok(mutuo.pianoAmmortamentoSintesi.length > 10);
});

test('calcolaTredicesima matches verified 2026 examples', () => {
  // €2.000/month gross, full year -> netta €1.398,47
  const a = calcolaTredicesima({ retribuzioneMensileLorda: 2000, mesiMaturati: 12 });
  assert.equal(a.tredicesimaLorda, 2000);
  assert.equal(a.contributiInps, 183.8);
  assert.equal(a.imponibileIrpef, 1816.2);
  assert.equal(a.irpefTrattenuta, 417.73);
  assert.equal(a.tredicesimaNetta, 1398.47);
  // RAL 35.000 on 13 mensilità -> netta €1.871,41 (second monthly bracket)
  const b = calcolaTredicesima({ ral: 35000, mensilita: 13, mesiMaturati: 12 });
  assert.equal(b.tredicesimaLorda, 2692.31);
  assert.equal(b.tredicesimaNetta, 1871.41);
  // Pro-rata 9/12 of €2.000 -> lorda €1.500, netta €1.048,86
  const c = calcolaTredicesima({ retribuzioneMensileLorda: 2000, mesiMaturati: 9 });
  assert.equal(c.tredicesimaLorda, 1500);
  assert.equal(c.tredicesimaNetta, 1048.86);
  assert.throws(() => calcolaTredicesima({ retribuzioneMensileLorda: 0, mesiMaturati: 12 }));
  assert.throws(() => calcolaTredicesima({ retribuzioneMensileLorda: 2000, mesiMaturati: 13 }));
});

test('calcolaAssegnoUnico matches verified 2026/2027 examples', () => {
  const base = {
    figliSotto1Anno: 0,
    figli1a3Anni: 0,
    figli4a17Anni: 2,
    figli18a20Anni: 0,
    figliDisabilitaMedia: 0,
    figliDisabilitaGrave: 0,
    figliDisabilitaNonAutosufficienza: 0,
    entrambiGenitoriLavorano: true,
    madreUnder21: false,
  };
  // ISEE familiare 12.942,71, 2 minorenni, entrambi lavoratori -> 477,40 (2026)
  const a = calcolaAssegnoUnico({ ...base, anno: 2026, isee: 12942.71 });
  assert.equal(a.totaleMensile, 477.4);
  // Stima 2027 +3,2% -> 492,60; senza ISEE -> minimi 120,40
  assert.equal(calcolaAssegnoUnico({ ...base, anno: 2027, isee: 12942.71 }).totaleMensile, 492.6);
  assert.equal(calcolaAssegnoUnico({ ...base, anno: 2027, isee: null }).totaleMensile, 120.4);
  // Fascia ISEE 25.000 (tabella INPS: 165,90 + 25,90) -> 383,60
  assert.equal(calcolaAssegnoUnico({ ...base, anno: 2026, isee: 25000 }).totaleMensile, 383.6);
  // Tre figli, uno sotto 1 anno, importi pieni, un genitore lavoratore -> 812,40
  const c = calcolaAssegnoUnico({
    ...base,
    anno: 2026,
    isee: 10000,
    figliSotto1Anno: 1,
    entrambiGenitoriLavorano: false,
  });
  assert.equal(c.totaleMensile, 812.4);
  assert.throws(() => calcolaAssegnoUnico({ ...base, anno: 2026, isee: -1 }));
  assert.throws(() =>
    calcolaAssegnoUnico({ ...base, anno: 2026, isee: 10000, figli4a17Anni: 0 }),
  );
});
