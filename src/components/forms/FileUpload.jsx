import { useState, useRef, forwardRef } from 'react';
import { Upload, X, FileText, AlertCircle } from 'lucide-react';
import { formatFileSize } from '../../utils/formatters';

const FileUpload = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      accept = '.pdf',
      maxSize = 5,
      required = false,
      error,
      helperText,
      disabled = false,
      className = '',
      ...rest
    },
    ref
  ) => {
    const [dragActive, setDragActive] = useState(false);
    const [localError, setLocalError] = useState('');
    const inputRef = useRef(null);

    const validateFile = (file) => {
      // Check file type
      const allowedTypes = accept.split(',').map((t) => t.trim());
      const fileExtension = `.${file.name.split('.').pop().toLowerCase()}`;
      const isTypeValid = allowedTypes.some((type) => {
        if (type.startsWith('.')) {
          return fileExtension === type.toLowerCase();
        }
        return file.type === type;
      });

      if (!isTypeValid) {
        return `Invalid file type. Allowed: ${accept}`;
      }

      // Check file size (size in MB)
      if (file.size > maxSize * 1024 * 1024) {
        return `File size must be less than ${maxSize}MB`;
      }

      return null;
    };

    const handleFile = (file) => {
      const validationError = validateFile(file);
      if (validationError) {
        setLocalError(validationError);
        return;
      }
      setLocalError('');
      onChange(file);
    };

    const handleDrag = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === 'dragenter' || e.type === 'dragover') {
        setDragActive(true);
      } else if (e.type === 'dragleave') {
        setDragActive(false);
      }
    };

    const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (disabled) return;

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    };

    const handleChange = (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
      }
    };

    const handleRemove = () => {
      onChange(null);
      setLocalError('');
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    };

    const displayError = error || localError;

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

        {value ? (
          // Show uploaded file
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-card border border-gray-200">
            <FileText className="w-8 h-8 text-primary-500" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-text-primary truncate">
                {value.name}
              </p>
              <p className="text-sm text-text-muted">
                {formatFileSize(value.size)}
              </p>
            </div>
            {!disabled && (
              <button
                type="button"
                onClick={handleRemove}
                className="p-2 hover:bg-gray-200 rounded-card"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            )}
          </div>
        ) : (
          // Upload area
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-card cursor-pointer transition-colors ${
              dragActive
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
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
              type="file"
              accept={accept}
              onChange={handleChange}
              disabled={disabled}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              {...rest}
            />
            <Upload className="w-10 h-10 text-text-muted mb-2" />
            <p className="text-sm font-medium text-text-primary">
              Drag and drop or click to upload
            </p>
            <p className="text-xs text-text-muted mt-1">
              {accept.replace(/\./g, '').toUpperCase()} up to {maxSize}MB
            </p>
          </div>
        )}

        {displayError && (
          <div className="flex items-center gap-1 mt-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <p className="error-text">{typeof displayError === 'string' ? displayError : displayError.message}</p>
          </div>
        )}
        {helperText && !displayError && (
          <p className="text-sm text-text-muted mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

FileUpload.displayName = 'FileUpload';

export default FileUpload;
