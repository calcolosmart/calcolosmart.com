/**
 * CalcoloSmart.com - Definizioni TypeScript per i Contenuti Editoriali Monografici (2000+ parole)
 */

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface DeepDiveSubsection {
  subHeading: string;
  paragraphs: string[];
  listItems?: string[];
}

export interface DeepDiveSection {
  heading: string;
  paragraphs: string[];
  subsections?: DeepDiveSubsection[];
}

export interface PracticalCaseStudy {
  title: string;
  profile: string;
  problem: string;
  calculationSteps: string[];
  result: string;
  lesson: string;
}

export interface NlpEntity {
  name: string;
  type: string; // es. 'Istituzione Fiscale', 'Standard Matematico', 'Parametro Legale'
  description: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface TableData {
  title: string;
  description?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface CommonMistake {
  mistake: string;
  explanation?: string;
  howToAvoid: string;
}

export interface PracticalExample {
  title: string;
  scenario: string;
  solution: string;
}

export interface FormulaSection {
  formulaTitle: string;
  formulaText: string;
  explanation: string;
  steps?: string[];
}

export interface ToolLandingContent {
  slug: string;
  h1: string;
  introHeading: string;
  introText: string;
  secondaryIntroText?: string;
  formulaSection?: FormulaSection;
  howToUse: {
    steps: string[];
    tips: string[];
  };
  deepDiveSections: DeepDiveSection[];
  practicalExamples: PracticalExample[];
  caseStudies: PracticalCaseStudy[];
  tableData?: TableData;
  secondTableData?: TableData;
  commonMistakes: CommonMistake[];
  practicalApplications: string[];
  nlpEntities: NlpEntity[];
  glossary: GlossaryTerm[];
  limitations: string;
  faqs: ToolFaq[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}
