import { useState, useEffect } from 'react';
import API from '../../api/axios';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [msg, setMsg]               = useState(null);
  const [form, setForm]             = useState({ categoryName: '', isBorrowable: true });
  const [showForm, setShowForm]     = useState(false);
  const [adding, setAdding]         = useState(false);

  const fetchCategories = async () => {
    try { const res = await API.get('/books/categories/all'); setCategories(res.data); }
    catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true); setMsg(null);
    try {
      await API.post('/admin/categories', { categoryName: form.categoryName, isBorrowable: form.isBorrowable });
      setMsg({ type: 'success', text: 'Category added!' });
      setForm({ categoryName: '', isBorrowable: true });
      setShowForm(false);
      fetchCategories();
    } catch (err) { setMsg({ type: 'error', text: err.response?.data?.error || 'Failed.' }); }
    setAdding(false);
  };

  return (
    <div className="page-content animate-fadeInUp">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div><h1 style={{ marginBottom: '4px' }}>Manage Categories</h1><p>Add and manage book categories</p></div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">{showForm ? 'Cancel' : '+ Add Category'}</button>
      </div>

      {msg && <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '20px', background: msg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)', color: msg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)', fontSize: '14px' }}>{msg.type === 'success' ? '✓' : '✗'} {msg.text}</div>}

      {showForm && (
        <div className="card animate-fadeInUp" style={{ marginBottom: '24px', maxWidth: '440px' }}>
          <h3 style={{ marginBottom: '16px' }}>Add New Category</h3>
          <form onSubmit={handleAdd}>
            <div style={{ marginBottom: '12px' }}>
              <label style={lblStyle}>Category Name *</label>
              <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.categoryName} onChange={e => setForm({ ...form, categoryName: e.target.value })} placeholder="e.g. Biography" />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>
                <input type="checkbox" checked={form.isBorrowable} onChange={e => setForm({ ...form, isBorrowable: e.target.checked })} />
                Borrowable (members can borrow books in this category)
              </label>
            </div>
            <button type="submit" className="btn-primary" disabled={adding}>{adding ? 'Adding...' : 'Add Category'}</button>
          </form>
        </div>
      )}

      {loading ? <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p> : (
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Category</th><th>Borrowable</th><th>Total Books</th></tr></thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.CategoryID}>
                  <td style={{ fontWeight: '500', color: 'var(--color-text-primary)' }}>{c.CategoryName}</td>
                  <td><span className={`badge ${c.IsBorrowable === 'Yes' ? 'badge-success' : 'badge-warning'}`}>{c.IsBorrowable}</span></td>
                  <td>{c.TotalBooks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const lblStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '6px' };
export default ManageCategories;