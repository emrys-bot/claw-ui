import React, { forwardRef, useState } from 'react';
import PropTypes from 'prop-types';
import './Input.css';

/**
 * Input - A flexible text input component with validation states
 *
 * @example
 * <Input
 *   label="Email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   placeholder="Enter your email"
 * />
 *
 * @example
 * <Input
 *   label="Password"
 *   type="password"
 *   value={password}
 *   onChange={(e) => setPassword(e.target.value)}
 *   error="Password is required"
 * />
 */
const Input = forwardRef(({
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  required = false,
  error,
  hint,
  size = 'medium',
  leftIcon,
  rightIcon,
  fullWidth = false,
  name,
  id,
  autoComplete,
  maxLength,
  min,
  max,
  step,
  pattern,
  'aria-describedby': ariaDescribedBy,
  className = '',
  ...props
}, ref) => {
  const [focused, setFocused] = useState(false);
  const inputId = id || name;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedByIds = [
    error && errorId,
    hint && !error && hintId,
    ariaDescribedBy,
  ].filter(Boolean).join(' ') || undefined;

  const handleFocus = (e) => {
    setFocused(true);
    props.onFocus?.(e);
  };

  const handleBlur = (e) => {
    setFocused(false);
    onBlur?.(e);
  };

  const wrapperClassNames = [
    'ls-input-wrapper',
    `ls-input-wrapper--${size}`,
    fullWidth && 'ls-input-wrapper--full-width',
    disabled && 'ls-input-wrapper--disabled',
    focused && 'ls-input-wrapper--focused',
    error && 'ls-input-wrapper--error',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClassNames}>
      {label && (
        <label htmlFor={inputId} className="ls-input-label">
          {label}
          {required && <span className="ls-input-required" aria-hidden="true"> *</span>}
        </label>
      )}

      <div className="ls-input-container">
        {leftIcon && (
          <span className="ls-input-icon ls-input-icon--left" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          type={type}
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
          min={min}
          max={max}
          step={step}
          pattern={pattern}
          aria-invalid={!!error}
          aria-describedby={describedByIds}
          className="ls-input"
          {...props}
        />

        {rightIcon && (
          <span className="ls-input-icon ls-input-icon--right" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>

      {error && (
        <p id={errorId} className="ls-input-error" role="alert">
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={hintId} className="ls-input-hint">
          {hint}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

Input.propTypes = {
  /** Label text for the input */
  label: PropTypes.string,
  /** HTML input type */
  type: PropTypes.string,
  /** Input value (controlled) */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Change handler */
  onChange: PropTypes.func.isRequired,
  /** Blur handler */
  onBlur: PropTypes.func,
  /** Placeholder text */
  placeholder: PropTypes.string,
  /** Disable the input */
  disabled: PropTypes.bool,
  /** Mark as required */
  required: PropTypes.bool,
  /** Error message to display */
  error: PropTypes.string,
  /** Hint text to display */
  hint: PropTypes.string,
  /** Input size */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Icon to display on the left */
  leftIcon: PropTypes.node,
  /** Icon to display on the right */
  rightIcon: PropTypes.node,
  /** Make input full width */
  fullWidth: PropTypes.bool,
  /** Input name attribute */
  name: PropTypes.string,
  /** Input id attribute */
  id: PropTypes.string,
  /** Auto-complete attribute */
  autoComplete: PropTypes.string,
  /** Maximum character length */
  maxLength: PropTypes.number,
  /** Minimum value (for number type) */
  min: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** Maximum value (for number type) */
  max: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** Step value (for number type) */
  step: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** HTML pattern for validation */
  pattern: PropTypes.string,
  /** ARIA describedby ids */
  'aria-describedby': PropTypes.string,
  /** Additional CSS classes */
  className: PropTypes.string,
};

Input.defaultProps = {
  label: undefined,
  type: 'text',
  value: undefined,
  onBlur: undefined,
  placeholder: undefined,
  disabled: false,
  required: false,
  error: undefined,
  hint: undefined,
  size: 'medium',
  leftIcon: undefined,
  rightIcon: undefined,
  fullWidth: false,
  name: undefined,
  id: undefined,
  autoComplete: undefined,
  maxLength: undefined,
  min: undefined,
  max: undefined,
  step: undefined,
  pattern: undefined,
  'aria-describedby': undefined,
  className: '',
};

export default Input;

/* ==========================================================================
   Input CSS
   ========================================================================== */

.ls-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs, 0.25rem);
}

.ls-input-wrapper--full-width {
  width: 100%;
}

.ls-input-label {
  font-size: var(--font-size-sm, 0.875rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
}

.ls-input-required {
  color: var(--error-color, #cf6679);
}

.ls-input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.ls-input {
  width: 100%;
  font-family: inherit;
  font-size: var(--font-size-base, 1rem);
  color: var(--text-primary, #ffffff);
  background-color: var(--bg-secondary, #1e1e1e);
  border: 1px solid var(--border-color, #333333);
  border-radius: var(--radius-sm, 4px);
  transition: all var(--transition-base, 0.2s ease);
}

.ls-input::placeholder {
  color: var(--text-secondary, #b3b3b3);
  opacity: 0.7;
}

.ls-input:focus {
  outline: none;
  border-color: var(--accent-color, #2d5a27);
  box-shadow: 0 0 0 3px rgba(45, 90, 39, 0.2);
}

.ls-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--bg-primary, #121212);
}

/* Sizes */
.ls-input-wrapper--small .ls-input {
  padding: var(--spacing-xs, 0.375rem) var(--spacing-sm, 0.75rem);
  font-size: var(--font-size-sm, 0.875rem);
}

.ls-input-wrapper--medium .ls-input {
  padding: var(--spacing-sm, 0.5rem) var(--spacing-md, 1rem);
  font-size: var(--font-size-base, 1rem);
}

.ls-input-wrapper--large .ls-input {
  padding: var(--spacing-md, 0.75rem) var(--spacing-lg, 1.25rem);
  font-size: var(--font-size-lg, 1.125rem);
}

/* Error State */
.ls-input-wrapper--error .ls-input {
  border-color: var(--error-color, #cf6679);
}

.ls-input-wrapper--error .ls-input:focus {
  box-shadow: 0 0 0 3px rgba(207, 102, 121, 0.2);
}

.ls-input-error {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--error-color, #cf6679);
  margin: 0;
}

.ls-input-hint {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--text-secondary, #b3b3b3);
  margin: 0;
}

/* Icons */
.ls-input-icon {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary, #b3b3b3);
  pointer-events: none;
}

.ls-input-icon svg {
  width: 1.25em;
  height: 1.25em;
}

.ls-input-icon--left {
  left: var(--spacing-md, 1rem);
}

.ls-input-wrapper--small .ls-input-icon--left {
  left: var(--spacing-sm, 0.75rem);
}

.ls-input-icon--right {
  right: var(--spacing-md, 1rem);
}

.ls-input-wrapper--small .ls-input-icon--right {
  right: var(--spacing-sm, 0.75rem);
}

.ls-input.has-left-icon {
  padding-left: calc(var(--spacing-md, 1rem) + 1.5em);
}

.ls-input-wrapper--small .ls-input.has-left-icon {
  padding-left: calc(var(--spacing-sm, 0.75rem) + 1.25em);
}

.ls-input.has-right-icon {
  padding-right: calc(var(--spacing-md, 1rem) + 1.5em);
}

.ls-input-wrapper--small .ls-input.has-right-icon {
  padding-right: calc(var(--spacing-sm, 0.75rem) + 1.25em);
}