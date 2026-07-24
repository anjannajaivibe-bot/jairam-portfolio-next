import Image from "next/image";

const skills = [
  { label: "Python", value: 85 },
  { label: "SQL", value: 80 },
  { label: "Machine Learning", value: 75 },
  { label: "Data Visualization", value: 78 },
];

const projects = [
  {
    tag: "Predictive analytics",
    title: "Customer Churn Prediction",
    text: "An end-to-end classification workflow covering exploration, feature preparation, model comparison and explainability.",
    stack: ["Python", "XGBoost", "SHAP"],
  },
  {
    tag: "Natural language processing",
    title: "Email Spam Detection",
    text: "A text-classification pipeline using cleaning, TF-IDF features and probabilistic modelling for automated filtering.",
    stack: ["NLP", "TF-IDF", "Naive Bayes"],
  },
  {
    tag: "Business intelligence",
    title: "Product Sentiment Analysis",
    text: "Review analysis that converts unstructured customer feedback into interpretable sentiment trends and dashboards.",
    stack: ["Python", "VADER", "Power BI"],
  },
  {
    tag: "Time series",
    title: "Sales Forecasting",
    text: "A retail forecasting study using historical sales patterns, time-series preparation and comparative models.",
    stack: ["ARIMA", "Prophet", "Pandas"],
  },
  {
    tag: "Data visualization",
    title: "Interactive Health Dashboard",
    text: "A responsive analytics dashboard designed to communicate changing public-health metrics clearly.",
    stack: ["Plotly", "Dash", "APIs"],
  },
  {
    tag: "Conversational AI",
    title: "Business Support Chatbot",
    text: "A practical intent-based assistant concept for handling common enquiries and routing business leads.",
    stack: ["Python", "NLP", "Rasa"],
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
  knowsAbout: [
    "Python",
    "SQL",
    "Machine Learning",
    "Data Visualization",
    "Business Analytics",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jairam Margam home">
          Jairam<span>.data</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a className="nav-cta" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="code-label"><span>01.</span> hello, world</p>
            <h1>
              Turning raw data into
              <span> clear decisions.</span>
            </h1>
            <p>
              I&apos;m Jairam Margam, a Mathematical Sciences with Data Science
              graduate focused on machine learning, analytics and useful
              data-driven products.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore projects</a>
              <a className="button secondary" href="mailto:jairammargam@gmail.com">Hire or collaborate</a>
            </div>
            <div className="tech-row" aria-label="Core technologies">
              <span>Python</span><span>SQL</span><span>ML</span><span>Power BI</span>
            </div>
          </div>
          <div className="portrait-area">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait">
              <Image
                src="/images/jairam-margam.webp"
                alt="Jairam Margam, data science graduate"
                width={1200}
                height={1600}
                priority
                sizes="(max-width: 800px) 80vw, 38vw"
              />
            </div>
            <div className="status"><i /> Open to opportunities</div>
          </div>
        </section>

        <section className="about section-shell" id="about">
          <p className="code-label"><span>02.</span> about</p>
          <div className="split-heading">
            <h2>Curious by nature.<br />Analytical by training.</h2>
            <div>
              <p>
                I enjoy finding patterns, testing ideas and translating
                technical results into explanations that help people act.
                My foundation in mathematical sciences supports a practical
                approach to analytics and machine learning.
              </p>
              <p>
                I work with Python, SQL, Power BI and modern machine-learning
                libraries. My portfolio explores classification, NLP,
                forecasting and interactive data visualization.
              </p>
            </div>
          </div>
        </section>

        <section className="skills section-shell" id="skills">
          <p className="code-label"><span>03.</span> capabilities</p>
          <div className="section-title">
            <h2>Technical toolkit</h2>
            <p>A balanced foundation across analysis, modelling and communication.</p>
          </div>
          <div className="skills-layout">
            <div className="skill-bars">
              {skills.map((skill) => (
                <div className="skill" key={skill.label}>
                  <div><strong>{skill.label}</strong><span>{skill.value}%</span></div>
                  <div className="bar"><i style={{ width: `${skill.value}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="stack-grid">
              <article><span>01</span><h3>Analysis</h3><p>Pandas, NumPy, data cleaning, EDA and feature engineering.</p></article>
              <article><span>02</span><h3>Modelling</h3><p>Scikit-learn, regression, classification and model evaluation.</p></article>
              <article><span>03</span><h3>Visualization</h3><p>Power BI, Tableau, Matplotlib, Seaborn, Plotly and Dash.</p></article>
              <article><span>04</span><h3>Workflow</h3><p>Jupyter, Colab, Git, GitHub and introductory cloud tools.</p></article>
            </div>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <p className="code-label"><span>04.</span> selected work</p>
          <div className="section-title">
            <h2>Data science projects</h2>
            <p>Applied studies designed around genuine analytical and business questions.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{project.tag}</p>
                </div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="project-note">
            Project repositories and live demonstrations will be linked after
            their code, documentation and deployment are verified.
          </p>
        </section>

        <section className="education section-shell" id="education">
          <p className="code-label"><span>05.</span> education</p>
          <div className="education-card">
            <div>
              <p>2022 - 2025</p>
              <h2>B.Sc. Mathematical Sciences with Data Science</h2>
              <h3>Aurora&apos;s Degree & PG College</h3>
              <span>Affiliated to Osmania University, Hyderabad</span>
            </div>
            <ul>
              <li>Machine Learning</li>
              <li>Python Programming</li>
              <li>SQL & Databases</li>
              <li>Statistical Modelling</li>
              <li>Business Visualization</li>
            </ul>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <div>
            <p className="code-label"><span>06.</span> contact</p>
            <h2>Let&apos;s build something useful with data.</h2>
          </div>
          <div className="contact-copy">
            <p>
              I&apos;m exploring opportunities in data science, analytics,
              machine learning and business intelligence in Hyderabad or
              remotely.
            </p>
            <a className="button primary" href="mailto:jairammargam@gmail.com">jairammargam@gmail.com</a>
            <p className="location">Hyderabad, Telangana • Remote & hybrid</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-intro">
            <a className="wordmark" href="#top" aria-label="Jairam Margam home">
              Jairam<span>.data</span>
            </a>
            <p>
              Data science, machine learning and analytics focused on turning
              complex information into useful decisions.
            </p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">About</a>
            <a href="#skills">Technical skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
          </div>
          <div className="footer-column">
            <h3>Connect</h3>
            <a href="mailto:jairammargam@gmail.com">jairammargam@gmail.com</a>
            <span>Hyderabad, Telangana</span>
            <span>Open to remote and hybrid roles</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Jairam Margam. All rights reserved.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="floating-cta"
        href="mailto:jairammargam@gmail.com"
        aria-label="Email Jairam Margam"
      >
        <span>@</span>
        <strong>Hire or collaborate</strong>
      </a>
    </>
  );
}
