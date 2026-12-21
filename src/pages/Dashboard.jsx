import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/common/StatCard';
import EmptyState from '../components/common/EmptyState';
import useStudents from '../hooks/useStudents';
import { formatDate, getInitials } from '../utils/formatDate';

export default function Dashboard() {
  const { students } = useStudents();
  const activeCount = students.filter((student) => student.status === 'Active').length;
  const courseCount = new Set(students.map((student) => student.course)).size;
  const recent = [...students].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

  return (
    <>
      <PageHeader eyebrow="OVERVIEW" title="Good to see you, Admin 👋" description="Here’s what’s happening with your students today." action={<Link to="/add-student" className="button button-primary">＋ Add student</Link>} />
      <section className="stats-grid">
        <StatCard label="Total students" value={students.length} helper="Registered student records" icon="♙" tone="blue" />
        <StatCard label="Active students" value={activeCount} helper={`${students.length ? Math.round(activeCount / students.length * 100) : 0}% of all students`} icon="✓" tone="green" />
        <StatCard label="Total courses" value={courseCount} helper="Unique courses represented" icon="▤" tone="orange" />
      </section>
      <section className="content-card recent-card">
        <div className="section-heading"><div><h2>Recently added students</h2><p>Your latest student registrations</p></div><Link to="/students" className="text-link">View all students <span>→</span></Link></div>
        {recent.length ? <div className="recent-list">{recent.map((student, index) => <Link to={`/students/${student.id}`} className="recent-row" key={student.id}><div className={`student-avatar avatar-${index % 4}`}>{getInitials(student.name)}</div><div className="recent-name"><strong>{student.name}</strong><span>{student.email}</span></div><span className="course-pill">{student.course}</span><span className={`status-badge ${student.status.toLowerCase()}`}>{student.status}</span><time>{formatDate(student.createdAt)}</time><span className="row-arrow">↗</span></Link>)}</div> : <EmptyState title="No students yet" description="Add your first student to see them here." />}
      </section>
      <section className="tip-banner"><div className="tip-icon">✦</div><div><strong>Keep your records up to date</strong><p>Add student contact information and course details to make profiles useful.</p></div><Link to="/students" className="text-link">Manage students →</Link></section>
    </>
  );
}