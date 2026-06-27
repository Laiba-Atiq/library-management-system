import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiAlertTriangle,
  FiArrowRight,
  FiBookmark,
  FiDollarSign,
  FiActivity,
} from 'react-icons/fi';
import API from '../../api/axios';

const AdminMonitoring = () => {
  const [overdueUsers, setOverdueUsers] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMonitoring = async () => {
      try {
        const [overdueRes, reservationsRes, finesRes] = await Promise.all([
          API.get('/admin/users/overdue'),
          API.get('/admin/reservations'),
          API.get('/admin/fines'),
        ]);

        setOverdueUsers(overdueRes.data);
        setReservations(reservationsRes.data);
        setFines(finesRes.data);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    fetchMonitoring();
  }, []);

  const unpaidFines = fines.filter((fine) => fine.PaidStatus === 'Unpaid');
  const unpaidTotal = unpaidFines.reduce(
    (sum, fine) => sum + parseFloat(fine.FineAmount || 0),
    0
  );

  const cards = [
    {
      title: 'Overdue Users',
      value: overdueUsers.length,
      description: 'Members currently past due date',
      icon: FiAlertTriangle,
      to: '/admin/overdue',
    },
    {
      title: 'Active Reservations',
      value: reservations.length,
      description: 'Open reservation requests',
      icon: FiBookmark,
      to: '/admin/reservations',
    },
    {
      title: 'Unpaid Fines',
      value: unpaidFines.length,
      description: `Rs. ${unpaidTotal.toFixed(0)} pending`,
      icon: FiDollarSign,
      to: '/admin/fines',
    },
  ];

  return (
    <div className="admin-page admin-monitoring animate-fadeInUp">
      <style>{monitoringStyles}</style>

      <section className="admin-monitoring-hero admin-card">
        <div>
          <p className="admin-monitoring-kicker">Operational Monitoring</p>
          <h1>Library Monitoring</h1>
          <p>
            Watch the moving parts of the library: overdue activity, reservations,
            and outstanding fines.
          </p>
        </div>

        <div className="monitoring-pulse">
          <FiActivity size={24} />
        </div>
      </section>

      <section className="monitoring-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link key={card.title} to={card.to} className="monitoring-card admin-card">
              <div className="monitoring-icon">
                <Icon size={23} />
              </div>

              <div>
                <h3>{loading ? '-' : card.value}</h3>
                <strong>{card.title}</strong>
                <p>{card.description}</p>
              </div>

              <FiArrowRight size={17} />
            </Link>
          );
        })}
      </section>

      <section className="monitoring-preview admin-card">
        <div className="monitoring-section-head">
          <div>
            <p className="admin-monitoring-kicker">Needs Attention</p>
            <h2>Overdue Preview</h2>
          </div>

          <Link to="/admin/overdue">
            View full list
            <FiArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <p className="monitoring-muted">Loading monitoring data...</p>
        ) : overdueUsers.length === 0 ? (
          <div className="monitoring-empty">
            <h3>No overdue books</h3>
            <p>Everything looks calm right now.</p>
          </div>
        ) : (
          <div className="table-wrapper">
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
                {overdueUsers.slice(0, 4).map((user, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {user.FullName}
                    </td>
                    <td>{user.OverdueBook}</td>
                    <td>{new Date(user.DueDate).toLocaleDateString()}</td>
                    <td>
                      <span className="admin-warm-badge">
                        {user.DaysOverdue} days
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

const monitoringStyles = `
.admin-monitoring {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.admin-monitoring-hero {
  position: relative;
  overflow: hidden;
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.admin-monitoring-hero::after {
  content: "";
  position: absolute;
  width: 340px;
  height: 340px;
  right: -120px;
  top: -150px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.24), transparent 68%);
  pointer-events: none;
}

.admin-monitoring-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.admin-monitoring-hero h1 {
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.3rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.admin-monitoring-hero p {
  max-width: 720px;
  font-size: 16px;
}

.monitoring-pulse {
  position: relative;
  z-index: 1;
  width: 62px;
  height: 62px;
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 36px rgba(0,0,0,0.16);
}

.monitoring-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.monitoring-card {
  min-height: 150px;
  padding: 22px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  transition: var(--transition-normal);
}

.monitoring-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.monitoring-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(26,26,26,0.08), rgba(184,168,137,0.22));
  color: #3A3530;
  border: 1px solid rgba(184,168,137,0.28);
}

.monitoring-card h3 {
  font-size: 2rem;
  margin-bottom: 2px;
}

.monitoring-card strong {
  display: block;
  color: var(--color-text-primary);
  font-size: 15px;
}

.monitoring-card p {
  font-size: 13px;
  color: var(--color-text-muted);
}

.monitoring-preview {
  padding: 28px;
}

.monitoring-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.monitoring-section-head h2 {
  font-size: 1.8rem;
}

.monitoring-section-head a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 800;
  font-size: 14px;
}

.monitoring-muted,
.monitoring-empty p {
  color: var(--color-text-muted);
}

.monitoring-empty {
  text-align: center;
  padding: 38px 20px;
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

@media (max-width: 900px) {
  .monitoring-grid {
    grid-template-columns: 1fr;
  }

  .admin-monitoring-hero {
    align-items: flex-start;
    flex-direction: column;
  }
}
`;

export default AdminMonitoring;
