import { useState, useEffect } from 'react';
import { FiCheckCircle, FiDollarSign } from 'react-icons/fi';
import API from '../../api/axios';

const MyFines = () => {
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [payingFineID, setPayingFineID] = useState(null);

  const fetchFines = () => {
    setError(null);

    return API.get('/member/fines')
      .then((res) => setFines(res.data))
      .catch((err) => {
        console.error(err);
        setError('Failed to load fines.');
      });
  };

  useEffect(() => {
    fetchFines().finally(() => setLoading(false));
  }, []);

  const handlePayFine = async (fine) => {
    const fineKey = `${fine.FineType}-${fine.FineID}`;

    setPayingFineID(fineKey);
    setError(null);
    setMessage(null);

    try {
      await API.patch(`/member/fines/${fine.FineType}/${fine.FineID}/pay`);
      setMessage('Fine paid successfully.');
      await fetchFines();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to pay fine.');
    }

    setPayingFineID(null);
  };

  const unpaidTotal = fines
    .filter((fine) => fine.PaidStatus === 'Unpaid')
    .reduce((sum, fine) => sum + parseFloat(fine.FineAmount || 0), 0);

  return (
    <div className="member-page animate-fadeInUp">
      <style>{fineStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>My Fines</h1>
      <p style={{ marginBottom: '28px' }}>Outstanding and paid fines</p>

      {error && <div className="member-alert error">{error}</div>}
      {message && <div className="member-alert success">{message}</div>}

      {unpaidTotal > 0 && (
        <div className="member-card fine-summary">
          <p>Total Unpaid</p>
          <h2>Rs. {unpaidTotal.toFixed(2)}</h2>
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading fines...</p>
      ) : fines.length === 0 ? (
        <div className="member-card member-empty">
          <div className="member-empty-icon">
            <FiDollarSign size={28} />
          </div>
          <h3>No fines</h3>
          <p>You have no outstanding fines.</p>
        </div>
      ) : (
        <div className="table-wrapper member-table">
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
                      <span className="member-warm-badge">{fine.FineType}</span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {fine.BookTitle}
                    </td>
                    <td>Rs. {parseFloat(fine.FineAmount || 0).toFixed(2)}</td>
                    <td>
                      <span className={`member-warm-badge ${isPaid ? 'paid' : 'unpaid'}`}>
                        {fine.PaidStatus}
                      </span>
                    </td>
                    <td>
                      {isPaid ? (
                        <span className="fine-paid-label">
                          <FiCheckCircle size={15} />
                          Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePayFine(fine)}
                          className="btn-primary fine-pay-btn"
                          disabled={payingFineID === fineKey}
                        >
                          {payingFineID === fineKey ? 'Paying...' : 'Pay Fine'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const fineStyles = `
.fine-summary {
  padding: 22px;
  margin-bottom: 24px;
}

.fine-summary p {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.fine-summary h2 {
  font-size: 2rem;
}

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

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.member-alert.success {
  background: var(--color-success-bg);
  color: var(--color-success);
  border: 1px solid rgba(34,197,94,0.28);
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

.member-warm-badge.paid {
  background: var(--color-success-bg);
  color: var(--color-success);
  border-color: rgba(34,197,94,0.28);
}

.member-warm-badge.unpaid {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border-color: #FCA5A5;
}

.fine-pay-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 12px;
  font-size: 12px;
  white-space: nowrap;
}

.fine-paid-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-success);
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
}
`;

export default MyFines;
