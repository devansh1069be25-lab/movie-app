const achievements = [
  {
    number: "01",
    title: "Project Building",
    description:
      "Built practical projects including To-Do List, Teacher Planner, Stopwatch and Product UI.",
  },

  {
    number: "02",
    title: "Programming",
    description:
      "Continuously improving Java, Object-Oriented Programming and problem-solving skills.",
  },

  {
    number: "03",
    title: "Web Development",
    description:
      "Learning modern frontend development using React, JavaScript, HTML and CSS.",
  },
];


function Achievements() {
  return (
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

        {achievements.map((achievement) => (

          <article
            className="achievement"
            key={achievement.number}
          >

            <span>
              {achievement.number}
            </span>

            <h3>
              {achievement.title}
            </h3>

            <p>
              {achievement.description}
            </p>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Achievements;