import { useEffect, useMemo, useState } from "react";
import type { AppData, ChecklistItemKey, ChecklistState, DayRecord } from "../types";
import {
  addDays,
  getDateKey,
  getRecentDateKeys,
  isBeforeTargetClose,
} from "../utils/date";
import { loadAppData, saveAppData } from "../utils/storage";

export const checklistItems = [
  { key: "stopWork", label: "作業を終了する" },
  { key: "takeShower", label: "シャワーを浴びる" },
  { key: "writeTomorrow", label: "明日の予定を3行で書く" },
  { key: "movePhoneAway", label: "スマホを遠ざける" },
] as const;

const emptyChecklist: ChecklistState = {
  stopWork: false,
  takeShower: false,
  writeTomorrow: false,
  movePhoneAway: false,
};

function createEmptyRecord(date: string): DayRecord {
  return {
    date,
    checklist: emptyChecklist,
    tomorrowPlan: "",
    achieved: false,
  };
}

function hasRecordClosed(record?: DayRecord): boolean {
  return Boolean(record?.closedAt);
}

function countCurrentStreak(records: AppData["records"], today = new Date()): number {
  let cursor = today;
  let streak = 0;

  for (let index = 0; index < 365; index += 1) {
    const key = getDateKey(cursor);
    const record = records[key];

    if (!record?.achieved) {
      if (index === 0 && !hasRecordClosed(record)) {
        cursor = addDays(cursor, -1);
        continue;
      }

      break;
    }

    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

function countBestStreak(records: AppData["records"]): number {
  const sortedRecords = Object.values(records).sort((a, b) => a.date.localeCompare(b.date));
  let best = 0;
  let current = 0;
  let previousDate: Date | null = null;

  sortedRecords.forEach((record) => {
    const currentDate = new Date(`${record.date}T00:00:00`);
    const isConsecutive =
      previousDate && getDateKey(addDays(previousDate, 1)) === record.date;

    current = record.achieved ? (isConsecutive ? current + 1 : 1) : 0;
    best = Math.max(best, current);
    previousDate = currentDate;
  });

  return best;
}

export function useClosureData() {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const todayKey = getDateKey(now);
  const todayRecord = data.records[todayKey] ?? createEmptyRecord(todayKey);

  const setTodayRecord = (updater: (record: DayRecord) => DayRecord) => {
    setData((currentData) => {
      const currentRecord = currentData.records[todayKey] ?? createEmptyRecord(todayKey);
      const nextRecord = updater(currentRecord);

      return {
        ...currentData,
        records: {
          ...currentData.records,
          [todayKey]: nextRecord,
        },
      };
    });
  };

  const toggleChecklistItem = (key: ChecklistItemKey) => {
    setTodayRecord((record) => ({
      ...record,
      checklist: {
        ...record.checklist,
        [key]: !record.checklist[key],
      },
    }));
  };

  const updateTomorrowPlan = (tomorrowPlan: string) => {
    setTodayRecord((record) => ({
      ...record,
      tomorrowPlan,
      checklist: {
        ...record.checklist,
        writeTomorrow: tomorrowPlan.trim().length > 0,
      },
    }));
  };

  const closeToday = () => {
    const closedAt = new Date();

    setTodayRecord((record) => ({
      ...record,
      closedAt: closedAt.toISOString(),
      achieved: isBeforeTargetClose(closedAt),
      checklist: {
        ...record.checklist,
        stopWork: true,
      },
    }));
  };

  const recentDateKeys = useMemo(() => getRecentDateKeys(30, now), [now]);
  const achievedInLast30 = recentDateKeys.filter((key) => data.records[key]?.achieved).length;
  const achievementRate = Math.round((achievedInLast30 / recentDateKeys.length) * 100);
  const currentStreak = useMemo(() => countCurrentStreak(data.records, now), [data.records, now]);
  const bestStreak = useMemo(() => countBestStreak(data.records), [data.records]);

  return {
    now,
    todayKey,
    todayRecord,
    records: data.records,
    checklistItems,
    currentStreak,
    bestStreak,
    achievedInLast30,
    achievementRate,
    toggleChecklistItem,
    updateTomorrowPlan,
    closeToday,
  };
}
