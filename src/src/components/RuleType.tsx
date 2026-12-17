export const RuleType = {
  strict: "strict",
  median: "median",
} as const;

export type RuleType = typeof RuleType[keyof typeof RuleType];