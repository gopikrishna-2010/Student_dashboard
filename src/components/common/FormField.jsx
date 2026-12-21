export default function FormField({ label, name, error, hint, children }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <span className="field-error" role="alert">{error}</span>}
      {!error && hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}