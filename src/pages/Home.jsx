import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="landing">
      <nav className="landing-nav">
        <Link to="/" className="brand"><span className="brand-mark">S</span><span>student<span className="brand-light">desk</span></span></Link>
        <div><Link to="/about" className="landing-about">About</Link><Link to="/dashboard" className="button button-primary">Open dashboard <span aria-hidden="true">↗</span></Link></div>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-pill"><span className="pulse-dot" /> SIMPLE STUDENT MANAGEMENT</span>
          <h1>All your students.<br /><span>One clear view.</span></h1>
          <p className="hero-description">A simpler way to organize student information, keep track of courses, and stay on top of your learning community.</p>
          <div className="hero-actions"><Link to="/dashboard" className="button button-primary button-large">Explore dashboard <span aria-hidden="true">→</span></Link><Link to="/students" className="button button-secondary button-large">View students</Link></div>
          <div className="hero-note"><span className="note-check">✓</span> Organized records · Easy to use · Built with React</div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="preview-card">
            <div className="preview-top"><div><span className="preview-kicker">YOUR OVERVIEW</span><h3>Dashboard</h3></div><span className="preview-menu">•••</span></div>
            <div className="preview-stats">
              <div><span className="preview-symbol purple">♙</span><small>Total students</small><strong>248</strong><em>↗ 12% this month</em></div>
              <div><span className="preview-symbol green">✓</span><small>Active students</small><strong>216</strong><em>87% active</em></div>
            </div>
            <div className="preview-list-head"><strong>Recently added</strong><span>View all</span></div>
            {['Aarav Sharma', 'Diya Reddy', 'Ishaan Patel'].map((name, i) => <div className="preview-person" key={name}><span className={`person-avatar avatar-${i}`}>{name.split(' ').map(x => x[0]).join('')}</span><span><b>{name}</b><small>{['Computer Science', 'Data Science', 'UI/UX Design'][i]}</small></span><i>●</i></div>)}
          </div>
          <div className="floating-note"><span>✦</span><div><b>Everything in sync</b><small>Your records, organized.</small></div></div>
        </div>
      </section>
      <section className="landing-features">
        <div><span>01</span><strong>Stay organized</strong><p>Keep student details together and easy to find.</p></div>
        <div><span>02</span><strong>Track at a glance</strong><p>See student and course summaries in one dashboard.</p></div>
        <div><span>03</span><strong>Simple to manage</strong><p>Add students and access their profiles in a few clicks.</p></div>
      </section>
    </main>
  );
}