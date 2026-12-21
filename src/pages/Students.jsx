import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';
import useStudents from '../hooks/useStudents';
import { formatDate, getInitials } from '../utils/formatDate';

export default function Students() {
  const { students } = useStudents();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const filtered = useMemo(() => students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = status === 'All' || student.status === status;
    return matchesName && matchesStatus;
  }), [students, search, status]);

  return (
    <>
      <PageHeader eyebrow="DIRECTORY" title="Students" description="View, search, and manage your student records." action={<Link to="/add-student" className="button button-primary">＋ Add student</Link>} />
      <section className="content-card directory-card">
        <div className="directory-toolbar"><div><h2>All students <span className="count-chip">{filtered.length}</span></h2><p>Student information and enrollment status</p></div><div className="filters"><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name..." aria-label="Search students by name" /></label><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Active</option><option>Inactive</option></select></div></div>
        {filtered.length ? <div className="table-wrap"><table className="student-table"><thead><tr><th>STUDENT</th><th>EMAIL ADDRESS</th><th>COURSE</th><th>STATUS</th><th>JOINED</th><th /></tr></thead><tbody>{filtered.map((student, index) => <tr key={student.id}><td><div className="table-person"><span className={`student-avatar avatar-${index % 4}`}>{getInitials(student.name)}</span><strong>{student.name}</strong></div></td><td className="muted-cell">{student.email}</td><td><span className="course-pill">{student.course}</span></td><td><span className={`status-badge ${student.status.toLowerCase()}`}>{student.status}</span></td><td className="muted-cell">{formatDate(student.createdAt)}</td><td><Link className="view-link" to={`/students/${student.id}`} aria-label={`View ${student.name}`}>View ↗</Link></td></tr>)}</tbody></table></div> : <EmptyState title="No matching students" description="Try another name or status filter, or add a new student." />}
      </section>
      <p className="results-note">Showing {filtered.length} of {students.length} student{students.length === 1 ? '' : 's'}</p>
    </>
  );
}