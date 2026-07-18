import useReveal from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" className="section" ref={ref}>
      <div className="contact-wrap">
        <div className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>
          Contact
        </div>
        <h2>Let's work together</h2>
        <p>
          Open to full-stack and AI-integration roles. The fastest way to reach me is email — I
          read everything and reply quickly.
        </p>
        <div className="contact-links">
          <a className="btn btn-primary" href="mailto:fizamajid@cethalassery.ac.in">
            Email me
          </a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/fiza-majid-703783293/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-ghost" href="https://github.com/fizamajid17" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
