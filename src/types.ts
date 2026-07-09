export type ChecklistItemKey =
  | "stopWork"
  | "takeShower"
  | "writeTomorrow"
  | "movePhoneAway";

export type ChecklistState = Record<ChecklistItemKey, boolean>;

export interface DayRecord {
  date: string;
  checklist: ChecklistState;
  tomorrowPlan: string;
  closedAt?: string;
  achieved: boolean;
}

export interface AppData {
  version: 1;
  records: Record<string, DayRecord>;
}

export interface ChecklistItem {
  key: ChecklistItemKey;
  label: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  accent: "mint" | "blue" | "gold";
  unlocked: boolean;
}
