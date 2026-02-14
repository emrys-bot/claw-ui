import React from 'react';
import PropTypes from 'prop-types';
import { IconButton } from '../Button';
import './SelectLine.css';

/**
 * SelectLine - A clickable list item with optional edit/delete actions
 * Based on the SelectLine component from lift-and-shift-ui
 *
 * @example
 * <SelectLine
 *   id={program.id}
 *   name={program.name}
 *   description={program.description}
 *   clickHandler={handleSelect}
 * />
 *
 * @example
 * <SelectLine
 *   id={item.id}
 *   name={item.name}
 *   description={item.description}
 *   clickHandler={handleSelect}
 *   onEdit={handleEdit}
 *   onDelete={handleDelete}
 *   dragHandle={<DragHandleIcon />}
 * />
 */
const SelectLine = ({
  id,
  name,
  description,
  clickHandler,
  onEdit,
  onDelete,
  dragHandle,
  selected = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const handleClick = () => {
    if (!disabled && clickHandler) {
      clickHandler(id);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(id, name, description);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(id, name, description);
    }
  };

  const classNames = [
    'ls-select-line',
    selected && 'ls-select-line--selected',
    disabled && 'ls-select-line--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ls-select-line-container">
      <button
        type="button"
        className={classNames}
        onClick={handleClick}
        disabled={disabled}
        aria-pressed={selected}
        {...props}
      >
        <div className="ls-select-line__content">
          <span className="ls-select-line__name">{name}</span>
          {description && (
            <span className="ls-select-line__description">{description}</span>
          )}
        </div>

        <div className="ls-select-line__actions">
          {onDelete && (
            <IconButton
              icon={<DeleteIcon />}
              variant="danger"
              size="small"
              onClick={handleDelete}
              ariaLabel={`Delete ${name}`}
              className="ls-select-line__action"
            />
          )}
          {onEdit && (
            <IconButton
              icon={<EditIcon />}
              variant="secondary"
              size="small"
              onClick={handleEdit}
              ariaLabel={`Edit ${name}`}
              className="ls-select-line__action"
            />
          )}
          {dragHandle && (
            <span className="ls-select-line__drag">{dragHandle}</span>
          )}
        </div>
      </button>
    </div>
  );
};

// Simple icons
const DeleteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

SelectLine.propTypes = {
  /** Item ID */
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  /** Primary text */
  name: PropTypes.string.isRequired,
  /** Secondary text */
  description: PropTypes.string,
  /** Click handler - receives id */
  clickHandler: PropTypes.func,
  /** Edit handler - receives (id, name, description) */
  onEdit: PropTypes.func,
  /** Delete handler - receives (id, name, description) */
  onDelete: PropTypes.func,
  /** Drag handle element */
  dragHandle: PropTypes.node,
  /** Selected state */
  selected: PropTypes.bool,
  /** Disabled state */
  disabled: PropTypes.bool,
  /** Additional CSS classes */
  className: PropTypes.string,
};

SelectLine.defaultProps = {
  description: undefined,
  clickHandler: undefined,
  onEdit: undefined,
  onDelete: undefined,
  dragHandle: undefined,
  selected: false,
  disabled: false,
  className: '',
};

export default SelectLine;

/* ==========================================================================
   SelectLine CSS
   ========================================================================== */

.ls-select-line-container {
  display: flex;
  width: 100%;
  margin-bottom: var(--spacing-sm, 0.5rem);
  align-items: center;
}

.ls-select-line {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md, 1rem);
  background-color: var(--bg-elevated, #2d2d2d);
  border: 1px solid var(--border-color, #333333);
  border-radius: var(--radius-sm, 4px);
  cursor: pointer;
  transition: all var(--transition-base, 0.2s ease);
  text-align: left;
  color: var(--text-primary, #ffffff);
  width: 100%;
}

.ls-select-line:hover:not(:disabled) {
  border-color: var(--accent-color, #2d5a27);
  transform: translateY(-1px);
}

.ls-select-line:focus-visible {
  outline: 2px solid var(--accent-color, #2d5a27);
  outline-offset: 2px;
}

.ls-select-line--selected {
  border-color: var(--accent-color, #2d5a27);
  background-color: rgba(45, 90, 39, 0.15);
}

.ls-select-line--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ls-select-line:active:not(:disabled) {
  transform: translateY(0);
}

/* Content */
.ls-select-line__content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs, 0.25rem);
  flex: 1;
  min-width: 0;
}

.ls-select-line__name {
  font-weight: var(--font-weight-medium, 500);
  font-size: var(--font-size-base, 1rem);
  color: var(--text-primary, #ffffff);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ls-select-line__description {
  font-size: var(--font-size-sm, 0.875rem);
  color: var(--text-secondary, #b3b3b3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Actions */
.ls-select-line__actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs, 0.25rem);
  margin-left: var(--spacing-sm, 0.5rem);
  flex-shrink: 0;
}

.ls-select-line__action {
  min-width: 32px;
}

.ls-select-line__drag {
  display: flex;
  align-items: center;
  cursor: grab;
  color: var(--text-secondary, #b3b3b3);
  padding: var(--spacing-xs, 0.25rem);
}

.ls-select-line__drag:active {
  cursor: grabbing;
}

.ls-select-line__drag svg {
  width: 20px;
  height: 20px;
}

/* Responsive */
@media (max-width: 480px) {
  .ls-select-line {
    padding: var(--spacing-sm, 0.75rem);
  }

  .ls-select-line__actions {
    gap: var(--spacing-xs, 0.25rem);
  }
}