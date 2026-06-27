import { useState, useEffect } from 'react';
import API from '../../api/axios';

const OverdueUsers = () => {
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/users/overdue').then(res => { setUsers(res.data); setLoading(false); });
  }, []);

  return (
    <div className="page-content animate-fadeInUp">
      <h1 style={{ marginBottom: '8px' }}>Overdue Users</h1>
      <p style={{ marginBottom: '28px' }}>Members with books past their due date</p>

      {loading ? <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
        : users.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
            <h3>No overdue books!</h3>
            <p>All books have been returned on time.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Overdue Book</th><th>Due Date</th><th>Days Overdue</th></tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '500', color: 'var(--color-text-primary)' }}>{u.FullName}</td>
                    <td>{u.Email}</td>
                    <td>{u.Phone}</td>
                    <td>{u.OverdueBook}</td>
                    <td>{new Date(u.DueDate).toLocaleDateString()}</td>
                    <td><span className="badge badge-danger">{u.DaysOverdue} days</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
};

export default OverdueUsers;