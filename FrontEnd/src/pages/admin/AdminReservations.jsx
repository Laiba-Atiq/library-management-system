import { useEffect, useState } from 'react';
import API from '../../api/axios';

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/reservations')
      .then((res) => setReservations(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page animate-fadeInUp">
      <h1 style={{ marginBottom: '8px' }}>Active Reservations</h1>
      <p style={{ marginBottom: '28px' }}>All currently active book reservations</p>

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading reservations...</p>
      ) : reservations.length === 0 ? (
        <div className="admin-card" style={{ padding: '44px', textAlign: 'center' }}>
          <h3>No active reservations</h3>
          <p>There are no active reservations right now.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Reservation ID</th>
                <th>User ID</th>
                <th>Book ID</th>
                <th>Reserved On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.ReservationID}>
                  <td>#{reservation.ReservationID}</td>
                  <td>{reservation.UserID}</td>
                  <td>{reservation.BookID}</td>
                  <td>{new Date(reservation.ReservationDate).toLocaleDateString()}</td>
                  <td>
                    <span className="admin-warm-badge">{reservation.Status}</span>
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

export default AdminReservations;
