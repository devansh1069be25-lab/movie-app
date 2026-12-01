import { useEffect, useState } from "react";


// ===============================
// SKILLS
// ===============================

const skills = [
  {
    title: "Java",
    description: "Programming & OOP",
    icon: "☕",
  },
  {
    title: "React",
    description: "Frontend Development",
    icon: "⚛",
  },
  {
    title: "JavaScript",
    description: "Web Programming",
    icon: "JS",
  },
  {
    title: "HTML",
    description: "Web Structure",
    icon: "</>",
  },
  {
    title: "CSS",
    description: "Web Styling",
    icon: "#",
  },
  {
    title: "SQL",
    description: "Database",
    icon: "DB",
  },
];


// ===============================
// PROJECTS
// ===============================

const projects = [
  {
    number: "01",
    title: "To-Do List",
    description:
      "A task management application that allows users to add, complete, edit and delete tasks through a clean and responsive interface.",
    technologies: ["React", "JavaScript", "CSS"],
  },

  {
    number: "02",
    title: "Advanced Teacher Planner",
    description:
      "A teacher productivity application designed to organize classes, schedules, tasks and academic activities efficiently.",
    technologies: ["React", "JavaScript", "CSS"],
  },

  {
    number: "03",
    title: "Stopwatch",
    description:
      "A responsive stopwatch application with start, pause and reset functionality built using React state and event handling.",
    technologies: ["React", "JavaScript", "CSS"],
  },

  {
    number: "04",
    title: "Product UI",
    description:
      "A modern product interface focused on clean layouts, attractive presentation, responsive design and a smooth user experience.",
    technologies: ["React", "UI/UX", "CSS"],
  },
];


// ===============================
// NAVIGATION
// ===============================

const navItems = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "achievements",
  "contact",
];


function App() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");


  // ===============================
  // ACTIVE SECTION
  // ===============================

  useEffect(() => {

    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }

        });

      },
      {
        threshold: 0.35,
      }
    );


    sections.forEach((section) => {
      observer.observe(section);
    });


    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };

  }, []);


  // ===============================
  // NAVIGATION FUNCTION
  // ===============================

  const goToSection = (id) => {

    const section = document.getElementById(id);

    if (section) {

      section.scrollIntoView({
        behavior: "smooth",
      });

    }

    setMenuOpen(false);
  };


  return (

    <div className="app">


      {/* =================================
          NAVBAR
      ================================= */}

      <header className="navbar">


        {/* LOGO */}

        <button
          className="logo"
          onClick={() => goToSection("home")}
        >
          D<span>.</span>
        </button>


        {/* MOBILE MENU */}

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          <span></span>
          <span></span>
          <span></span>

        </button>


        {/* NAVIGATION */}

        <nav
          className={
            menuOpen
              ? "nav-links nav-open"
              : "nav-links"
          }
        >

          {navItems.map((item, index) => (

            <button
              key={item}
              className={
                activeSection === item
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => goToSection(item)}
            >

              {index + 1}.{" "}

              {item === "home"
                ? "Home"
                : item === "about"
                ? "About Me"
                : item === "skills"
                ? "Skills"
                : item === "projects"
                ? "Projects"
                : item === "education"
                ? "Education"
                : item === "achievements"
                ? "Achievements"
                : "Contact"}

            </button>

          ))}

        </nav>

      </header>



      {/* =================================
          MAIN
      ================================= */}

      <main>


        {/* =================================
            HOME
        ================================= */}

        <section
          id="home"
          className="hero section"
        >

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
              <span>& Aspiring Developer</span>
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
                onClick={() => goToSection("projects")}
              >
                View My Projects ↗
              </button>


              <button
                className="secondary-button"
                onClick={() => goToSection("contact")}
              >
                Contact Me
              </button>

            </div>


            <div className="stats">


              <div className="stat">

                <strong>
                  04+
                </strong>

                <span>
                  PROJECTS
                </span>

              </div>


              <div className="stat">

                <strong>
                  06+
                </strong>

                <span>
                  SKILLS
                </span>

              </div>


              <div className="stat">

                <strong>
                  ∞
                </strong>

                <span>
                  LEARNING
                </span>

              </div>


            </div>

          </div>



          {/* CODE CARD */}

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



        {/* =================================
            ABOUT
        ================================= */}

        <section
          id="about"
          className="section"
        >

          <div className="section-title">

            <span>
              01 — ABOUT
            </span>

            <h2>
              A little bit{" "}
              <em>
                about me.
              </em>
            </h2>

          </div>


          <div className="about-grid">


            <div className="about-left">

              <div className="quote">
                “
              </div>


              <p className="big-text">

                I’m a student developer who
                learns by building real projects
                and experimenting with technology.

              </p>

            </div>


            <div className="about-right">

              <p>

                I enjoy programming, creating
                web applications and solving
                problems through code.

              </p>


              <p>

                My current learning journey
                includes Java, Object-Oriented
                Programming, JavaScript, React,
                HTML, CSS and SQL.

              </p>


              <p>

                I believe the best way to improve
                as a developer is to keep building,
                making mistakes and learning from them.

              </p>

            </div>

          </div>

        </section>



        {/* =================================
            SKILLS
        ================================= */}

        <section
          id="skills"
          className="section section-border"
        >

          <div className="section-title">

            <span>
              02 — SKILLS
            </span>

            <h2>
              What I{" "}
              <em>
                work with.
              </em>
            </h2>

          </div>


          <div className="skills-grid">


            {skills.map((skill) => (

              <div
                className="skill-card"
                key={skill.title}
              >

                <div className="skill-icon">
                  {skill.icon}
                </div>


                <div className="skill-info">

                  <h3>
                    {skill.title}
                  </h3>

                  <p>
                    {skill.description}
                  </p>

                </div>


                <span className="skill-arrow">
                  ↗
                </span>

              </div>

            ))}

          </div>

        </section>



        {/* =================================
            PROJECTS
        ================================= */}

        <section
          id="projects"
          className="section section-border"
        >

          <div className="section-title project-heading">

            <div>

              <span>
                03 — PROJECTS
              </span>

              <h2>
                Things I've{" "}
                <em>
                  built.
                </em>
              </h2>

            </div>


            <p>
              04 PROJECTS
            </p>

          </div>


          <div className="projects-container">


            {projects.map((project) => (

              <article
                className="project"
                key={project.number}
              >


                <div className="project-number">
                  {project.number}
                </div>


                <div className="project-content">

                  <h3>
                    {project.title}
                  </h3>


                  <p>
                    {project.description}
                  </p>


                  <div className="technology-list">

                    {project.technologies.map(
                      (technology) => (

                        <span key={technology}>
                          {technology}
                        </span>

                      )
                    )}

                  </div>

                </div>


                <button className="project-button">
                  ↗
                </button>


              </article>

            ))}

          </div>

        </section>



        {/* =================================
            EDUCATION
        ================================= */}

        <section
          id="education"
          className="section section-border"
        >

          <div className="section-title">

            <span>
              04 — EDUCATION
            </span>

            <h2>
              Where I{" "}
              <em>
                learn.
              </em>
            </h2>

          </div>


          <div className="education">


            <div className="education-line"></div>


            <article className="education-item">

              <div className="education-dot"></div>


              <div className="education-year">
                CURRENT
              </div>


              <div>

                <h3>
                  Bachelor's in Computer Science
                </h3>


                <p className="education-place">
                  Your College / University
                </p>


                <p>
                  Currently developing programming,
                  web development and software
                  engineering skills through academics
                  and personal projects.
                </p>

              </div>

            </article>



            <article className="education-item">

              <div className="education-dot"></div>


              <div className="education-year">
                FOUNDATION
              </div>


              <div>

                <h3>
                  Higher Secondary Education
                </h3>


                <p className="education-place">
                  Your School Name
                </p>


                <p>
                  Developed an interest in computer
                  science, programming and technology.
                </p>

              </div>

            </article>

          </div>

        </section>



        {/* =================================
            ACHIEVEMENTS
        ================================= */}

        <section
          id="achievements"
          className="section section-border"
        >

          <div className="section-title">

            <span>
              05 — ACHIEVEMENTS
            </span>

            <h2>
              Small wins,{" "}
              <em>
                big motivation.
              </em>
            </h2>

          </div>


          <div className="achievement-grid">


            <article className="achievement">

              <span>
                01
              </span>

              <h3>
                Project Building
              </h3>

              <p>

                Built practical projects including
                To-Do List, Teacher Planner,
                Stopwatch and Product UI.

              </p>

            </article>



            <article className="achievement">

              <span>
                02
              </span>

              <h3>
                Programming
              </h3>

              <p>

                Continuously improving Java,
                Object-Oriented Programming and
                problem-solving skills.

              </p>

            </article>



            <article className="achievement">

              <span>
                03
              </span>

              <h3>
                Web Development
              </h3>

              <p>

                Learning modern frontend development
                using React, JavaScript, HTML and CSS.

              </p>

            </article>

          </div>

        </section>



        {/* =================================
            CONTACT
        ================================= */}

        <section
          id="contact"
          className="section contact-section"
        >

          <div className="contact-box">


            <span className="contact-number">
              06 — CONTACT
            </span>


            <h2>

              Let's create

              <br />

              something{" "}

              <em>
                great.
              </em>

            </h2>


            <p>

              Have a project idea, internship
              opportunity or just want to talk
              about technology?

            </p>


            <a
              href="mailto:your.email@gmail.com"
              className="email"
            >

              your.email@gmail.com

              <span>
                ↗
              </span>

            </a>


            <div className="social-links">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>


              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>


              <button
                onClick={() => goToSection("home")}
              >
                Back to top ↑
              </button>

            </div>

          </div>

        </section>

      </main>



      {/* =================================
          FOOTER
      ================================= */}

      <footer>

        <p>
          © 2026 Devansh
        </p>

        <p>
          Built with React
        </p>

      </footer>

    </div>

  );
}


export default App;