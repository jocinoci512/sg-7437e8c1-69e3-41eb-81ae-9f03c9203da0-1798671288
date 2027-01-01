export interface SafetyStep {
  id: string;
  title: string;
  description: string;
}

export const safetySteps: SafetyStep[] = [
  {
    id: "stop-payments",
    title: "Stop further suspicious payments",
    description: "Do not send additional funds, fees or 'taxes' to unlock money, even if pressured. Scammers often request more payments after the first one.",
  },
  {
    id: "secure-accounts",
    title: "Secure compromised accounts",
    description: "Change passwords, enable multi-factor authentication and revoke any remote-access or third-party app permissions you did not set up yourself.",
  },
  {
    id: "contact-institution",
    title: "Contact your financial institution",
    description: "Call your bank, card issuer or exchange directly using their official number to flag the transaction and ask about reversal or freeze options where available.",
  },
  {
    id: "preserve-records",
    title: "Preserve transaction records and communications",
    description: "Save screenshots, transaction hashes, wallet addresses, emails and messages before accounts are deleted or conversations disappear.",
  },
  {
    id: "report-official",
    title: "Report through official channels",
    description: "File a report with your local cybercrime unit, financial regulator, or a resource like the FTC (reportfraud.ftc.gov) or IC3 in the United States.",
  },
  {
    id: "avoid-followup-scams",
    title: "Recognize and avoid follow-up recovery scams",
    description: "Be wary of anyone contacting you afterward claiming they can recover your funds for an upfront fee. This is a common second-stage scam targeting victims.",
  },
];