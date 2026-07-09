interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  tone: "mint" | "blue" | "gold";
}

export function MetricCard({ label, value, detail, tone }: MetricCardProps) {
  return (
    <section className={`metric-card metric-card--${tone}`}>
      <span className="metric-card__label">{label}</span>
      <strong>{value}</strong>
      <span className="metric-card__detail">{detail}</span>
    </section>
  );
}
