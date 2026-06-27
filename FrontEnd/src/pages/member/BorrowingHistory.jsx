import { useState, useEffect } from 'react';
import { FiClock } from 'react-icons/fi';
import API from '../../api/axios';

const BorrowingHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/member/history')
      .then((res) => setHistory(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="member-page animate-fadeInUp">
      <style>{historyStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>Borrowing History</h1>
      <p style={{ marginBottom: '28px' }}>Your complete borrowing record</p>

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading history...</p>
      ) : history.length === 0 ? (
        <div className="member-card member-empty">
          <div className="member-empty-icon">
            <FiClock size={28} />
          </div>
          <h3>No history yet</h3>
          <p>Your borrowing history will appear here.</p>
        </div>
      ) : (
        <div className="table-wrapper member-table">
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
                  <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.Title}</td>
                  <td>{item.Author}</td>
                  <td>{new Date(item.IssueDate).toLocaleDateString()}</td>
                  <td>{new Date(item.DueDate).toLocaleDateString()}</td>
                  <td>{item.ReturnDate ? new Date(item.ReturnDate).toLocaleDateString() : '-'}</td>
                  <td><span className="member-warm-badge">{item.Status}</span></td>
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
      )}
    </div>
  );
};

const historyStyles = `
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

export default BorrowingHistory;
