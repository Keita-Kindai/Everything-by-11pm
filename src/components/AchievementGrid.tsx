import type { Achievement } from "../types";

interface AchievementGridProps {
  achievements: Achievement[];
}

export function AchievementGrid({ achievements }: AchievementGridProps) {
  return (
    <section className="glass-panel achievements-panel">
      <div className="section-heading">
        <p className="eyebrow">Milestones</p>
        <h2>実績</h2>
      </div>

      <div className="achievements-grid">
        {achievements.map((achievement) => (
          <article
            className={`achievement-card achievement-card--${achievement.accent} ${
              achievement.unlocked ? "achievement-card--unlocked" : ""
            }`}
            key={achievement.id}
          >
            <div className="achievement-card__shine" />
            <span className="achievement-card__state">
              {achievement.unlocked ? "Unlocked" : "Locked"}
            </span>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
