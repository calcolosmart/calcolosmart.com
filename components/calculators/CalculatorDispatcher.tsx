'use client';

import React from 'react';
import { PercentageCalculator } from './PercentageCalculator';
import { DiscountCalculator } from './DiscountCalculator';
import { VatCalculator } from './VatCalculator';
import { AverageCalculator } from './AverageCalculator';
import { FractionCalculator } from './FractionCalculator';
import { ProportionCalculator } from './ProportionCalculator';

import { AgeCalculator } from './AgeCalculator';
import { DaysBetweenCalculator } from './DaysBetweenCalculator';
import { DateAddCalculator } from './DateAddCalculator';
import { WorkdaysCalculator } from './WorkdaysCalculator';
import { HoursCalculator } from './HoursCalculator';
import { WeeksBetweenCalculator } from './WeeksBetweenCalculator';

import { WeightConverter } from './WeightConverter';
import { LengthConverter } from './LengthConverter';
import { DistanceConverter } from './DistanceConverter';
import { TempConverter } from './TempConverter';
import { VolumeConverter } from './VolumeConverter';
import { CurrencyConverter } from './CurrencyConverter';

import { PdfConverter } from './PdfConverter';
import { WordToPdfConverter } from './WordToPdfConverter';
import { PdfToWordConverter } from './PdfToWordConverter';
import { PdfMergeConverter } from './PdfMergeConverter';
import { PdfSplitConverter } from './PdfSplitConverter';
import { PdfCompressConverter } from './PdfCompressConverter';

import { CodiceFiscaleGenerator } from './CodiceFiscaleGenerator';
import { BolloAutoCalculator } from './BolloAutoCalculator';
import { TfrCalculator } from './TfrCalculator';
import { StipendioNettoCalculator } from './StipendioNettoCalculator';
import { TredicesimaCalculator } from './TredicesimaCalculator';
import { IseeCalculator } from './IseeCalculator';
import { AssegnoUnicoCalculator } from './AssegnoUnicoCalculator';
import { BonusAsiloNidoCalculator } from './BonusAsiloNidoCalculator';
import { BonusNuoviNatiCalculator } from './BonusNuoviNatiCalculator';
import { BonusMammeCalculator } from './BonusMammeCalculator';
import { CongedoParentaleCalculator } from './CongedoParentaleCalculator';
import { MaternitaPaternitaCalculator } from './MaternitaPaternitaCalculator';
import { NaspiCalculator } from './NaspiCalculator';
import { ImuCalculator } from './ImuCalculator';
import { AdiCalculator } from './AdiCalculator';
import { SflCalculator } from './SflCalculator';
import { RegimeForfettarioCalculator } from './RegimeForfettarioCalculator';
import { CedolareSeccaCalculator } from './CedolareSeccaCalculator';
import { BonusSocialeBolletteCalculator } from './BonusSocialeBolletteCalculator';
import { MutuoCalculator } from './MutuoCalculator';

interface CalculatorDispatcherProps {
  slug: string;
}

export default function CalculatorDispatcher({ slug }: CalculatorDispatcherProps) {
  switch (slug) {
    // Matematici
    case 'calcolo-percentuale':
      return <PercentageCalculator />;
    case 'calcolo-sconto':
      return <DiscountCalculator />;
    case 'calcolo-iva':
      return <VatCalculator />;
    case 'calcolo-media':
      return <AverageCalculator />;
    case 'calcolo-frazioni':
      return <FractionCalculator />;
    case 'calcolo-proporzioni':
      return <ProportionCalculator />;

    // Data e Tempo
    case 'calcolo-eta':
      return <AgeCalculator />;
    case 'calcolo-giorni-tra-due-date':
      return <DaysBetweenCalculator />;
    case 'calcolo-data-di-scadenza':
      return <DateAddCalculator />;
    case 'calcolo-giorni-lavorativi':
      return <WorkdaysCalculator />;
    case 'calcolo-ore':
      return <HoursCalculator />;
    case 'calcolo-settimane-tra-due-date':
      return <WeeksBetweenCalculator />;

    // Convertitori
    case 'convertitore-kg-in-libbre':
      return <WeightConverter />;
    case 'convertitore-cm-in-pollici':
      return <LengthConverter />;
    case 'convertitore-km-in-miglia':
      return <DistanceConverter />;
    case 'convertitore-celsius-fahrenheit':
      return <TempConverter />;
    case 'convertitore-litri-in-galloni':
      return <VolumeConverter />;
    case 'convertitore-valuta':
      return <CurrencyConverter />;

    // Strumenti PDF
    case 'convertitore-pdf':
      return <PdfConverter />;
    case 'crea-pdf-da-testo':
      return <WordToPdfConverter />;
    case 'lettore-metadati-pdf':
      return <PdfToWordConverter />;
    case 'unire-pdf':
      return <PdfMergeConverter />;
    case 'dividere-pdf':
      return <PdfSplitConverter />;
    case 'comprimere-pdf':
      return <PdfCompressConverter />;

    // Calcolatori Italiani
    case 'generatore-codice-fiscale':
      return <CodiceFiscaleGenerator />;
    case 'calcolo-bollo-auto':
      return <BolloAutoCalculator />;
    case 'calcolo-tfr':
      return <TfrCalculator />;
    case 'calcolo-stipendio-netto':
      return <StipendioNettoCalculator />;
    case 'calcolo-tredicesima':
      return <TredicesimaCalculator />;
    case 'calcolo-isee':
      return <IseeCalculator />;
    case 'calcolo-assegno-unico':
      return <AssegnoUnicoCalculator />;
    case 'calcolo-bonus-asilo-nido':
      return <BonusAsiloNidoCalculator />;
    case 'calcolo-bonus-nuovi-nati':
      return <BonusNuoviNatiCalculator />;
    case 'calcolo-bonus-mamme':
      return <BonusMammeCalculator />;
    case 'calcolo-congedo-parentale':
      return <CongedoParentaleCalculator />;
    case 'calcolo-indennita-maternita-paternita':
      return <MaternitaPaternitaCalculator />;
    case 'calcolo-naspi':
      return <NaspiCalculator />;
    case 'calcolo-imu':
      return <ImuCalculator />;
    case 'calcolo-assegno-inclusione':
      return <AdiCalculator />;
    case 'calcolo-supporto-formazione-lavoro':
      return <SflCalculator />;
    case 'calcolo-regime-forfettario':
      return <RegimeForfettarioCalculator />;
    case 'calcolo-cedolare-secca':
      return <CedolareSeccaCalculator />;
    case 'calcolo-bonus-sociale-bollette':
      return <BonusSocialeBolletteCalculator />;
    case 'calcolo-rata-mutuo':
      return <MutuoCalculator />;

    default:
      return <div>Calcolatore non trovato.</div>;
  }
}
