/**
 * CalcoloSmart.com - Aggregatore dei Contenuti Monografici per i 30 Calcolatori (2000+ parole ciascuno)
 */

import { ToolLandingContent } from './tool-content-types';
import { MATH_TOOL_CONTENTS } from './tool-content-math';
import { DATETIME_TOOL_CONTENTS } from './tool-content-datetime';
import { CONVERTERS_TOOL_CONTENTS } from './tool-content-converters';
import { PDF_TOOL_CONTENTS } from './tool-content-pdf';
import { ITALY_TOOL_CONTENTS } from './tool-content-italy';

export * from './tool-content-types';

const RAW_CONTENTS: Record<string, ToolLandingContent> = {
  ...MATH_TOOL_CONTENTS,
  ...DATETIME_TOOL_CONTENTS,
  ...CONVERTERS_TOOL_CONTENTS,
  ...PDF_TOOL_CONTENTS,
  ...ITALY_TOOL_CONTENTS,
};

export const TOOL_CONTENTS: Record<string, ToolLandingContent> = {};

// Popola prima i contenuti originali
for (const [key, val] of Object.entries(RAW_CONTENTS)) {
  TOOL_CONTENTS[key] = val;
}

// Mappatura biunivoca completa con i 30 slug ufficiali definiti in data/tools.ts
const SLUG_ALIASES: Record<string, string> = {
  'calcolo-iva': 'scorporo-iva',
  'calcolo-data-di-scadenza': 'aggiungi-giorni-a-data',
  'calcolo-ore': 'calcolo-ore-lavorative',
  'convertitore-kg-in-libbre': 'convertitore-peso',
  'convertitore-cm-in-pollici': 'convertitore-lunghezza',
  'convertitore-km-in-miglia': 'convertitore-distanza',
  'convertitore-celsius-fahrenheit': 'convertitore-temperatura',
  'convertitore-litri-in-galloni': 'convertitore-volume',
  'da-word-a-pdf': 'converti-word-in-pdf',
  'da-pdf-a-word': 'converti-pdf-in-word',
  'unire-pdf': 'unisci-pdf',
  'dividere-pdf': 'dividi-pdf',
  'comprimere-pdf': 'comprimi-pdf',
  'generatore-codice-fiscale': 'calcolo-codice-fiscale',
};

for (const [canonicalSlug, contentKey] of Object.entries(SLUG_ALIASES)) {
  if (RAW_CONTENTS[contentKey]) {
    TOOL_CONTENTS[canonicalSlug] = {
      ...RAW_CONTENTS[contentKey],
      slug: canonicalSlug,
    };
  }
}
