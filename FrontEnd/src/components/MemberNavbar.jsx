import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiBookOpen,
  FiGrid,
  FiBook,
  FiClock,
  FiBookmark,
  FiStar,
  FiDollarSign,
  FiUser,
  FiHome,
  FiLogOut,
  FiChevronDown,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/member/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/member/borrowed', label: 'My Books', icon: FiBook },
  { to: '/member/history', label: 'History', icon: FiClock },
  { to: '/member/reservations', label: 'Reservations', icon: FiBookmark },
  { to: '/member/reviews', label: 'Reviews', icon: FiStar },
  { to: '/member/fines', label: 'Fines', icon: FiDollarSign },
];

const MemberNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}` || 'M';

  return (
    <nav className="member-nav">
      <div className="member-nav-inner">
        <Link to="/member/dashboard" className="member-brand">
          <div className="member-brand-icon">
            <FiBookOpen size={20} />
          </div>
          <span>The Iconic Library</span>
        </Link>

        <div className="member-nav-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`member-nav-pill ${active ? 'active' : ''}`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div ref={dropdownRef} className="member-user-wrap">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`member-user-button ${dropdownOpen ? 'open' : ''}`}
          >
            <div className="member-avatar">{initials}</div>
            <span>{user?.firstName || 'Member'}</span>
            <FiChevronDown size={15} />
          </button>

          {dropdownOpen && (
            <div className="member-dropdown animate-slideDown">
              <div className="member-dropdown-head">
                <strong>{user?.firstName} {user?.lastName}</strong>
                <span>{user?.email}</span>
              </div>

              <div className="member-dropdown-body">
                <Link
                  to="/member/profile"
                  className="member-menu-link"
                  onClick={() => setDropdownOpen(false)}
                >
                  <FiUser size={16} />
                  My Profile
                </Link>

                <Link
                  to="/"
                  className="member-menu-link"
                  onClick={() => setDropdownOpen(false)}
                >
                  <FiHome size={16} />
                  Browse Library
                </Link>

                <div className="member-dropdown-line" />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="member-menu-button danger"
                >
                  <FiLogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default MemberNavbar;
