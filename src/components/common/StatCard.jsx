export default function StatCard({ label, value, helper, icon, tone = 'blue' }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-${tone}`} aria-hidden="true">{icon}</div>
      <div className="stat-copy">
        <p>{label}</p>
        <strong>{value}</strong>
        <span>{helper}</span>
      </div>
    </article>
  );
}