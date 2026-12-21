import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';
import useStudents from '../hooks/useStudents';
import { validateStudent } from '../utils/validation';

const initialValues = { name: '', email: '', phone: '', course: '', status: 'Active' };
const courses = ['Computer Science', 'Data Science', 'UI/UX Design', 'Business Analytics', 'Information Technology', 'Electronics'];

export default function AddStudent() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { addStudent } = useStudents();
  const navigate = useNavigate();

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateStudent(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const student = addStudent({ ...values, name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() });
    setSubmitted(true);
    navigate(`/students/${student.id}`, { state: { created: true } });
  };

  return (
    <>
      <PageHeader eyebrow="STUDENT RECORDS" title="Add a student" description="Enter the details below to create a new student profile." />
      <div className="form-layout">
        <section className="content-card student-form-card">
          <div className="form-card-heading"><div className="form-heading-icon">♙</div><div><h2>Student information</h2><p>Fields marked with * are required.</p></div></div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <FormField label="Student name *" name="name" error={errors.name}><input id="name" name="name" value={values.name} onChange={update} placeholder="Enter full name" autoComplete="name" /></FormField>
              <FormField label="Email address *" name="email" error={errors.email}><input id="email" name="email" type="email" value={values.email} onChange={update} placeholder="student@example.com" autoComplete="email" /></FormField>
              <FormField label="Phone number *" name="phone" error={errors.phone} hint="Include country code if applicable."><input id="phone" name="phone" type="tel" value={values.phone} onChange={update} placeholder="+91 98765 43210" autoComplete="tel" /></FormField>
              <FormField label="Course *" name="course" error={errors.course}><select id="course" name="course" value={values.course} onChange={update}><option value="">Select a course</option>{courses.map((course) => <option key={course}>{course}</option>)}</select></FormField>
              <FormField label="Enrollment status" name="status"><select id="status" name="status" value={values.status} onChange={update}><option>Active</option><option>Inactive</option></select></FormField>
            </div>
            <div className="form-actions"><Link to="/students" className="button button-secondary">Cancel</Link><Button type="submit">Create student <span aria-hidden="true">→</span></Button></div>
          </form>
        </section>
        <aside className="form-aside"><div className="aside-illustration">✦</div><h3>A complete profile makes a difference.</h3><p>Keep student contact details accurate so information is easy to access whenever you need it.</p><div className="aside-check">✓ <span>Details are saved in this browser</span></div><div className="aside-check">✓ <span>You can view the profile right away</span></div></aside>
      </div>
    </>
  );
}