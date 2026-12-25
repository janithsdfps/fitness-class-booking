
type FormFieldProps = {
  label: string
  name: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
}

function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <p id={`${name}-error`} role="alert">{error}</p>}
    </div>
  )
}

export default FormField
