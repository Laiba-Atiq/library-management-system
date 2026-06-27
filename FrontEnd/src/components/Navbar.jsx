import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiBookOpen,
  FiChevronDown,
  FiGrid,
  FiLogOut,
  FiUser,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}` || 'U';
  const dashboardPath = isAdmin ? '/admin/dashboard' : '/member/dashboard';

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    navigate('/', { replace: true });
  };

  return (
    <nav className="public-nav">
      <style>{navbarStyles}</style>

      <div className="public-nav-inner">
        <Link to="/" className="public-brand">
          <div className="public-brand-icon">
            <FiBookOpen size={20} />
          </div>
          <span>The Iconic Library</span>
        </Link>

        <div className="public-nav-links">
          <NavLink onClick={() => navigate('/')}>Browse Books</NavLink>
          <NavLink onClick={() => navigate('/?category=Fiction')}>Fiction</NavLink>
          <NavLink onClick={() => navigate('/?category=Science')}>Science</NavLink>
          <NavLink onClick={() => navigate('/?category=History')}>History</NavLink>
        </div>

        <div className="public-actions">
          {isLoggedIn ? (
            <>
              <Link to={dashboardPath}>
                <button className="btn-ghost public-action-btn">
                  <FiGrid size={15} />
                  Dashboard
                </button>
              </Link>

              {!isAdmin && (
                <Link to="/member/borrowed">
                  <button className="btn-ghost public-action-btn">
                    <FiBookOpen size={15} />
                    My Library
                  </button>
                </Link>
              )}

              <div className="public-user-menu">
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  className={`public-user-button ${open ? 'open' : ''}`}
                >
                  <span>{initials}</span>
                  {user?.firstName || 'Account'}
                  <FiChevronDown size={14} />
                </button>

                {open && (
                  <div className="public-user-dropdown animate-slideDown">
                    <div className="public-user-head">
                      <strong>{user?.firstName} {user?.lastName}</strong>
                      <small>{user?.role}</small>
                    </div>

                    <Link
                      to={dashboardPath}
                      onClick={() => setOpen(false)}
                      className="public-user-link"
                    >
                      <FiGrid size={15} />
                      Dashboard
                    </Link>

                    {!isAdmin && (
                      <Link
                        to="/member/profile"
                        onClick={() => setOpen(false)}
                        className="public-user-link"
                      >
                        <FiUser size={15} />
                        Profile
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="public-user-link danger"
                    >
                      <FiLogOut size={15} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn-ghost public-action-btn">Sign In</button>
              </Link>
              <Link to="/register">
                <button className="btn-primary public-join-btn">Join Free</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ onClick, children }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`public-nav-link ${hovered ? 'hovered' : ''}`}
    >
      {children}
    </button>
  );
};

const navbarStyles = `
.public-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--navbar-height);
  background: rgba(250,250,248,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232,230,224,0.88);
  display: flex;
  align-items: center;
}

.public-nav-inner {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}

.public-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
}

.public-brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.public-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.public-nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.public-nav-link {
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: var(--font-body);
  transition: var(--transition-fast);
  white-space: nowrap;
}

.public-nav-link.hovered {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.public-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.public-action-btn {
  font-size: 14px;
}

.public-action-btn svg {
  flex-shrink: 0;
}

.public-join-btn {
  padding: 9px 20px;
  font-size: 14px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.13);
}

.public-user-menu {
  position: relative;
}

.public-user-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.public-user-button:hover,
.public-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.public-user-button span {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.public-user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 220px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 5000;
  padding: 7px;
}

.public-user-head {
  padding: 11px 11px 13px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.public-user-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.public-user-head small {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.public-user-link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.public-user-link:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.public-user-link.danger {
  color: var(--color-danger);
}

.public-user-link.danger:hover {
  background: var(--color-danger-bg);
}

@media (max-width: 900px) {
  .public-nav-inner {
    gap: 12px;
  }

  .public-brand span {
    display: none;
  }

  .public-nav-links {
    overflow-x: auto;
  }
}

@media (max-width: 700px) {
  .public-nav {
    height: 104px;
  }

  .public-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .public-nav-links {
    order: 3;
    width: 100%;
  }
}
`;

export default Navbar;
