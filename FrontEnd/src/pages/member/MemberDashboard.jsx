import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiBookmark,
  FiDollarSign,
  FiSearch,
  FiClock,
  FiStar,
  FiUser,
  FiArrowRight,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const MemberDashboard = () => {
  const { user } = useAuth();

  const [borrowed, setBorrowed] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [borrowedRes, reservationsRes, finesRes] = await Promise.all([
          API.get('/member/borrowed'),
          API.get('/member/reservations'),
          API.get('/member/fines'),
        ]);

        setBorrowed(borrowedRes.data);
        setReservations(reservationsRes.data.filter((item) => item.Status === 'Active'));
        setFines(finesRes.data.filter((item) => item.PaidStatus === 'Unpaid'));
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    fetchAll();
  }, []);

  const stats = [
    {
      label: 'Currently Borrowed',
      value: borrowed.length,
      icon: FiBookOpen,
      to: '/member/borrowed',
    },
    {
      label: 'Active Reservations',
      value: reservations.length,
      icon: FiBookmark,
      to: '/member/reservations',
    },
    {
      label: 'Unpaid Fines',
      value: fines.length,
      icon: FiDollarSign,
      to: '/member/fines',
    },
  ];

  const quickLinks = [
    { to: '/', icon: FiSearch, label: 'Browse Books' },
    { to: '/member/history', icon: FiClock, label: 'View History' },
    { to: '/member/reviews', icon: FiStar, label: 'My Reviews' },
    { to: '/member/profile', icon: FiUser, label: 'Edit Profile' },
  ];

  return (
    <div className="member-page member-dashboard">
      <style>{dashboardStyles}</style>

      <section className="dashboard-hero member-card">
        <div>
          <p className="dashboard-kicker">Member Dashboard</p>
          <h1>Welcome back, {user?.firstName || 'Reader'}.</h1>
          <p>
            Track your borrowed books, reservations, reviews, and fines from one calm workspace.
          </p>
        </div>

        <Link to="/" className="dashboard-hero-action">
          Explore Library
          <FiArrowRight size={17} />
        </Link>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link key={stat.label} to={stat.to} className="stat-card member-card">
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-value">{loading ? '-' : stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </Link>
          );
        })}
      </section>

      <section className="borrowed-panel member-card">
        <div className="panel-header">
          <div>
            <p className="dashboard-kicker">Current Shelf</p>
            <h2>Currently Borrowed</h2>
          </div>

          <Link to="/member/borrowed">
            View all
            <FiArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <p className="muted">Loading borrowed books...</p>
        ) : borrowed.length === 0 ? (
          <div className="empty-borrowed">
            <div>
              <FiBookOpen size={26} />
            </div>
            <h3>No books currently borrowed</h3>
            <p>Browse the library and bring your next read onto your shelf.</p>
            <Link to="/" className="btn-primary small-action">
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="table-wrapper polished-table">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {borrowed.slice(0, 3).map((book) => {
                  const overdue = new Date(book.DueDate) < new Date();

                  return (
                    <tr key={book.TransactionID}>
                      <td>{book.Title}</td>
                      <td>{book.Author}</td>
                      <td>{new Date(book.DueDate).toLocaleDateString()}</td>
                      <td>
                        <span className="member-warm-badge">
                          {overdue ? 'Overdue' : 'On Time'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="quick-grid">
        {quickLinks.map((link) => {
          const Icon = link.icon;

          return (
            <Link key={link.to} to={link.to} className="quick-card member-card">
              <div className="quick-icon">
                <Icon size={22} />
              </div>
              <span>{link.label}</span>
              <FiArrowRight size={16} />
            </Link>
          );
        })}
      </section>
    </div>
  );
};

const dashboardStyles = `
.member-dashboard {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.dashboard-hero {
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  overflow: hidden;
  position: relative;
}

.dashboard-hero::after {
  content: "";
  position: absolute;
  width: 340px;
  height: 340px;
  right: -120px;
  top: -150px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.22), transparent 68%);
  pointer-events: none;
}

.dashboard-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.dashboard-hero h1 {
  max-width: 760px;
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.dashboard-hero p {
  max-width: 680px;
  font-size: 16px;
}

.dashboard-hero-action {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 12px 18px;
  border-radius: var(--radius-pill);
  background: #1A1A1A;
  color: #fff;
  font-weight: 700;
  box-shadow: 0 16px 34px rgba(0,0,0,0.17);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.stat-card {
  padding: 24px;
  min-height: 164px;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: var(--transition-normal);
}

.stat-card:hover,
.quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.stat-icon,
.quick-icon {
  width: 48px;
  height: 48px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(26,26,26,0.08), rgba(184,168,137,0.22));
  color: #3A3530;
  border: 1px solid rgba(184,168,137,0.28);
}

.stat-value {
  margin-top: 18px;
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.stat-label {
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 700;
}

.borrowed-panel {
  padding: 28px;
}

.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.panel-header h2 {
  font-size: 1.8rem;
}

.panel-header a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 700;
  font-size: 14px;
}

.panel-header a:hover {
  color: var(--color-text-primary);
}

.muted {
  color: var(--color-text-muted);
}

.empty-borrowed {
  text-align: center;
  padding: 34px 20px 28px;
}

.empty-borrowed > div {
  width: 58px;
  height: 58px;
  margin: 0 auto 16px;
  border-radius: 18px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.empty-borrowed h3 {
  margin-bottom: 8px;
}

.empty-borrowed p {
  margin-bottom: 18px;
}

.small-action {
  padding: 9px 18px;
}

.polished-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.7);
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.quick-card {
  min-height: 118px;
  padding: 20px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  color: var(--color-text-primary);
  transition: var(--transition-normal);
}

.quick-card span {
  font-weight: 700;
  color: var(--color-text-secondary);
}

@media (max-width: 980px) {
  .dashboard-hero {
    align-items: flex-start;
    flex-direction: column;
  }

  .stats-grid,
  .quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .stats-grid,
  .quick-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-hero,
  .borrowed-panel {
    padding: 22px;
  }
}
`;

export default MemberDashboard;
