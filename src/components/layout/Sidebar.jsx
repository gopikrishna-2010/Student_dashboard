import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/students', icon: '♙', label: 'Students' },
  { to: '/add-student', icon: '＋', label: 'Add student' },
  { to: '/about', icon: 'ⓘ', label: 'About' },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <NavLink to="/" className="brand" onClick={onClose}>
          <span className="brand-mark">S</span>
          <span>student<span className="brand-light">desk</span></span>
        </NavLink>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
              <span className="nav-icon" aria-hidden="true">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-spark">✦</span>
            <strong>Need a hand?</strong>
            <p>Keep your student records organized in one place.</p>
            <NavLink to="/about" onClick={onClose}>Learn more <span aria-hidden="true">→</span></NavLink>
          </div>
          <div className="sidebar-user">
            <div className="user-avatar">GK</div>
            <div><strong>Admin User</strong><span>Administrator</span></div>
            <span className="user-dots" aria-hidden="true">•••</span>
          </div>
        </div>
      </aside>
    </>
  );
}