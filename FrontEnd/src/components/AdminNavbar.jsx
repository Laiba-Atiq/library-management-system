import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiActivity,
  FiAlertTriangle,
  FiBook,
  FiBookOpen,
  FiChevronDown,
  FiFileText,
  FiGrid,
  FiHome,
  FiLogOut,
  FiTag,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const DropdownMenu = ({ label, icon: Icon, isOpen, onToggle, active, items, onClose }) => (
  <div className="admin-dropdown-wrap">
    <button
      type="button"
      onClick={onToggle}
      className={`admin-dropdown-trigger ${active ? 'active' : ''} ${isOpen ? 'open' : ''}`}
    >
      <Icon size={16} />
      {label}
      <FiChevronDown size={14} />
    </button>

    {isOpen && (
      <div className="admin-dropdown-menu animate-slideDown">
        {items.map((item) => {
          const ItemIcon = item.icon;
          return (
            <Link key={item.to} to={item.to} onClick={onClose} className="admin-dropdown-link">
              <ItemIcon size={16} />
              {item.label}
            </Link>
          );
        })}
      </div>
    )}
  </div>
);

const NavPill = ({ to, icon: Icon, children, active }) => (
  <Link to={to} className={`admin-nav-pill ${active ? 'active' : ''}`}>
    <Icon size={16} />
    {children}
  </Link>
);

const AdminUserDropdown = ({ user, isOpen, onToggle, onClose, onLogout }) => {
  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}` || 'A';

  return (
    <div className="admin-user-wrap">
      <button
        type="button"
        onClick={onToggle}
        className={`admin-user-button ${isOpen ? 'open' : ''}`}
      >
        <div className="admin-avatar">{initials}</div>
        <span>{user?.firstName || 'Admin'}</span>
        <FiChevronDown size={14} />
      </button>

      {isOpen && (
        <div className="admin-user-dropdown animate-slideDown">
          <div className="admin-user-head">
            <small>Signed in as Admin</small>
            <strong>{user?.firstName} {user?.lastName}</strong>
          </div>

          <div className="admin-user-body">
            <Link to="/admin/profile" onClick={onClose} className="admin-menu-link">
              <FiUser size={16} />
              My Profile
            </Link>

            <Link to="/" onClick={onClose} className="admin-menu-link">
              <FiHome size={16} />
              View Public Site
            </Link>

            <div className="admin-dropdown-line" />

            <button type="button" onClick={onLogout} className="admin-menu-button danger">
              <FiLogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  const toggle = (menu) => setOpenMenu((prev) => (prev === menu ? null : menu));
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <nav ref={navRef} className="admin-nav">
      <div className="admin-nav-inner">
        <Link to="/admin/dashboard" className="admin-brand">
          <div className="admin-brand-icon">
            <FiBookOpen size={20} />
          </div>
          <span>The Iconic Library</span>
        </Link>

        <div className="admin-nav-links">
          <NavPill
            to="/admin/dashboard"
            icon={FiGrid}
            active={location.pathname === '/admin/dashboard'}
          >
            Dashboard
          </NavPill>

          <DropdownMenu
            label="Books"
            icon={FiBook}
            isOpen={openMenu === 'books'}
            onToggle={() => toggle('books')}
            active={isActive('/admin/books') || isActive('/admin/categories')}
            items={[
              { label: 'Manage Books', to: '/admin/books', icon: FiBookOpen },
              { label: 'Manage Categories', to: '/admin/categories', icon: FiTag },
            ]}
            onClose={() => setOpenMenu(null)}
          />

          <DropdownMenu
            label="Users"
            icon={FiUsers}
            isOpen={openMenu === 'users'}
            onToggle={() => toggle('users')}
            active={isActive('/admin/users') || isActive('/admin/overdue')}
            items={[
              { label: 'Manage Users', to: '/admin/users', icon: FiUsers },
              { label: 'Overdue Users', to: '/admin/overdue', icon: FiAlertTriangle },
            ]}
            onClose={() => setOpenMenu(null)}
          />

  
          <NavPill to="/admin/policies" icon={FiFileText} active={isActive('/admin/policies')}>
            Policies
          </NavPill>

          <NavPill
            to="/admin/monitoring"
            icon={FiActivity}
            active={isActive('/admin/monitoring')}
          >
            Monitoring
          </NavPill>
        </div>

        <Link
          to="/admin/my-activity"
          onClick={() => setOpenMenu(null)}
          className={`admin-library-button ${isActive('/admin/my-activity') ? 'active' : ''}`}
        >
          <FiBookOpen size={16} />
          My Activity
        </Link>

        <AdminUserDropdown
          user={user}
          isOpen={openMenu === 'profile'}
          onToggle={() => toggle('profile')}
          onClose={() => setOpenMenu(null)}
          onLogout={handleLogout}
        />
      </div>
    </nav>
  );
};

export default AdminNavbar;
