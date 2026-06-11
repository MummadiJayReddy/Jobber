import { useState, useRef, forwardRef } from 'react';
import { X, Plus } from 'lucide-react';

const TagInput = forwardRef(
  (
    {
      label,
      name,
      value = [],
      onChange,
      placeholder = 'Add a tag...',
      required = false,
      error,
      helperText,
      disabled = false,
      maxTags = 10,
      className = '',
      ...rest
    },
    ref
  ) => {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef(null);

    const handleAddTag = () => {
      const trimmedValue = inputValue.trim();
      if (
        trimmedValue &&
        !value.includes(trimmedValue) &&
        value.length < maxTags &&
        !disabled
      ) {
        const newTags = [...value, trimmedValue];
        onChange(newTags);
        setInputValue('');
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddTag();
      } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
        // Remove last tag when backspace on empty input
        const newTags = value.slice(0, -1);
        onChange(newTags);
      }
    };

    const handleRemoveTag = (tagToRemove) => {
      const newTags = value.filter((tag) => tag !== tagToRemove);
      onChange(newTags);
    };

    const handleFocus = () => {
      inputRef.current?.focus();
    };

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
        <div
          onClick={handleFocus}
          className={`flex flex-wrap items-center gap-2 min-h-[42px] px-3 py-2 border rounded-input cursor-text ${
            error
              ? 'border-red-500'
              : 'border-gray-300 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
        >
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-500 text-sm rounded-card"
            >
              {tag}
              {!disabled && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTag(tag);
                  }}
                  className="p-0.5 hover:bg-primary-200 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </span>
          ))}
          {value.length < maxTags && !disabled && (
            <input
              ref={(node) => {
                inputRef.current = node;
                if (typeof ref === 'function') {
                  ref(node);
                } else if (ref) {
                  ref.current = node;
                }
              }}
              id={name}
              name={name}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={value.length === 0 ? placeholder : 'Add more...'}
              className="flex-1 min-w-[120px] outline-none text-text-primary placeholder:text-text-muted"
              disabled={disabled}
              {...rest}
            />
          )}
          {value.length < maxTags && !disabled && inputValue && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAddTag();
              }}
              className="p-1 hover:bg-gray-100 rounded-card"
            >
              <Plus className="w-4 h-4 text-primary-500" />
            </button>
          )}
        </div>
        {error && <p className="error-text">{error.message || error}</p>}
        {helperText && !error && (
          <p className="text-sm text-text-muted mt-1">{helperText}</p>
        )}
        <p className="text-xs text-text-muted mt-1">
          Press Enter to add. {value.length}/{maxTags} tags.
        </p>
      </div>
    );
  }
);

TagInput.displayName = 'TagInput';

export default TagInput;
