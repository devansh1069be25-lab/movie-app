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


function Skills() {
  return (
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
  );
}

export default Skills;