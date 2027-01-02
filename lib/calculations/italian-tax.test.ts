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
  calcolaBonusAsiloNido,
  calcolaBonusNuoviNati,
  calcolaBonusMamme,
  calcolaCongedoParentale,
  calcolaMaternitaPaternita,
  calcolaNaspi,
  calcolaImu,
  calcolaAdi,
  calcolaSfl,
  calcolaForfettario,
  calcolaCedolareSecca,
  calcolaBonusSocialeBollette,
  coefficienteImu,
  calcolaIseeNeutralizzato,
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

  // Superbollo: scadenza 2026 soglia 185 kW; scadenza 2027 soglia 200 kW
  // (L. 242/2026, comma 147, solo 2027).
  const super2026 = calcolaBolloAuto({ kw: 200, classeAmbientale: 'Euro 6', regione: 'Lombardia', anniVeicolo: 2, annoScadenza: 2026 });
  assert.equal(super2026.superbollo, 15 * 20); // 300€
  const super2027 = calcolaBolloAuto({ kw: 200, classeAmbientale: 'Euro 6', regione: 'Lombardia', anniVeicolo: 2, annoScadenza: 2027 });
  assert.equal(super2027.superbollo, 0);
  const super210 = calcolaBolloAuto({ kw: 210, classeAmbientale: 'Euro 6', regione: 'Lombardia', anniVeicolo: 2, annoScadenza: 2027 });
  assert.equal(super210.superbollo, 10 * 20); // 200€, non 500€
  // Esenzione 2027 commi 5-13: 75 kW benzina persona fisica unico assicurato
  const esente = calcolaBolloAuto({ kw: 75, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2027 });
  assert.equal(esente.esenteBollo, true);
  assert.equal(esente.totaleDovuto, 0);
  assert.ok(esente.bolloOrdinarioStimato > 0);
  assert.equal(calcolaBolloAuto({ kw: 85, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2027 }).esenteBollo, false);
  assert.equal(calcolaBolloAuto({ kw: 75, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2027, personaFisica: false }).esenteBollo, false);
  assert.equal(calcolaBolloAuto({ kw: 75, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2027, veicoloEsenteDesignato: false }).esenteBollo, false);
  assert.equal(calcolaBolloAuto({ kw: 75, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2026 }).esenteBollo, false);
  assert.equal(calcolaBolloAuto({ kw: 75, classeAmbientale: 'Euro 6', regione: 'Lombardia', annoScadenza: 2027, assicurato: false }).esenteBollo, false);
});

test('calcolaTfr computes gross and net estimate', () => {
  const tfr = calcolaTfr({
    retribuzioneAnnuaLorda: 27000,
    anniServizio: 5,
  });
  assert.ok(tfr.tfrLordoTotale > 10000);
  assert.ok(tfr.tfrNettoStimato > 7500);
});

test('calcolaStipendioNetto IRPEF 2027 brackets (L. 242/2026 comma 29)', () => {
  // RAL 70.000 -> imponibile 63.567; IRPEF lorda 2027 =
  // 6.440 + 27.000x33% + 8.567x43% = 19.033,81 (2026: 19.533,81).
  const alto = calcolaStipendioNetto({ ral: 70000, mensilita: 13 });
  assert.equal(alto.imponibileIrpef, 63567);
  assert.equal(alto.irpefLorda, 19033.81);
  assert.equal(alto.detrazioniLavoroDipendente, 0);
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

test('calcolaTredicesima matches verified examples, 2027 monthly brackets', () => {
  // Mensile 6.000 -> imponibile 5.448,60; IRPEF 2027 = 536,67 + 742,50 +
  // 865,27x43% = 1.651,23; netta 3.797,37.
  const alta = calcolaTredicesima({ retribuzioneMensileLorda: 6000, mesiMaturati: 12 });
  assert.equal(alta.irpefTrattenuta, 1651.23);
  assert.equal(alta.tredicesimaNetta, 3797.37);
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

test('calcolaBonusAsiloNido matches verified INPS examples', () => {
  // ISEE familiare 12.942,71, nato dal 2024, retta 520, 11 mesi -> 3.600
  const a = calcolaBonusAsiloNido({ anno: 2026, natoDal2024: true, iseeNeutralizzato: 12942.71, rettaMensile: 520, mesiRichiesti: 11 });
  assert.equal(a.tettoAnnuo, 3600);
  assert.equal(a.rimborsoMensile, 327.27);
  assert.equal(a.totaleRimborso, 3600);
  assert.equal(a.costoResiduoMensile, 192.73);
  assert.equal(a.costoResiduoTotale, 2120);
  // Retta sotto il tetto: rimborso integrale, 280 x 10 = 2.800
  const b = calcolaBonusAsiloNido({ anno: 2026, natoDal2024: true, iseeNeutralizzato: 12942.71, rettaMensile: 280, mesiRichiesti: 10 });
  assert.equal(b.totaleRimborso, 2800);
  assert.equal(b.costoResiduoTotale, 0);
  // Senza ISEE: minimo 1.500; rinnovare vale 2.100 in questo esempio
  const c = calcolaBonusAsiloNido({ anno: 2026, natoDal2024: true, iseeNeutralizzato: null, rettaMensile: 520, mesiRichiesti: 11 });
  assert.equal(c.totaleRimborso, 1500);
  assert.equal(a.totaleRimborso - c.totaleRimborso, 2100);
  // Bordi fascia: 40.000,00 pieno, 40.000,01 minimo
  assert.equal(calcolaBonusAsiloNido({ anno: 2027, natoDal2024: true, iseeNeutralizzato: 40000, rettaMensile: 520, mesiRichiesti: 11 }).tettoAnnuo, 3600);
  assert.equal(calcolaBonusAsiloNido({ anno: 2027, natoDal2024: true, iseeNeutralizzato: 40000.01, rettaMensile: 520, mesiRichiesti: 11 }).tettoAnnuo, 1500);
  // Pre-2024: 25.000,99 -> 3.000; 25.001 -> 2.500
  assert.equal(calcolaBonusAsiloNido({ anno: 2026, natoDal2024: false, iseeNeutralizzato: 25000.99, rettaMensile: 520, mesiRichiesti: 11 }).totaleRimborso, 3000);
  assert.equal(calcolaBonusAsiloNido({ anno: 2026, natoDal2024: false, iseeNeutralizzato: 25001, rettaMensile: 520, mesiRichiesti: 11 }).totaleRimborso, 2500);
  // Mesi limitati a 11; rimborso mai oltre la retta
  const d = calcolaBonusAsiloNido({ anno: 2026, natoDal2024: true, iseeNeutralizzato: 10000, rettaMensile: 100, mesiRichiesti: 12 });
  assert.equal(d.mesiApplicati, 11);
  assert.equal(d.mesiLimitatiA11, true);
  assert.equal(d.totaleRimborso, 1100);
  assert.throws(() => calcolaBonusAsiloNido({ anno: 2027, natoDal2024: false, iseeNeutralizzato: 10000, rettaMensile: 520, mesiRichiesti: 11 }));
  assert.throws(() => calcolaBonusAsiloNido({ anno: 2026, natoDal2024: true, iseeNeutralizzato: 10000, rettaMensile: 0, mesiRichiesti: 11 }));
});

test('calcolaIseeNeutralizzato matches the INPS example', () => {
  // 41.000 - (3.100 / 3,10) = 40.000 -> fascia piena per i nati dal 2024
  assert.equal(calcolaIseeNeutralizzato(41000, 3100, 3.1), 40000);
  assert.throws(() => calcolaIseeNeutralizzato(41000, 3100, 0));
});

test('calcolaBonusNuoviNati matches verified INPS examples and deadlines', () => {
  // Famiglia esempio: ISEE familiare 12.942,71, nascita 15/12/2026 -> 1.000, scadenza 14/04/2027
  const a = calcolaBonusNuoviNati({ dataEvento: '2026-12-15', iseeNeutralizzato: 12942.71, numeroFigli: 1, oggi: '2026-12-23' });
  assert.equal(a.spettante, true);
  assert.equal(a.totale, 1000);
  assert.equal(a.margineSoglia, 27057.29);
  assert.equal(a.scadenzaDomanda, '2027-04-14');
  assert.equal(a.giorniRimanenti, 112);
  assert.equal(a.scaduta, false);
  // Gemelli: due domande, 2.000
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-12-15', iseeNeutralizzato: 12942.71, numeroFigli: 2, oggi: '2026-12-23' }).totale, 2000);
  // Neutralizzazione bordo: 41.000 - (3.100/3,10) = 40.000 -> spettante; 40.500 -> 0, eccedenza 500
  const neutro = calcolaIseeNeutralizzato(41000, 3100, 3.1);
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: neutro, numeroFigli: 1, oggi: '2026-06-02' }).totale, 1000);
  const sopra = calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: 40500, numeroFigli: 1, oggi: '2026-06-02' });
  assert.equal(sopra.totale, 0);
  assert.equal(sopra.eccedenzaSoglia, 500);
  // Bordi soglia e assenza ISEE (nessun minimo)
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: 40000, numeroFigli: 1, oggi: '2026-06-02' }).spettante, true);
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: 40000.01, numeroFigli: 1, oggi: '2026-06-02' }).spettante, false);
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: null, numeroFigli: 1, oggi: '2026-06-02' }).totale, 0);
  // Evento prima del 2025
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2024-12-31', iseeNeutralizzato: 10000, numeroFigli: 1, oggi: '2025-01-10' }).totale, 0);
  // Aritmetica scadenze: 31/12/2026 -> 30/04/2027; 01/01/2027 -> 01/05/2027
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-12-31', iseeNeutralizzato: 10000, numeroFigli: 1, oggi: '2027-01-01' }).scadenzaDomanda, '2027-04-30');
  const e2027 = calcolaBonusNuoviNati({ dataEvento: '2027-01-01', iseeNeutralizzato: 10000, numeroFigli: 1, oggi: '2027-01-02' });
  assert.equal(e2027.scadenzaDomanda, '2027-05-01');
  assert.equal(e2027.evento2027, true);
  // Scaduta: oltre 120 giorni
  assert.equal(calcolaBonusNuoviNati({ dataEvento: '2026-01-01', iseeNeutralizzato: 10000, numeroFigli: 1, oggi: '2026-12-23' }).scaduta, true);
  assert.throws(() => calcolaBonusNuoviNati({ dataEvento: '2026-02-30', iseeNeutralizzato: 10000, numeroFigli: 1 }));
  assert.throws(() => calcolaBonusNuoviNati({ dataEvento: '2026-06-01', iseeNeutralizzato: 10000, numeroFigli: 0 }));
});

test('calcolaBonusMamme matches verified spec examples and edges', () => {
  // Esempio 1: 2 figli (minore 7), indeterminato, reddito 35.000, 12 mesi -> 720 (2026)
  const a = calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'dipendente-indeterminato', redditoLavoro: 35000, mesiLavorati: 12, oggi: '2026-12-24' });
  assert.equal(a.spettante, true);
  assert.equal(a.importoMensile, 60);
  assert.equal(a.totale, 720);
  assert.equal(a.tettoAnnuo, 720);
  assert.equal(a.margineReddito, 5000);
  assert.equal(a.giorniAllaScadenza2026, 7);
  assert.equal(a.scadenza2026Superata, false);
  // 8 mesi -> 480; confronto 2027 in attesa -> 800, differenza +320
  const b = calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'dipendente-indeterminato', redditoLavoro: 35000, mesiLavorati: 8, oggi: '2026-12-24' });
  assert.equal(b.totale, 480);
  assert.equal(b.confrontoAltroAnno.totale, 800);
  // 2027 in attesa, 12 mesi -> 1.200 (+480 rispetto al 2026)
  const c = calcolaBonusMamme({ anno: 2027, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'dipendente-indeterminato', redditoLavoro: 35000, mesiLavorati: 12, oggi: '2026-12-24' });
  assert.equal(c.totale, 1200);
  assert.equal(c.annoInAttesaDiLegge, false); // L. 242/2026 vigente
  assert.equal(c.confrontoAltroAnno.totale, 720);
  assert.equal(c.confrontoAltroAnno.differenza, -480);
  assert.equal(a.confrontoAltroAnno.differenza, 480);
  // Esempio 2: 3 figli indeterminato -> 2026 zero (esonero IVS), 2027 in attesa 1.200
  const d = calcolaBonusMamme({ anno: 2026, numeroFigli: 3, etaFiglioMinore: 5, tipoLavoro: 'dipendente-indeterminato', redditoLavoro: 35000, mesiLavorati: 12, oggi: '2026-12-24' });
  assert.equal(d.totale, 0);
  assert.equal(d.codiceMotivo, 'esonero-ivs-2026');
  assert.equal(d.esoneroIvs2026, true);
  assert.equal(d.confrontoAltroAnno.totale, 1200);
  assert.equal(calcolaBonusMamme({ anno: 2027, numeroFigli: 3, etaFiglioMinore: 5, tipoLavoro: 'dipendente-indeterminato', redditoLavoro: 35000, mesiLavorati: 12 }).totale, 1200);
  // Esempio 3: 3 figli autonoma reddito 45.000 -> 2026 zero (eccedenza 5.000), 2027 in attesa 1.200 senza limite
  const e = calcolaBonusMamme({ anno: 2026, numeroFigli: 3, etaFiglioMinore: 5, tipoLavoro: 'autonoma', redditoLavoro: 45000, mesiLavorati: 12 });
  assert.equal(e.totale, 0);
  assert.equal(e.codiceMotivo, 'reddito-oltre-limite');
  assert.equal(e.eccedenzaReddito, 5000);
  const f = calcolaBonusMamme({ anno: 2027, numeroFigli: 3, etaFiglioMinore: 5, tipoLavoro: 'autonoma', redditoLavoro: 45000, mesiLavorati: 12 });
  assert.equal(f.totale, 1200);
  assert.equal(f.limiteRedditoApplicabile, false);
  assert.equal(f.margineReddito, null);
  // Bordi reddito con 2 figli: 40.000,00 spettante, 40.000,01 no (entrambi gli anni)
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 40000, mesiLavorati: 12 }).spettante, true);
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 40000.01, mesiLavorati: 12 }).spettante, false);
  assert.equal(calcolaBonusMamme({ anno: 2027, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 40000.01, mesiLavorati: 12 }).spettante, false);
  // Bordi età: 2 figli fino a 9 anni, a 10 no; 3+ fino a 17, a 18 no
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 9, tipoLavoro: 'dipendente-determinato', redditoLavoro: 30000, mesiLavorati: 12 }).totale, 720);
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 10, tipoLavoro: 'dipendente-determinato', redditoLavoro: 30000, mesiLavorati: 12 }).codiceMotivo, 'eta-oltre-limite');
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 3, etaFiglioMinore: 17, tipoLavoro: 'dipendente-determinato', redditoLavoro: 30000, mesiLavorati: 12 }).totale, 720);
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 3, etaFiglioMinore: 18, tipoLavoro: 'dipendente-determinato', redditoLavoro: 30000, mesiLavorati: 12 }).totale, 0);
  // Lavoro domestico escluso in entrambi gli anni
  assert.equal(calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'domestico', redditoLavoro: 20000, mesiLavorati: 12 }).codiceMotivo, 'lavoro-domestico-escluso');
  assert.equal(calcolaBonusMamme({ anno: 2027, numeroFigli: 3, etaFiglioMinore: 7, tipoLavoro: 'domestico', redditoLavoro: 20000, mesiLavorati: 12 }).totale, 0);
  // Scadenza 2026 superata
  const g = calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 30000, mesiLavorati: 12, oggi: '2027-01-01' });
  assert.equal(g.giorniAllaScadenza2026, -1);
  assert.equal(g.scadenza2026Superata, true);
  // Validazioni
  assert.throws(() => calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 30000, mesiLavorati: 0 }));
  assert.throws(() => calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 30000, mesiLavorati: 13 }));
  assert.throws(() => calcolaBonusMamme({ anno: 2026, numeroFigli: 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: -1, mesiLavorati: 12 }));
  assert.throws(() => calcolaBonusMamme({ anno: 2026, numeroFigli: 1 as 2, etaFiglioMinore: 7, tipoLavoro: 'autonoma', redditoLavoro: 30000, mesiLavorati: 12 }));
});

test('calcolaCongedoParentale examples and edges', () => {
  const base={ordineFiglio:1 as const,etaFiglioAnni:0,retribuzioneMadre:1800,retribuzionePadre:1800,genitoreSolo:false,mesi80GiaFruiti:0,mesi30GiaFruiti:0,mesiMadrePianificati:3,mesiPadrePianificati:1,redditoBassoOltre9:false};
  const a=calcolaCongedoParentale({...base,anno:2027,fineMaternitaPaternita:'2027-01-02'});
  assert.equal(a.mesi80Spettanti,4); assert.equal(a.totale,5760); assert.equal(a.importo80Madre,1440); assert.equal(a.importo30Madre,540);
  const b=calcolaCongedoParentale({...base,anno:2026,fineMaternitaPaternita:'2027-01-02'});
  assert.equal(b.mesi80Spettanti,3); assert.equal(b.totale,4860); assert.equal(a.totale-b.totale,900);
  // boundary 31/12/2026 vs 01/01/2027 in 2027 mode
  assert.equal(calcolaCongedoParentale({...base,anno:2027,fineMaternitaPaternita:'2026-12-31'}).mesi80Spettanti,3);
  assert.equal(calcolaCongedoParentale({...base,anno:2027,fineMaternitaPaternita:'2027-01-01'}).mesi80Spettanti,4);
  assert.equal(calcolaCongedoParentale({...base,anno:2027,fineMaternitaPaternita:'2026-12-30'}).totale,4860);
  // child order 2/3 with enough other-parent months
  const c=calcolaCongedoParentale({...base,anno:2027,ordineFiglio:2,fineMaternitaPaternita:'2027-02-01',mesiPadrePianificati:2});
  assert.equal(c.mesi80Spettanti,5); assert.equal(c.totale,7200);
  const d=calcolaCongedoParentale({...base,anno:2027,ordineFiglio:3,fineMaternitaPaternita:'2027-02-01',mesiPadrePianificati:3});
  assert.equal(d.mesi80Spettanti,6); assert.equal(d.totale,8640);
  // cap: father only 1 month cannot reach 6
  const e=calcolaCongedoParentale({...base,anno:2027,ordineFiglio:3,fineMaternitaPaternita:'2027-02-01'});
  assert.equal(e.mesi80Applicati,4); assert.equal(e.mesiAltroGenitoreNecessari,3);
  // age 6 drops 80, age14 zero
  assert.equal(calcolaCongedoParentale({...base,anno:2026,etaFiglioAnni:6,fineMaternitaPaternita:'2025-06-01'}).mesi80Applicati,0);
  assert.equal(calcolaCongedoParentale({...base,anno:2026,etaFiglioAnni:14,fineMaternitaPaternita:'2025-06-01'}).totale,0);
  // solo cap 3 prudential
  const f=calcolaCongedoParentale({...base,anno:2027,ordineFiglio:3,genitoreSolo:true,mesiMadrePianificati:6,mesiPadrePianificati:0,fineMaternitaPaternita:'2027-02-01'});
  assert.equal(f.mesi80Applicati,3);
  // beyond 9
  const g=calcolaCongedoParentale({...base,anno:2026,fineMaternitaPaternita:'2025-06-01',mesi80GiaFruiti:3,mesi30GiaFruiti:6,mesiMadrePianificati:1,mesiPadrePianificati:0});
  assert.equal(g.mesiNonPagati,1); assert.equal(g.totale,0);
  const h=calcolaCongedoParentale({...base,anno:2026,fineMaternitaPaternita:'2025-06-01',mesi80GiaFruiti:3,mesi30GiaFruiti:6,mesiMadrePianificati:1,mesiPadrePianificati:0,redditoBassoOltre9:true});
  assert.equal(h.totale,540);
  assert.throws(()=>calcolaCongedoParentale({...base,anno:2026,fineMaternitaPaternita:'2025-13-01'}));
  assert.throws(()=>calcolaCongedoParentale({...base,anno:2026,fineMaternitaPaternita:'2025-06-01',retribuzioneMadre:0}));
});

test('calcolaMaternitaPaternita examples and edges', () => {
  const base={retribuzioneMadre:1800,dataPresuntaParto:'2027-03-15',articolazione:'2+3' as const,integrazioneCcnl100:false,retribuzionePadre:1800,partoPlurimo:false,giorniLavorativiMesePadre:22};
  const a=calcolaMaternitaPaternita(base);
  assert.equal(a.indennitaMensile80,1440); assert.equal(a.totale80,7200);
  assert.equal(a.differenzaMensile,360); assert.equal(a.differenzaTotale,1800);
  assert.equal(a.totaleConCcnl100,9000);
  assert.equal(a.inizioMaternita,'2027-01-15'); assert.equal(a.fineMaternita,'2027-06-15');
  assert.equal(a.inizioFinestraPaternita,'2027-01-15'); assert.equal(a.fineFinestraPaternita,'2027-08-15');
  assert.equal(a.giorniPaternita,10); assert.equal(a.valoreGiornoPadre,81.82); assert.equal(a.totalePaternita,818.18);
  assert.equal(a.fineMaternitaDopo31Dic2026,true);
  const b=calcolaMaternitaPaternita({...base,articolazione:'1+4'});
  assert.equal(b.inizioMaternita,'2027-02-15'); assert.equal(b.fineMaternita,'2027-07-15');
  const c=calcolaMaternitaPaternita({...base,articolazione:'0+5'});
  assert.equal(c.inizioMaternita,'2027-03-15'); assert.equal(c.fineMaternita,'2027-08-15');
  assert.equal(calcolaMaternitaPaternita({...base,retribuzioneMadre:2500}).indennitaMensile80,2000);
  assert.equal(calcolaMaternitaPaternita({...base,retribuzioneMadre:2500}).totale80,10000);
  assert.equal(calcolaMaternitaPaternita({...base,retribuzioneMadre:1400}).totale80,5600);
  const plurimo=calcolaMaternitaPaternita({...base,partoPlurimo:true});
  assert.equal(plurimo.giorniPaternita,20); assert.equal(plurimo.totalePaternita,1636.36); assert.equal(plurimo.totale80,7200);
  assert.equal(calcolaMaternitaPaternita({...base,retribuzionePadre:2500}).totalePaternita,1136.36);
  // month-end clamp: DPP 31/03, 2+3 inizio 31/01 fine 30/06
  const clamp=calcolaMaternitaPaternita({...base,dataPresuntaParto:'2027-03-31'});
  assert.equal(clamp.inizioMaternita,'2027-01-31'); assert.equal(clamp.fineMaternita,'2027-06-30');
  assert.equal(calcolaMaternitaPaternita({...base,dataPresuntaParto:'2026-09-15'}).fineMaternitaDopo31Dic2026,false);
  assert.throws(()=>calcolaMaternitaPaternita({...base,retribuzioneMadre:0}));
  assert.throws(()=>calcolaMaternitaPaternita({...base,dataPresuntaParto:'2027-02-30'}));
  assert.throws(()=>calcolaMaternitaPaternita({...base,giorniLavorativiMesePadre:10}));
});

test('calcolaNaspi examples and edges', () => {
  const base = { anno: 2026 as const, retribuzioneMediaMensile: 1800, settimaneContribuzione: 156, eta55oPiu: false, dataCessazione: '2026-12-31' };
  const a = calcolaNaspi(base);
  assert.equal(a.importoIniziale, 1178.36);
  assert.equal(a.durataSettimane, 78); assert.equal(a.durataGiorni, 546);
  assert.equal(a.mesi[5].importoMensile, 1143.01);
  assert.equal(a.mesi[11].importoMensile, 952.09);
  assert.equal(a.mesi[17].importoMensile, 793.07);
  assert.equal(a.mesi.length, 19); assert.equal(a.mesi[18].giorniPagati, 6);
  assert.equal(a.totaleLordo, 18503.43); // somma dei pagamenti mensili arrotondati
  assert.equal(a.scadenzaDomanda, '2027-03-09');
  assert.equal(a.decorrenza8Giorno, '2027-01-08');
  assert.equal(calcolaNaspi({ ...base, retribuzioneMediaMensile: 1200 }).importoIniziale, 900);
  assert.equal(calcolaNaspi({ ...base, retribuzioneMediaMensile: 2000 }).importoIniziale, 1228.36);
  assert.equal(calcolaNaspi({ ...base, retribuzioneMediaMensile: 2500 }).importoIniziale, 1353.36);
  const tetto = calcolaNaspi({ ...base, retribuzioneMediaMensile: 4000 });
  assert.equal(tetto.importoIniziale, 1584.70); assert.equal(tetto.tettoRaggiunto, true);
  // 55+: decalage from month 8
  const over = calcolaNaspi({ ...base, eta55oPiu: true });
  assert.equal(over.mesi[5].importoMensile, 1178.36);
  assert.equal(over.mesi[7].importoMensile, 1143.01);
  // duration cap and already-indemnified weeks
  assert.equal(calcolaNaspi({ ...base, settimaneContribuzione: 208 }).durataSettimane, 104);
  assert.equal(calcolaNaspi({ ...base, settimaneGiaIndennizzate: 26 }).durataSettimane, 52);
  // below 13 weeks: no duration
  const no = calcolaNaspi({ ...base, settimaneContribuzione: 12 });
  assert.equal(no.requisito13Settimane, false); assert.equal(no.totaleLordo, 0);
  // 2027 estimate labelled
  const stima = calcolaNaspi({ ...base, anno: 2027 });
  assert.equal(stima.annoStima, true); assert.equal(stima.soglia, 1503.34);
  assert.equal(stima.massimale, 1635.41); assert.equal(stima.importoIniziale, 1201.67);
  assert.throws(() => calcolaNaspi({ ...base, retribuzioneMediaMensile: 0 }));
  assert.throws(() => calcolaNaspi({ ...base, settimaneContribuzione: 209 }));
  assert.throws(() => calcolaNaspi({ ...base, dataCessazione: '2026-02-30' }));
});

test('calcolaImu examples and edges', () => {
  const base = { tipo: 'seconda-casa' as const, categoria: 'A/2', renditaCatastale: 800, aliquotaPercentuale: 1.06, quotaPercentuale: 100, mesiPossesso: 12 };
  const a = calcolaImu(base);
  assert.equal(a.coefficiente, 160); assert.equal(a.baseImponibile, 134400);
  assert.equal(a.impostaAnnua, 1424.64); assert.equal(a.acconto16Giugno, 712.32); assert.equal(a.saldo16Dicembre, 712.32);
  assert.equal(calcolaImu({ ...base, aliquotaPercentuale: 0.86 }).impostaAnnua, 1155.84);
  assert.equal(calcolaImu({ ...base, quotaPercentuale: 50, mesiPossesso: 6 }).impostaAnnua, 356.16);
  const lusso = calcolaImu({ tipo: 'abitazione-principale-lusso', categoria: 'A/8', renditaCatastale: 2500, aliquotaPercentuale: 0.5, quotaPercentuale: 100, mesiPossesso: 12 });
  assert.equal(lusso.baseImponibile, 420000); assert.equal(lusso.impostaLorda, 2100);
  assert.equal(lusso.detrazione, 200); assert.equal(lusso.impostaAnnua, 1900);
  const comodato = calcolaImu({ ...base, categoria: 'A/3', renditaCatastale: 600, aliquotaPercentuale: 0.86, comodatoPrimoGrado: true });
  assert.equal(comodato.baseRidotta, 50400); assert.equal(comodato.impostaAnnua, 433.44);
  const canone = calcolaImu({ ...base, renditaCatastale: 700, canoneConcordato: true });
  assert.equal(canone.impostaAnnua, 934.92);
  const negozio = calcolaImu({ tipo: 'negozio-c1', categoria: 'C/1', renditaCatastale: 1500, aliquotaPercentuale: 1.06, quotaPercentuale: 100, mesiPossesso: 12 });
  assert.equal(negozio.coefficiente, 55); assert.equal(negozio.baseImponibile, 86625); assert.equal(negozio.impostaAnnua, 918.23);
  const terreno = calcolaImu({ tipo: 'terreno-agricolo', categoria: 'terreno', renditaCatastale: 200, aliquotaPercentuale: 0.76, quotaPercentuale: 100, mesiPossesso: 12 });
  assert.equal(terreno.baseImponibile, 33750); assert.equal(terreno.impostaAnnua, 256.50);
  const esente = calcolaImu({ tipo: 'abitazione-principale-esente', categoria: 'A/2', renditaCatastale: 800, aliquotaPercentuale: 0, quotaPercentuale: 100, mesiPossesso: 12 });
  assert.equal(esente.esente, true); assert.equal(esente.impostaAnnua, 0);
  assert.equal(coefficienteImu('A/10'), 80); assert.equal(coefficienteImu('D/5'), 80);
  assert.equal(coefficienteImu('D/2'), 65); assert.equal(coefficienteImu('C/3'), 140); assert.equal(coefficienteImu('C/6'), 160);
  assert.throws(() => calcolaImu({ ...base, renditaCatastale: 0 }));
  assert.throws(() => calcolaImu({ ...base, mesiPossesso: 13 }));
  assert.throws(() => calcolaImu({ tipo: 'abitazione-principale-lusso', categoria: 'A/8', renditaCatastale: 2500, aliquotaPercentuale: 0.5, quotaPercentuale: 100, mesiPossesso: 12, comodatoPrimoGrado: true }));
});

test('calcolaAdi examples and edges', () => {
  const base = { componentiNucleo: 2, altriDisabilita: 0, altri60oPiu: 0, adultoCarichiCura: true, altriGraveDisagio: 0, minorenni: 1, disabilitaGrave: false, nucleo67: false, componenteFragile: true, redditoFamiliare: 4000, isee: 8000, affittoAnnuo: 4800 };
  const a = calcolaAdi(base);
  assert.equal(a.scala, 1.55); assert.equal(a.sogliaQuotaA, 10075);
  assert.equal(a.quotaAAnnua, 6075); assert.equal(a.quotaBAnnua, 3640);
  assert.equal(a.totaleAnnuo, 9715); assert.equal(a.importoMensile, 809.58);
  assert.equal(a.primaMensilitaRinnovo, 404.79); assert.equal(a.requisitiSimulatiOk, true);
  const solo = calcolaAdi({ ...base, componentiNucleo: 1, adultoCarichiCura: false, minorenni: 0, redditoFamiliare: 2000, affittoAnnuo: 3000 });
  assert.equal(solo.scala, 1); assert.equal(solo.totaleAnnuo, 7500); assert.equal(solo.importoMensile, 625);
  const coppia67 = calcolaAdi({ ...base, altri60oPiu: 1, adultoCarichiCura: false, minorenni: 0, nucleo67: true, redditoFamiliare: 9000, affittoAnnuo: 0 });
  assert.equal(coppia67.scala, 1.4); assert.equal(coppia67.sogliaQuotaA, 11466);
  assert.equal(coppia67.totaleAnnuo, 2466); assert.equal(coppia67.importoMensile, 205.50);
  // Esempi ufficiali INPS persona sola
  const inps1 = calcolaAdi({ ...base, componentiNucleo: 1, adultoCarichiCura: false, minorenni: 0, redditoFamiliare: 0, affittoAnnuo: 4500 });
  assert.equal(inps1.totaleAnnuo, 10140); assert.equal(inps1.importoMensile, 845);
  const inps2 = calcolaAdi({ ...base, componentiNucleo: 1, adultoCarichiCura: false, minorenni: 0, redditoFamiliare: 6500, affittoAnnuo: 3000 });
  assert.equal(inps2.quotaAAnnua, 0); assert.equal(inps2.totaleAnnuo, 3000); assert.equal(inps2.importoMensile, 250);
  const inps3 = calcolaAdi({ ...base, componentiNucleo: 1, adultoCarichiCura: false, minorenni: 0, redditoFamiliare: 8140, affittoAnnuo: 3640 });
  assert.equal(inps3.totaleAnnuo, 3640); assert.equal(inps3.importoMensile, 303.33);
  const minimo = calcolaAdi({ ...base, componentiNucleo: 1, adultoCarichiCura: false, minorenni: 0, redditoFamiliare: 6400, affittoAnnuo: 0 });
  assert.equal(minimo.minimoApplicato, true); assert.equal(minimo.totaleAnnuo, 480); assert.equal(minimo.importoMensile, 40);
  const iseeOver = calcolaAdi({ ...base, isee: 10141 });
  assert.equal(iseeOver.requisitiSimulatiOk, false); assert.equal(iseeOver.importoMensile, 0);
  assert.equal(calcolaAdi({ ...base, isee: 10140 }).requisitiSimulatiOk, true);
  const cap = calcolaAdi({ ...base, componentiNucleo: 6, altriDisabilita: 3, minorenni: 2, disabilitaGrave: true });
  assert.equal(cap.scalaSenzaCap, 3.2); assert.equal(cap.scala, 2.3);
  assert.throws(() => calcolaAdi({ ...base, redditoFamiliare: -1 }));
  assert.throws(() => calcolaAdi({ ...base, minorenni: 2 }));
  assert.throws(() => calcolaAdi({ ...base, componentiNucleo: 0 }));
});

test('calcolaSfl examples and edges', () => {
  const base = { eta: 34, isee: 7500, redditoFamiliare: 6000, scalaIsee: 1, componentiNucleo: 1, minorenni: 0, componentiDisabilita: 0, componentiDisabilitaGrave: 0, durataMesi: 8, prorogaCorsoInCorso: false, haRequisitiAdi: false, componenteAdiNonInScala: false, riceveAltroSostegnoDisoccupazione: false };
  const a = calcolaSfl(base);
  assert.equal(a.requisitiSimulatiOk, true); assert.equal(a.sogliaReddito, 10140);
  assert.equal(a.importoMensile, 500); assert.equal(a.mesiPagati, 8); assert.equal(a.totale, 4000);
  assert.equal(calcolaSfl({ ...base, durataMesi: 12 }).totale, 6000);
  const nucleo3 = calcolaSfl({ ...base, componentiNucleo: 3, scalaIsee: 2.04, redditoFamiliare: 19000, isee: 9000 });
  assert.equal(nucleo3.sogliaReddito, 20685.60); assert.equal(nucleo3.limitePatrimonioMobiliare, 10000);
  assert.equal(nucleo3.requisitiSimulatiOk, true);
  assert.equal(calcolaSfl({ ...base, componentiNucleo: 3, scalaIsee: 2.04, redditoFamiliare: 21000 }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, redditoFamiliare: 10140 }).requisitiSimulatiOk, false);
  const proroga = calcolaSfl({ ...base, durataMesi: 30, prorogaCorsoInCorso: true });
  assert.equal(proroga.mesiPagati, 24); assert.equal(proroga.totale, 12000); assert.equal(proroga.totaleMassimo, 12000);
  assert.equal(calcolaSfl({ ...base, durataMesi: 18 }).mesiPagati, 12);
  assert.equal(calcolaSfl({ ...base, isee: 10140 }).requisitiSimulatiOk, true);
  assert.equal(calcolaSfl({ ...base, isee: 10141 }).totale, 0);
  assert.equal(calcolaSfl({ ...base, eta: 59 }).requisitiSimulatiOk, true);
  assert.equal(calcolaSfl({ ...base, eta: 60 }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, eta: 17 }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, haRequisitiAdi: true }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, haRequisitiAdi: true, componenteAdiNonInScala: true }).requisitiSimulatiOk, true);
  assert.equal(calcolaSfl({ ...base, riceveAltroSostegnoDisoccupazione: true }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, patrimonioMobiliare: 5999 }).requisitiSimulatiOk, true);
  assert.equal(calcolaSfl({ ...base, patrimonioMobiliare: 6000 }).requisitiSimulatiOk, false);
  assert.equal(calcolaSfl({ ...base, patrimonioImmobiliare: 30001 }).requisitiSimulatiOk, false);
  assert.throws(() => calcolaSfl({ ...base, durataMesi: 0 }));
  assert.throws(() => calcolaSfl({ ...base, scalaIsee: 0 }));
});

test('calcolaForfettario examples and edges', () => {
  const base = { ricavi: 50000, coefficiente: 78, aliquotaImposta: 15 as const, gestione: 'gestione-separata' as const, riduzione35: false };
  const a = calcolaForfettario(base);
  assert.equal(a.redditoForfettario, 39000); assert.equal(a.contributiStimati, 10167.30);
  assert.equal(a.imponibile, 28832.70); assert.equal(a.impostaSostitutiva, 4324.90);
  assert.equal(a.totaleImpostaContributi, 14492.20); assert.equal(a.nettoStimato, 35507.80);
  assert.equal(a.aliquotaEffettivaPercentuale, 28.98);
  assert.equal(calcolaForfettario({ ...base, aliquotaImposta: 5 }).impostaSostitutiva, 1441.64);
  const altre = calcolaForfettario({ ...base, ricavi: 30000, coefficiente: 67 });
  assert.equal(altre.redditoForfettario, 20100); assert.equal(altre.contributiStimati, 5240.07);
  assert.equal(altre.impostaSostitutiva, 2228.99); assert.equal(altre.totaleImpostaContributi, 7469.06);
  const comm = calcolaForfettario({ ...base, ricavi: 60000, coefficiente: 40, gestione: 'commercianti' });
  assert.equal(comm.redditoForfettario, 24000); assert.equal(comm.contributiStimati, 5882.64);
  assert.equal(comm.impostaSostitutiva, 2717.60); assert.equal(comm.totaleImpostaContributi, 8600.24);
  const rid = calcolaForfettario({ ...base, ricavi: 60000, coefficiente: 40, gestione: 'commercianti', riduzione35: true });
  assert.equal(rid.contributiStimati, 3826.32); assert.equal(rid.impostaSostitutiva, 3026.05);
  assert.equal(rid.totaleImpostaContributi, 6852.37);
  const art = calcolaForfettario({ ...base, ricavi: 20000, coefficiente: 86, gestione: 'artigiani' });
  assert.equal(art.redditoForfettario, 17200); assert.equal(art.contributiStimati, 4521.36);
  assert.equal(art.imponibile, 12678.64); assert.equal(art.impostaSostitutiva, 1901.80);
  const soglia = calcolaForfettario({ ...base, ricavi: 85000 });
  assert.equal(soglia.redditoForfettario, 66300); assert.equal(soglia.impostaSostitutiva, 7352.34);
  const versati = calcolaForfettario({ ...base, contributiVersati: 5000 });
  assert.equal(versati.contributiDedotti, 5000); assert.equal(versati.imponibile, 34000);
  assert.equal(versati.impostaSostitutiva, 5100);
  assert.throws(() => calcolaForfettario({ ...base, ricavi: 0 }));
  assert.throws(() => calcolaForfettario({ ...base, coefficiente: 50 }));
  assert.throws(() => calcolaForfettario({ ...base, riduzione35: true }));
  assert.throws(() => calcolaForfettario({ ...base, gestione: 'cassa-altro' }));
});

test('calcolaCedolareSecca examples and edges', () => {
  const base = { canoneMensile: 800, tipo: 'libero' as const, annoStipula: '2027' as const, comuneQualificato: true, inquilinoUnder36: false, capoluogoCittaMetropolitana: false, secondaUnitaBreve: false, contrattoInterrottoAntiAbuse: false, quotaPercentuale: 100, mesiAnno: 12, altroReddito: 35000, addizionaliPercentuale: 2 };
  const libero = calcolaCedolareSecca(base);
  assert.equal(libero.canoneAnnuo, 9600); assert.equal(libero.aliquotaPercentuale, 21); assert.equal(libero.impostaAnnua, 2016);
  assert.equal(libero.confrontoOrdinario.baseImponibile, 9120); assert.equal(libero.confrontoOrdinario.irpef, 3009.60);
  assert.equal(libero.confrontoOrdinario.addizionali, 182.40); assert.equal(libero.confrontoOrdinario.metaImpostaRegistro, 96);
  assert.equal(libero.confrontoOrdinario.totale, 3288); assert.equal(libero.risparmioVsOrdinario, 1272);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', annoStipula: 'prima-2027' }).impostaAnnua, 960);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', annoStipula: 'proroga-rinnovo-2027' }).impostaAnnua, 960);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato' }).impostaAnnua, 480);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', inquilinoUnder36: true }).impostaAnnua, 96);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', contrattoInterrottoAntiAbuse: true }).impostaAnnua, 960);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', comuneQualificato: false }).aliquotaPercentuale, 21);
  const negozio = { ...base, canoneMensile: 1500, tipo: 'negozio-c1' as const, superficieMq: 120 };
  assert.equal(calcolaCedolareSecca(negozio).impostaAnnua, 3780);
  assert.equal(calcolaCedolareSecca({ ...negozio, capoluogoCittaMetropolitana: true }).impostaAnnua, 1800);
  assert.equal(calcolaCedolareSecca({ ...negozio, superficieMq: 200 }).cedolareApplicabile, true);
  assert.equal(calcolaCedolareSecca({ ...negozio, superficieMq: 201 }).cedolareApplicabile, false);
  assert.equal(calcolaCedolareSecca({ ...negozio, annoStipula: 'proroga-rinnovo-2027' }).impostaAnnua, null);
  assert.equal(calcolaCedolareSecca({ ...negozio, contrattoInterrottoAntiAbuse: true }).cedolareApplicabile, false);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'affitto-breve' }).impostaAnnua, 2016);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'affitto-breve', secondaUnitaBreve: true }).impostaAnnua, 2496);
  assert.equal(calcolaCedolareSecca({ ...base, tipo: 'concordato', quotaPercentuale: 50, mesiAnno: 6 }).impostaAnnua, 120);
  assert.throws(() => calcolaCedolareSecca({ ...base, canoneMensile: 0 }));
  assert.throws(() => calcolaCedolareSecca({ ...base, mesiAnno: 13 }));
  assert.throws(() => calcolaCedolareSecca({ ...base, tipo: 'negozio-c1' }));
});

test('calcolaBonusSocialeBollette examples and edges', () => {
  const base = { iseeOrdinario: 8500, figliCarico: 2, componenti: 4, luce: true, gas: true, gasUso: 'acr' as const, zona: 'D' as const, acqua: true, tari: true, tariAnnuaDovuta: 320, teleriscaldamento: false, teleUso: 'acr' as const, intestataLuce: true, intestataGas: true, intestataAcqua: true, intestataTari: true, intestataTele: true, meseAttestazione: 1, annoAttestazione: 2027 };
  const a = calcolaBonusSocialeBollette(base);
  assert.equal(a.eligible, true); assert.equal(a.soglia, 9796); assert.equal(a.margine, 1296);
  assert.equal(a.luce.annuo, 262.80); assert.equal(a.luce.giornaliero, 0.72); assert.equal(a.luce.ogni30Giorni, 21.60);
  assert.equal(a.gas.annuo, 190.78); assert.deepEqual(a.gas.trimestri, [99.90, 18.20, 7.36, 65.32]);
  assert.equal(a.totaleLuceGas, 453.58);
  assert.equal(a.tari.sconto, 80); assert.equal(a.tari.annoErogazione, 2028);
  assert.equal(a.acqua.litriGiorno, 200); assert.equal(a.acqua.litriAnno, 73000); assert.equal(a.acqua.metriCubiAnno, 73);
  const numerosa = calcolaBonusSocialeBollette({ ...base, iseeOrdinario: 18000, figliCarico: 4, componenti: 6, zona: 'E' });
  assert.equal(numerosa.eligible, true); assert.equal(numerosa.soglia, 20000);
  assert.equal(numerosa.luce.annuo, 288.35); assert.equal(numerosa.gas.annuo, 238.31); assert.equal(numerosa.totaleLuceGas, 526.66);
  const single = calcolaBonusSocialeBollette({ ...base, iseeOrdinario: 9796, figliCarico: 0, componenti: 1 });
  assert.equal(single.eligible, true); assert.equal(single.luce.annuo, 200.75);
  const fuori = calcolaBonusSocialeBollette({ ...base, iseeOrdinario: 9797, figliCarico: 0, componenti: 1 });
  assert.equal(fuori.eligible, false); assert.equal(fuori.totaleLuceGas, 0); assert.equal(fuori.contributoVolontarioFlag, true);
  assert.equal(calcolaBonusSocialeBollette({ ...base, iseeOrdinario: 26000 }).contributoVolontarioFlag, false);
  assert.equal(calcolaBonusSocialeBollette({ ...base, componenti: 3, gasUso: 'ac', zona: 'F' }).gas.annuo, 52.83);
  assert.equal(calcolaBonusSocialeBollette({ ...base, componenti: 5, gasUso: 'ac', zona: 'A' }).gas.annuo, 77.42);
  assert.equal(calcolaBonusSocialeBollette({ ...base, gasUso: 'r', zona: 'A' }).gas.annuo, 86);
  assert.equal(calcolaBonusSocialeBollette({ ...base, componenti: 5, gasUso: 'r', zona: 'F' }).gas.annuo, 199.15);
  assert.equal(calcolaBonusSocialeBollette({ ...base, intestataGas: false }).gas.annuo, 0);
  assert.equal(calcolaBonusSocialeBollette({ ...base, intestataLuce: false }).totaleLuceGas, 190.78);
  const tele = calcolaBonusSocialeBollette({ ...base, gas: false, teleriscaldamento: true, teleUso: 'r', zona: 'E' });
  assert.equal(tele.teleriscaldamento.annuo, 174.55);
  assert.equal(calcolaBonusSocialeBollette({ ...base, teleriscaldamento: true, teleUso: 'acr', zona: 'F', componenti: 5 }).teleriscaldamento.annuo, 238.35);
  assert.throws(() => calcolaBonusSocialeBollette({ ...base, componenti: 0 }));
  assert.throws(() => calcolaBonusSocialeBollette({ ...base, tariAnnuaDovuta: undefined }));
});
