import type { DayRecord } from "../types";
import { getRecentDateKeys } from "../utils/date";

interface HeatmapCalendarProps {
  records: Record<string, DayRecord>;
  today: Date;
}

function getCellClass(record?: DayRecord): string {
  if (!record?.closedAt) {
    return "heatmap__cell heatmap__cell--empty";
  }

  return record.achieved
    ? "heatmap__cell heatmap__cell--achieved"
    : "heatmap__cell heatmap__cell--missed";
}

export function HeatmapCalendar({ records, today }: HeatmapCalendarProps) {
  const dateKeys = getRecentDateKeys(30, today);

  return (
    <section className="glass-panel heatmap-panel">
      <div className="section-heading">
        <p className="eyebrow">Last 30 days</p>
        <h2>達成カレンダー</h2>
      </div>

      <div className="heatmap" aria-label="直近30日の達成カレンダー">
        {dateKeys.map((dateKey) => {
          const record = records[dateKey];
          const label = record?.closedAt
            ? `${dateKey}: ${record.achieved ? "達成" : "未達成"}`
            : `${dateKey}: 記録なし`;

          return <span className={getCellClass(record)} title={label} key={dateKey} />;
        })}
      </div>

      <div className="heatmap__legend">
        <span>記録なし</span>
        <span className="legend-cell legend-cell--achieved" />
        <span>23時前</span>
        <span className="legend-cell legend-cell--missed" />
        <span>23時後</span>
      </div>
    </section>
  );
}
