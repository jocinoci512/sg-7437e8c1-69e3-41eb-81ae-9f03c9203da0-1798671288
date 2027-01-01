export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip: string;
}

export const scamQuizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    category: "Cryptocurrency",
    question: "A support agent contacts you and asks for your wallet's seed phrase to 'verify' your account. What should you do?",
    options: ["Share it since they already know your email", "Never share it, no legitimate service asks for it", "Share only the first few words", "Send it over a verified-looking chat app"],
    correctIndex: 1,
    explanation: "No legitimate wallet, exchange or support team will ever ask for your seed phrase. Anyone asking for it is trying to drain your wallet.",
    tip: "Write your seed phrase offline and never type or share it anywhere online.",
  },
  {
    id: "q2",
    category: "Romance",
    question: "An online partner you have never met in person asks you to send cryptocurrency to help with an emergency. This is most likely:",
    options: ["A normal request between partners", "A romance scam pattern", "Proof the relationship is genuine", "Something only reportable after marriage"],
    correctIndex: 1,
    explanation: "Requests for money from an online-only romantic contact, especially for emergencies, are one of the most common romance scam patterns.",
    tip: "Never send money, gift cards or crypto to someone you have only met online.",
  },
  {
    id: "q3",
    category: "Investment",
    question: "A trading platform shows consistent daily profits with 'guaranteed' returns. This is a sign of:",
    options: ["A well-managed fund", "A likely investment scam", "Normal market performance", "A government-backed account"],
    correctIndex: 1,
    explanation: "All legitimate investments carry risk. Consistent guaranteed profits are a hallmark of Ponzi schemes and fake trading platforms.",
    tip: "Verify any investment platform's registration with your country's financial regulator before depositing funds.",
  },
  {
    id: "q4",
    category: "Banking",
    question: "You receive a text claiming to be your bank, asking you to click a link to 'verify' a suspicious transaction. The safest action is to:",
    options: ["Click the link and follow instructions", "Reply with your card number to confirm", "Ignore the link and contact your bank directly using the number on your card or app", "Forward the text to family"],
    correctIndex: 2,
    explanation: "Banks do not ask you to confirm account details through text links. Always contact your bank using a number or app you already trust.",
    tip: "Save your bank's official number in your phone so you never have to search for it under pressure.",
  },
  {
    id: "q5",
    category: "Phishing",
    question: "An email claims your account will be suspended unless you log in through a provided link within an hour. This is an example of:",
    options: ["Standard account maintenance", "A phishing attempt using urgency", "A required security update", "A loyalty program notice"],
    correctIndex: 1,
    explanation: "Urgency combined with a login link is a classic phishing technique designed to capture your credentials before you think it through.",
    tip: "Always navigate to a site directly by typing the address yourself instead of clicking email links.",
  },
  {
    id: "q6",
    category: "AI impersonation",
    question: "You receive a call that sounds exactly like a family member urgently asking for money. What is the safest response?",
    options: ["Send money right away since it sounds like them", "Hang up and call the person back on their known number", "Ask them to prove it over the same call", "Wire money to a new account they provide"],
    correctIndex: 1,
    explanation: "Voice cloning technology can convincingly mimic a real person's voice. Always verify urgent requests through a separate, known channel.",
    tip: "Agree on a family 'safe word' in advance for genuine emergencies.",
  },
  {
    id: "q7",
    category: "Online shopping",
    question: "A website offers designer goods at an unusually steep discount and only accepts payment by wire transfer or crypto. This is most likely:",
    options: ["A flash sale from a trusted retailer", "A fraudulent shopping site", "A loyalty clearance event", "A manufacturer's direct sale"],
    correctIndex: 1,
    explanation: "Prices far below market value combined with irreversible payment methods are strong indicators of a fake shopping site.",
    tip: "Use a credit card for online purchases where possible, since it offers dispute protections that wire transfers and crypto do not.",
  },
  {
    id: "q8",
    category: "Investment",
    question: "Someone you met on social media offers to teach you to trade crypto, then asks you to deposit funds onto a platform they recommend. This pattern is commonly known as:",
    options: ["Mentorship investing", "Pig butchering", "Dollar-cost averaging", "Staking rewards"],
    correctIndex: 1,
    explanation: "This is the typical structure of a pig butchering scam: a relationship is built first, then victims are guided onto a fraudulent platform that shows fake returns.",
    tip: "Be cautious of unsolicited trading mentorship that leads to depositing funds on an unfamiliar platform.",
  },
  {
    id: "q9",
    category: "Cryptocurrency",
    question: "A recovery company contacts you claiming they can retrieve crypto you already lost, if you pay an upfront fee. This is:",
    options: ["A standard recovery process", "Likely a recovery scam targeting previous victims", "Required by blockchain networks", "Only legitimate if they show a badge"],
    correctIndex: 1,
    explanation: "Unsolicited contact from 'recovery experts' demanding upfront fees is a well-documented follow-up scam that targets people who already lost money.",
    tip: "Legitimate investigation and recovery support does not promise guaranteed results or demand payment before any work is verified.",
  },
];