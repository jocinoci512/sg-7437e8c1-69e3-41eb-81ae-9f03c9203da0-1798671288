const urls = [
  "https://www.ic3.gov/",
  "https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf",
  "https://reportfraud.ftc.gov/",
  "https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024",
  "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams",
  "https://consumer.ftc.gov/articles/what-know-about-romance-scams",
  "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams",
  "https://consumer.ftc.gov/articles/job-scams",
  "https://consumer.ftc.gov/articles/what-know-about-identity-theft",
  "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams",
  "https://consumer.ftc.gov/articles/gift-card-scams",
  "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams",
  "https://consumer.ftc.gov/articles/online-shopping",
  "https://consumer.ftc.gov/articles/what-know-about-investment-scams",
  "https://www.identitytheft.gov/",
  "https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams",
  "https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise",
  "https://www.irs.gov/newsroom/tax-scams-consumer-alerts",
  "https://www.ssa.gov/scam/",
  "https://www.uspis.gov/",
  "https://www.consumerfinance.gov/consumer-tools/fraud/",
  "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
  "https://www.ncsc.gov.uk/collection/phishing-scams",
  "https://www.actionfraud.police.uk/",
  "https://www.antifraudcentre-centreantifraude.ca/index-eng.htm",
  "https://www.investor.gov/protect-your-investments/fraud",
  "https://brokercheck.finra.org/",
  "https://www.fca.org.uk/scamsmart",
  "https://transparencyreport.google.com/safe-browsing/search",
  "https://www.virustotal.com/gui/home/url",
  "https://www.interpol.int/en/Crimes/Financial-crime",
  "https://www.propublica.org/article/whats-a-pig-butchering-scam-heres-how-to-avoid-falling-victim-to-one",
  "https://edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk/index.html",
  "https://www.theguardian.com/technology/article/2024/may/17/uk-engineering-arup-deepfake-scam-hong-kong-ai-video",
  "https://www.npr.org/2023/03/22/1165448073/voice-clones-ai-scams-ftc",
];

const results = await Promise.all(
  urls.map(async (url) => {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0 (compatible; LinkCheck/1.0)" },
        signal: AbortSignal.timeout(20000),
      });
      return res.status + " " + url + (res.url !== url ? " -> " + res.url : "");
    } catch (e) {
      return "ERR " + url + " " + (e && e.name ? e.name : "");
    }
  })
);

console.log(results.join("\n"));