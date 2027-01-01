export interface CaseMetric {
  id: string;
  value: number | null;
  prefix?: string;
  suffix?: string;
  label: string;
  period: string;
  source: string;
}

export const metricsAsOf: string | null = null;

export const caseMetrics: CaseMetric[] = [
  {
    id: "people-helped",
    value: null,
    label: "People helped",
    period: "",
    source: "",
  },
  {
    id: "countries",
    value: null,
    label: "Countries represented",
    period: "",
    source: "",
  },
  {
    id: "funds-returned",
    value: null,
    prefix: "$",
    label: "Funds returned to victims",
    period: "",
    source: "",
  },
];

export const publishedMetrics: CaseMetric[] = caseMetrics.filter(
  (metric) => metric.value !== null && metric.period.trim() !== "" && metric.source.trim() !== ""
);