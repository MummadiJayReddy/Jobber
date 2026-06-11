import { forwardRef } from 'react';

const FormInput = forwardRef(
  (
    {
      label,
      name,
      type = 'text',
      placeholder,
      required = false,
      error,
      helperText,
      disabled = false,
      register,
      className = '',
      inputClassName = '',
      value,
      onChange,
      ...rest
    },
    ref
  ) => {
    const inputProps = register ? register(name) : { value, onChange, name };

    return (
      <div className={`mb-4 ${className}`}>
        {label && (
          <label
            htmlFor={name}
            className={`label ${required ? 'label-required' : ''}`}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={`input-base ${error ? 'border-red-500 focus:ring-red-500' : ''} ${inputClassName}`}
          {...inputProps}
          {...rest}
        />
        {error && <p className="error-text">{error.message || error}</p>}
        {helperText && !error && (
          <p className="text-sm text-text-muted mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;
