import { AchievementGrid } from "./AchievementGrid";
import { ChecklistPanel } from "./ChecklistPanel";
import { CloseAction } from "./CloseAction";
import { HeatmapCalendar } from "./HeatmapCalendar";
import { MetricCard } from "./MetricCard";
import { TomorrowPlan } from "./TomorrowPlan";
import { useClosureData } from "../hooks/useClosureData";
import type { Achievement } from "../types";
import { getDisplayDate, TARGET_CLOSE_LABEL } from "../utils/date";

function buildAchievements({
  bestStreak,
  achievedInLast30,
  showerClosed,
  stoppedByTime,
}: {
  bestStreak: number;
  achievedInLast30: number;
  showerClosed: boolean;
  stoppedByTime: boolean;
}): Achievement[] {
  return [
    {
      id: "first-flame",
      title: "First Flame",
      description: "3日連続で23時前に今日を閉じる",
      accent: "mint",
      unlocked: bestStreak >= 3,
    },
    {
      id: "shower-shield",
      title: "Shower Shield",
      description: "シャワー先延ばしを防止して夜を軽くする",
      accent: "blue",
      unlocked: showerClosed,
    },
    {
      id: "coder-stopper",
      title: "Coder Stopper",
      description: "AtCoderを時間で止めて寝る準備へ戻る",
      accent: "gold",
      unlocked: stoppedByTime,
    },
    {
      id: "royal-11pm",
      title: "11 PM Royal",
      description: "30日中25日、23時前に今日を閉じる",
      accent: "gold",
      unlocked: achievedInLast30 >= 25,
    },
  ];
}

export function Dashboard() {
  const {
    now,
    todayRecord,
    records,
    checklistItems,
    currentStreak,
    bestStreak,
    achievedInLast30,
    achievementRate,
    toggleChecklistItem,
    updateTomorrowPlan,
    closeToday,
  } = useClosureData();

  const completedChecks = checklistItems.filter((item) => todayRecord.checklist[item.key]).length;
  const checklistProgress = Math.round((completedChecks / checklistItems.length) * 100);
  const recordsList = Object.values(records);
  const achievements = buildAchievements({
    bestStreak,
    achievedInLast30,
    showerClosed: recordsList.some((record) => record.closedAt && record.checklist.takeShower),
    stoppedByTime: recordsList.some((record) => record.achieved && record.checklist.stopWork),
  });

  return (
    <main className="dashboard-shell">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Everything by 11 pm</p>
          <h1>Everything by 11 pm</h1>
          <p className="dashboard-hero__copy">
            今日の作業を増やすのではなく、{TARGET_CLOSE_LABEL}で静かに終えるための記録。
          </p>
        </div>
        <div className="target-time">
          <span>今日の目標終了時刻</span>
          <strong>{TARGET_CLOSE_LABEL}</strong>
        </div>
      </section>

      <section className="today-strip" aria-label="今日の状態">
        <div>
          <span>今日の日付</span>
          <strong>{getDisplayDate(now)}</strong>
        </div>
        <div>
          <span>チェックリスト</span>
          <strong>
            {completedChecks}/{checklistItems.length}
          </strong>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard
          label="現在のストリーク"
          value={`${currentStreak} days`}
          detail={currentStreak >= 3 ? "いい流れです" : "3日連続でFirst Flame"}
          tone="mint"
        />
        <MetricCard
          label="直近30日の達成率"
          value={`${achievementRate}%`}
          detail={`${achievedInLast30}/30 days closed by 23:00`}
          tone={achievementRate >= 80 ? "gold" : "blue"}
        />
        <MetricCard
          label="最高ストリーク"
          value={`${bestStreak} days`}
          detail="途切れても、また今夜閉じる"
          tone="gold"
        />
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-grid__primary">
          <CloseAction
            now={now}
            todayRecord={todayRecord}
            checklistProgress={checklistProgress}
            onCloseToday={closeToday}
          />
          <ChecklistPanel
            items={checklistItems}
            checklist={todayRecord.checklist}
            onToggle={toggleChecklistItem}
          />
          <TomorrowPlan value={todayRecord.tomorrowPlan} onChange={updateTomorrowPlan} />
        </div>

        <div className="dashboard-grid__secondary">
          <HeatmapCalendar records={records} today={now} />
          <AchievementGrid achievements={achievements} />
        </div>
      </section>
    </main>
  );
}
