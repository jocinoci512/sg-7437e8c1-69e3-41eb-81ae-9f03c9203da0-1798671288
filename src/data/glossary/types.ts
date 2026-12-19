export type GlossaryCategory =
  | "Blockchain"
  | "Transactions"
  | "Forensics"
  | "Security"
  | "Compliance"
  | "Financial crime"
  | "Fraud"
  | "Recovery & legal";

export interface GlossaryTerm {
  slug: string;
  term: string;
  category: GlossaryCategory;
  definition: string;
  guide?: string;
}

export type GlossaryEntry = [slug: string, term: string, definition: string, guide?: string];

export function defineTerms(category: GlossaryCategory, entries: GlossaryEntry[]): GlossaryTerm[] {
  return entries.map(([slug, term, definition, guide]) => ({ slug, term, category, definition, guide }));
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Blockchain",
  "Transactions",
  "Forensics",
  "Security",
  "Compliance",
  "Financial crime",
  "Fraud",
  "Recovery & legal",
];