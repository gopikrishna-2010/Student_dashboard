import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import useStudents from '../hooks/useStudents';
import { formatDate, getInitials } from '../utils/formatDate';

export default function StudentDetails() {
  const { id } = useParams();
  const { students } = useStudents();
  const navigate = useNavigate();
  const student = students.find((item) => String(item.id) === id);

  if (!student) {
    return <section className="content-card detail-not-found"><div className="empty-icon">?</div><h2>Student not found</h2><p>We couldn't find a student with ID <strong>{id}</strong>.</p><Link to="/students" className="button button-primary">Back to students</Link></section>;
  }

  return (
    <>
      <PageHeader eyebrow="STUDENT DIRECTORY" title="Student profile" description="Full information for the selected student." action={<button className="button button-secondary" onClick={() => navigate('/students')}>← Back to students</button>} />
      <section className="content-card profile-card">
        <div className="profile-cover"><span className="profile-cover-mark">STUDENT PROFILE</span></div>
        <div className="profile-main"><div className="profile-avatar">{getInitials(student.name)}</div><div className="profile-title"><h2>{student.name}</h2><p>{student.course}</p></div><span className={`status-badge ${student.status.toLowerCase()}`}>{student.status}</span></div>
        <div className="profile-details"><div className="detail-heading"><h3>Personal information</h3><span>STUDENT ID: {student.id}</span></div><div className="detail-grid"><div className="detail-item"><span>EMAIL ADDRESS</span><strong>{student.email}</strong></div><div className="detail-item"><span>PHONE NUMBER</span><strong>{student.phone || 'Not provided'}</strong></div><div className="detail-item"><span>ENROLLED COURSE</span><strong>{student.course}</strong></div><div className="detail-item"><span>ENROLLMENT STATUS</span><strong>{student.status}</strong></div><div className="detail-item"><span>DATE ADDED</span><strong>{formatDate(student.createdAt)}</strong></div></div></div>
      </section>
    </>
  );
}