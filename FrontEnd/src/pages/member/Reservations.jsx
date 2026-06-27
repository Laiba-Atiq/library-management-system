import { useState, useEffect } from 'react';
import { FiBookmark } from 'react-icons/fi';
import API from '../../api/axios';

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  const fetchReservations = async () => {
    try {
      const res = await API.get('/member/reservations');
      setReservations(res.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (reservationID) => {
    if (!window.confirm('Cancel this reservation?')) return;

    setCancelling(reservationID);
    setMsg(null);

    try {
      await API.delete(`/member/reservations/${reservationID}`);
      setMsg({ type: 'success', text: 'Reservation cancelled.' });
      fetchReservations();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Could not cancel.' });
    }

    setCancelling(null);
  };

  return (
    <div className="member-page animate-fadeInUp">
      <style>{reservationStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>My Reservations</h1>
      <p style={{ marginBottom: '28px' }}>Books you have reserved</p>

      {msg && <div className={`member-alert ${msg.type}`}>{msg.text}</div>}

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading reservations...</p>
      ) : reservations.length === 0 ? (
        <div className="member-card member-empty">
          <div className="member-empty-icon">
            <FiBookmark size={28} />
          </div>
          <h3>No reservations</h3>
          <p>When a book is unavailable, reserve it to secure your spot.</p>
        </div>
      ) : (
        <div className="table-wrapper member-table">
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
                  <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    Book #{reservation.BookID}
                  </td>
                  <td>{new Date(reservation.ReservationDate).toLocaleDateString()}</td>
                  <td><span className="member-warm-badge">{reservation.Status}</span></td>
                  <td>
                    {reservation.Status === 'Active' && (
                      <button
                        onClick={() => handleCancel(reservation.ReservationID)}
                        disabled={cancelling === reservation.ReservationID}
                        className="btn-danger"
                        style={{ padding: '6px 14px', fontSize: '13px' }}
                      >
                        {cancelling === reservation.ReservationID ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const reservationStyles = `
.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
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

.member-empty h3 {
  margin-bottom: 8px;
}

.member-empty p {
  color: var(--color-text-secondary);
}

.member-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.success {
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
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
`;

export default Reservations;
