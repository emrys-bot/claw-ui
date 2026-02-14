import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import './TextArea.css';

/**
 * TextArea - A multi-line text input component
 *
 * @example
 * <TextArea
 *   label="Description"
 *   value={description}
 *   onChange={(e) => setDescription(e.target.value)}
 *   placeholder="Enter a description..."
 *   rows={4}
 * />
 */
const TextArea = forwardRef(({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  required = false,
  error,
  hint,
  size = 'medium',
  fullWidth = false,
  name,
  id,
  rows = 4,
  maxLength,
  minLength,
  resize = 'vertical',
  'aria-describedby': ariaDescribedBy,
  className = '',
  ...props
}, ref) => {
  const textareaId = id || name;
  const errorId = `${textareaId}-error`;
  const hintId = `${textareaId}-hint`;

  const describedByIds = [
    error && errorId,
    hint && !error && hintId,
    ariaDescribedBy,
  ].filter(Boolean).join(' ') || undefined;

  const wrapperClassNames = [
    'ls-textarea-wrapper',
    `ls-textarea-wrapper--${size}`,
    fullWidth && 'ls-textarea-wrapper--full-width',
    disabled && 'ls-textarea-wrapper--disabled',
    error && 'ls-textarea-wrapper--error',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClassNames}>
      {label && (
        <label htmlFor={textareaId} className="ls-textarea-label">
          {label}
          {required && <span className="ls-textarea-required" aria-hidden="true"> *</span>}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        rows={rows}
        maxLength={maxLength}
        minLength={minLength}
        aria-invalid={!!error}
        aria-describedby={describedByIds}
        className="ls-textarea"
        style={{ resize }}
        {...props}
      />

      {error && (
        <p id={errorId} className="ls-textarea-error" role="alert">
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={hintId} className="ls-textarea-hint">
          {hint}
        </p>
      )}

      {maxLength && (
        <div className="ls-textarea-counter">
          {String(value || '').length}/{maxLength}
        </div>
      )}
    </div>
  );
});

TextArea.displayName = 'TextArea';

TextArea.propTypes = {
  /** Label text */
  label: PropTypes.string,
  /** Textarea value */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Change handler */
  onChange: PropTypes.func.isRequired,
  /** Blur handler */
  onBlur: PropTypes.func,
  /** Placeholder text */
  placeholder: PropTypes.string,
  /** Disable the textarea */
  disabled: PropTypes.bool,
  /** Mark as required */
  required: PropTypes.bool,
  /** Error message */
  error: PropTypes.string,
  /** Hint text */
  hint: PropTypes.string,
  /** Size variant */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Full width */
  fullWidth: PropTypes.bool,
  /** Name attribute */
  name: PropTypes.string,
  /** ID attribute */
  id: PropTypes.string,
  /** Number of visible rows */
  rows: PropTypes.number,
  /** Maximum character length */
  maxLength: PropTypes.number,
  /** Minimum character length */
  minLength: PropTypes.number,
  /** Resize behavior */
  resize: PropTypes.oneOf(['none', 'vertical', 'horizontal', 'both']),
  /** ARIA describedby */
  'aria-describedby': PropTypes.string,
  /** Additional CSS classes */
  className: PropTypes.string,
};

TextArea.defaultProps = {
  label: undefined,
  value: undefined,
  onBlur: undefined,
  placeholder: undefined,
  disabled: false,
  required: false,
  error: undefined,
  hint: undefined,
  size: 'medium',
  fullWidth: false,
  name: undefined,
  id: undefined,
  rows: 4,
  maxLength: undefined,
  minLength: undefined,
  resize: 'vertical',
  'aria-describedby': undefined,
  className: '',
};

export default TextArea;

/* ==========================================================================
   TextArea CSS
   ========================================================================== */

.ls-textarea-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs, 0.25rem);
}

.ls-textarea-wrapper--full-width {
  width: 100%;
}

.ls-textarea-label {
  font-size: var(--font-size-sm, 0.875rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
}

.ls-textarea-required {
  color: var(--error-color, #cf6679);
}

.ls-textarea {
  width: 100%;
  font-family: inherit;
  font-size: var(--font-size-base, 1rem);
  color: var(--text-primary, #ffffff);
  background-color: var(--bg-secondary, #1e1e1e);
  border: 1px solid var(--border-color, #333333);
  border-radius: var(--radius-sm, 4px);
  padding: var(--spacing-sm, 0.5rem) var(--spacing-md, 1rem);
  transition: all var(--transition-base, 0.2s ease);
  resize: vertical;
  min-height: 100px;
}

.ls-textarea::placeholder {
  color: var(--text-secondary, #b3b3b3);
  opacity: 0.7;
}

.ls-textarea:focus {
  outline: none;
  border-color: var(--accent-color, #2d5a27);
  box-shadow: 0 0 0 3px rgba(45, 90, 39, 0.2);
}

.ls-textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--bg-primary, #121212);
}

/* Sizes */
.ls-textarea-wrapper--small .ls-textarea {
  padding: var(--spacing-xs, 0.375rem) var(--spacing-sm, 0.75rem);
  font-size: var(--font-size-sm, 0.875rem);
}

.ls-textarea-wrapper--medium .ls-textarea {
  padding: var(--spacing-sm, 0.5rem) var(--spacing-md, 1rem);
}

.ls-textarea-wrapper--large .ls-textarea {
  padding: var(--spacing-md, 0.75rem) var(--spacing-lg, 1.25rem);
  font-size: var(--font-size-lg, 1.125rem);
}

/* Error */
.ls-textarea-wrapper--error .ls-textarea {
  border-color: var(--error-color, #cf6679);
}

.ls-textarea-wrapper--error .ls-textarea:focus {
  box-shadow: 0 0 0 3px rgba(207, 102, 121, 0.2);
}

.ls-textarea-error {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--error-color, #cf6679);
  margin: 0;
}

.ls-textarea-hint {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--text-secondary, #b3b3b3);
  margin: 0;
}

.ls-textarea-counter {
  font-size: var(--font-size-xs, 0.75rem);
  color: var(--text-secondary, #b3b3b3);
  text-align: right;
  margin-top: var(--spacing-xs, 0.25rem);
}