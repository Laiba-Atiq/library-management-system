import { useEffect, useState } from 'react';
import API from '../../api/axios';

const AdminFines = () => {
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/fines')
      .then((res) => setFines(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const unpaidTotal = fines
    .filter((fine) => fine.PaidStatus === 'Unpaid')
    .reduce((sum, fine) => sum + parseFloat(fine.FineAmount || 0), 0);

  return (
    <div className="admin-page animate-fadeInUp">
      <h1 style={{ marginBottom: '8px' }}>Library Fines</h1>
      <p style={{ marginBottom: '28px' }}>Review paid and unpaid member fines</p>

      <div className="admin-card" style={{ padding: '22px', marginBottom: '24px' }}>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
          Total Unpaid
        </p>
        <h2 style={{ fontSize: '2rem' }}>Rs. {unpaidTotal.toFixed(2)}</h2>
      </div>

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading fines...</p>
      ) : fines.length === 0 ? (
        <div className="admin-card" style={{ padding: '44px', textAlign: 'center' }}>
          <h3>No fines found</h3>
          <p>There are no fines recorded right now.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Fine ID</th>
                <th>Member</th>
                <th>Book</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {fines.map((fine, index) => (
                <tr key={fine.FineID ?? index}>
                  <td>#{fine.FineID}</td>
                  <td>{fine.MemberName}</td>
                  <td>{fine.BookTitle}</td>
                  <td>{fine.FineType}</td>
                  <td>Rs. {parseFloat(fine.FineAmount || 0).toFixed(2)}</td>
                  <td>
                    <span className="admin-warm-badge">{fine.PaidStatus}</span>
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

export default AdminFines;
