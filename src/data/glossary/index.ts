import { blockchainTerms, transactionTerms } from "./blockchain";
import { forensicsTerms } from "./forensics";
import { securityTerms, complianceTerms } from "./security-compliance";
import { financialCrimeTerms, fraudTerms } from "./crime-fraud";
import type { GlossaryTerm } from "./types";

export type { GlossaryTerm, GlossaryCategory } from "./types";
export { GLOSSARY_CATEGORIES } from "./types";

export interface IndexedGlossaryTerm extends GlossaryTerm {
  code: string;
  letter: string;
}

const allTerms: GlossaryTerm[] = [
  ...blockchainTerms,
  ...transactionTerms,
  ...forensicsTerms,
  ...securityTerms,
  ...complianceTerms,
  ...financialCrimeTerms,
  ...fraudTerms,
];

export const glossaryTerms: IndexedGlossaryTerm[] = [...allTerms]
  .sort((a, b) => a.term.localeCompare(b.term, "en"))
  .map((term, index) => ({
    ...term,
    code: "GL-" + String(index + 1).padStart(3, "0"),
    letter: term.term.charAt(0).toUpperCase(),
  }));

export const glossaryLetters: string[] = Array.from(new Set(glossaryTerms.map((t) => t.letter)));