import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiAlertTriangle,
  FiArrowRight,
  FiBookOpen,
  FiDollarSign,
  FiFileText,
  FiHome,
  FiTag,
  FiUsers,
  FiBookmark,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const AdminDashboard = () => {
  const { user } = useAuth();

  const [overdueUsers, setOverdueUsers] = useState([]);
  const [activeReservations, setReservations] = useState([]);
  const [allFines, setAllFines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [overdueRes, reservationsRes, finesRes] = await Promise.all([
          API.get('/admin/users/overdue'),
          API.get('/admin/reservations'),
          API.get('/admin/fines'),
        ]);

        setOverdueUsers(overdueRes.data);
        setReservations(reservationsRes.data);
        setAllFines(finesRes.data);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    fetchAll();
  }, []);

  const unpaidFines = allFines.filter((fine) => fine.PaidStatus === 'Unpaid');
  const unpaidTotal = unpaidFines.reduce(
    (sum, fine) => sum + parseFloat(fine.FineAmount || 0),
    0
  );

  const quickLinks = [
    { to: '/admin/books', icon: FiBookOpen, label: 'Manage Books' },
    { to: '/admin/categories', icon: FiTag, label: 'Categories' },
    { to: '/admin/policies', icon: FiFileText, label: 'Policies' },
    { to: '/admin/users', icon: FiUsers, label: 'Manage Users' },
    { to: '/admin/overdue', icon: FiAlertTriangle, label: 'Overdue Users' },
    { to: '/admin/reservations', icon: FiBookmark, label: 'Reservations' },
    { to: '/admin/fines', icon: FiDollarSign, label: 'Fines' },
    { to: '/', icon: FiHome, label: 'Public Site' },
  ];

  return (
    <div className="admin-page admin-dashboard">
      <style>{dashboardStyles}</style>

      <section className="admin-hero admin-card">
        <div>
          <p className="admin-kicker">Admin Command Center</p>
          <h1>Welcome back, {user?.firstName || 'Admin'}.</h1>
          <p>
            Manage books, members, policies, reservations, overdue activity, and fines from one
            polished control surface.
          </p>
        </div>

        <div className="admin-hero-summary">
          <span>{loading ? '-' : overdueUsers.length} overdue</span>
          <span>{loading ? '-' : activeReservations.length} reservations</span>
          <span>Rs. {loading ? '-' : unpaidTotal.toFixed(0)} unpaid</span>
        </div>
      </section>

      <section className="admin-quick-grid">
        {quickLinks.map((link) => {
          const Icon = link.icon;

          return (
            <Link key={link.to + link.label} to={link.to} className="admin-quick-card admin-card">
              <div className="admin-quick-icon">
                <Icon size={22} />
              </div>
              <span>{link.label}</span>
              <FiArrowRight size={17} />
            </Link>
          );
        })}
      </section>

      <section className="admin-overdue-panel admin-card">
        <div className="admin-panel-header">
          <div>
            <p className="admin-kicker">Monitoring Preview</p>
            <h2>Overdue Users</h2>
          </div>

          <Link to="/admin/overdue">
            View all
            <FiArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <p className="admin-muted">Loading overdue users...</p>
        ) : overdueUsers.length === 0 ? (
          <div className="admin-empty-state">
            <div>
              <FiAlertTriangle size={25} />
            </div>
            <h3>No overdue books</h3>
            <p>All borrowed books are currently on track.</p>
          </div>
        ) : (
          <div className="table-wrapper admin-polished-table">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Book</th>
                  <th>Due Date</th>
                  <th>Days Overdue</th>
                </tr>
              </thead>
              <tbody>
                {overdueUsers.slice(0, 5).map((overdueUser, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {overdueUser.FullName}
                    </td>
                    <td>{overdueUser.OverdueBook}</td>
                    <td>{new Date(overdueUser.DueDate).toLocaleDateString()}</td>
                    <td>
                      <span className="admin-warm-badge">
                        {overdueUser.DaysOverdue} days
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

const dashboardStyles = `
.admin-dashboard {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.admin-hero {
  position: relative;
  overflow: hidden;
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.admin-hero::after {
  content: "";
  position: absolute;
  width: 360px;
  height: 360px;
  right: -125px;
  top: -155px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.24), transparent 68%);
  pointer-events: none;
}

.admin-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.admin-hero h1 {
  max-width: 820px;
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.admin-hero p {
  max-width: 760px;
  font-size: 16px;
}

.admin-hero-summary {
  position: relative;
  z-index: 1;
  min-width: 240px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border-radius: 20px;
  background: rgba(255,255,255,0.58);
  border: 1px solid rgba(232,230,224,0.95);
  box-shadow: 0 16px 42px rgba(0,0,0,0.07);
}

.admin-hero-summary span {
  font-size: 13px;
  font-weight: 800;
  color: var(--color-text-secondary);
}

.admin-quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.admin-quick-card {
  min-height: 124px;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: space-between;
  gap: 12px;
  color: var(--color-text-primary);
  transition: var(--transition-normal);
}

.admin-quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.admin-quick-icon {
  grid-column: 1 / -1;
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

.admin-quick-card span {
  font-weight: 800;
  color: var(--color-text-secondary);
}

.admin-overdue-panel {
  padding: 28px;
}

.admin-panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.admin-panel-header h2 {
  font-size: 1.8rem;
}

.admin-panel-header a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 800;
  font-size: 14px;
}

.admin-panel-header a:hover {
  color: var(--color-text-primary);
}

.admin-muted {
  color: var(--color-text-muted);
}

.admin-empty-state {
  text-align: center;
  padding: 34px 20px 28px;
}

.admin-empty-state > div {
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

.admin-empty-state h3 {
  margin-bottom: 8px;
}

.admin-polished-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.7);
}

.admin-warm-badge {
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

@media (max-width: 1120px) {
  .admin-quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .admin-hero {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 760px) {
  .admin-quick-grid {
    grid-template-columns: 1fr;
  }

  .admin-hero,
  .admin-overdue-panel {
    padding: 22px;
  }

  .admin-hero-summary {
    width: 100%;
  }
}
`;

export default AdminDashboard;
