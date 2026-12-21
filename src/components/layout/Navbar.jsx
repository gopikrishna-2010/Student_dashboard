import { Link, useLocation } from 'react-router-dom';

const titles = {
  '/dashboard': 'Overview',
  '/students': 'Student directory',
  '/add-student': 'Add a student',
  '/about': 'About this project',
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const title = location.pathname.startsWith('/students/') ? 'Student profile' : (titles[location.pathname] || 'Workspace');
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-button" onClick={onMenuClick} aria-label="Open navigation">☰</button>
        <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{title}</strong></div>
      </div>
      <div className="topbar-right">
        <span className="today-label">STUDENT MANAGEMENT</span>
        <Link to="/add-student" className="topbar-add" aria-label="Add student">＋</Link>
        <div className="top-avatar">GK</div>
      </div>
    </header>
  );
}