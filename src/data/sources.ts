export interface ScamSource {
  outlet: string;
  title: string;
  url: string;
}

export const SOURCES = {
  ic3: { outlet: "FBI IC3", title: "Internet Crime Complaint Center", url: "https://www.ic3.gov/" },
  ic3Report2024: { outlet: "FBI IC3", title: "2024 Internet Crime Report (PDF)", url: "https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf" },
  ftcReport: { outlet: "FTC", title: "Report fraud to the FTC", url: "https://reportfraud.ftc.gov/" },
  ftcData2024: { outlet: "FTC", title: "New FTC data on 2024 fraud losses", url: "https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024" },
  ftcCrypto: { outlet: "FTC", title: "What to know about cryptocurrency scams", url: "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-scams" },
  ftcRomance: { outlet: "FTC", title: "What to know about romance scams", url: "https://consumer.ftc.gov/articles/what-know-about-romance-scams" },
  ftcPhishing: { outlet: "FTC", title: "How to recognize and avoid phishing scams", url: "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams" },
  ftcJobs: { outlet: "FTC", title: "Job scams", url: "https://consumer.ftc.gov/articles/job-scams" },
  ftcIdentity: { outlet: "FTC", title: "What to know about identity theft", url: "https://consumer.ftc.gov/articles/what-know-about-identity-theft" },
  ftcTechSupport: { outlet: "FTC", title: "How to spot, avoid and report tech support scams", url: "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams" },
  ftcGiftCards: { outlet: "FTC", title: "Avoiding and reporting gift card scams", url: "https://consumer.ftc.gov/articles/avoiding-and-reporting-gift-card-scams" },
  ftcPrizes: { outlet: "FTC", title: "Fake prize, sweepstakes and lottery scams", url: "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams" },
  ftcShopping: { outlet: "FTC", title: "Online shopping", url: "https://consumer.ftc.gov/articles/online-shopping" },
  identityTheftGov: { outlet: "FTC", title: "IdentityTheft.gov recovery plan", url: "https://www.identitytheft.gov/" },
  irs: { outlet: "IRS", title: "Recognize tax scams and fraud", url: "https://www.irs.gov/help/tax-scams/recognize-tax-scams-and-fraud" },
  ssa: { outlet: "Social Security Administration", title: "Protect yourself from scams", url: "https://www.ssa.gov/scam/" },
  uspis: { outlet: "US Postal Inspection Service", title: "Mail and delivery fraud", url: "https://www.uspis.gov/" },
  cfpb: { outlet: "CFPB", title: "Fraud and scams", url: "https://www.consumerfinance.gov/consumer-tools/fraud/" },
  cisa: { outlet: "CISA", title: "Recognize and report phishing", url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing" },
  ncsc: { outlet: "UK NCSC", title: "Phishing: spot and report scam emails, texts and calls", url: "https://www.ncsc.gov.uk/collection/phishing-scams" },
  ukReportFraud: { outlet: "UK Report Fraud", title: "Report fraud and cybercrime (UK)", url: "https://www.reportfraud.police.uk/" },
  cafc: { outlet: "Canadian Anti-Fraud Centre", title: "Report fraud (Canada)", url: "https://antifraudcentre-centreantifraude.ca/index-eng.htm" },
  brokercheck: { outlet: "FINRA", title: "BrokerCheck", url: "https://brokercheck.finra.org/" },
  fca: { outlet: "UK FCA", title: "Protect yourself from scams", url: "https://www.fca.org.uk/consumers/protect-yourself-scams" },
  safeBrowsing: { outlet: "Google", title: "Safe Browsing site status", url: "https://transparencyreport.google.com/safe-browsing/search" },
  virustotal: { outlet: "VirusTotal", title: "URL scanner", url: "https://www.virustotal.com/gui/home/url" },
  interpol: { outlet: "INTERPOL", title: "Financial crime", url: "https://www.interpol.int/en/Crimes/Financial-crime" },
  propublica: { outlet: "ProPublica", title: "What's a pig butchering scam? How to avoid falling victim", url: "https://www.propublica.org/article/whats-a-pig-butchering-scam-heres-how-to-avoid-falling-victim-to-one" },
  cnn: { outlet: "CNN", title: "Finance worker paid out $25 million after deepfake video call with 'CFO'", url: "https://edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk/index.html" },
  npr: { outlet: "NPR", title: "Voice clones and AI scams: what the FTC is warning about", url: "https://www.npr.org/2023/03/22/1165448073/voice-clones-ai-scams-ftc" },
} satisfies Record<string, ScamSource>;