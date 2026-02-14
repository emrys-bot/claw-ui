import React from 'react';
import PropTypes from 'prop-types';
import './Select.css';

/**
 * Select - A custom styled select dropdown component
 *
 * @example
 * <Select
 *   label="Choose an option"
 *   value={selectedOption}
 *   onChange={(e) => setSelectedOption(e.target.value)}
 *   options={[
 *     { value: '1', label: 'Option 1' },
 *     { value: '2', label: 'Option 2' }
 *   ]}
 * />
 *
 * @example
 * <Select
 *   label="Category"
 *   value={category}
 *   onChange={handleChange}
 *   options={options}
 *   placeholder="Select a category..."
 *   error={errors.category}
 * />
 */
const Select = ({
  label,
  value,
  onChange,
  onBlur,
  disabled = false,
  required = false,
  error,
  hint,
  size = 'medium',
  fullWidth = false,
  name,
  id,
  options = [],
  placeholder = 'Select an option...',
  emptyOption = true,
  'aria-describedby': ariaDescribedBy,
  className = '',
  ...props
}) => {
  const selectId = id || name;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-hint`;

  const describedByIds = [
    error && errorId,
    hint && !error && hintId,
    ariaDescribedBy,
  ].filter(Boolean).join(' ') || undefined;

  const wrapperClassNames = [
    'ls-select-wrapper',
    `ls-select-wrapper--${size}`,
    fullWidth && 'ls-select-wrapper--full-width',
    disabled && 'ls-select-wrapper--disabled',
    error && 'ls-select-wrapper--error',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClassNames}>
      {label && (
        <label htmlFor={selectId} className="ls-select-label">
          {label}
          {required && <span className="ls-select-required" aria-hidden="true"> *</span>}
        </label>
      )}

      <div className="ls-select-container">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedByIds}
          className="ls-select"
          {...props}
        >
          {emptyOption && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
              {option.sublabel && ` — ${option.sublabel}`}
            </option>
          ))}
        </select>

        <span className="ls-select-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </span>
      </div>

      {error && (
        <p id={errorId} className="ls-select-error" role="alert">
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={hintId} className="ls-select-hint">
          {hint}
        </p>
      )}
    </div>
  );
};

Select.propTypes = {
  /** Label text */
  label: PropTypes.string,
  /** Selected value */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Change handler */
  onChange: PropTypes.func.isRequired,
  /** Blur handler */
  onBlur: PropTypes.func,
  /** Disable the select */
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
  /** Array of options: { value, label, sublabel?, disabled? } */
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      sublabel: PropTypes.string,
      disabled: PropTypes.bool,
    })
  ),
  /** Placeholder option text */
  placeholder: PropTypes.string,
  /** Show placeholder option */
  emptyOption: PropTypes.bool,
  /** ARIA describedby */
  'aria-describedby': PropTypes.string,
  /** Additional CSS classes */
  className: PropTypes.string,
};

Select.defaultProps = {
  label: undefined,
  value: '',
  onBlur: undefined,
  disabled: false,
  required: false,
  error: undefined,
  hint: undefined,
  size: 'medium',
  fullWidth: false,
  name: undefined,
  id: undefined,
  options: [],
  placeholder: 'Select an option...',
  emptyOption: true,
  'aria-describedby': undefined,
  className: '',
};

export default Select;

/* ==========================================================================
   Select CSS
   ========================================================================== */

.ls-select-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs, 0.25rem);
}

.ls-select-wrapper--full-width {
  width: 100%;
}

.ls-select-label {
  font-size: var(--font-size-sm, 0.875rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
}

.ls-select-required {
  color: var(--error-color, #cf6679);
}

.ls-select-container {
  position: relative;
  display: flex;
  align-items: center;
}

.ls-select {
  width: 100%;
  font-family: inherit;
  font-size: var(--font-size-base, 1rem);
  color: var(--text-primary, #ffffff);
  background-color: var(--bg-secondary, #1e1e1e);
  border: 1px solid var(--border-color, #333333);
  border-radius: var(--radius-sm, 4px);
  padding-right: var(--spacing-2xl, 2rem);
  cursor: pointer;
  appearance: none;
  transition: all var(--transition-base, 0.2s ease);
}

.ls-select:focus {
  outline: none;
  border-color: var(--accent-color, #2d5a27);
  box-shadow: 0 0 0 3px rgba(45, 90, 39, 0.2);
}

.ls-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--bg-primary, #121212);
}

/* Sizes */
.ls-select-wrapper--small .ls-select {
  padding: var(--spacing-xs, 0.375rem) var(--spacing-sm, 0.75rem);
  font-size: var(--font-size-sm, 0.875rem);
}

.ls-select-wrapper--medium .ls-select {
  padding: var(--spacing-sm, 0.5rem) var(--spacing-md, 1rem);
}

.ls-select-wrapper--large .ls-select {
  padding: var(--spacing-md, 0.75rem) var(--spacing-lg, 1.25rem);
  font-size: var(--font-size-lg, 1.125rem);
}

/* Arrow Icon */
.ls-select-arrow {
  position: absolute;
  right: var(--spacing-md, 1rem);
  display: flex;
  align-items: center;
  pointer-events: none;
  color: var(--text-secondary, #b3b3b3);
}

.ls-select-arrow svg {
  width: 1.25rem;
  height: 1.25rem;
}

.ls-select-wrapper--small .ls-select-arrow {
  right: var(--spacing-sm, 0.75rem);
}

.ls-select-wrapper--small .ls-select-arrow svg {
  width: 1rem;
  height: 1rem;
}

/* Error State */
.ls-select-wrapper--error .ls-select {
  border-color: var(--error-color, #cf6679);
}

.ls-select-wrapper--error .ls-select:focus {
  box-shadow: 0 0 0 3px rgba(207, 102, 121, 0.2);
}

.ls-select-error {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--error-color, #cf6679);
  margin: 0;
}

.ls-select-hint {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--text-secondary, #b3b3b3);
  margin: 0;
}