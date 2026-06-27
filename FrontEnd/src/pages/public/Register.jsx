import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiAlertCircle, FiBookOpen, FiCheckCircle } from 'react-icons/fi';
import API from '../../api/axios';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const { confirm, ...payload } = form;
      await API.post('/auth/register', payload);

      setSuccess('Account created. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1600);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="register-page">
      <style>{registerStyles}</style>

      <div className="register-orbit orbit-a" />
      <div className="register-orbit orbit-b" />
      <div className="register-glow glow-a" />
      <div className="register-glow glow-b" />

      <div className="register-card animate-fadeInUp">
        <div className="register-header">
          <div className="register-icon">
            <FiBookOpen size={28} />
          </div>

          <h2>Create account</h2>
          <p>Join The Iconic Library today</p>
        </div>

        {success && (
          <div className="register-alert success">
            <FiCheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        {error && (
          <div className="register-alert error">
            <FiAlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="register-grid">
            <div className="register-field">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                required
              />
            </div>

            <div className="register-field">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label>Middle Name <span>(optional)</span></label>
            <input
              type="text"
              name="middleName"
              value={form.middleName}
              onChange={handleChange}
              placeholder="Middle name"
            />
          </div>

          <div className="register-field">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="register-field">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+92 300 0000000"
              required
            />
          </div>

          <div className="register-field">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Min 8 chars, uppercase, lowercase, number"
              required
            />
            <small>Must include uppercase, lowercase, and a number.</small>
          </div>

          <div className="register-field">
            <label>Confirm Password *</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              placeholder="Repeat your password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="register-submit">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="register-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <p className="register-back">
          <Link to="/">← Back to library</Link>
        </p>
      </div>
    </div>
  );
};

const registerStyles = `
.register-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 22% 16%, rgba(255,255,255,0.9), transparent 28%),
    radial-gradient(circle at 78% 24%, rgba(184,168,137,0.24), transparent 32%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 42px 24px;
}

.register-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(8px);
  pointer-events: none;
}

.glow-a {
  width: 340px;
  height: 340px;
  top: -110px;
  right: -90px;
  background: radial-gradient(circle, rgba(26,26,26,0.08), transparent 68%);
}

.glow-b {
  width: 280px;
  height: 280px;
  bottom: -80px;
  left: -70px;
  background: radial-gradient(circle, rgba(184,168,137,0.18), transparent 68%);
}

.register-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.07);
  border-radius: 50%;
  pointer-events: none;
  animation: registerOrbit 26s linear infinite;
}

.orbit-a {
  width: 420px;
  height: 420px;
  right: -140px;
  top: -150px;
}

.orbit-b {
  width: 320px;
  height: 320px;
  left: -120px;
  bottom: -120px;
  animation-direction: reverse;
  animation-duration: 32s;
}

.register-card {
  width: 100%;
  max-width: 520px;
  position: relative;
  z-index: 2;
  background: rgba(255,255,255,0.84);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 34px;
  padding: 42px 46px;
  box-shadow:
    0 30px 90px rgba(0,0,0,0.12),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.register-header {
  text-align: center;
  margin-bottom: 30px;
}

.register-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 42px rgba(0,0,0,0.18);
}

.register-header h2 {
  margin-bottom: 8px;
  font-size: 2rem;
  text-shadow: 0 16px 36px rgba(26,26,26,0.14);
}

.register-header p {
  font-size: 16px;
  color: var(--color-text-muted);
}

.register-alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  margin-bottom: 20px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: 700;
}

.register-alert.success {
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.register-alert.error {
  background: var(--color-danger-bg);
  border: 1px solid #FCA5A5;
  color: var(--color-danger);
}

.register-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.register-field {
  margin-bottom: 14px;
}

.register-field label {
  display: block;
  margin-bottom: 7px;
  font-size: 13px;
  font-weight: 800;
  color: var(--color-text-secondary);
}

.register-field label span {
  color: var(--color-text-muted);
  font-weight: 500;
}

.register-field input {
  width: 100%;
  height: 52px;
  border: 1.5px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-bg);
  padding: 0 16px;
  outline: none;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.register-field input:focus {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.register-field small {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--color-text-muted);
}

.register-submit {
  width: 100%;
  height: 58px;
  margin-top: 8px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #1A1A1A, #3A3530);
  color: #fff;
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 18px 38px rgba(0,0,0,0.18);
  transition: var(--transition-fast);
}

.register-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 24px 48px rgba(0,0,0,0.2);
}

.register-submit:disabled {
  cursor: not-allowed;
  opacity: 0.75;
  transform: none;
}

.register-link,
.register-back {
  text-align: center;
  font-size: 15px;
}

.register-link {
  margin-top: 22px;
}

.register-link a {
  color: var(--color-text-primary);
  font-weight: 800;
}

.register-back {
  margin-top: 12px;
}

.register-back a {
  color: var(--color-text-muted);
  font-size: 14px;
}

@keyframes registerOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (max-width: 560px) {
  .register-card {
    padding: 34px 24px;
    border-radius: 26px;
  }

  .register-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
`;

export default Register;
