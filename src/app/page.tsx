import Image from "next/image";

const tracks = [
  {
    number: "01",
    label: "Classification practice",
    title: "Customer churn signals",
    question: "Which behavioural patterns can help identify customers at risk of leaving?",
    steps: "Explore · Prepare · Compare · Explain",
    tools: "Python · XGBoost · SHAP",
  },
  {
    number: "02",
    label: "Time-series practice",
    title: "Retail demand forecasting",
    question: "How can historical demand patterns support better planning decisions?",
    steps: "Clean · Decompose · Forecast · Review",
    tools: "Pandas · ARIMA · Prophet",
  },
  {
    number: "03",
    label: "Data communication practice",
    title: "Public-health dashboard",
    question: "How can changing health indicators be made easier to understand and explore?",
    steps: "Collect · Structure · Visualise · Filter",
    tools: "Plotly · Dash · APIs",
  },
];

const skills = [
  ["01", "Analysis", "Python · Pandas · NumPy · SQL · Exploratory analysis"],
  ["02", "Machine learning", "Scikit-learn · Regression · Classification · Model evaluation"],
  ["03", "Visualisation", "Power BI · Tableau · Matplotlib · Plotly"],
  ["04", "Workflow", "Jupyter · Google Colab · Git · GitHub · Dash"],
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jairam Margam",
  url: "https://jairam.jaivibe.com",
  image: "https://jairam.jaivibe.com/images/jairam-margam.webp",
  jobTitle: "Data Science Graduate",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Aurora's Degree & PG College, Osmania University",
  },
  knowsAbout: ["Python", "SQL", "Machine Learning", "Data Visualisation", "Business Analytics"],
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="topbar">
        <a className="monogram" href="#top" aria-label="Jairam Margam home">JM<span>.</span></a>
        <p>Data science · analytics · intelligence</p>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Connect</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-index" aria-hidden="true">01 / 07</div>
          <div className="hero-copy">
            <p className="kicker"><span /> Available for entry-level roles and internships</p>
            <h1><span>Data curiosity.</span><span>Analytical thinking.</span><em>Ready to contribute.</em></h1>
            <div className="hero-lower">
              <p>Jairam Margam is a 2025 B.Sc. Mathematical Sciences with Data Science graduate building practical capability in Python, SQL, machine learning and data visualisation.</p>
              <div className="hero-actions">
                <a className="action action-light" href="#work">Explore the work <Arrow /></a>
                <a className="action action-line" href="mailto:jairammargam@gmail.com?subject=Resume%20request%20for%20Jairam%20Margam">Request résumé <Arrow /></a>
              </div>
            </div>
          </div>
          <aside className="portrait-slice">
            <Image src="/images/jairam-margam.webp" alt="Jairam Margam, data science graduate" fill priority sizes="(max-width: 760px) 72vw, 28vw" />
            <p><span>Based in</span> Hyderabad, India</p>
          </aside>
          <div className="status-orbit" aria-hidden="true"><span>2025</span><i>graduate</i></div>
        </section>

        <section className="manifesto">
          <p className="vertical-label">Candidate profile</p>
          <div>
            <p className="chapter-no">02</p>
            <h2>Learning the methods.<br /><span>Building the judgement.</span></h2>
            <div className="manifesto-copy">
              <p>Academic foundations in mathematics, statistics and data science are being translated into practical problem-solving ability.</p>
              <p>The focus is simple: understand the question, work carefully with the data, explain the result and keep improving.</p>
            </div>
          </div>
        </section>

        <section className="evidence">
          <div className="evidence-heading"><p className="chapter-no">03 · Evidence</p><h2>A clear starting point.</h2></div>
          <div className="evidence-grid">
            <article className="evidence-primary"><strong>2025</strong><p>B.Sc. Mathematical Sciences with Data Science completed.</p></article>
            <article><strong>4</strong><p>Practical skill groups covering analysis, modelling, visualisation and workflow.</p></article>
            <article><strong>3</strong><p>Learning tracks focused on classification, forecasting and data communication.</p></article>
            <article><strong>1</strong><p>Goal: earn a strong first opportunity and grow through real work.</p></article>
          </div>
        </section>

        <section className="work" id="work">
          <div className="work-head"><p className="chapter-no">04 · Learning tracks</p><h2>Practice organised around real questions.</h2></div>
          <p className="work-note">These are academic and self-directed practice areas. Verified code, datasets and outcomes will be linked as each build is completed.</p>
          <div className="track-list">
            {tracks.map((track) => (
              <article key={track.number}>
                <span className="track-number">{track.number}</span>
                <div>
                  <p>{track.label}</p>
                  <h3>{track.title}</h3>
                  <span>{track.question}</span>
                </div>
                <div className="track-proof"><strong>{track.steps}</strong><small>{track.tools}</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="skills-title"><p className="chapter-no">05 · Practical toolkit</p><h2>Skills grouped by what they help accomplish.</h2><p>No subjective percentages. The focus is on tools studied and practised through coursework and self-directed learning.</p></div>
          <div className="skill-list">
            {skills.map(([number, title, text]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><i aria-hidden="true">↗</i></article>
            ))}
          </div>
        </section>

        <section className="education" id="education">
          <div><p className="chapter-no">06 · Education</p><h2>Mathematics, statistics and data science.</h2></div>
          <article>
            <span>Completed in 2025</span>
            <h3>B.Sc. Mathematical Sciences with Data Science</h3>
            <strong>Aurora&apos;s Degree & PG College</strong>
            <p>Affiliated to Osmania University · Hyderabad · 2022 to 2025</p>
            <div className="coursework"><span>Machine Learning</span><span>Python Programming</span><span>SQL & Databases</span><span>Statistical Modelling</span><span>Business Visualisation</span></div>
          </article>
        </section>

        <section className="contact" id="contact">
          <p className="chapter-no">07 · The first opportunity</p>
          <h2>Ready to learn.<br /><em>Ready to contribute.</em></h2>
          <p className="contact-copy">Open to internships, graduate programmes and entry-level roles in data science, analytics, machine learning and business intelligence.</p>
          <div className="contact-links">
            <a href="mailto:jairammargam@gmail.com?subject=Opportunity%20for%20Jairam%20Margam">Discuss an opportunity <Arrow /></a>
            <a href="mailto:jairammargam@gmail.com">jairammargam@gmail.com <Arrow /></a>
            <span>Hyderabad · India</span>
          </div>
        </section>
      </main>

      <footer><a className="monogram" href="#top">JM<span>.</span></a><p>© {new Date().getFullYear()} Jairam Margam</p><span>Data Science Graduate</span></footer>
      <a className="floating-contact" href="mailto:jairammargam@gmail.com?subject=Opportunity%20for%20Jairam%20Margam">Let&apos;s talk <Arrow /></a>
    </>
  );
}
