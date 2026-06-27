import { useState, useEffect } from 'react';
import { FiBookOpen } from 'react-icons/fi';
import API from '../../api/axios';

const BorrowedBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchBooks = async () => {
    setLoading(true);

    try {
      const res = await API.get('/member/borrowed');
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleReturn = async (bookID) => {
    setActionLoading(bookID);
    setMsg(null);

    try {
      await API.post('/member/return', { bookID });
      setMsg({ type: 'success', text: 'Book returned successfully!' });
      fetchBooks();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Return failed.' });
    }

    setActionLoading(null);
  };

  const handleLost = async (bookID) => {
    if (!window.confirm('Are you sure you want to report this book as lost? A fine will be applied.')) {
      return;
    }

    setActionLoading(bookID);
    setMsg(null);

    try {
      await API.post('/member/report-lost', { bookID });
      setMsg({ type: 'success', text: 'Book reported as lost. A fine has been applied.' });
      fetchBooks();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Report failed.' });
    }

    setActionLoading(null);
  };

  return (
    <div className="member-page animate-fadeInUp">
      <style>{borrowedStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>Borrowed Books</h1>
      <p style={{ marginBottom: '28px' }}>Books you currently have checked out</p>

      {msg && (
        <div className={`member-alert ${msg.type}`}>
          {msg.text}
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading borrowed books...</p>
      ) : books.length === 0 ? (
        <div className="member-card borrowed-empty">
          <div className="borrowed-empty-icon">
            <FiBookOpen size={28} />
          </div>
          <h3>No books borrowed</h3>
          <p>Browse the library to find your next read.</p>
        </div>
      ) : (
        <div className="table-wrapper borrowed-table">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {books.map((book) => {
                const overdue = new Date(book.DueDate) < new Date(new Date().toDateString());

                return (
                  <tr key={book.TransactionID}>
                    <td style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {book.Title}
                    </td>
                    <td>{book.Author}</td>
                    <td>{new Date(book.IssueDate).toLocaleDateString()}</td>
                    <td>{new Date(book.DueDate).toLocaleDateString()}</td>
                    <td>
                      <span className="member-warm-badge">
                        {overdue ? 'Overdue' : 'On Time'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleReturn(book.BookID)}
                          disabled={actionLoading === book.BookID}
                          className="btn-outline"
                          style={{ padding: '6px 14px', fontSize: '13px' }}
                        >
                          {actionLoading === book.BookID ? '...' : 'Return'}
                        </button>

                        <button
                          onClick={() => handleLost(book.BookID)}
                          disabled={actionLoading === book.BookID}
                          className="btn-danger"
                          style={{ padding: '6px 14px', fontSize: '13px' }}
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
      )}
    </div>
  );
};

const borrowedStyles = `
.borrowed-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.borrowed-empty-icon {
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

.borrowed-empty h3 {
  margin-bottom: 8px;
}

.borrowed-empty p {
  color: var(--color-text-secondary);
}

.borrowed-table {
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

export default BorrowedBooks;
