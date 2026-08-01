import Image from "next/image";

const skills = [
  { group: "Analysis", tools: ["Python", "Pandas", "NumPy", "SQL", "Exploratory analysis"] },
  { group: "Machine learning", tools: ["Scikit-learn", "Regression", "Classification", "Model evaluation"] },
  { group: "Visualisation", tools: ["Power BI", "Tableau", "Matplotlib", "Seaborn", "Plotly"] },
  { group: "Workflow", tools: ["Jupyter", "Google Colab", "Git", "GitHub", "Dash"] },
];

const learningTracks = [
  {
    number: "01",
    label: "Classification practice",
    title: "Customer churn signals",
    question: "Which behavioural patterns can help identify customers at risk of leaving?",
    process: ["Explore", "Prepare", "Compare", "Explain"],
    tools: "Python · XGBoost · SHAP",
    chart: "bars",
  },
  {
    number: "02",
    label: "Time-series practice",
    title: "Retail demand forecasting",
    question: "How can historical demand patterns support better planning decisions?",
    process: ["Clean", "Decompose", "Forecast", "Review"],
    tools: "Pandas · ARIMA · Prophet",
    chart: "line",
  },
  {
    number: "03",
    label: "Data communication practice",
    title: "Public-health dashboard",
    question: "How can changing health indicators be made easier to understand and explore?",
    process: ["Collect", "Structure", "Visualise", "Filter"],
    tools: "Plotly · Dash · APIs",
    chart: "donut",
  },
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
  knowsAbout: ["Python", "SQL", "Machine Learning", "Data Visualization", "Business Analytics"],
};

function LabVisual({ type }: { type: string }) {
  if (type === "bars") {
    return <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>;
  }
  if (type === "line") {
    return (
      <div className="mini-line" aria-hidden="true">
        <svg viewBox="0 0 320 120" role="presentation"><path d="M0 94 C38 88 42 55 76 66 S122 110 154 70 S208 32 236 50 S282 74 320 18" /></svg>
      </div>
    );
  }
  return <div className="mini-donut" aria-hidden="true"><i /><span>3</span></div>;
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jairam Margam home"><span>JM</span> Data Lab</a>
        <nav aria-label="Primary navigation">
          <a href="#work">Learning tracks</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
        <a className="header-cta" href="mailto:jairammargam@gmail.com?subject=Entry-level%20opportunity%20for%20Jairam">Contact Jairam <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="availability"><i /> Available for entry-level roles and internships</p>
            <p className="hero-kicker">Data Science · Analytics · Business Intelligence</p>
            <h1>Curious about data.<br /><span>Ready to contribute.</span></h1>
            <p className="hero-intro">
              Jairam Margam is a 2025 B.Sc. Mathematical Sciences with Data Science graduate,
              building practical ability in Python, SQL, machine learning and data visualisation.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View learning tracks <span>↓</span></a>
              <a className="button secondary" href="mailto:jairammargam@gmail.com?subject=Resume%20request%20for%20Jairam%20Margam">Request résumé <span>↗</span></a>
            </div>
            <div className="quick-links" aria-label="Contact details">
              <a href="mailto:jairammargam@gmail.com">jairammargam@gmail.com</a>
              <span>Hyderabad, India</span>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Jairam Margam profile summary">
            <div className="profile-top">
              <span className="panel-label">Candidate profile / 2026</span>
              <span className="panel-status">Open</span>
            </div>
            <div className="portrait">
              <Image src="/images/jairam-margam.webp" alt="Jairam Margam" width={1200} height={1600} priority sizes="(max-width: 760px) 45vw, 280px" />
              <span>Fresh graduate</span>
            </div>
            <div className="profile-data">
              <div><small>Qualification</small><strong>B.Sc. MSDS</strong></div>
              <div><small>Graduated</small><strong>2025</strong></div>
              <div><small>Focus</small><strong>Data & Analytics</strong></div>
              <div><small>Preference</small><strong>On-site · Hybrid · Remote</strong></div>
            </div>
            <div className="profile-signal" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </aside>
        </section>

        <section className="proof-strip" aria-label="Profile summary">
          <div className="section-shell">
            <div><strong>2025</strong><span>Graduate</span></div>
            <div><strong>MSDS</strong><span>Mathematics · Statistics · Data Science</span></div>
            <div><strong>05</strong><span>Core tool groups</span></div>
            <div><strong>01</strong><span>Goal: first opportunity</span></div>
          </div>
        </section>

        <section className="work section-shell" id="work">
          <div className="section-heading">
            <div><p className="section-index">01 / Learning tracks</p><h2>How Jairam is learning to solve data problems.</h2></div>
            <p>These are academic and self-directed practice areas. Verified code, datasets and outcomes will be linked as each build is completed.</p>
          </div>
          <div className="track-grid">
            {learningTracks.map((track) => (
              <article className="track-card" key={track.number}>
                <div className="track-meta"><span>{track.number}</span><p>{track.label}</p></div>
                <LabVisual type={track.chart} />
                <h3>{track.title}</h3>
                <p className="track-question">{track.question}</p>
                <ol>{track.process.map((step) => <li key={step}>{step}</li>)}</ol>
                <p className="track-tools">{track.tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="section-shell skills-grid">
            <div className="skills-intro">
              <p className="section-index">02 / Practical toolkit</p>
              <h2>Skills grouped by what they help accomplish.</h2>
              <p>No subjective percentages. The focus is on tools studied and practised through coursework and self-directed learning.</p>
            </div>
            <div className="skill-list">
              {skills.map((skill, index) => (
                <article key={skill.group}>
                  <span>0{index + 1}</span>
                  <div><h3>{skill.group}</h3><p>{skill.tools.join(" · ")}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-shell" id="education">
          <div>
            <p className="section-index">03 / Education</p>
            <span className="degree-badge">Completed in 2025</span>
          </div>
          <div className="degree-copy">
            <h2>B.Sc. Mathematical Sciences with Data Science</h2>
            <h3>Aurora&apos;s Degree & PG College</h3>
            <p>Affiliated to Osmania University · Hyderabad · 2022 to 2025</p>
          </div>
          <div className="coursework">
            <span>Machine Learning</span><span>Python Programming</span><span>SQL & Databases</span>
            <span>Statistical Modelling</span><span>Business Visualisation</span>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <div>
            <p className="section-index">04 / Next step</p>
            <h2>Looking for a strong first opportunity.</h2>
          </div>
          <div>
            <p>Open to internships, graduate programmes and entry-level roles in data science, analytics, machine learning and business intelligence.</p>
            <a className="button contact-button" href="mailto:jairammargam@gmail.com?subject=Opportunity%20for%20Jairam%20Margam">Start a conversation <span>↗</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell">
          <a className="wordmark" href="#top"><span>JM</span> Data Lab</a>
          <p>Jairam Margam · Data Science Graduate · Hyderabad</p>
          <a href="mailto:jairammargam@gmail.com">jairammargam@gmail.com</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  );
}
