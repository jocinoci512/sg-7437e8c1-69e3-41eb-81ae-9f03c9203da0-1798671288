export interface ManipulationTactic {
  id: string;
  title: string;
  example: string;
  verification: string;
}

export const manipulationTactics: ManipulationTactic[] = [
  {
    id: "urgency-fear",
    title: "Urgency and fear",
    example: "\"Act within the hour or your funds will be frozen permanently.\"",
    verification: "Legitimate institutions rarely impose minute-by-minute deadlines. Pause and verify independently.",
  },
  {
    id: "emotional-manipulation",
    title: "Emotional manipulation",
    example: "A new online partner declares deep affection within days and leans on that bond to ask for money.",
    verification: "Strong emotional pressure early in a relationship, especially tied to money, is a warning sign.",
  },
  {
    id: "false-authority",
    title: "False authority",
    example: "A caller claims to be from a government agency or your bank's fraud department demanding immediate payment.",
    verification: "Hang up and call the agency or bank back using a number from their official website, not one the caller gives you.",
  },
  {
    id: "fake-relationships",
    title: "Fake relationships",
    example: "A profile with limited history builds a fast, exclusive bond before ever meeting in person.",
    verification: "Reverse image search profile photos and be cautious of contacts who avoid video calls.",
  },
  {
    id: "unrealistic-promises",
    title: "Unrealistic financial promises",
    example: "\"This platform guarantees 20% returns every week, no risk.\"",
    verification: "All legitimate investments carry risk. Guaranteed high returns are a hallmark of fraud.",
  },
  {
    id: "fabricated-social-proof",
    title: "Fabricated social proof",
    example: "Screenshots of supposed payouts or testimonials shared to build confidence before asking for a deposit.",
    verification: "Screenshots are easy to fabricate. Verify a platform's registration independently, not through testimonials.",
  },
  {
    id: "secrecy-pressure",
    title: "Pressure to keep transactions secret",
    example: "\"Don't tell your bank or family, they won't understand this opportunity.\"",
    verification: "Legitimate opportunities do not require secrecy from the people who might warn you.",
  },
  {
    id: "repeated-money-requests",
    title: "Repeated requests for money",
    example: "After an initial payment, new fees, taxes, or 'one last deposit' are requested to unlock funds.",
    verification: "Each new request is a signal to stop and reassess the entire relationship or platform.",
  },
  {
    id: "ai-impersonation",
    title: "Impersonation using artificial intelligence",
    example: "A voice or video message sounds exactly like someone you know, urgently requesting funds.",
    verification: "Confirm urgent requests through a separate, known channel, such as calling back a saved number.",
  },
];