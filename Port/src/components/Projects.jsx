const projects = [
  {
    number: "01",
    title: "To-Do List",
    description:
      "A task management application where users can add, edit, complete and delete tasks through a clean and responsive interface.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
    ],
  },

  {
    number: "02",
    title: "Advanced Teacher Planner",
    description:
      "A productivity-focused teacher planner designed to organize classes, schedules, tasks and academic activities efficiently.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
    ],
  },

  {
    number: "03",
    title: "Stopwatch",
    description:
      "A responsive stopwatch application with start, pause and reset functionality using React state and event handling.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
    ],
  },

  {
    number: "04",
    title: "Product UI",
    description:
      "A modern product interface focused on clean layouts, attractive presentation, responsive design and a smooth user experience.",
    technologies: [
      "React",
      "UI/UX",
      "CSS",
    ],
  },
];


function Projects() {
  return (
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
  );
}

export default Projects;