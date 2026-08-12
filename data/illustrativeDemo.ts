/**
 * ILLUSTRATIVE FUTURE SIMULATION DATA.
 *
 * Nothing in this file is a real outcome, a real pilot result, or a
 * prediction. It exists to make the Day-90 operating model tangible during
 * the live demo. Every value here must render with the "Illustrative" badge
 * and must never be merged with data/historicalEvidence.ts or
 * data/scenarios.ts.
 */
export const illustrativeDemo = {
  eligibleHiPos: 486,
  offers: 244,
  conversations: 181,
  actionsAgreed: 137,
  actionsProgressing: 121,
} as const;

export const programHealth = [
  { label: "Participation", status: "Healthy" },
  { label: "Action completion", status: "Healthy" },
  { label: "Fairness audit", status: "Pass" },
  { label: "Privacy incidents", status: "0" },
  { label: "Retaliation reports", status: "0" },
] as const;

export const frictionBreakdown = [
  { label: "Career opportunity", value: 32 },
  { label: "Role clarity", value: 21 },
  { label: "Workload", value: 18 },
  { label: "Manager support", value: 13 },
  { label: "Development", value: 9 },
  { label: "Formal pay review", value: 5 },
  { label: "No action needed", value: 2 },
] as const;

export type FrictionKey =
  | "career"
  | "role_clarity"
  | "development"
  | "workload"
  | "manager_support"
  | "flexibility"
  | "recognition"
  | "pay_review"
  | "something_else"
  | "no_action";

export interface FrictionOption {
  key: FrictionKey;
  label: string;
}

export const frictionOptions: FrictionOption[] = [
  { key: "career", label: "Career opportunity" },
  { key: "role_clarity", label: "Role clarity" },
  { key: "development", label: "Development" },
  { key: "workload", label: "Workload / job design" },
  { key: "manager_support", label: "Manager support" },
  { key: "flexibility", label: "Flexibility" },
  { key: "recognition", label: "Recognition" },
  { key: "pay_review", label: "Formal pay review" },
  { key: "something_else", label: "Something else" },
  { key: "no_action", label: "No action needed" },
];

export interface AgreedAction {
  summary: string;
  owner: string;
  due: string;
}

export const actionForFriction: Record<FrictionKey, AgreedAction> = {
  career: {
    summary: "Explore internal mobility / development pathway",
    owner: "Talent Partner",
    due: "14 days",
  },
  role_clarity: {
    summary: "Role-scope conversation and written clarification",
    owner: "Direct Manager",
    due: "14 days",
  },
  development: {
    summary: "Build a development plan / skills pathway",
    owner: "Talent Partner",
    due: "21 days",
  },
  workload: {
    summary: "Workload review and job-design adjustment",
    owner: "Direct Manager",
    due: "21 days",
  },
  manager_support: {
    summary: "Facilitated coaching route, raw response kept confidential",
    owner: "People Partner",
    due: "14 days",
  },
  flexibility: {
    summary: "Review eligible flexible-work options",
    owner: "People Partner",
    due: "14 days",
  },
  recognition: {
    summary: "Recognition / feedback mechanism review",
    owner: "Direct Manager",
    due: "14 days",
  },
  pay_review: {
    summary: "Human-reviewed formal pay review — never an automatic increase",
    owner: "Reward & Talent Partner (joint)",
    due: "30 days",
  },
  something_else: {
    summary: "Open conversation logged; Talent Partner scopes next step",
    owner: "Talent Partner",
    due: "14 days",
  },
  no_action: {
    summary: "No action recorded. Normal support remains available.",
    owner: "N/A",
    due: "N/A",
  },
};
