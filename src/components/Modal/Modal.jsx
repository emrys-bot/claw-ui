import React, { useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { IconButton } from '../Button';
import './Modal.css';

/**
 * Modal - A dialog overlay component for focused user interactions
 *
 * @example
 * <Modal
 *   isOpen={isOpen}
 *   onClose={handleClose}
 *   title="Create Program"
 * >
 *   <form onSubmit={handleSubmit}>
 *     <Input label="Name" value={name} onChange={setName} />
 *     <Button type="submit">Save</Button>
 *   </form>
 * </Modal>
 *
 * @example
 * <Modal
 *   isOpen={showModal}
 *   onClose={() => setShowModal(false)}
 *   title="Delete Confirmation"
 *   size="small"
 *   closeOnOverlayClick={false}
 * >
 *   <p>Are you sure you want to delete this item?</p>
 *   <ButtonGroup>
 *     <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
 *     <Button variant="danger" onClick={handleDelete}>Delete</Button>
 *   </ButtonGroup>
 * </Modal>
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'medium',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  closeButtonPosition = 'right',
  className = '',
  'aria-labelledby': ariaLabelledBy,
  ...props
}) => {
  const handleEscape = useCallback(
    (e) => {
      if (e.key === 'Escape' && closeOnEscape) {
        onClose();
      }
    },
    [closeOnEscape, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';

      // Focus trap would go here for full accessibility
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  const overlayClassNames = [
    'ls-modal-overlay',
    closeOnOverlayClick && 'ls-modal-overlay--clickable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contentClassNames = [
    'ls-modal-content',
    `ls-modal-content--${size}`,
    closeButtonPosition === 'left' && 'ls-modal-content--close-left',
  ].filter(Boolean).join(' ');

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };

  const modalId = 'ls-modal-title';

  return (
    <div
      className={overlayClassNames}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy || modalId}
      {...props}
    >
      <div className={contentClassNames}>
        {(title || showCloseButton) && (
          <div className="ls-modal-header">
            {closeButtonPosition === 'left' && showCloseButton && (
              <IconButton
                icon={<CloseIcon />}
                variant="ghost"
                size="small"
                onClick={onClose}
                ariaLabel="Close modal"
                className="ls-modal-close--left"
              />
            )}
            {title && (
              <h2 id={modalId} className="ls-modal-title">
                {title}
              </h2>
            )}
            {closeButtonPosition === 'right' && showCloseButton && (
              <IconButton
                icon={<CloseIcon />}
                variant="ghost"
                size="small"
                onClick={onClose}
                ariaLabel="Close modal"
                className="ls-modal-close--right"
              />
            )}
          </div>
        )}

        <div className="ls-modal-body">{children}</div>
      </div>
    </div>
  );
};

// Simple close icon component
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

Modal.propTypes = {
  /** Control modal visibility */
  isOpen: PropTypes.bool.isRequired,
  /** Close handler */
  onClose: PropTypes.func.isRequired,
  /** Modal title */
  title: PropTypes.string,
  /** Modal content */
  children: PropTypes.node,
  /** Modal size */
  size: PropTypes.oneOf(['small', 'medium', 'large', 'fullscreen']),
  /** Close when clicking overlay */
  closeOnOverlayClick: PropTypes.bool,
  /** Close on Escape key */
  closeOnEscape: PropTypes.bool,
  /** Show close button */
  showCloseButton: PropTypes.bool,
  /** Close button position */
  closeButtonPosition: PropTypes.oneOf(['left', 'right']),
  /** Additional CSS classes */
  className: PropTypes.string,
  /** ARIA labelledby */
  'aria-labelledby': PropTypes.string,
};

Modal.defaultProps = {
  title: undefined,
  children: undefined,
  size: 'medium',
  closeOnOverlayClick: true,
  closeOnEscape: true,
  showCloseButton: true,
  closeButtonPosition: 'right',
  className: '',
  'aria-labelledby': undefined,
};

export default Modal;

/* ==========================================================================
   Modal CSS
   ========================================================================== */

.ls-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: var(--z-modal, 1000);
  padding: var(--spacing-md, 1rem);
  backdrop-filter: blur(2px);
}

.ls-modal-overlay--clickable {
  cursor: pointer;
}

.ls-modal-content {
  background-color: var(--bg-primary, #121212);
  border-radius: var(--radius-md, 8px);
  box-shadow: var(--shadow-lg, 0 8px 16px rgba(0, 0, 0, 0.3));
  width: 100%;
  max-height: calc(100vh - 2rem);
  display: flex;
  flex-direction: column;
  animation: ls-modal-fade-in 0.3s ease;
}

.ls-modal-content--clickable {
  cursor: auto;
}

/* Sizes */
.ls-modal-content--small {
  max-width: 400px;
}

.ls-modal-content--medium {
  max-width: 500px;
}

.ls-modal-content--large {
  max-width: 700px;
}

.ls-modal-content--fullscreen {
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 2rem);
  border-radius: var(--radius-md, 8px);
}

@media (max-width: 480px) {
  .ls-modal-content {
    max-width: calc(100vw - 1rem);
  }

  .ls-modal-content--large {
    max-width: calc(100vw - 1rem);
  }
}

/* Header */
.ls-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md, 1rem);
  padding: var(--spacing-md, 1rem) var(--spacing-lg, 1.25rem);
  border-bottom: 1px solid var(--border-color, #333333);
  flex-shrink: 0;
}

.ls-modal-content--close-left .ls-modal-header {
  flex-direction: row-reverse;
}

.ls-modal-title {
  margin: 0;
  font-size: var(--font-size-xl, 1.25rem);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary, #ffffff);
  flex: 1;
}

.ls-modal-close--left {
  flex-shrink: 0;
}

.ls-modal-close--right {
  flex-shrink: 0;
}

/* Body */
.ls-modal-body {
  padding: var(--spacing-lg, 1.25rem);
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

/* Footer (for button groups) */
.ls-modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm, 0.5rem);
  padding: var(--spacing-md, 1rem) var(--spacing-lg, 1.25rem);
  border-top: 1px solid var(--border-color, #333333);
  flex-shrink: 0;
}

/* Animation */
@keyframes ls-modal-fade-in {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Focus styles for accessibility */
.ls-modal-overlay:focus-visible {
  outline: none;
}

.ls-modal-content:focus-visible {
  outline: none;
}