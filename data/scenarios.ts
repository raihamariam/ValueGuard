/**
 * Validated financial scenario assumptions (decision sensitivities, not
 * forecasts). Sourced from the NovaCorp financial business case. Render with
 * the "Scenario — not forecast" badge. Do not represent as guaranteed
 * savings.
 */
export type ScenarioKey = "conservative" | "base" | "upside";

export interface ScenarioValues {
  key: ScenarioKey;
  label: string;
  retentionCaptureLabel: string;
  agencyCaptureLabel: string;
  retention: number;
  agency: number;
  gross: number;
  cost: number;
  net: number;
  roi: number;
  paybackMonths: number;
}

export const scenarios: Record<ScenarioKey, ScenarioValues> = {
  conservative: {
    key: "conservative",
    label: "Conservative",
    retentionCaptureLabel: "5%",
    agencyCaptureLabel: "0%",
    retention: 0.632,
    agency: 0,
    gross: 0.632,
    cost: 0.25,
    net: 0.382,
    roi: 153,
    paybackMonths: 4.7,
  },
  base: {
    key: "base",
    label: "Base",
    retentionCaptureLabel: "10%",
    agencyCaptureLabel: "30%",
    retention: 1.263,
    agency: 1.37,
    gross: 2.633,
    cost: 0.5,
    net: 2.133,
    roi: 427,
    paybackMonths: 2.3,
  },
  upside: {
    key: "upside",
    label: "Upside",
    retentionCaptureLabel: "15%",
    agencyCaptureLabel: "50%",
    retention: 1.895,
    agency: 2.283,
    gross: 4.178,
    cost: 0.75,
    net: 3.428,
    roi: 457,
    paybackMonths: 2.2,
  },
};

export const scenarioOrder: ScenarioKey[] = ["conservative", "base", "upside"];
