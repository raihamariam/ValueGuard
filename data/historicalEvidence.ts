/**
 * Validated historical findings from the NovaCorp analysis (13,403-employee
 * roster, 2024-01-01 to 2025-12-31 observation window). Every figure here is
 * "Historical" — render with the Historical badge, never the Illustrative one.
 */
export const historicalEvidence = {
  totalEmployees: 13403,
  hipoCount: 1210,
  hipoWorkforceShare: 9.03,
  regrettableExits: 153,
  hipoRegrettableExits: 76,
  hipoExposure: 12.634,
  totalRegrettableExposure: 25.462,
  hipoExposureShare: 49.62,
  rootCauseFinding:
    "No single tested field (pay, manager, promotion, entity, or engagement) survived the full evidence review as a universal cause.",
} as const;

export const priorityStrata = [
  { label: "Role Level 1", note: "Frontline / entry concentration" },
  { label: "Role Level 3", note: "Senior manager concentration" },
  { label: "Risk & Compliance", note: "Elevated attrition, FAR pressure" },
  { label: "Corporate Operations", note: "Elevated attrition" },
] as const;

export type HistoricalEvidence = typeof historicalEvidence;
