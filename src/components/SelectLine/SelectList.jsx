import React from 'react';
import PropTypes from 'prop-types';
import './SelectList.css';
import { Button } from '../Button';

/**
 * SelectList - A list container for selectable items
 * Based on the list pattern from lift-and-shift-ui
 *
 * @example
 * <SelectList
 *   title="Programs"
 *   subtitle="Select a program"
 *   loading={loading}
 *   emptyState={{ message: 'No programs yet', action: { label: 'Create Program', onClick: handleCreate } }}
 * >
 *   {programs.map(program => (
 *     <SelectLine
 *       key={program.id}
 *       id={program.id}
 *       name={program.name}
 *       description={program.description}
 *       clickHandler={handleSelect}
 *       onEdit={handleEdit}
 *       onDelete={handleDelete}
 *     />
 *   ))}
 * </SelectList>
 */
const SelectList = ({
  children,
  title,
  subtitle,
  loading = false,
  error,
  emptyState,
  addButton,
  actions,
  className = '',
}) => {
  if (loading) {
    return (
      <div className="ls-select-list ls-select-list--loading">
        <div className="ls-select-list__spinner">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" strokeWidth="3" />
          </svg>
        </div>
        <p className="ls-select-list__loading-text">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ls-select-list ls-select-list--error">
        <p className="ls-select-list__error-text">{error}</p>
      </div>
    );
  }

  const hasChildren = React.Children.count(children) > 0;

  return (
    <div className={`ls-select-list ${className}`}>
      {(title || actions) && (
        <div className="ls-select-list__header">
          <div className="ls-select-list__header-text">
            {title && <h2 className="ls-select-list__title">{title}</h2>}
            {subtitle && <p className="ls-select-list__subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="ls-select-list__header-actions">{actions}</div>}
        </div>
      )}

      <div className="ls-select-list__content">
        {hasChildren ? (
          children
        ) : emptyState ? (
          <div className="ls-select-list__empty">
            {emptyState.icon && (
              <div className="ls-select-list__empty-icon">{emptyState.icon}</div>
            )}
            {emptyState.message && (
              <p className="ls-select-list__empty-message">{emptyState.message}</p>
            )}
            {emptyState.description && (
              <p className="ls-select-list__empty-description">
                {emptyState.description}
              </p>
            )}
            {emptyState.action && (
              <Button
                variant="primary"
                onClick={emptyState.action.onClick}
                className="ls-select-list__empty-action"
              >
                {emptyState.action.label}
              </Button>
            )}
          </div>
        ) : null}
      </div>

      {addButton && (
        <div className="ls-select-list__footer">{addButton}</div>
      )}
    </div>
  );
};

SelectList.propTypes = {
  /** List items */
  children: PropTypes.node,
  /** List title */
  title: PropTypes.string,
  /** List subtitle */
  subtitle: PropTypes.string,
  /** Loading state */
  loading: PropTypes.bool,
  /** Error message */
  error: PropTypes.string,
  /** Empty state configuration */
  emptyState: PropTypes.shape({
    message: PropTypes.string,
    description: PropTypes.string,
    icon: PropTypes.node,
    action: PropTypes.shape({
      label: PropTypes.string.isRequired,
      onClick: PropTypes.func.isRequired,
    }),
  }),
  /** Add button element */
  addButton: PropTypes.node,
  /** Additional header actions */
  actions: PropTypes.node,
  /** Additional CSS classes */
  className: PropTypes.string,
};

SelectList.defaultProps = {
  children: undefined,
  title: undefined,
  subtitle: undefined,
  loading: false,
  error: undefined,
  emptyState: undefined,
  addButton: undefined,
  actions: undefined,
  className: '',
};

export default SelectList;

/* ==========================================================================
   SelectList CSS
   ========================================================================== */

.ls-select-list {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  padding: var(--spacing-md, 1rem);
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
}

/* Header */
.ls-select-list__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-md, 1rem);
  margin-bottom: var(--spacing-md, 1rem);
}

.ls-select-list__title {
  margin: 0;
  font-size: var(--font-size-2xl, 1.75rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
}

.ls-select-list__subtitle {
  margin: var(--spacing-xs, 0.25rem) 0 0;
  font-size: var(--font-size-base, 1rem);
  color: var(--text-secondary, #b3b3b3);
}

.ls-select-list__header-actions {
  flex-shrink: 0;
  display: flex;
  gap: var(--spacing-sm, 0.5rem);
}

/* Content */
.ls-select-list__content {
  flex: 1;
}

/* Footer */
.ls-select-list__footer {
  margin-top: var(--spacing-md, 1rem);
}

/* Loading State */
.ls-select-list--loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl, 2rem);
}

.ls-select-list__spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-md, 1rem);
}

.ls-select-list__spinner svg {
  width: 40px;
  height: 40px;
  animation: ls-select-list-spin 1s linear infinite;
}

.ls-select-list__spinner circle {
  stroke: var(--accent-color, #2d5a27);
  stroke-dasharray: 60;
  stroke-dashoffset: 45;
  stroke-linecap: round;
}

.ls-select-list__loading-text {
  color: var(--text-secondary, #b3b3b3);
  margin: 0;
}

@keyframes ls-select-list-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Error State */
.ls-select-list--error {
  text-align: center;
  padding: var(--spacing-xl, 1.5rem);
}

.ls-select-list__error-text {
  color: var(--error-color, #cf6679);
  margin: 0;
}

/* Empty State */
.ls-select-list__empty {
  text-align: center;
  padding: var(--spacing-2xl, 2rem) var(--spacing-md, 1rem);
  color: var(--text-secondary, #b3b3b3);
}

.ls-select-list__empty-icon {
  margin-bottom: var(--spacing-md, 1rem);
  font-size: 3rem;
  opacity: 0.5;
}

.ls-select-list__empty-message {
  font-size: var(--font-size-lg, 1.125rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
  margin: 0 0 var(--spacing-sm, 0.5rem);
}

.ls-select-list__empty-description {
  font-size: var(--font-size-sm, 0.875rem);
  margin: 0 0 var(--spacing-md, 1rem);
}

.ls-select-list__empty-action {
  margin-top: var(--spacing-md, 1rem);
}

/* Responsive */
@media (max-width: 480px) {
  .ls-select-list {
    padding: var(--spacing-sm, 0.5rem);
  }

  .ls-select-list__header {
    flex-direction: column;
    gap: var(--spacing-sm, 0.5rem);
  }

  .ls-select-list__header-actions {
    width: 100%;
  }
}