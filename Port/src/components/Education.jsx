function Education() {
  return (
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


        {/* CURRENT EDUCATION */}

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


        {/* SCHOOL */}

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
  );
}

export default Education;