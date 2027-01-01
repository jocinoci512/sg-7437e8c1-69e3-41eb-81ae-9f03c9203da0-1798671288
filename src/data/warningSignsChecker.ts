export interface WarningSign {
  id: string;
  label: string;
  tip: string;
}

export const warningSigns: WarningSign[] = [
  {
    id: "guaranteed-profits",
    label: "Guaranteed investment profits",
    tip: "No legitimate investment can guarantee returns. Treat any promise of fixed or guaranteed profit as a red flag and verify the firm with your country's financial regulator before sending money.",
  },
  {
    id: "pressure-send-money",
    label: "Pressure to send money immediately",
    tip: "Urgency is a manipulation tactic. Real institutions give you time to think. Pause, hang up, and verify independently through an official number or website before acting.",
  },
  {
    id: "password-seed-requests",
    label: "Requests for passwords or recovery phrases",
    tip: "No legitimate exchange, wallet provider or support agent will ever ask for your password, PIN or seed phrase. Anyone asking for these is trying to take control of your account or wallet.",
  },
  {
    id: "unlock-fees",
    label: "Unexpected fees to unlock funds",
    tip: "Requests to pay a fee, tax or 'unlock' charge before you can access your own funds is a classic advance-fee scam pattern. Legitimate platforms do not require payment to release your balance.",
  },
  {
    id: "unsolicited-opportunities",
    label: "Unsolicited investment opportunities",
    tip: "Be cautious of investment offers from people you did not contact first, especially through social media or messaging apps. Verify the person and the firm independently before engaging.",
  },
  {
    id: "suspicious-payment-instructions",
    label: "Suspicious payment instructions",
    tip: "If payment details change unexpectedly, or you are asked to pay to a personal account, gift cards, or a new cryptocurrency address, stop and confirm the request through a known, separate channel.",
  },
  {
    id: "remote-access-requests",
    label: "Requests for remote device access",
    tip: "Granting remote access lets someone view or control your device directly. Only allow this with software support you initiated yourself, never from an unsolicited call or message.",
  },
  {
    id: "unverifiable-identity",
    label: "Unverifiable identities",
    tip: "If you cannot independently confirm who you are dealing with, such as a company address, license number or a verifiable phone line, treat the relationship with caution.",
  },
  {
    id: "unexpected-crypto-requests",
    label: "Unexpected cryptocurrency payment requests",
    tip: "Legitimate businesses, government agencies and law enforcement do not request payment in cryptocurrency. This is one of the most common advance-fee and impersonation scam patterns.",
  },
  {
    id: "threats-impersonation",
    label: "Threats and impersonation",
    tip: "Threats of arrest, account closure or legal action used to rush a payment are impersonation tactics. Hang up and contact the real agency or company directly using its official published number.",
  },
];