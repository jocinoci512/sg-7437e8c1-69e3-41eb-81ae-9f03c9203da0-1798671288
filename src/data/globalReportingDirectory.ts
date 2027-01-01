export interface CountryResource {
  code: string;
  country: string;
  agency: string;
  url: string;
}

export const globalReportingDirectory: CountryResource[] = [
  { code: "US", country: "United States", agency: "Federal Trade Commission (FTC)", url: "https://reportfraud.ftc.gov/" },
  { code: "GB", country: "United Kingdom", agency: "Action Fraud", url: "https://www.actionfraud.police.uk/" },
  { code: "CA", country: "Canada", agency: "Canadian Anti-Fraud Centre", url: "https://www.antifraudcentre-centreantifraude.ca/" },
  { code: "AU", country: "Australia", agency: "Scamwatch (ACCC)", url: "https://www.scamwatch.gov.au/" },
  { code: "NZ", country: "New Zealand", agency: "CERT NZ", url: "https://www.cert.govt.nz/" },
  { code: "DE", country: "Germany", agency: "Polizei-Beratung (BKA)", url: "https://www.polizei-beratung.de/" },
  { code: "FR", country: "France", agency: "Cybermalveillance.gouv.fr", url: "https://www.cybermalveillance.gouv.fr/" },
  { code: "NL", country: "Netherlands", agency: "Fraudehelpdesk", url: "https://www.fraudehelpdesk.nl/" },
  { code: "ES", country: "Spain", agency: "INCIBE", url: "https://www.incibe.es/" },
  { code: "IT", country: "Italy", agency: "Polizia Postale", url: "https://www.commissariatodips.it/" },
  { code: "CH", country: "Switzerland", agency: "National Cyber Security Centre (NCSC)", url: "https://www.ncsc.admin.ch/" },
  { code: "IN", country: "India", agency: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in/" },
  { code: "SG", country: "Singapore", agency: "ScamAlert (Singapore Police Force)", url: "https://www.scamalert.sg/" },
  { code: "ZA", country: "South Africa", agency: "South African Police Service (SAPS)", url: "https://www.saps.gov.za/" },
  { code: "AE", country: "United Arab Emirates", agency: "UAE eCrime (Dubai Police)", url: "https://ecrime.ae/" },
  { code: "OTHER", country: "Other countries", agency: "Interpol member country contacts", url: "https://www.interpol.int/en/Contacting-INTERPOL/National-Central-Bureaus" },
];