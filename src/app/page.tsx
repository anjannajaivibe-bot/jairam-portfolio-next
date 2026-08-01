import Image from "next/image";

const capabilityGroups = [
  {
    number: "01",
    title: "Analyse",
    level: "Strong academic foundation",
    text: "Python, Pandas, NumPy, SQL, data cleaning and exploratory analysis.",
  },
  {
    number: "02",
    title: "Model",
    level: "Academic project practice",
    text: "Scikit-learn, regression, classification, feature engineering and evaluation.",
  },
  {
    number: "03",
    title: "Explain",
    level: "Academic project practice",
    text: "Power BI, Tableau, Matplotlib, Seaborn, Plotly and dashboard design.",
  },
  {
    number: "04",
    title: "Build",
    level: "Working familiarity",
    text: "Jupyter, Colab, Git, GitHub, Dash and introductory cloud workflows.",
  },
];

const studies = [
  {
    number: "A",
    type: "Classification",
    title: "Customer Churn Prediction",
    question: "Which behavioural signals may indicate that a customer is likely to leave?",
    method: "Exploration, feature preparation, model comparison and explainability.",
    tools: ["Python", "XGBoost", "SHAP"],
  },
  {
    number: "B",
    type: "Time series",
    title: "Sales Forecasting",
    question: "How can historical demand patterns support more informed retail planning?",
    method: "Time-series preparation, pattern analysis and comparative forecasting models.",
    tools: ["Pandas", "ARIMA", "Prophet"],
  },
  {
    number: "C",
    type: "Data communication",
    title: "Interactive Health Dashboard",
    question: "How can changing public-health indicators be made easier to explore?",
    method: "Responsive data views, filters and clear visual hierarchy for key indicators.",
    tools: ["Plotly", "Dash", "APIs"],
  },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jairam Margam",
  url: "https://jairam.jaivibe.com",
  image: "https://jairam.jaivibe.com/images/jairam-margam.webp",
  jobTitle: "Fresh Data Science and Analytics Graduate",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Aurora's Degree & PG College, Osmania University",
  },
  knowsAbout: ["Python", "SQL", "Machine Learning", "Data Visualization", "Business Analytics"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jairam Margam home">
          JM<span>/data</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#approach">Approach</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#work">Work</a>
          <a href="#education">Education</a>
        </nav>
        <a className="header-cta" href="mailto:jairammargam@gmail.com">Discuss an opportunity</a>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-index" aria-hidden="true">
            <span>DATA</span><span>SCIENCE</span><span>ANALYTICS</span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><i /> 2025 graduate · Open to entry-level opportunities</p>
            <h1>A fresh perspective<br />on data and <em>decisions.</em></h1>
            <p className="hero-intro">
              Jairam Margam is a fresh B.Sc. Mathematical Sciences with Data Science graduate,
              building practical skills in analysis, machine learning and data communication.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore analytical work <span>↘</span></a>
              <a className="text-link" href="mailto:jairammargam@gmail.com">jairammargam@gmail.com ↗</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image
                src="/images/jairam-margam.webp"
                alt="Jairam Margam, data science and analytics graduate"
                width={1200}
                height={1600}
                priority
                sizes="(max-width: 820px) 86vw, 35vw"
              />
              <span className="portrait-label">JM · GRADUATE 2025</span>
            </div>
            <div className="data-orbit" aria-hidden="true">
              <span className="node node-a" /><span className="node node-b" />
              <span className="node node-c" /><span className="node node-d" />
            </div>
            <aside className="signal-card">
              <span>Current direction</span>
              <strong>Data Science<br />Analytics<br />Business Intelligence</strong>
            </aside>
          </div>
          <div className="hero-footer">
            <span>B.Sc. completed · 2025</span>
            <span>Python · SQL · ML · Power BI</span>
            <span>Hyderabad · Remote · Hybrid</span>
          </div>
        </section>

        <section className="manifesto" id="approach">
          <div className="section-shell manifesto-grid">
            <p className="section-marker">01 / APPROACH</p>
            <h2>Start with the question.<br />Interrogate the data.<br /><span>Communicate what matters.</span></h2>
            <div className="manifesto-copy">
              <p>
                Good analysis is not just a technically correct output. It begins with the right question,
                makes assumptions visible and ends with an explanation that someone can use.
              </p>
              <p>
                A mathematical foundation supports Jairam&apos;s practical work across analysis, machine learning,
                forecasting and visual communication.
              </p>
            </div>
          </div>
        </section>

        <section className="capabilities section-shell" id="capabilities">
          <div className="section-heading">
            <p className="section-marker">02 / CAPABILITIES</p>
            <h2>A toolkit organised around the work, not arbitrary percentages.</h2>
          </div>
          <div className="capability-list">
            {capabilityGroups.map((item) => (
              <article key={item.title}>
                <span className="cap-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="cap-level">{item.level}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-shell">
            <div className="work-heading">
              <div>
                <p className="section-marker">03 / ANALYTICAL STUDIES</p>
                <h2>Questions worth<br />investigating.</h2>
              </div>
              <p>
                Three academic and self-directed study areas that reflect Jairam&apos;s learning direction.
                Repositories, results and live demonstrations will be added only after verification.
              </p>
            </div>
            <div className="study-list">
              {studies.map((study) => (
                <article key={study.title}>
                  <div className="study-id"><span>{study.number}</span><p>{study.type}</p></div>
                  <div className="study-title"><h3>{study.title}</h3><p>{study.question}</p></div>
                  <div className="study-method"><span>Method</span><p>{study.method}</p></div>
                  <ul>{study.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-shell" id="education">
          <p className="section-marker">04 / EDUCATION</p>
          <div className="degree-year">2025</div>
          <div className="degree-copy">
            <p>Completed</p>
            <h2>B.Sc. Mathematical Sciences<br />with Data Science</h2>
            <h3>Aurora&apos;s Degree & PG College</h3>
            <span>Affiliated to Osmania University · Hyderabad · 2022 to 2025</span>
          </div>
          <div className="degree-topics">
            <span>Machine Learning</span><span>Python Programming</span><span>SQL & Databases</span>
            <span>Statistical Modelling</span><span>Business Visualization</span>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <p className="section-marker">05 / NEXT QUESTION</p>
          <h2>What can the<br />data tell us?</h2>
          <div className="contact-copy">
            <p>
              Seeking internships, graduate programmes and entry-level roles in data science,
              analytics, machine learning and business intelligence in Hyderabad, remote or hybrid settings.
            </p>
            <a className="button button-light" href="mailto:jairammargam@gmail.com">Email Jairam <span>↗</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-intro">
            <a className="wordmark" href="#top" aria-label="Jairam Margam home">JM<span>/data</span></a>
            <p>Fresh data science graduate with a practical, learning-led approach.</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#approach">Approach</a><a href="#capabilities">Capabilities</a>
            <a href="#work">Analytical studies</a><a href="#education">Education</a>
          </div>
          <div className="footer-column">
            <h3>Connect</h3>
            <a href="mailto:jairammargam@gmail.com">jairammargam@gmail.com</a>
            <span>Hyderabad, Telangana</span><span>Remote and hybrid</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Jairam Margam</p><a href="#top">Return to signal ↑</a>
        </div>
      </footer>

      <a className="floating-cta" href="mailto:jairammargam@gmail.com" aria-label="Email Jairam Margam">
        <span>@</span><strong>Discuss an opportunity</strong>
      </a>
    </>
  );
}
