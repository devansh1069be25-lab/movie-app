function Contact() {

  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  return (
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


          <button onClick={goTop}>
            Back to top ↑
          </button>

        </div>

      </div>

    </section>
  );
}

export default Contact;