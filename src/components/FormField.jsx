export default function FormField({
  id,
  label,
  required = false,
  error,
  touched,
  className = "",
  children,
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}{required ? " *" : ""}
      </label>
      {children}
      {touched && error ? (
        <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>
      ) : null}
    </div>
  );
}