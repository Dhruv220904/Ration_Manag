import { formatNumber } from '../utils/format';

export default function StatCard({ label, value, icon, hint }) {
  return (
    <article className="stat-card surface-card">
      <div className="stat-icon">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div>
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{formatNumber(value)}</h3>
        {hint ? <p className="stat-hint">{hint}</p> : null}
      </div>
    </article>
  );
}
