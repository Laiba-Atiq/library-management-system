import { useState, useEffect } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import API from '../../api/axios';

const emptyAddForm = {
  title: '',
  ISBN: '',
  author: '',
  categoryID: '',
  totalCopies: '',
};

const emptyEditForm = {
  title: '',
  author: '',
  categoryID: '',
  totalCopies: '',
};

const ThemeDropdown = ({ value, placeholder, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((option) => String(option.value) === String(value));

  return (
    <div className="admin-theme-dropdown-wrap">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`admin-theme-dropdown-trigger ${open ? 'open' : ''} ${value ? 'selected' : ''}`}
      >
        <span>{selectedOption?.label || placeholder}</span>
        <FiChevronDown size={17} />
      </button>

      {open && (
        <div className="admin-theme-dropdown-menu animate-slideDown">
          {options.map((option) => {
            const active = String(option.value) === String(value);

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`admin-theme-dropdown-option ${active ? 'active' : ''}`}
              >
                <span>{option.label}</span>
                {active && <span className="admin-theme-selected-label">Selected</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);
  const [form, setForm] = useState(emptyAddForm);
  const [showForm, setShowForm] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [updating, setUpdating] = useState(false);

  const categoryOptions = categories.map((category) => ({
    value: String(category.CategoryID),
    label: category.CategoryName,
  }));

  const fetchBooks = async () => {
    setLoading(true);

    try {
      const [bRes, cRes] = await Promise.all([
        API.get('/books'),
        API.get('/books/categories/all'),
      ]);

      setBooks(bRes.data);
      setCategories(cRes.data);
    } catch (err) {
      console.error(err);
      setMsg({ type: 'error', text: 'Failed to load books.' });
    }

    setLoading(false);
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.categoryID) {
      setMsg({ type: 'error', text: 'Please select a category.' });
      return;
    }

    setAdding(true);
    setMsg(null);

    try {
      await API.post('/admin/books', {
        title: form.title,
        ISBN: form.ISBN,
        author: form.author,
        categoryID: parseInt(form.categoryID, 10),
        totalCopies: parseInt(form.totalCopies, 10),
      });

      setMsg({ type: 'success', text: 'Book added successfully!' });
      setForm(emptyAddForm);
      setShowForm(false);
      fetchBooks();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to add book.' });
    }

    setAdding(false);
  };

  const getBookCategoryID = (book) => {
    if (book.CategoryID) return String(book.CategoryID);

    const match = categories.find((category) => category.CategoryName === book.CategoryName);
    return match ? String(match.CategoryID) : '';
  };

  const startEdit = (book) => {
    setMsg(null);
    setShowForm(false);
    setEditingBook(book);
    setEditForm({
      title: book.Title || '',
      author: book.Author || '',
      categoryID: getBookCategoryID(book),
      totalCopies: String(book.TotalCopies ?? ''),
    });
  };

  const cancelEdit = () => {
    setEditingBook(null);
    setEditForm(emptyEditForm);
  };

  const handleUpdateBook = async (e) => {
    e.preventDefault();
    if (!editingBook) return;

    if (!editForm.categoryID) {
      setMsg({ type: 'error', text: 'Please select a category.' });
      return;
    }

    const nextCopies = parseInt(editForm.totalCopies, 10);
    const currentCopies = Number(editingBook.TotalCopies);

    setUpdating(true);
    setMsg(null);

    try {
      await API.patch(`/admin/books/${editingBook.BookID}`, {
        title: editForm.title,
        author: editForm.author,
        categoryID: parseInt(editForm.categoryID, 10),
      });

      if (!Number.isNaN(nextCopies) && nextCopies !== currentCopies) {
        await API.patch(`/admin/books/${editingBook.BookID}/copies`, {
          totalCopies: nextCopies,
        });
      }

      setMsg({ type: 'success', text: 'Book updated successfully!' });
      cancelEdit();
      fetchBooks();
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Update failed.' });
    }

    setUpdating(false);
  };

  return (
    <div className="page-content animate-fadeInUp">
      <style>{dropdownStyles}</style>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ marginBottom: '4px' }}>Manage Books</h1>
          <p>Add and manage library books</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            cancelEdit();
          }}
          className="btn-primary"
        >
          {showForm ? 'Cancel' : '+ Add Book'}
        </button>
      </div>

      {msg && (
        <div style={{
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '20px',
          background: msg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
          color: msg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
          fontSize: '14px',
        }}>
          {msg.text}
        </div>
      )}

      {showForm && (
        <div className="card animate-fadeInUp" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Add New Book</h3>
          <form onSubmit={handleAdd}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={lblStyle}>Title *</label>
                <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Book title" />
              </div>

              <div>
                <label style={lblStyle}>ISBN *</label>
                <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.ISBN} onChange={(e) => setForm({ ...form, ISBN: e.target.value })} placeholder="10 or 13 digit ISBN" />
              </div>

              <div>
                <label style={lblStyle}>Author *</label>
                <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Author name" />
              </div>

              <div>
                <label style={lblStyle}>Category *</label>
                <ThemeDropdown
                  value={form.categoryID}
                  placeholder="Select category"
                  options={categoryOptions}
                  onChange={(value) => setForm({ ...form, categoryID: value })}
                />
              </div>

              <div>
                <label style={lblStyle}>Total Copies *</label>
                <input required type="number" min="1" className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.totalCopies} onChange={(e) => setForm({ ...form, totalCopies: e.target.value })} placeholder="Number of copies" />
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={adding}>
              {adding ? 'Adding...' : 'Add Book'}
            </button>
          </form>
        </div>
      )}

      {editingBook && (
        <div className="card animate-fadeInUp" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Update Book</h3>
          <form onSubmit={handleUpdateBook}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={lblStyle}>Title *</label>
                <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} placeholder="Book title" />
              </div>

              <div>
                <label style={lblStyle}>Author *</label>
                <input required className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={editForm.author} onChange={(e) => setEditForm({ ...editForm, author: e.target.value })} placeholder="Author name" />
              </div>

              <div>
                <label style={lblStyle}>Category *</label>
                <ThemeDropdown
                  value={editForm.categoryID}
                  placeholder="Select category"
                  options={categoryOptions}
                  onChange={(value) => setEditForm({ ...editForm, categoryID: value })}
                />
              </div>

              <div>
                <label style={lblStyle}>Total Copies *</label>
                <input required type="number" min="1" className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={editForm.totalCopies} onChange={(e) => setEditForm({ ...editForm, totalCopies: e.target.value })} placeholder="Number of copies" />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <button type="submit" className="btn-primary" disabled={updating}>
                {updating ? 'Updating...' : 'Save Changes'}
              </button>
              <button type="button" onClick={cancelEdit} className="btn-outline" disabled={updating}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--color-text-muted)' }}>Loading books...</p>
      ) : books.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p>No books found. Add your first book above.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Borrowable</th>
                <th>Total</th>
                <th>Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.BookID}>
                  <td style={{ fontWeight: '500', color: 'var(--color-text-primary)' }}>{book.Title}</td>
                  <td>{book.Author}</td>
                  <td><span className="badge badge-neutral">{book.CategoryName}</span></td>
                  <td>
                    <span className={`badge ${book.IsBorrowable === 1 || book.IsBorrowable === true ? 'badge-success' : 'badge-warning'}`}>
                      {book.IsBorrowable === 1 || book.IsBorrowable === true ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td>{book.TotalCopies}</td>
                  <td>
                    <span className={`badge ${book.AvailableCopies > 0 ? 'badge-success' : 'badge-danger'}`}>
                      {book.AvailableCopies}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => startEdit(book)} className="btn-outline" style={{ padding: '6px 12px', fontSize: '13px', whiteSpace: 'nowrap' }}>
                      Update
                    </button>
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

const lblStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: '600',
  color: 'var(--color-text-secondary)',
  marginBottom: '6px',
};

const dropdownStyles = `
.admin-theme-dropdown-wrap {
  position: relative;
  z-index: 20;
}

.admin-theme-dropdown-trigger {
  height: 46px;
  width: 100%;
  border: 1.5px solid transparent;
  outline: none;
  background: var(--color-bg);
  color: var(--color-text-muted);
  border-radius: 16px;
  padding: 0 16px;
  font-family: var(--font-body);
  font-size: 14px;
  transition: var(--transition-fast);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.admin-theme-dropdown-trigger.selected {
  color: var(--color-text-primary);
}

.admin-theme-dropdown-trigger.open {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.admin-theme-dropdown-trigger span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.admin-theme-dropdown-trigger svg {
  flex-shrink: 0;
  transition: var(--transition-fast);
}

.admin-theme-dropdown-trigger.open svg {
  transform: rotate(180deg);
}

.admin-theme-dropdown-menu {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  right: 0;
  min-width: 240px;
  max-height: 286px;
  overflow-y: auto;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  padding: 8px;
  z-index: 10001;
  text-align: left;
}

.admin-theme-dropdown-option {
  width: 100%;
  border: none;
  border-radius: 12px;
  padding: 11px 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: var(--transition-fast);
}

.admin-theme-dropdown-option:hover {
  background: var(--color-bg-subtle);
}

.admin-theme-dropdown-option.active {
  background: var(--color-accent);
  color: #fff;
  font-weight: 700;
}

.admin-theme-selected-label {
  font-size: 11px;
  opacity: 0.8;
}
`;

export default ManageBooks;
