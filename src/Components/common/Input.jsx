import { forwardRef } from "react";

const Input = forwardRef(function Input(
  { label, error, id, className = "", ...props },
  ref
) {
  const inputId = id || props.name;

  return (
    <div className="form-group">
      {label && <label htmlFor={inputId}>{label}</label>}
      <input
        ref={ref}
        id={inputId}
        className={className}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p className="form-error" id={`${inputId}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;