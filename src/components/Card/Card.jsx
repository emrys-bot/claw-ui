import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

/**
 * Card - A container component for grouping related content
 *
 * @example
 * <Card>
 *   <CardHeader title="Program Details" />
 *   <CardBody>
 *     <p>Description of the program</p>
 *   </CardBody>
 *   <CardFooter>
 *     <Button>Start Workout</Button>
 *   </CardFooter>
 * </Card>
 *
 * @example
 * <Card variant="elevated" hoverable onClick={() => handleSelect(item)}>
 *   <CardBody>
 *     <h3>{item.name}</h3>
 *     <p>{item.description}</p>
 *   </CardBody>
 * </Card>
 */
const Card = ({
  children,
  variant = 'default',
  hoverable = false,
  clickable = false,
  selected = false,
  fullWidth = false,
  padding = 'medium',
  onClick,
  className = '',
  ...props
}) => {
  const classNames = [
    'ls-card',
    `ls-card--${variant}`,
    `ls-card--padding-${padding}`,
    hoverable && 'ls-card--hoverable',
    clickable && 'ls-card--clickable',
    selected && 'ls-card--selected',
    fullWidth && 'ls-card--full-width',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e) => {
    if (clickable && onClick) {
      onClick(e);
    }
  };

  return (
    <div className={classNames} onClick={handleClick} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  /** Card content */
  children: PropTypes.node.isRequired,
  /** Visual variant */
  variant: PropTypes.oneOf(['default', 'elevated', 'outlined']),
  /** Enable hover effect */
  hoverable: PropTypes.bool,
  /** Make card clickable */
  clickable: PropTypes.bool,
  /** Selected state */
  selected: PropTypes.bool,
  /** Full width */
  fullWidth: PropTypes.bool,
  /** Padding size */
  padding: PropTypes.oneOf(['none', 'small', 'medium', 'large']),
  /** Click handler */
  onClick: PropTypes.func,
  /** Additional CSS classes */
  className: PropTypes.string,
};

Card.defaultProps = {
  variant: 'default',
  hoverable: false,
  clickable: false,
  selected: false,
  fullWidth: false,
  padding: 'medium',
  onClick: undefined,
  className: '',
};

/* Sub-components */

export const CardHeader = ({
  title,
  subtitle,
  action,
  className = '',
  ...props
}) => {
  return (
    <div className={`ls-card-header ${className}`} {...props}>
      <div className="ls-card-header__content">
        {title && <h3 className="ls-card-header__title">{title}</h3>}
        {subtitle && <p className="ls-card-header__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="ls-card-header__action">{action}</div>}
    </div>
  );
};

CardHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  action: PropTypes.node,
  className: PropTypes.string,
};

CardHeader.defaultProps = {
  title: undefined,
  subtitle: undefined,
  action: undefined,
  className: '',
};

export const CardBody = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`ls-card-body ${className}`} {...props}>
      {children}
    </div>
  );
};

CardBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};

CardBody.defaultProps = {
  children: undefined,
  className: '',
};

export const CardFooter = ({
  children,
  align = 'right',
  className = '',
  ...props
}) => {
  return (
    <div
      className={`ls-card-footer ls-card-footer--align-${align} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

CardFooter.propTypes = {
  children: PropTypes.node,
  alignment: PropTypes.oneOf(['left', 'center', 'right', 'between']),
  className: PropTypes.string,
};

CardFooter.defaultProps = {
  children: undefined,
  align: 'right',
  className: '',
};

export default Card;

/* ==========================================================================
   Card CSS
   ========================================================================== */

.ls-card {
  background-color: var(--bg-secondary, #1e1e1e);
  border: 1px solid var(--border-color, #333333);
  border-radius: var(--radius-md, 8px);
  overflow: hidden;
}

/* Variants */
.ls-card--elevated {
  box-shadow: var(--shadow-md, 0 4px 8px rgba(0, 0, 0, 0.2));
}

.ls-card--outlined {
  background-color: transparent;
  border: 2px solid var(--border-color, #333333);
}

/* Padding */
.ls-card--padding-none .ls-card-body {
  padding: 0;
}

.ls-card--padding-small .ls-card-body {
  padding: var(--spacing-sm, 0.75rem);
}

.ls-card--padding-medium .ls-card-body {
  padding: var(--spacing-md, 1rem);
}

.ls-card--padding-large .ls-card-body {
  padding: var(--spacing-lg, 1.25rem);
}

/* Interactive States */
.ls-card--hoverable {
  transition: all var(--transition-base, 0.2s ease);
}

.ls-card--hoverable:hover {
  background-color: var(--bg-elevated, #2d2d2d);
  border-color: var(--accent-color, #2d5a27);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md, 0 4px 8px rgba(0, 0, 0, 0.2));
}

.ls-card--clickable {
  cursor: pointer;
}

.ls-card--selected {
  border-color: var(--accent-color, #2d5a27);
  background-color: rgba(45, 90, 39, 0.1);
}

.ls-card--full-width {
  width: 100%;
}

/* Header */
.ls-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-md, 1rem);
  padding: var(--spacing-md, 1rem);
  border-bottom: 1px solid var(--border-color, #333333);
}

.ls-card-header__title {
  margin: 0;
  font-size: var(--font-size-lg, 1.125rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
}

.ls-card-header__subtitle {
  margin: var(--spacing-xs, 0.25rem) 0 0;
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--text-secondary, #b3b3b3);
}

.ls-card-header__action {
  flex-shrink: 0;
}

/* Body */
.ls-card-body {
  color: var(--text-primary, #ffffff);
}

/* Footer */
.ls-card-footer {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm, 0.5rem);
  padding: var(--spacing-md, 1rem);
  border-top: 1px solid var(--border-color, #333333);
}

.ls-card-footer--align-left {
  justify-content: flex-start;
}

.ls-card-footer--align-center {
  justify-content: center;
}

.ls-card-footer--align-right {
  justify-content: flex-end;
}

.ls-card-footer--align-between {
  justify-content: space-between;
}

/* Responsive */
@media (max-width: 480px) {
  .ls-card-header {
    flex-direction: column;
    gap: var(--spacing-sm, 0.5rem);
  }

  .ls-card-header__action {
    width: 100%;
  }
}