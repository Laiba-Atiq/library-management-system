import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiAlertCircle, FiBookOpen } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/axios';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const resp = await API.post('/auth/login', {
        email: form.email.trim(),
        password: form.password,
      });

      const { token, user } = resp.data;

      login(token, user);

      if (user.role === 'Admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/member/dashboard', { replace: true });
      }
    } catch (err) {
      const message =
        err.response?.data?.error ||
        'Invalid email or password. Please try again.';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <style>{loginStyles}</style>

      <div className="login-orbit orbit-a" />
      <div className="login-orbit orbit-b" />
      <div className="login-glow glow-a" />
      <div className="login-glow glow-b" />

      <div className="login-card animate-fadeInUp">
        <div className="login-header">
          <div className="login-icon">
            <FiBookOpen size={28} />
          </div>

          <h2>Welcome back</h2>
          <p>Sign in to The Iconic Library</p>
        </div>

        {error && (
          <div className="login-error" role="alert">
            <FiAlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Email address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Your password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="login-submit">
            {loading ? (
              <span className="login-loading">
                <span />
                Signing in...
              </span>
            ) : (
              'Sign In ->'
            )}
          </button>
        </form>

        <div className="login-divider">
          <span />
          <p>or</p>
          <span />
        </div>

        <p className="login-link">
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>

        <p className="login-back">
          <Link to="/">← Back to library</Link>
        </p>
      </div>
    </div>
  );
};

const loginStyles = `
.login-page {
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

.login-glow {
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

.login-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.07);
  border-radius: 50%;
  pointer-events: none;
  animation: loginOrbit 24s linear infinite;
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
  animation-duration: 30s;
}

.login-card {
  width: 100%;
  max-width: 520px;
  position: relative;
  z-index: 2;
  background: rgba(255,255,255,0.84);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 34px;
  padding: 44px 54px;
  box-shadow:
    0 30px 90px rgba(0,0,0,0.12),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.login-header {
  text-align: center;
  margin-bottom: 34px;
}

.login-icon {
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

.login-header h2 {
  margin-bottom: 8px;
  font-size: 2rem;
  text-shadow: 0 16px 36px rgba(26,26,26,0.14);
}

.login-header p {
  font-size: 16px;
  color: var(--color-text-muted);
}

.login-error {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  margin-bottom: 22px;
  border-radius: 15px;
  background: var(--color-danger-bg);
  border: 1px solid #FCA5A5;
  color: var(--color-danger);
  font-size: 14px;
  font-weight: 600;
}

.login-field {
  margin-bottom: 18px;
}

.login-field label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
}

.login-field input {
  width: 100%;
  height: 58px;
  border: 1.5px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-bg);
  padding: 0 18px;
  outline: none;
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.login-field input:focus {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.login-submit {
  width: 100%;
  height: 62px;
  margin-top: 16px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #1A1A1A, #3A3530);
  color: #fff;
  font-family: var(--font-body);
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 18px 38px rgba(0,0,0,0.18);
  transition: var(--transition-fast);
}

.login-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 24px 48px rgba(0,0,0,0.2);
}

.login-submit:disabled {
  cursor: not-allowed;
  opacity: 0.75;
  transform: none;
}

.login-loading {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.login-loading span {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spinLogin 0.75s linear infinite;
}

.login-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 28px 0 24px;
}

.login-divider span {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.login-divider p {
  font-size: 13px;
  color: var(--color-text-muted);
}

.login-link,
.login-back {
  text-align: center;
  font-size: 15px;
}

.login-link a {
  color: var(--color-text-primary);
  font-weight: 700;
}

.login-back {
  margin-top: 14px;
}

.login-back a {
  color: var(--color-text-muted);
  font-size: 14px;
}

@keyframes loginOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes spinLogin {
  to { transform: rotate(360deg); }
}

@media (max-width: 560px) {
  .login-card {
    padding: 34px 24px;
    border-radius: 26px;
  }
}
`;

export default Login;
