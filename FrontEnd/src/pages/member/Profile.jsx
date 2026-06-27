import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm]       = useState({ firstName: '', middleName: '', lastName: '', phone: '', email: '', password: '', confirm: '' });
  const [msg, setMsg]         = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    API.get('/member/profile').then(res => {
      const p = res.data;
      setProfile(p);
      setForm({ firstName: p.FirstName || '', middleName: p.MiddleName || '', lastName: p.LastName || '', phone: p.Phone || '', email: p.Email || '', password: '', confirm: '' });
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password && form.password !== form.confirm) {
      setMsg({ type: 'error', text: 'Passwords do not match.' }); return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const payload = { firstName: form.firstName, middleName: form.middleName || null, lastName: form.lastName, phone: form.phone, email: form.email };
      if (form.password) payload.password = form.password;
      await API.patch('/member/profile', payload);
      setMsg({ type: 'success', text: 'Profile updated successfully!' });
      setForm(f => ({ ...f, password: '', confirm: '' }));
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Update failed.' });
    }
    setSaving(false);
  };

  if (loading) return <div className="page-content" style={{ color: 'var(--color-text-muted)' }}>Loading profile...</div>;

  return (
    <div className="page-content animate-fadeInUp">
      <h1 style={{ marginBottom: '8px' }}>My Profile</h1>
      <p style={{ marginBottom: '32px' }}>Manage your account details</p>

      <div style={{ maxWidth: '560px' }}>
        <div className="card">
          {/* Avatar */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{
              width: '72px', height: '72px', background: 'var(--color-accent)',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#fff', fontSize: '24px',
              fontWeight: '700', margin: '0 auto 12px',
            }}>
              {profile?.FirstName?.[0]}{profile?.LastName?.[0]}
            </div>
            <div style={{ fontWeight: '600' }}>{profile?.FullName}</div>
            <span className="badge badge-info" style={{ marginTop: '6px' }}>{profile?.UserType}</span>
          </div>

          {msg && (
            <div style={{
              padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '20px',
              background: msg.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
              color: msg.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
              fontSize: '14px',
            }}>
              {msg.type === 'success' ? '✓' : '✗'} {msg.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={labelStyle}>First Name</label>
                <input className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
              </div>
              <div>
                <label style={labelStyle}>Last Name</label>
                <input className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
              </div>
            </div>
            <Field label="Middle Name (optional)" value={form.middleName} onChange={v => setForm({ ...form, middleName: v })} />
            <Field label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} />
            <Field label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} />
            <div style={{ borderTop: '1px solid var(--color-border)', margin: '20px 0', paddingTop: '20px' }}>
              <p style={{ fontSize: '13px', fontWeight: '600', marginBottom: '12px', color: 'var(--color-text-secondary)' }}>Change Password (leave blank to keep current)</p>
              <Field label="New Password" type="password" value={form.password} onChange={v => setForm({ ...form, password: v })} placeholder="New password" />
              <Field label="Confirm Password" type="password" value={form.confirm} onChange={v => setForm({ ...form, confirm: v })} placeholder="Confirm new password" />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '6px' };

const Field = ({ label, value, onChange, type = 'text', placeholder }) => (
  <div style={{ marginBottom: '12px' }}>
    <label style={labelStyle}>{label}</label>
    <input type={type} className="input-field" style={{ borderRadius: 'var(--radius-md)' }} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder || label} />
  </div>
);

export default Profile;