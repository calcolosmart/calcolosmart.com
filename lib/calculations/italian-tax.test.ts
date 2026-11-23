import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generaCodiceFiscale,
  calcolaCarattereDiControllo,
  calcolaBolloAuto,
  calcolaTfr,
  calcolaStipendioNetto,
  simulaIsee,
  calcolaRataMutuo,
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
