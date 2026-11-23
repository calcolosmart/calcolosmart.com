/**
 * CalcoloSmart.com - Modulo Calcoli Matematici
 * Sconto, IVA, Media, Frazioni, Proporzioni
 */

// --- 1. CALCOLO SCONTO ---
export interface DiscountResult {
  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  finalPrice: number;
  savingsPercent: number;
  priceWithVat?: number;
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number,
  vatRatePercent: number = 0
): DiscountResult {
  if (originalPrice < 0) throw new Error('Il prezzo originale non può essere negativo.');
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('La percentuale di sconto deve essere compresa tra 0 e 100.');
  }

  const discountAmount = (originalPrice * discountPercent) / 100;
  const finalPrice = Math.max(0, originalPrice - discountAmount);

  let priceWithVat: number | undefined;
  if (vatRatePercent > 0) {
    priceWithVat = finalPrice * (1 + vatRatePercent / 100);
  }

  return {
    originalPrice: Number(originalPrice.toFixed(2)),
    discountPercent: Number(discountPercent.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    finalPrice: Number(finalPrice.toFixed(2)),
    savingsPercent: discountPercent,
    priceWithVat: priceWithVat !== undefined ? Number(priceWithVat.toFixed(2)) : undefined,
  };
}

export function calculateMultipleDiscounts(originalPrice: number, discounts: number[]): {
  originalPrice: number;
  intermediatePrices: number[];
  finalPrice: number;
  totalSaved: number;
  effectiveDiscountRate: number;
} {
  let currentPrice = originalPrice;
  const intermediatePrices: number[] = [];

  for (const discount of discounts) {
    if (discount < 0 || discount > 100) {
      throw new Error('Ogni sconto deve essere compreso tra 0 e 100.');
    }
    const saved = (currentPrice * discount) / 100;
    currentPrice = Math.max(0, currentPrice - saved);
    intermediatePrices.push(Number(currentPrice.toFixed(2)));
  }

  const totalSaved = originalPrice - currentPrice;
  const effectiveDiscountRate = originalPrice > 0 ? (totalSaved / originalPrice) * 100 : 0;

  return {
    originalPrice: Number(originalPrice.toFixed(2)),
    intermediatePrices,
    finalPrice: Number(currentPrice.toFixed(2)),
    totalSaved: Number(totalSaved.toFixed(2)),
    effectiveDiscountRate: Number(effectiveDiscountRate.toFixed(2)),
  };
}

// --- 2. CALCOLO IVA (Aggiunta e Scorporo) ---
export interface VatResult {
  taxableAmount: number; // Imponibile
  vatAmount: number;     // Importo IVA
  grossAmount: number;   // Totale Lordo
  vatRate: number;       // Aliquota %
  isScorporo: boolean;
  formula: string;
}

/**
 * Aggiunge l'IVA all'imponibile
 * Lordo = Imponibile * (1 + Aliquota / 100)
 */
export function addVat(taxableAmount: number, vatRate: number): VatResult {
  if (taxableAmount < 0) throw new Error("L'imponibile non può essere negativo.");
  const vatAmount = (taxableAmount * vatRate) / 100;
  const grossAmount = taxableAmount + vatAmount;

  return {
    taxableAmount: Number(taxableAmount.toFixed(2)),
    vatAmount: Number(vatAmount.toFixed(2)),
    grossAmount: Number(grossAmount.toFixed(2)),
    vatRate,
    isScorporo: false,
    formula: `Lordo = ${taxableAmount.toFixed(2)} + (${taxableAmount.toFixed(2)} × ${vatRate}%) = ${grossAmount.toFixed(2)}€`,
  };
}

/**
 * Scorpora l'IVA da un importo lordo
 * Imponibile = Lordo / (1 + Aliquota / 100)
 * IVA = Lordo - Imponibile
 */
export function removeVat(grossAmount: number, vatRate: number): VatResult {
  if (grossAmount < 0) throw new Error("L'importo lordo non può essere negativo.");
  const factor = 1 + vatRate / 100;
  const taxableAmount = grossAmount / factor;
  const vatAmount = grossAmount - taxableAmount;

  return {
    taxableAmount: Number(taxableAmount.toFixed(2)),
    vatAmount: Number(vatAmount.toFixed(2)),
    grossAmount: Number(grossAmount.toFixed(2)),
    vatRate,
    isScorporo: true,
    formula: `Imponibile = ${grossAmount.toFixed(2)} / (1 + ${vatRate}/100) = ${taxableAmount.toFixed(2)}€ | IVA = ${vatAmount.toFixed(2)}€`,
  };
}

// --- 3. CALCOLO MEDIA (Aritmetica e Ponderata) ---
export interface MeanResult {
  arithmeticMean: number;
  count: number;
  sum: number;
  min: number;
  max: number;
  median: number;
}

export function calculateArithmeticMean(numbers: number[]): MeanResult {
  if (!numbers || numbers.length === 0) {
    throw new Error('Inserire almeno un numero per calcolare la media.');
  }

  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  const count = numbers.length;
  const arithmeticMean = sum / count;
  const sorted = [...numbers].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];

  let median: number;
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    median = (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    median = sorted[mid];
  }

  return {
    arithmeticMean: Number(arithmeticMean.toFixed(4)),
    count,
    sum: Number(sum.toFixed(4)),
    min,
    max,
    median: Number(median.toFixed(4)),
  };
}

export interface WeightedValue {
  value: number;
  weight: number;
}

export function calculateWeightedMean(items: WeightedValue[]): {
  weightedMean: number;
  totalWeights: number;
  weightedSum: number;
} {
  if (!items || items.length === 0) {
    throw new Error('Inserire almeno un valore con relativo peso.');
  }

  let totalWeights = 0;
  let weightedSum = 0;

  for (const item of items) {
    if (item.weight < 0) throw new Error('I pesi non possono essere negativi.');
    weightedSum += item.value * item.weight;
    totalWeights += item.weight;
  }

  if (totalWeights === 0) {
    throw new Error('La somma dei pesi non può essere zero.');
  }

  const weightedMean = weightedSum / totalWeights;

  return {
    weightedMean: Number(weightedMean.toFixed(4)),
    totalWeights: Number(totalWeights.toFixed(4)),
    weightedSum: Number(weightedSum.toFixed(4)),
  };
}

// --- 4. CALCOLO FRAZIONI ---
export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

export interface Fraction {
  numerator: number;
  denominator: number;
}

export interface FractionOperationResult {
  simplified: Fraction;
  raw: Fraction;
  decimal: number;
  steps: string[];
}

export function simplifyFraction(numerator: number, denominator: number): Fraction {
  if (denominator === 0) throw new Error('Il denominatore non può essere zero.');
  if (numerator === 0) return { numerator: 0, denominator: 1 };

  const divisor = gcd(numerator, denominator);
  let num = numerator / divisor;
  let den = denominator / divisor;

  if (den < 0) {
    num = -num;
    den = -den;
  }

  return { numerator: num, denominator: den };
}

export function operateFractions(
  f1: Fraction,
  f2: Fraction,
  op: '+' | '-' | '*' | '/'
): FractionOperationResult {
  if (f1.denominator === 0 || f2.denominator === 0) {
    throw new Error('Il denominatore di una frazione non può essere zero.');
  }

  const steps: string[] = [];
  let rawNum = 0;
  let rawDen = 1;

  switch (op) {
    case '+': {
      const commonDen = lcm(f1.denominator, f2.denominator);
      const m1 = commonDen / f1.denominator;
      const m2 = commonDen / f2.denominator;
      rawNum = f1.numerator * m1 + f2.numerator * m2;
      rawDen = commonDen;
      steps.push(`Denominatore comune (m.c.m.): ${commonDen}`);
      steps.push(`Frazione 1 riscritta: (${f1.numerator} × ${m1}) / ${commonDen} = ${f1.numerator * m1}/${commonDen}`);
      steps.push(`Frazione 2 riscritta: (${f2.numerator} × ${m2}) / ${commonDen} = ${f2.numerator * m2}/${commonDen}`);
      steps.push(`Somma numeratori: ${f1.numerator * m1} + ${f2.numerator * m2} = ${rawNum}`);
      break;
    }
    case '-': {
      const commonDen = lcm(f1.denominator, f2.denominator);
      const m1 = commonDen / f1.denominator;
      const m2 = commonDen / f2.denominator;
      rawNum = f1.numerator * m1 - f2.numerator * m2;
      rawDen = commonDen;
      steps.push(`Denominatore comune (m.c.m.): ${commonDen}`);
      steps.push(`Differenza numeratori: ${f1.numerator * m1} - ${f2.numerator * m2} = ${rawNum}`);
      break;
    }
    case '*': {
      rawNum = f1.numerator * f2.numerator;
      rawDen = f1.denominator * f2.denominator;
      steps.push(`Moltiplicazione numeratori: ${f1.numerator} × ${f2.numerator} = ${rawNum}`);
      steps.push(`Moltiplicazione denominatori: ${f1.denominator} × ${f2.denominator} = ${rawDen}`);
      break;
    }
    case '/': {
      if (f2.numerator === 0) throw new Error('Divisione per frazione nulla non consentita.');
      rawNum = f1.numerator * f2.denominator;
      rawDen = f1.denominator * f2.numerator;
      steps.push(`Inversione della seconda frazione: ${f2.denominator}/${f2.numerator}`);
      steps.push(`Moltiplicazione: (${f1.numerator} × ${f2.denominator}) / (${f1.denominator} × ${f2.numerator}) = ${rawNum}/${rawDen}`);
      break;
    }
  }

  const simplified = simplifyFraction(rawNum, rawDen);
  const commonDivisor = gcd(rawNum, rawDen);
  if (commonDivisor > 1) {
    steps.push(`Semplificazione per M.C.D. (${commonDivisor}): ${simplified.numerator}/${simplified.denominator}`);
  }

  return {
    raw: { numerator: rawNum, denominator: rawDen },
    simplified,
    decimal: Number((simplified.numerator / simplified.denominator).toFixed(4)),
    steps,
  };
}

// --- 5. CALCOLO PROPORZIONI (A : B = C : D) ---
export interface ProportionResult {
  missingTerm: 'A' | 'B' | 'C' | 'D';
  resultValue: number;
  formula: string;
  explanation: string;
}

export function solveProportion(
  a: number | null,
  b: number | null,
  c: number | null,
  d: number | null
): ProportionResult {
  const nullCount = [a, b, c, d].filter((x) => x === null || isNaN(Number(x))).length;
  if (nullCount !== 1) {
    throw new Error('Specificare esattamente tre valori per trovare il quarto termine incognito.');
  }

  if (a === null) {
    if (d === 0) throw new Error('Divisione per zero non valida.');
    const val = (b! * c!) / d!;
    return {
      missingTerm: 'A',
      resultValue: Number(val.toFixed(4)),
      formula: `A = (B × C) / D`,
      explanation: `Prodotto dei medi diviso per l'altro estremo: (${b} × ${c}) / ${d} = ${val.toFixed(2)}`,
    };
  }

  if (b === null) {
    if (c === 0) throw new Error('Divisione per zero non valida.');
    const val = (a! * d!) / c!;
    return {
      missingTerm: 'B',
      resultValue: Number(val.toFixed(4)),
      formula: `B = (A × D) / C`,
      explanation: `Prodotto degli estremi diviso per l'altro medio: (${a} × ${d}) / ${c} = ${val.toFixed(2)}`,
    };
  }

  if (c === null) {
    if (b === 0) throw new Error('Divisione per zero non valida.');
    const val = (a! * d!) / b!;
    return {
      missingTerm: 'C',
      resultValue: Number(val.toFixed(4)),
      formula: `C = (A × D) / B`,
      explanation: `Prodotto degli estremi diviso per l'altro medio: (${a} × ${d}) / ${b} = ${val.toFixed(2)}`,
    };
  }

  // d is null
  if (a === 0) throw new Error('Divisione per zero non valida.');
  const val = (b! * c!) / a!;
  return {
    missingTerm: 'D',
    resultValue: Number(val.toFixed(4)),
    formula: `D = (B × C) / A`,
    explanation: `Prodotto dei medi diviso per l'altro estremo: (${b} × ${c}) / ${a} = ${val.toFixed(2)}`,
  };
}
