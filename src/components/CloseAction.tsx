import type { DayRecord } from "../types";
import { formatTime, getTargetCloseTime, TARGET_CLOSE_LABEL } from "../utils/date";

interface CloseActionProps {
  now: Date;
  todayRecord: DayRecord;
  checklistProgress: number;
  onCloseToday: () => void;
}

export function CloseAction({
  now,
  todayRecord,
  checklistProgress,
  onCloseToday,
}: CloseActionProps) {
  const targetCloseTime = getTargetCloseTime(now);
  const remainingMinutes = Math.max(
    0,
    Math.ceil((targetCloseTime.getTime() - now.getTime()) / 60_000),
  );
  const closed = Boolean(todayRecord.closedAt);
  const beforeTarget = now.getTime() <= targetCloseTime.getTime();
  const statusLabel = closed
    ? todayRecord.achieved
      ? "今日を23時前に閉じました"
      : "23時を過ぎて閉じました"
    : beforeTarget
      ? `${TARGET_CLOSE_LABEL}まで残り${remainingMinutes}分`
      : `${TARGET_CLOSE_LABEL}を過ぎています`;

  return (
    <section className="close-panel glass-panel">
      <div>
        <p className="eyebrow">Tonight close</p>
        <h2>今日を閉じる</h2>
        <p className="close-panel__status">{statusLabel}</p>
      </div>

      <div className="close-panel__meter" aria-label={`夜の準備 ${checklistProgress}%`}>
        <span style={{ width: `${checklistProgress}%` }} />
      </div>

      <button className="close-button" type="button" onClick={onCloseToday} disabled={closed}>
        {closed ? `Closed ${formatTime(new Date(todayRecord.closedAt ?? ""))}` : "今日を閉じる"}
      </button>
    </section>
  );
}
