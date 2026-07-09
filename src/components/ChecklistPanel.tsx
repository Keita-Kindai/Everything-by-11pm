import type { ChecklistItem, ChecklistItemKey, ChecklistState } from "../types";

interface ChecklistPanelProps {
  items: readonly ChecklistItem[];
  checklist: ChecklistState;
  onToggle: (key: ChecklistItemKey) => void;
}

export function ChecklistPanel({ items, checklist, onToggle }: ChecklistPanelProps) {
  return (
    <section className="glass-panel checklist-panel">
      <div className="section-heading">
        <p className="eyebrow">Shutdown ritual</p>
        <h2>夜のチェックリスト</h2>
      </div>

      <div className="checklist">
        {items.map((item) => (
          <label className="checklist__item" key={item.key}>
            <input
              type="checkbox"
              checked={checklist[item.key]}
              onChange={() => onToggle(item.key)}
            />
            <span className="checklist__box" aria-hidden="true" />
            <span>{item.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
