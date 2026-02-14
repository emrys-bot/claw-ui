import React from 'react';
import PropTypes from 'prop-types';
import './ButtonGroup.css';

/**
 * ButtonGroup - Groups buttons together with consistent spacing
 *
 * @example
 * <ButtonGroup>
 *   <Button variant="secondary">Cancel</Button>
 *   <Button>Save</Button>
 * </ButtonGroup>
 */
const ButtonGroup = ({
  children,
  direction = 'horizontal',
  align = 'start',
  spacing = 'medium',
  className = '',
  ...props
}) => {
  const classNames = [
    'ls-button-group',
    `ls-button-group--${direction}`,
    `ls-button-group--align-${align}`,
    `ls-button-group--spacing-${spacing}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames} role="group" aria-label="Button group" {...props}>
      {children}
    </div>
  );
};

ButtonGroup.propTypes = {
  /** Button components to group */
  children: PropTypes.node.isRequired,
  /** Layout direction */
  direction: PropTypes.oneOf(['horizontal', 'vertical']),
  /** Alignment of buttons */
  align: PropTypes.oneOf(['start', 'center', 'end', 'stretch']),
  /** Space between buttons */
  spacing: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Additional CSS classes */
  className: PropTypes.string,
};

ButtonGroup.defaultProps = {
  direction: 'horizontal',
  align: 'start',
  spacing: 'medium',
  className: '',
};

export default ButtonGroup;

/* ==========================================================================
   ButtonGroup CSS
   ========================================================================== */

.ls-button-group {
  display: flex;
}

.ls-button-group--horizontal {
  flex-direction: row;
}

.ls-button-group--vertical {
  flex-direction: column;
}

/* Alignment */
.ls-button-group--align-start {
  justify-content: flex-start;
}

.ls-button-group--align-center {
  justify-content: center;
}

.ls-button-group--align-end {
  justify-content: flex-end;
}

.ls-button-group--align-stretch {
  align-items: stretch;
}

.ls-button-group--align-stretch .ls-button {
  width: 100%;
}

/* Spacing */
.ls-button-group--spacing-small {
  gap: var(--spacing-sm, 0.5rem);
}

.ls-button-group--spacing-medium {
  gap: var(--spacing-md, 1rem);
}

.ls-button-group--spacing-large {
  gap: var(--spacing-lg, 1.5rem);
}

/* Responsive */
@media (max-width: 480px) {
  .ls-button-group--horizontal {
    flex-direction: column;
  }

  .ls-button-group--horizontal.ls-button-group--align-stretch .ls-button {
    width: 100%;
  }
}