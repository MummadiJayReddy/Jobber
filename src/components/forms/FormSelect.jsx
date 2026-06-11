import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const FormSelect = forwardRef(
  (
    {
      label,
      name,
      options = [],
      placeholder = 'Select an option',
      required = false,
      error,
      helperText,
      disabled = false,
      register,
      className = '',
      selectClassName = '',
      value,
      onChange,
      ...rest
    },
    ref
  ) => {
    const selectProps = register ? register(name) : { value, onChange, name };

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
        <div className="relative">
          <select
            ref={ref}
            id={name}
            disabled={disabled}
            className={`input-base appearance-none pr-10 ${error ? 'border-red-500 focus:ring-red-500' : ''} ${selectClassName}`}
            {...selectProps}
            {...rest}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
        </div>
        {error && <p className="error-text">{error.message || error}</p>}
        {helperText && !error && (
          <p className="text-sm text-text-muted mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';

export default FormSelect;
