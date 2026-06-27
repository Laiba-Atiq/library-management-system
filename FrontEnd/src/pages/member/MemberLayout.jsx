import { Outlet } from 'react-router-dom';
import MemberNavbar from '../../components/MemberNavbar';

const MemberLayout = () => {
  return (
    <div className="member-shell">
      <style>{memberShellStyles}</style>

      <div className="member-bg" aria-hidden="true">
        <div className="member-orbit orbit-large">
          <span className="member-planet planet-a" />
          <span className="member-planet planet-b" />
        </div>
        <div className="member-orbit orbit-medium">
          <span className="member-planet planet-c" />
        </div>
        <div className="member-orbit orbit-small">
          <span className="member-planet planet-d" />
        </div>
      </div>

      <MemberNavbar />

      <main className="member-main">
        <Outlet />
      </main>
    </div>
  );
};

const memberShellStyles = `
.member-shell {
  min-height: 100vh;
  position: relative;
  background:
    radial-gradient(circle at 12% 8%, rgba(255,255,255,0.9), transparent 26%),
    radial-gradient(circle at 85% 18%, rgba(184,168,137,0.22), transparent 28%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  overflow-x: hidden;
}

.member-main {
  position: relative;
  z-index: 2;
  padding-top: var(--navbar-height);
}

.member-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.member-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.075);
  border-radius: 50%;
  box-shadow: inset 0 0 42px rgba(255,255,255,0.26);
  animation: memberOrbit linear infinite;
}

.orbit-large {
  width: 520px;
  height: 520px;
  right: -120px;
  top: 90px;
  animation-duration: 34s;
}

.orbit-medium {
  width: 390px;
  height: 390px;
  left: -120px;
  top: 180px;
  animation-duration: 28s;
  animation-direction: reverse;
}

.orbit-small {
  width: 260px;
  height: 260px;
  right: 22%;
  bottom: -90px;
  animation-duration: 22s;
}

.member-planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow: 0 18px 42px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8);
}

.planet-a {
  width: 28px;
  height: 28px;
  right: 58px;
  top: 148px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.52;
}

.planet-b {
  width: 14px;
  height: 14px;
  left: 82px;
  bottom: 86px;
  background: linear-gradient(135deg, #1A1A1A, #776A58);
  opacity: 0.3;
}

.planet-c {
  width: 22px;
  height: 22px;
  left: 54px;
  top: 84px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.36;
}

.planet-d {
  width: 18px;
  height: 18px;
  right: 34px;
  bottom: 42px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.5;
}

@keyframes memberOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.member-page {
  max-width: 1240px;
  margin: 0 auto;
  padding: 42px 28px 70px;
}

.member-card {
  background: rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 22px;
  box-shadow:
    0 18px 48px rgba(0,0,0,0.08),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(16px);
}

.member-nav {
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

.member-nav-inner {
  max-width: 1240px;
  height: 100%;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.member-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 14px;
  white-space: nowrap;
}

.member-brand-icon {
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

.member-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.member-nav-links {
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 6px;
}

.member-nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
  border: 1.5px solid transparent;
  transition: var(--transition-fast);
}

.member-nav-pill:hover,
.member-nav-pill.active {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  border-color: var(--color-border);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.member-user-wrap {
  position: relative;
}

.member-user-button {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 13px 7px 7px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  cursor: pointer;
  font-family: var(--font-body);
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.member-user-button:hover,
.member-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.member-avatar {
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

.member-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 230px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 100;
}

.member-dropdown-head {
  padding: 15px 16px;
  border-bottom: 1px solid var(--color-border);
}

.member-dropdown-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.member-dropdown-head span {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.member-dropdown-body {
  padding: 7px;
}

.member-menu-link,
.member-menu-button {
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

.member-menu-link:hover,
.member-menu-button:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.member-menu-button.danger {
  color: var(--color-danger);
}

.member-menu-button.danger:hover {
  background: var(--color-danger-bg);
}

.member-dropdown-line {
  height: 1px;
  background: var(--color-border);
  margin: 6px 0;
}

@media (max-width: 980px) {
  .member-nav-inner {
    gap: 10px;
  }

  .member-brand span {
    display: none;
  }

  .member-nav-links {
    overflow-x: auto;
    justify-content: flex-start;
    padding-bottom: 4px;
  }

  .member-nav-pill {
    white-space: nowrap;
  }
}

@media (max-width: 720px) {
  .member-nav {
    height: 106px;
  }

  .member-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .member-nav-links {
    order: 3;
    width: 100%;
  }

  .member-main {
    padding-top: 106px;
  }

  .member-page {
    padding: 28px 18px 56px;
  }
}
`;

export default MemberLayout;
