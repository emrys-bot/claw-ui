import React from 'react';
import PropTypes from 'prop-types';
import './Button.css';

/**
 * Button - A versatile button component with multiple variants and sizes
 *
 * @example
 * // Primary button
 * <Button>Click me</Button>
 *
 * // With icon
 * <Button icon={<PlusIcon />}>Add Item</Button>
 *
 * // Loading state
 * <Button loading>Processing...</Button>
 *
 * // Different variants
 * <Button variant="secondary">Cancel</Button>
 * <Button variant="danger">Delete</Button>
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  type = 'button',
  onClick,
  className = '',
  'aria-label': ariaLabel,
  ...props
}) => {
  const classNames = [
    'ls-button',
    `ls-button--${variant}`,
    `ls-button--${size}`,
    fullWidth && 'ls-button--full-width',
    loading && 'ls-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-label={ariaLabel}
      onClick={handleClick}
      {...props}
    >
      {loading && (
        <span className="ls-button__spinner" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="none" strokeWidth="3" />
          </svg>
        </span>
      )}
      {!loading && icon && iconPosition === 'left' && (
        <span className="ls-button__icon ls-button__icon--left">{icon}</span>
      )}
      <span className="ls-button__text">{children}</span>
      {!loading && icon && iconPosition === 'right' && (
        <span className="ls-button__icon ls-button__icon--right">{icon}</span>
      )}
    </button>
  );
};

Button.propTypes = {
  /** Button content */
  children: PropTypes.node.isRequired,
  /** Visual style variant */
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'ghost']),
  /** Button size */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Disable the button */
  disabled: PropTypes.bool,
  /** Show loading spinner */
  loading: PropTypes.bool,
  /** Icon element to display */
  icon: PropTypes.node,
  /** Icon position relative to text */
  iconPosition: PropTypes.oneOf(['left', 'right']),
  /** Make button full width */
  fullWidth: PropTypes.bool,
  /** HTML button type */
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  /** Click handler */
  onClick: PropTypes.func,
  /** Additional CSS classes */
  className: PropTypes.string,
  /** ARIA label for accessibility */
  'aria-label': PropTypes.string,
};

Button.defaultProps = {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  loading: false,
  icon: null,
  iconPosition: 'left',
  fullWidth: false,
  type: 'button',
  onClick: undefined,
  className: '',
};

export default Button;

/* ==========================================================================
   Button CSS
   ========================================================================== */

.ls-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm, 0.5rem);
  font-family: inherit;
  font-weight: var(--font-weight-medium, 500);
  border: none;
  border-radius: var(--radius-sm, 4px);
  cursor: pointer;
  transition: all var(--transition-base, 0.2s ease);
  white-space: nowrap;
  text-decoration: none;
}

.ls-button:focus-visible {
  outline: 2px solid var(--accent-color, #2d5a27);
  outline-offset: 2px;
}

.ls-button:disabled,
.ls-button--loading {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Variants */
.ls-button--primary {
  background-color: var(--accent-color, #2d5a27);
  color: #ffffff;
}

.ls-button--primary:hover:not(:disabled) {
  background-color: var(--accent-hover, #22441e);
  transform: translateY(-1px);
}

.ls-button--secondary {
  background-color: var(--bg-secondary, #1e1e1e);
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-color, #333333);
}

.ls-button--secondary:hover:not(:disabled) {
  background-color: var(--bg-elevated, #2d2d2d);
  border-color: var(--accent-color, #2d5a27);
}

.ls-button--danger {
  background-color: var(--error-color, #cf6679);
  color: #ffffff;
}

.ls-button--danger:hover:not(:disabled) {
  background-color: #b55565;
  transform: translateY(-1px);
}

.ls-button--ghost {
  background-color: transparent;
  color: var(--accent-color, #2d5a27);
}

.ls-button--ghost:hover:not(:disabled) {
  background-color: rgba(45, 90, 39, 0.1);
}

/* Sizes */
.ls-button--small {
  padding: var(--spacing-xs, 0.375rem) var(--spacing-sm, 0.75rem);
  font-size: var(--font-size-sm, 0.875rem);
}

.ls-button--medium {
  padding: var(--spacing-sm, 0.5rem) var(--spacing-md, 1rem);
  font-size: var(--font-size-base, 1rem);
}

.ls-button--large {
  padding: var(--spacing-md, 0.75rem) var(--spacing-lg, 1.5rem);
  font-size: var(--font-size-lg, 1.125rem);
}

/* Full Width */
.ls-button--full-width {
  width: 100%;
}

/* Loading State */
.ls-button--loading {
  position: relative;
  color: transparent;
}

.ls-button__spinner {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ls-button__spinner svg {
  width: 1em;
  height: 1em;
  animation: ls-button-spin 1s linear infinite;
}

.ls-button__spinner circle {
  stroke: currentColor;
  stroke-dasharray: 60;
  stroke-dashoffset: 45;
  stroke-linecap: round;
}

@keyframes ls-button-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Icons */
.ls-button__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ls-button__icon svg {
  width: 1em;
  height: 1em;
}

/* Active/Pressed State */
.ls-button:active:not(:disabled) {
  transform: translateY(0);
}

.ls-button--primary:active:not(:disabled) {
  background-color: var(--accent-hover, #22441e);
}

.ls-button--danger:active:not(:disabled) {
  background-color: #b55565;
}

/* Mobile Optimizations */
@media (max-width: 480px) {
  .ls-button {
    min-height: 44px; /* Touch target size */
  }

  .ls-button--small {
    min-height: 36px;
  }

  .ls-button--large {
    min-height: 52px;
  }
}