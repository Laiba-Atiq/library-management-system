import { useState } from 'react';
import API from '../../api/axios';

const ManagePolicies = () => {
  const [msg, setMsg]     = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm]   = useState({ maxBooksAllowed: '', maxBorrowDays: '', finePerDay: '' });

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true); setMsg(null);
    try {
      await API.post('/admin/policies', {
        maxBooksAllowed: parseInt(form.maxBooksAllowed),
        maxBorrowDays:   parseInt(form.maxBorrowDays),
        finePerDay:      parseFloat(form.finePerDay),
      });
      setMsg({ type: 'success', text: 'Borrowing policy defined successfully!' });
      setForm({ maxBooksAllowed: '', maxBorrowDays: '', finePerDay: '' });
    } catch (err) { setMsg({ type: 'error', text: err.response?.data?.error || 'Failed.' }); }
    setAdding(false);
  };

  return (
    <div className="page-content animate-fadeInUp">
      <h1 style={{ marginBottom: '8px' }}>Manage Policies</h1>
      <p style={{ marginBottom: '28px' }}>Define borrowing policies for the library</p>

      {msg && <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '20px', background: msg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)', color: msg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)', fontSize: '14px' }}>{msg.type === 'success' ? '✓' : '✗'} {msg.text}</div>}

      <div className="card" style={{ maxWidth: '480px' }}>
        <h3 style={{ marginBottom: '20px' }}>Define New Policy</h3>
        <form onSubmit={handleAdd}>
          <div style={{ marginBottom: '12px' }}>
            <label style={lblStyle}>Max Books Allowed *</label>
            <input required type="number" min="1" className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.maxBooksAllowed} onChange={e => setForm({ ...form, maxBooksAllowed: e.target.value })} placeholder="e.g. 5" />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <label style={lblStyle}>Max Borrow Days *</label>
            <input required type="number" min="1" className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.maxBorrowDays} onChange={e => setForm({ ...form, maxBorrowDays: e.target.value })} placeholder="e.g. 14" />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={lblStyle}>Fine Per Day (Rs.) *</label>
            <input required type="number" min="0.01" step="0.01" className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.finePerDay} onChange={e => setForm({ ...form, finePerDay: e.target.value })} placeholder="e.g. 20.00" />
          </div>
          <button type="submit" className="btn-primary" disabled={adding}>{adding ? 'Saving...' : 'Define Policy'}</button>
        </form>
      </div>
    </div>
  );
};

const lblStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '6px' };
export default ManagePolicies;