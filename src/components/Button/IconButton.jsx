import React from 'react';
import PropTypes from 'prop-types';
import './IconButton.css';

/**
 * IconButton - A button that displays only an icon
 *
 * @example
 * <IconButton icon={<DeleteIcon />} ariaLabel="Delete item" />
 *
 * <IconButton
 *   icon={<EditIcon />}
 *   variant="ghost"
 *   size="small"
 *   ariaLabel="Edit"
 * />
 */
const IconButton = ({
  icon,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  className = '',
  'aria-label': ariaLabel,
  title,
  ...props
}) => {
  const classNames = [
    'ls-icon-button',
    `ls-icon-button--${variant}`,
    `ls-icon-button--${size}`,
    loading && 'ls-icon-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-label={ariaLabel}
      title={title || ariaLabel}
      onClick={onClick}
      {...props}
    >
      {loading ? (
        <span className="ls-icon-button__spinner" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" strokeWidth="3" />
          </svg>
        </span>
      ) : (
        <span className="ls-icon-button__icon">{icon}</span>
      )}
    </button>
  );
};

IconButton.propTypes = {
  /** Icon element (SVG or React component) */
  icon: PropTypes.node.isRequired,
  /** Visual style variant */
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'danger']),
  /** Button size */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Disable the button */
  disabled: PropTypes.bool,
  /** Show loading spinner */
  loading: PropTypes.bool,
  /** HTML button type */
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  /** Click handler */
  onClick: PropTypes.func,
  /** Additional CSS classes */
  className: PropTypes.string,
  /** ARIA label for accessibility (required) */
  'aria-label': PropTypes.string.isRequired,
  /** Tooltip title */
  title: PropTypes.string,
};

IconButton.defaultProps = {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  loading: false,
  type: 'button',
  onClick: undefined,
  className: '',
  title: undefined,
};

export default IconButton;

/* ==========================================================================
   IconButton CSS
   ========================================================================== */

.ls-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--radius-sm, 4px);
  cursor: pointer;
  transition: all var(--transition-base, 0.2s ease);
  flex-shrink: 0;
}

.ls-icon-button:focus-visible {
  outline: 2px solid var(--accent-color, #2d5a27);
  outline-offset: 2px;
}

.ls-icon-button:disabled,
.ls-icon-button--loading {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.ls-icon-button--small {
  width: 32px;
  height: 32px;
}

.ls-icon-button--small .ls-icon-button__icon svg {
  width: 16px;
  height: 16px;
}

.ls-icon-button--medium {
  width: 40px;
  height: 40px;
}

.ls-icon-button--medium .ls-icon-button__icon svg {
  width: 20px;
  height: 20px;
}

.ls-icon-button--large {
  width: 48px;
  height: 48px;
}

.ls-icon-button--large .ls-icon-button__icon svg {
  width: 24px;
  height: 24px;
}

/* Variants */
.ls-icon-button--primary {
  background-color: var(--accent-color, #2d5a27);
  color: #ffffff;
}

.ls-icon-button--primary:hover:not(:disabled) {
  background-color: var(--accent-hover, #22441e);
}

.ls-icon-button--secondary {
  background-color: var(--bg-secondary, #1e1e1e);
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-color, #333333);
}

.ls-icon-button--secondary:hover:not(:disabled) {
  background-color: var(--bg-elevated, #2d2d2d);
  border-color: var(--accent-color, #2d5a27);
}

.ls-icon-button--ghost {
  background-color: transparent;
  color: var(--text-secondary, #b3b3b3);
}

.ls-icon-button--ghost:hover:not(:disabled) {
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--text-primary, #ffffff);
}

.ls-icon-button--danger {
  background-color: var(--error-color, #cf6679);
  color: #ffffff;
}

.ls-icon-button--danger:hover:not(:disabled) {
  background-color: #b55565;
}

/* Loading */
.ls-icon-button--loading {
  position: relative;
  color: transparent;
}

.ls-icon-button__spinner {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ls-icon-button__spinner svg {
  width: 1em;
  height: 1em;
  animation: ls-icon-button-spin 1s linear infinite;
}

.ls-icon-button__spinner circle {
  stroke: currentColor;
  stroke-dasharray: 60;
  stroke-dashoffset: 45;
  stroke-linecap: round;
}

@keyframes ls-icon-button-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Active */
.ls-icon-button:active:not(:disabled) {
  transform: scale(0.98);
}