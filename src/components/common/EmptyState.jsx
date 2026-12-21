export default function EmptyState({ title = 'No records found', description = 'Try changing your search or add a new student.' }) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">⌕</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}