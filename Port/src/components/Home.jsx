function Home({ onNavigate }) {
  return (
    <section id="home" className="hero section">

      <div className="hero-background"></div>

      <div className="hero-content">

        <p className="small-title">
          PORTFOLIO
        </p>

        <p className="hello">
          HELLO, I'M
        </p>

        <h1>
          DEVANSH
        </h1>

        <h2>
          Computer Science Student
          <br />
          <span>
            & Aspiring Developer
          </span>
        </h2>

        <p className="hero-description">
          I enjoy building web applications,
          solving programming problems and
          learning new technologies through
          practical projects.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-button"
            onClick={() => onNavigate("projects")}
          >
            View My Projects ↗
          </button>

          <button
            className="secondary-button"
            onClick={() => onNavigate("contact")}
          >
            Contact Me
          </button>

        </div>

        <div className="stats">

          <div className="stat">
            <strong>04+</strong>
            <span>PROJECTS</span>
          </div>

          <div className="stat">
            <strong>06+</strong>
            <span>SKILLS</span>
          </div>

          <div className="stat">
            <strong>∞</strong>
            <span>LEARNING</span>
          </div>

        </div>

      </div>


      <div className="hero-visual">

        <div className="circle circle-one"></div>

        <div className="circle circle-two"></div>

        <div className="code-window">

          <div className="window-top">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <pre>
{`const developer = {

  name: "Devansh",

  role: "Developer",

  skills: [
    "Java",
    "React",
    "JavaScript"
  ],

  learning: true

};`}
          </pre>

        </div>

        <div className="available">
          AVAILABLE
          <small>
            FOR OPPORTUNITIES
          </small>
        </div>

      </div>

    </section>
  );
}

export default Home;