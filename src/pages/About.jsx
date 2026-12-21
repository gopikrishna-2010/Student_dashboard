import PageHeader from '../components/common/PageHeader';

export default function About() {
  return (
    <>
      <PageHeader eyebrow="ABOUT" title="A clearer way to manage students" description="The Student Management Dashboard brings essential student information into one simple workspace." />
      <section className="content-card about-card"><div className="about-mark">S</div><div><h2>About StudentDesk</h2><p>StudentDesk is a frontend mini project built to demonstrate practical React development concepts through a student management use case. It helps an administrator review student records, search by name, register new students, and view individual student profiles.</p><p>The application uses reusable components, React Router for navigation, React Context for shared state, and browser Local Storage to retain student data between refreshes. No backend or database is required.</p><h3>Project objectives</h3><ul><li>Organize student information in a clear directory.</li><li>Display useful student and course summaries.</li><li>Validate registration form input before saving.</li><li>Practice component-based and responsive frontend development.</li></ul><div className="tech-tags"><span>React</span><span>React Router</span><span>Vite</span><span>CSS</span><span>Local Storage</span></div></div></section>
    </>
  );
}