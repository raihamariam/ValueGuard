import { scenarios, ScenarioKey, ScenarioValues } from "@/data/scenarios";

export function getScenario(key: ScenarioKey): ScenarioValues {
  return scenarios[key];
}

export function formatMillions(value: number): string {
  return `$${value.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}M`;
}

export function formatMillionsFixed(value: number, digits = 3): string {
  return `$${value.toFixed(digits)}M`;
}
