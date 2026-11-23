/**
 * CalcoloSmart.com - Modulo Convertitori
 * Peso (kg/lbs), Lunghezza (cm/in), Distanza (km/mi), Temperatura (C/F), Volume (l/gal), Valuta (EUR/USD/...)
 */

// 1. KG <-> LIBBRE
export const KG_TO_LBS_FACTOR = 2.20462262185;

export function kgToLbs(kg: number): number {
  return Number((kg * KG_TO_LBS_FACTOR).toFixed(4));
}

export function lbsToKg(lbs: number): number {
  return Number((lbs / KG_TO_LBS_FACTOR).toFixed(4));
}

export function getKgLbsReferenceTable(): { kg: number; lbs: number }[] {
  return [1, 2, 5, 10, 20, 50, 70, 80, 100].map((kg) => ({
    kg,
    lbs: Number(kgToLbs(kg).toFixed(2)),
  }));
}

// 2. CM <-> POLLICI (INCHES)
export const INCH_TO_CM_FACTOR = 2.54;

export function cmToInches(cm: number): number {
  return Number((cm / INCH_TO_CM_FACTOR).toFixed(4));
}

export function inchesToCm(inches: number): number {
  return Number((inches * INCH_TO_CM_FACTOR).toFixed(4));
}

export function getCmInchesReferenceTable(): { cm: number; inches: number }[] {
  return [1, 2.54, 5, 10, 15, 20, 30, 50, 100, 180].map((cm) => ({
    cm,
    inches: Number(cmToInches(cm).toFixed(2)),
  }));
}

// 3. KM <-> MIGLIA (MILES)
export const MILE_TO_KM_FACTOR = 1.609344;

export function kmToMiles(km: number): number {
  return Number((km / MILE_TO_KM_FACTOR).toFixed(4));
}

export function milesToKm(miles: number): number {
  return Number((miles * MILE_TO_KM_FACTOR).toFixed(4));
}

export function getKmMilesReferenceTable(): { km: number; miles: number }[] {
  return [1, 5, 10, 20, 50, 100, 130, 200, 500].map((km) => ({
    km,
    miles: Number(kmToMiles(km).toFixed(2)),
  }));
}

// 4. CELSIUS <-> FAHRENHEIT
export function celsiusToFahrenheit(c: number): number {
  return Number(((c * 9) / 5 + 32).toFixed(2));
}

export function fahrenheitToCelsius(f: number): number {
  return Number((((f - 32) * 5) / 9).toFixed(2));
}

export function celsiusToKelvin(c: number): number {
  return Number((c + 273.15).toFixed(2));
}

export function getTemperatureReferenceTable(): { c: number; f: number; description: string }[] {
  return [
    { c: -20, f: -4, description: 'Congelatore domestico' },
    { c: 0, f: 32, description: 'Punto di congelamento acqua' },
    { c: 10, f: 50, description: 'Giornata fresca autunnale' },
    { c: 20, f: 68, description: 'Temperatura ambiente piacevole' },
    { c: 37, f: 98.6, description: 'Temperatura corporea umana normale' },
    { c: 100, f: 212, description: 'Punto di ebollizione acqua (1 atm)' },
  ];
}

// 5. LITRI <-> GALLONI (US & UK)
export const US_GALLON_TO_LITERS = 3.785411784;
export const UK_GALLON_TO_LITERS = 4.54609;

export function litersToUsGallons(liters: number): number {
  return Number((liters / US_GALLON_TO_LITERS).toFixed(4));
}

export function usGallonsToLiters(gallons: number): number {
  return Number((gallons * US_GALLON_TO_LITERS).toFixed(4));
}

export function litersToUkGallons(liters: number): number {
  return Number((liters / UK_GALLON_TO_LITERS).toFixed(4));
}

export function ukGallonsToLiters(gallons: number): number {
  return Number((gallons * UK_GALLON_TO_LITERS).toFixed(4));
}

export function getVolumeReferenceTable(): { liters: number; usGal: number; ukGal: number }[] {
  return [1, 2, 5, 10, 20, 50, 100].map((l) => ({
    liters: l,
    usGal: Number(litersToUsGallons(l).toFixed(2)),
    ukGal: Number(litersToUkGallons(l).toFixed(2)),
  }));
}

// 6. CONVERTITORE VALUTA
export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
}

export const SUPPORTED_CURRENCIES: CurrencyInfo[] = [
  { code: 'EUR', name: 'Euro (€)', symbol: '€' },
  { code: 'USD', name: 'Dollaro Statunitense ($)', symbol: '$' },
  { code: 'GBP', name: 'Sterlina Britannica (£)', symbol: '£' },
  { code: 'CHF', name: 'Franco Svizzero (CHF)', symbol: 'CHF' },
  { code: 'JPY', name: 'Yen Giapponese (¥)', symbol: '¥' },
  { code: 'CAD', name: 'Dollaro Canadese (CA$)', symbol: 'CA$' },
  { code: 'AUD', name: 'Dollaro Australiano (AU$)', symbol: 'AU$' },
  { code: 'CNY', name: 'Yuan Cinese (¥)', symbol: '¥' },
];

/**
 * Tassi statici puramente esemplificativi, non aggiornati in tempo reale.
 * 1 EUR = X valuta. Non utilizzare per pagamenti, contabilità o transazioni.
 */
export const BASE_EUR_RATES: Record<string, number> = {
  EUR: 1.0,
  USD: 1.085,
  GBP: 0.855,
  CHF: 0.965,
  JPY: 164.2,
  CAD: 1.485,
  AUD: 1.662,
  CNY: 7.85,
};

export interface CurrencyConversionResult {
  from: string;
  to: string;
  amount: number;
  result: number;
  rate: number;
  inverseRate: number;
  timestamp: string;
  source: string;
}

export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string,
  customRates?: Record<string, number>
): CurrencyConversionResult {
  const rates = customRates || BASE_EUR_RATES;
  const fromRate = rates[fromCode];
  const toRate = rates[toCode];

  if (!fromRate || !toRate) {
    throw new Error(`Valuta non supportata: ${fromCode} o ${toCode}`);
  }

  // Convert to EUR first then to target
  // amount in EUR = amount / fromRate
  // amount in toCurrency = (amount / fromRate) * toRate
  const rate = toRate / fromRate;
  const result = amount * rate;
  const inverseRate = 1 / rate;

  return {
    from: fromCode,
    to: toCode,
    amount,
    result: Number(result.toFixed(4)),
    rate: Number(rate.toFixed(6)),
    inverseRate: Number(inverseRate.toFixed(6)),
    timestamp: 'Tassi statici non aggiornati in tempo reale',
    source: 'Valori indicativi di esempio; non sono quotazioni ufficiali',
  };
}
