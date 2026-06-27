import { useEffect, useState } from 'react';
import {
  FiAlertTriangle,
  FiBookOpen,
  FiBookmark,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
} from 'react-icons/fi';
import API from '../../api/axios';

const AdminMyActivity = () => {
  const [activeTab, setActiveTab] = useState('borrowed');
  const [borrowed, setBorrowed] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [history, setHistory] = useState([]);
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchActivity = async () => {
    setLoading(true);

    try {
      const [borrowedRes, reservationsRes, historyRes, finesRes] = await Promise.all([
        API.get('/member/borrowed'),
        API.get('/member/reservations'),
        API.get('/member/history'),
        API.get('/member/fines'),
      ]);

      setBorrowed(borrowedRes.data);
      setReservations(reservationsRes.data);
      setHistory(historyRes.data);
      setFines(finesRes.data);
    } catch (err) {
      setMsg({
        type: 'error',
        text: err.response?.data?.error || 'Failed to load your activity.',
      });
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  const handleReturn = async (bookID) => {
    setActionLoading(`return-${bookID}`);
    setMsg(null);

    try {
      await API.post('/member/return', { bookID });
      setMsg({ type: 'success', text: 'Book returned successfully.' });
      await fetchActivity();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Return failed.' });
    }

    setActionLoading(null);
  };

  const handleLost = async (bookID) => {
    if (!window.confirm('Report this book as lost? A fine will be assigned to your admin account.')) {
      return;
    }

    setActionLoading(`lost-${bookID}`);
    setMsg(null);

    try {
      await API.post('/member/report-lost', { bookID });
      setMsg({ type: 'success', text: 'Book reported as lost. Fine has been applied.' });
      await fetchActivity();
      setActiveTab('fines');
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Report lost failed.' });
    }

    setActionLoading(null);
  };

  const handleCancelReservation = async (reservationID) => {
    if (!window.confirm('Cancel this reservation?')) return;

    setActionLoading(`reservation-${reservationID}`);
    setMsg(null);

    try {
      await API.delete(`/member/reservations/${reservationID}`);
      setMsg({ type: 'success', text: 'Reservation cancelled.' });
      await fetchActivity();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Could not cancel reservation.' });
    }

    setActionLoading(null);
  };

  const handlePayFine = async (fine) => {
    const fineKey = `${fine.FineType}-${fine.FineID}`;
    setActionLoading(`fine-${fineKey}`);
    setMsg(null);

    try {
      await API.patch(`/member/fines/${fine.FineType}/${fine.FineID}/pay`);
      setMsg({ type: 'success', text: 'Fine paid successfully.' });
      await fetchActivity();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to pay fine.' });
    }

    setActionLoading(null);
  };

  const unpaidTotal = fines
    .filter((fine) => fine.PaidStatus === 'Unpaid')
    .reduce((sum, fine) => sum + parseFloat(fine.FineAmount || 0), 0);

  const tabs = [
    { id: 'borrowed', label: 'Borrowed', icon: FiBookOpen, count: borrowed.length },
    { id: 'reservations', label: 'Reservations', icon: FiBookmark, count: reservations.length },
    { id: 'history', label: 'History', icon: FiClock, count: history.length },
    { id: 'fines', label: 'Fines', icon: FiDollarSign, count: fines.length },
  ];

  return (
    <div className="admin-page animate-fadeInUp">
      <style>{activityStyles}</style>

      <div className="activity-header">
        <div>
          <p className="admin-kicker">Admin Personal Library</p>
          <h1>My Activity</h1>
          <p>View your borrowed books, reservations, borrowing history, and fines.</p>
        </div>

        <div className="activity-summary">
          <span>Unpaid Fines</span>
          <strong>Rs. {unpaidTotal.toFixed(2)}</strong>
        </div>
      </div>

      {msg && <div className={`activity-alert ${msg.type}`}>{msg.text}</div>}

      <div className="activity-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'active' : ''}
            >
              <Icon size={16} />
              {tab.label}
              <span>{tab.count}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="admin-card activity-empty">
          <p>Loading your activity...</p>
        </div>
      ) : (
        <>
          {activeTab === 'borrowed' && (
            borrowed.length === 0 ? (
              <EmptyState
                icon={FiBookOpen}
                title="No borrowed books"
                text="Books borrowed from the admin quick action will appear here."
              />
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Issued</th>
                      <th>Due</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {borrowed.map((book) => {
                      const overdue = new Date(book.DueDate) < new Date(new Date().toDateString());

                      return (
                        <tr key={book.TransactionID}>
                          <td style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                            {book.Title}
                          </td>
                          <td>{book.Author}</td>
                          <td>{new Date(book.IssueDate).toLocaleDateString()}</td>
                          <td>{new Date(book.DueDate).toLocaleDateString()}</td>
                          <td>
                            <span className={`activity-badge ${overdue ? 'danger' : 'success'}`}>
                              {overdue ? 'Overdue' : 'On Time'}
                            </span>
                          </td>
                          <td>
                            <div className="activity-actions">
                              <button
                                type="button"
                                onClick={() => handleReturn(book.BookID)}
                                disabled={actionLoading === `return-${book.BookID}`}
                                className="btn-outline activity-action-btn"
                              >
                                {actionLoading === `return-${book.BookID}` ? '...' : 'Return'}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleLost(book.BookID)}
                                disabled={actionLoading === `lost-${book.BookID}`}
                                className="btn-danger activity-action-btn"
                              >
                                Report Lost
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          )}

          {activeTab === 'reservations' && (
            reservations.length === 0 ? (
              <EmptyState
                icon={FiBookmark}
                title="No reservations"
                text="Your reserved books will appear here."
              />
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Reservation ID</th>
                      <th>Book ID</th>
                      <th>Reserved On</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reservations.map((reservation) => (
                      <tr key={reservation.ReservationID}>
                        <td>#{reservation.ReservationID}</td>
                        <td style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                          Book #{reservation.BookID}
                        </td>
                        <td>{new Date(reservation.ReservationDate).toLocaleDateString()}</td>
                        <td>
                          <span className="activity-badge">{reservation.Status}</span>
                        </td>
                        <td>
                          {reservation.Status === 'Active' ? (
                            <button
                              type="button"
                              onClick={() => handleCancelReservation(reservation.ReservationID)}
                              disabled={actionLoading === `reservation-${reservation.ReservationID}`}
                              className="btn-danger activity-action-btn"
                            >
                              {actionLoading === `reservation-${reservation.ReservationID}`
                                ? 'Cancelling...'
                                : 'Cancel'}
                            </button>
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {activeTab === 'history' && (
            history.length === 0 ? (
              <EmptyState
                icon={FiClock}
                title="No borrowing history"
                text="Returned, overdue, and lost records will appear here."
              />
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Issued</th>
                      <th>Due</th>
                      <th>Returned</th>
                      <th>Status</th>
                      <th>Fine</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map((item) => (
                      <tr key={item.TransactionID}>
                        <td style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                          {item.Title}
                        </td>
                        <td>{item.Author}</td>
                        <td>{new Date(item.IssueDate).toLocaleDateString()}</td>
                        <td>{new Date(item.DueDate).toLocaleDateString()}</td>
                        <td>{item.ReturnDate ? new Date(item.ReturnDate).toLocaleDateString() : '-'}</td>
                        <td>
                          <span className="activity-badge">{item.Status}</span>
                        </td>
                        <td>
                          {item.FineAmount
                            ? `Rs. ${item.FineAmount} (${item.PaidStatus})`
                            : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {activeTab === 'fines' && (
            fines.length === 0 ? (
              <EmptyState
                icon={FiDollarSign}
                title="No fines"
                text="Lost book and overdue fines will appear here."
              />
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Book</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {fines.map((fine, index) => {
                      const fineKey = `${fine.FineType}-${fine.FineID}`;
                      const isPaid = fine.PaidStatus === 'Paid';

                      return (
                        <tr key={fineKey || index}>
                          <td>
                            <span className="activity-badge">{fine.FineType}</span>
                          </td>
                          <td style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                            {fine.BookTitle}
                          </td>
                          <td>Rs. {parseFloat(fine.FineAmount || 0).toFixed(2)}</td>
                          <td>
                            <span className={`activity-badge ${isPaid ? 'success' : 'danger'}`}>
                              {fine.PaidStatus}
                            </span>
                          </td>
                          <td>
                            {isPaid ? (
                              <span className="paid-label">
                                <FiCheckCircle size={15} />
                                Paid
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handlePayFine(fine)}
                                disabled={actionLoading === `fine-${fineKey}`}
                                className="btn-primary activity-action-btn"
                              >
                                {actionLoading === `fine-${fineKey}` ? 'Paying...' : 'Pay Fine'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          )}
        </>
      )}
    </div>
  );
};

const EmptyState = ({ icon: Icon, title, text }) => (
  <div className="admin-card activity-empty">
    <div className="activity-empty-icon">
      <Icon size={28} />
    </div>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

const activityStyles = `
.activity-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.activity-header h1 {
  margin-bottom: 8px;
}

.activity-summary {
  min-width: 190px;
  padding: 18px 20px;
  border-radius: 18px;
  background: rgba(255,255,255,0.82);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.activity-summary span {
  display: block;
  margin-bottom: 4px;
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.activity-summary strong {
  font-family: var(--font-display);
  font-size: 1.8rem;
  color: var(--color-text-primary);
}

.activity-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 24px;
}

.activity-tabs button {
  min-height: 54px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: rgba(255,255,255,0.74);
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  transition: var(--transition-fast);
}

.activity-tabs button:hover,
.activity-tabs button.active {
  color: var(--color-text-primary);
  background: var(--color-bg-card);
  border-color: var(--color-border-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.activity-tabs button span {
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-subtle);
  color: var(--color-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.activity-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 18px;
  font-size: 14px;
  font-weight: 800;
}

.activity-alert.success {
  background: var(--color-success-bg);
  color: var(--color-success);
  border: 1px solid rgba(34,197,94,0.28);
}

.activity-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.activity-empty {
  min-height: 320px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.activity-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.activity-empty h3 {
  margin-bottom: 8px;
}

.activity-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.activity-action-btn {
  min-height: 34px;
  padding: 6px 14px;
  border-radius: 12px;
  font-size: 12px;
  white-space: nowrap;
}

.activity-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 800;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
  white-space: nowrap;
}

.activity-badge.success {
  background: var(--color-success-bg);
  color: var(--color-success);
  border-color: rgba(34,197,94,0.28);
}

.activity-badge.danger {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border-color: #FCA5A5;
}

.paid-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-success);
  font-size: 13px;
  font-weight: 800;
}

@media (max-width: 900px) {
  .activity-header {
    align-items: stretch;
    flex-direction: column;
  }

  .activity-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .activity-tabs {
    grid-template-columns: 1fr;
  }
}
`;

export default AdminMyActivity;
