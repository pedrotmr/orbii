import type { TodayHabit } from "../../today-habit";

export interface OfferVariationProps {
  usualCount: number;
  offeredHabits: TodayHabit[];
  selectedIds: string[];
  busy: boolean;
  committed: boolean;
  notice: string | null;
  onToggle: (habitId: string) => void;
  onCommit: () => void;
  onRefresh: () => void;
}
