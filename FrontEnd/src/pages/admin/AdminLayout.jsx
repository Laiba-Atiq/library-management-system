import { Outlet } from 'react-router-dom';
import AdminNavbar from '../../components/AdminNavbar';

const AdminLayout = () => {
  return (
    <div className="admin-shell">
      <style>{adminShellStyles}</style>

      <div className="admin-bg" aria-hidden="true">
        <div className="admin-orbit admin-orbit-large">
          <span className="admin-planet admin-planet-a" />
          <span className="admin-planet admin-planet-b" />
        </div>
        <div className="admin-orbit admin-orbit-medium">
          <span className="admin-planet admin-planet-c" />
        </div>
        <div className="admin-orbit admin-orbit-small">
          <span className="admin-planet admin-planet-d" />
        </div>
      </div>

      <AdminNavbar />

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

const adminShellStyles = `
.admin-shell {
  min-height: 100vh;
  position: relative;
  background:
    radial-gradient(circle at 10% 8%, rgba(255,255,255,0.92), transparent 26%),
    radial-gradient(circle at 88% 16%, rgba(184,168,137,0.24), transparent 30%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  overflow-x: hidden;
}

.admin-library-button.active {
  transform: translateY(-1px);
  box-shadow: 0 18px 42px rgba(0,0,0,0.2);
}

.admin-main {
  position: relative;
  z-index: 2;
  padding-top: var(--navbar-height);
}

.admin-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.admin-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.075);
  border-radius: 50%;
  box-shadow: inset 0 0 44px rgba(255,255,255,0.28);
  animation: adminOrbit linear infinite;
}

.admin-orbit-large {
  width: 560px;
  height: 560px;
  right: -150px;
  top: 82px;
  animation-duration: 36s;
}

.admin-orbit-medium {
  width: 410px;
  height: 410px;
  left: -140px;
  top: 210px;
  animation-duration: 29s;
  animation-direction: reverse;
}

.admin-orbit-small {
  width: 290px;
  height: 290px;
  right: 24%;
  bottom: -105px;
  animation-duration: 23s;
}

.admin-planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow: 0 18px 42px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8);
}

.admin-planet-a {
  width: 30px;
  height: 30px;
  right: 62px;
  top: 154px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.52;
}

.admin-planet-b {
  width: 14px;
  height: 14px;
  left: 90px;
  bottom: 92px;
  background: linear-gradient(135deg, #1A1A1A, #776A58);
  opacity: 0.32;
}

.admin-planet-c {
  width: 22px;
  height: 22px;
  left: 58px;
  top: 88px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.38;
}

.admin-planet-d {
  width: 18px;
  height: 18px;
  right: 38px;
  bottom: 44px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.52;
}

@keyframes adminOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.admin-page,
.admin-shell .page-content {
  max-width: 1240px;
  margin: 0 auto;
  padding: 42px 28px 70px;
}

.admin-card,
.admin-shell .card {
  background: rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 22px;
  box-shadow:
    0 18px 48px rgba(0,0,0,0.08),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(16px);
}

.admin-shell .card:hover {
  box-shadow:
    0 24px 62px rgba(0,0,0,0.11),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.admin-shell .table-wrapper {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.admin-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-height);
  z-index: 1000;
  background: rgba(250,250,248,0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232,230,224,0.88);
}

.admin-nav-inner {
  max-width: 1320px;
  height: 100%;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 12px;
  white-space: nowrap;
}

.admin-brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.admin-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.admin-nav-links {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.admin-nav-pill,
.admin-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: var(--transition-fast);
  white-space: nowrap;
}

.admin-nav-pill:hover,
.admin-nav-pill.active,
.admin-dropdown-trigger:hover,
.admin-dropdown-trigger.active,
.admin-dropdown-trigger.open {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  border-color: var(--color-border);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.admin-dropdown-wrap,
.admin-user-wrap,
.admin-library-wrap {
  position: relative;
}

.admin-dropdown-menu,
.admin-user-dropdown,
.admin-library-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 100;
}

.admin-dropdown-menu {
  left: 0;
  min-width: 230px;
  padding: 7px;
}

.admin-dropdown-link,
.admin-menu-link,
.admin-menu-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.admin-dropdown-link:hover,
.admin-menu-link:hover,
.admin-menu-button:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.admin-library-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 16px;
  border: none;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 14px 32px rgba(0,0,0,0.15);
}

.admin-library-dropdown {
  right: 0;
  width: 320px;
  padding: 20px;
}

.admin-library-dropdown h4 {
  margin-bottom: 4px;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.admin-library-dropdown p {
  margin-bottom: 16px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.admin-library-tabs {
  display: flex;
  gap: 4px;
  background: var(--color-bg-subtle);
  border-radius: var(--radius-pill);
  padding: 4px;
  margin-bottom: 16px;
}

.admin-library-tabs button {
  flex: 1;
  border: none;
  border-radius: var(--radius-pill);
  padding: 7px 0;
  background: transparent;
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  text-transform: capitalize;
}

.admin-library-tabs button.active {
  background: #fff;
  color: var(--color-text-primary);
  box-shadow: var(--shadow-sm);
}

.admin-library-result {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 700;
}

.admin-library-result.success {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.admin-library-result.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

.admin-user-button {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.admin-user-button:hover,
.admin-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.admin-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.admin-user-dropdown {
  right: 0;
  width: 230px;
  overflow: hidden;
}

.admin-user-head {
  padding: 15px 16px;
  border-bottom: 1px solid var(--color-border);
}

.admin-user-head small {
  display: block;
  color: var(--color-text-muted);
  font-size: 12px;
}

.admin-user-head strong {
  display: block;
  margin-top: 2px;
  font-size: 14px;
  color: var(--color-text-primary);
}

.admin-user-body {
  padding: 7px;
}

.admin-menu-button.danger {
  color: var(--color-danger);
}

.admin-menu-button.danger:hover {
  background: var(--color-danger-bg);
}

.admin-dropdown-line {
  height: 1px;
  background: var(--color-border);
  margin: 6px 0;
}

@media (max-width: 1120px) {
  .admin-brand span {
    display: none;
  }

  .admin-nav-links {
    overflow-x: auto;
    padding-bottom: 4px;
  }
}

@media (max-width: 760px) {
  .admin-nav {
    height: 112px;
  }

  .admin-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .admin-nav-links {
    order: 3;
    width: 100%;
  }

  .admin-main {
    padding-top: 112px;
  }

  .admin-page,
  .admin-shell .page-content {
    padding: 28px 18px 56px;
  }
}
`;

export default AdminLayout;
