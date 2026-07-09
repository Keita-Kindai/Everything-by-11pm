interface TomorrowPlanProps {
  value: string;
  onChange: (value: string) => void;
}

function clampPlanToThreeLines(value: string): string {
  return value.split("\n").slice(0, 3).join("\n");
}

export function TomorrowPlan({ value, onChange }: TomorrowPlanProps) {
  return (
    <section className="glass-panel plan-panel">
      <div className="section-heading">
        <p className="eyebrow">Tomorrow in three lines</p>
        <h2>明日の予定</h2>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(clampPlanToThreeLines(event.currentTarget.value))}
        placeholder={"1. 朝に最初にやること\n2. 昼までに区切ること\n3. 夜に持ち越さないこと"}
        rows={5}
      />
    </section>
  );
}
