import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import API from '../../api/axios';

const ThemeDropdown = ({ value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((option) => String(option.value) === String(value));

  return (
    <div className="admin-theme-dropdown-wrap">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`admin-theme-dropdown-trigger ${open ? 'open' : ''} selected`}
      >
        <span>{selectedOption?.label}</span>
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

const ManageUsers = () => {
  const [msg, setMsg] = useState(null);
  const [adding, setAdding] = useState(false);
  const [statusForm, setStatusForm] = useState({ userID: '', status: 'Suspended' });
  const [statusMsg, setStatusMsg] = useState(null);
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    userTypeID: '2',
  });

  const roleOptions = [
    { value: '2', label: 'Member' },
    { value: '1', label: 'Admin' },
  ];

  const statusOptions = [
    { value: 'Suspended', label: 'Suspend' },
    { value: 'Active', label: 'Activate' },
  ];

  const handleAddUser = async (e) => {
    e.preventDefault();
    setAdding(true);
    setMsg(null);

    try {
      await API.post('/admin/users', { ...form, userTypeID: parseInt(form.userTypeID, 10) });
      setMsg({ type: 'success', text: 'User added successfully!' });
      setForm({
        firstName: '',
        middleName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        userTypeID: '2',
      });
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Failed to add user.' });
    }

    setAdding(false);
  };

  const handleStatusChange = async (e) => {
    e.preventDefault();
    setStatusMsg(null);

    try {
      await API.patch(`/admin/users/${statusForm.userID}/status`, { status: statusForm.status });
      setStatusMsg({
        type: 'success',
        text: `User ${statusForm.status === 'Suspended' ? 'suspended' : 'activated'} successfully!`,
      });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.response?.data?.error || 'Failed.' });
    }
  };

  return (
    <div className="page-content animate-fadeInUp">
      <style>{dropdownStyles}</style>

      <h1 style={{ marginBottom: '8px' }}>Manage Users</h1>
      <p style={{ marginBottom: '32px' }}>Add users and manage account status</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Add New User</h3>

          {msg && (
            <div style={{
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '16px',
              background: msg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
              color: msg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
              fontSize: '14px',
            }}>
              {msg.text}
            </div>
          )}

          <form onSubmit={handleAddUser}>
            {[
              { key: 'firstName', label: 'First Name *', required: true },
              { key: 'middleName', label: 'Middle Name' },
              { key: 'lastName', label: 'Last Name *', required: true },
              { key: 'email', label: 'Email *', type: 'email', required: true },
              { key: 'phone', label: 'Phone *', required: true },
              { key: 'password', label: 'Password *', type: 'password', required: true },
            ].map((field) => (
              <div key={field.key} style={{ marginBottom: '12px' }}>
                <label style={lblStyle}>{field.label}</label>
                <input
                  type={field.type || 'text'}
                  required={field.required}
                  className="input-field"
                  style={{ borderRadius: 'var(--radius-md)' }}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                />
              </div>
            ))}

            <div style={{ marginBottom: '20px' }}>
              <label style={lblStyle}>Role</label>
              <ThemeDropdown
                value={form.userTypeID}
                options={roleOptions}
                onChange={(value) => setForm({ ...form, userTypeID: value })}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={adding}>
              {adding ? 'Adding...' : 'Add User'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Change User Status</h3>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            Suspend or reactivate a user account by entering their User ID.
          </p>

          {statusMsg && (
            <div style={{
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '16px',
              background: statusMsg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
              color: statusMsg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
              fontSize: '14px',
            }}>
              {statusMsg.text}
            </div>
          )}

          <form onSubmit={handleStatusChange}>
            <div style={{ marginBottom: '12px' }}>
              <label style={lblStyle}>User ID *</label>
              <input
                required
                type="number"
                min="1"
                className="input-field"
                style={{ borderRadius: 'var(--radius-md)' }}
                value={statusForm.userID}
                onChange={(e) => setStatusForm({ ...statusForm, userID: e.target.value })}
                placeholder="Enter user ID"
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={lblStyle}>New Status</label>
              <ThemeDropdown
                value={statusForm.status}
                options={statusOptions}
                onChange={(value) => setStatusForm({ ...statusForm, status: value })}
              />
            </div>

            <button type="submit" className={statusForm.status === 'Suspended' ? 'btn-danger' : 'btn-primary'}>
              {statusForm.status === 'Suspended' ? 'Suspend User' : 'Activate User'}
            </button>
          </form>
        </div>
      </div>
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
  min-width: 220px;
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

export default ManageUsers;
