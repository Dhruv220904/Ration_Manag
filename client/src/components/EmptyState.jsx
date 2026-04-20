export default function EmptyState({ title, description, icon = 'inbox' }) {
  return (
    <div className="empty-state surface-card">
      <span className="material-symbols-outlined empty-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
