/**
 * CalcoloSmart.com - Modulo Calcoli Percentuali
 */

export interface PercentageResult {
  value: number;
  formula: string;
  explanation: string;
}

/**
 * Calcola il P percento di un valore X.
 * Es: il 20% di 150 = (150 * 20) / 100 = 30
 */
export function calculatePercentageOf(percentage: number, total: number): PercentageResult {
  const result = (total * percentage) / 100;
  return {
    value: Number(result.toFixed(4)),
    formula: `(${total} × ${percentage}) / 100`,
    explanation: `Il ${percentage}% di ${total} equivale a ${result.toFixed(2)}.`,
  };
}

/**
 * Calcola che percentuale rappresenta X rispetto a Y.
 * Es: 25 rispetto a 200 = (25 / 200) * 100 = 12.5%
 */
export function calculateWhatPercentage(part: number, total: number): PercentageResult {
  if (total === 0) {
    throw new Error('Il totale non può essere zero nella divisione.');
  }
  const result = (part / total) * 100;
  return {
    value: Number(result.toFixed(4)),
    formula: `(${part} / ${total}) × 100`,
    explanation: `${part} rappresenta il ${result.toFixed(2)}% di ${total}.`,
  };
}

/**
 * Calcola la variazione percentuale (aumento o diminuzione) da V1 a V2.
 * Formula: ((V2 - V1) / |V1|) * 100
 */
export function calculatePercentageChange(initialValue: number, finalValue: number): PercentageResult {
  if (initialValue === 0) {
    throw new Error('Il valore iniziale non può essere zero per il calcolo della variazione percentuale.');
  }
  const diff = finalValue - initialValue;
  const result = (diff / Math.abs(initialValue)) * 100;
  const isIncrease = diff >= 0;
  return {
    value: Number(result.toFixed(4)),
    formula: `((${finalValue} - ${initialValue}) / |${initialValue}|) × 100`,
    explanation: isIncrease
      ? `Aumento del ${Math.abs(result).toFixed(2)}% (differenza di +${diff.toFixed(2)}).`
      : `Diminuzione del ${Math.abs(result).toFixed(2)}% (differenza di ${diff.toFixed(2)}).`,
  };
}

/**
 * Calcola il valore iniziale prima di una variazione percentuale.
 * Se un prezzo finale con sconto del 20% è 80€, il prezzo originale era 80 / (1 - 0.20) = 100€
 */
export function calculateOriginalValue(finalValue: number, percentageChange: number): PercentageResult {
  const factor = 1 + percentageChange / 100;
  if (factor === 0) {
    throw new Error('Fattore di calcolo non valido.');
  }
  const original = finalValue / factor;
  return {
    value: Number(original.toFixed(4)),
    formula: `${finalValue} / (1 + (${percentageChange} / 100))`,
    explanation: `Il valore originale prima di una variazione del ${percentageChange}% era ${original.toFixed(2)}.`,
  };
}
