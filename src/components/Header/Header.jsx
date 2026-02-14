import React from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IconButton } from '../Button';
import './Header.css';

/**
 * Header - Navigation header with back button, title, and actions
 *
 * @example
 * <Header
 *   title="Lift and Shift"
 *   user={user}
 *   onLogout={handleLogout}
 * />
 *
 * @example
 * <Header
 *   showBack
 *   onBack={() => navigate(-1)}
 *   title="Programs"
 *   actions={
 *     <Button variant="ghost">Settings</Button>
 *   }
 * />
 */
const Header = ({
  title,
  subtitle,
  logo,
  showBack = false,
  onBack,
  user,
  onLogin,
  onLogout,
  onLogoClick,
  actions,
  className = '',
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Auto-hide back button on root routes
  const isRootRoute = ['/', '/programs', '/login'].includes(location.pathname);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleLogoClick = (e) => {
    if (onLogoClick) {
      onLogoClick(e);
    }
  };

  return (
    <header className={`ls-header ${className}`}>
      <div className="ls-header__left">
        {!isRootRoute && (showBack || onBack !== false) && (
          <IconButton
            icon={<BackIcon />}
            variant="ghost"
            onClick={handleBack}
            ariaLabel="Go back"
            className="ls-header__back"
          />
        )}

        {logo ? (
          <Link to="/" onClick={handleLogoClick} className="ls-header__logo">
            {logo}
          </Link>
        ) : title ? (
          <Link to="/" onClick={handleLogoClick} className="ls-header__title">
            {title}
            {subtitle && <span className="ls-header__subtitle">{subtitle}</span>}
          </Link>
        ) : null}
      </div>

      <div className="ls-header__nav">
        {user ? (
          <>
            {actions}
            <Link to="/workouts" className="ls-header__nav-link">
              History
            </Link>
            <button
              type="button"
              className="ls-header__nav-link ls-header__nav-button"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        ) : (
          onLogin && (
            <button
              type="button"
              className="ls-header__nav-link"
              onClick={onLogin}
            >
              Login
            </button>
          )
        )}
      </div>
    </header>
  );
};

// Simple icons
const BackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15,18 9,12 15,6" />
  </svg>
);

Header.propTypes = {
  /** Header title */
  title: PropTypes.string,
  /** Subtitle text */
  subtitle: PropTypes.string,
  /** Logo element */
  logo: PropTypes.node,
  /** Show back button */
  showBack: PropTypes.bool,
  /** Back button handler */
  onBack: PropTypes.func,
  /** Current user object */
  user: PropTypes.object,
  /** Login handler */
  onLogin: PropTypes.func,
  /** Logout handler */
  onLogout: PropTypes.func,
  /** Logo click handler */
  onLogoClick: PropTypes.func,
  /** Additional header actions */
  actions: PropTypes.node,
  /** Additional CSS classes */
  className: PropTypes.string,
};

Header.defaultProps = {
  title: undefined,
  subtitle: undefined,
  logo: undefined,
  showBack: false,
  onBack: undefined,
  user: undefined,
  onLogin: undefined,
  onLogout: undefined,
  onLogoClick: undefined,
  actions: undefined,
  className: '',
};

export default Header;

/* ==========================================================================
   Header CSS
   ========================================================================== */

.ls-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md, 1rem);
  padding: var(--spacing-md, 1rem) var(--spacing-lg, 1.25rem);
  background-color: var(--bg-secondary, #1e1e1e);
  border-bottom: 1px solid var(--border-color, #333333);
  position: sticky;
  top: 0;
  z-index: var(--z-dropdown, 100);
}

.ls-header__left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm, 0.5rem);
  flex: 1;
  min-width: 0;
}

.ls-header__back {
  flex-shrink: 0;
}

.ls-header__logo,
.ls-header__title {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--text-primary, #ffffff);
  min-width: 0;
}

.ls-header__logo:hover,
.ls-header__title:hover {
  text-decoration: none;
  color: var(--text-primary, #ffffff);
}

.ls-header__title {
  font-size: var(--font-size-xl, 1.25rem);
  font-weight: var(--font-weight-medium, 500);
}

.ls-header__subtitle {
  font-size: var(--font-size-sm, 0.875rem);
  font-weight: var(--font-weight-normal, 400);
  color: var(--text-secondary, #b3b3b3);
}

.ls-header__nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-md, 1rem);
  flex-shrink: 0;
}

.ls-header__nav-link {
  color: var(--text-secondary, #b3b3b3);
  text-decoration: none;
  font-size: var(--font-size-sm, 0.875rem);
  padding: var(--spacing-xs, 0.375rem) 0;
  transition: color var(--transition-fast, 0.1s ease);
}

.ls-header__nav-link:hover {
  color: var(--text-primary, #ffffff);
  text-decoration: none;
}

.ls-header__nav-button {
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: inherit;
}

.ls-header__nav-button:hover {
  color: var(--text-primary, #ffffff);
}

/* Logo image */
.ls-header__logo img {
  height: 32px;
  width: auto;
}

/* Responsive */
@media (max-width: 480px) {
  .ls-header {
    padding: var(--spacing-sm, 0.75rem);
  }

  .ls-header__title {
    font-size: var(--font-size-lg, 1.125rem);
  }

  .ls-header__nav {
    gap: var(--spacing-sm, 0.5rem);
  }
}