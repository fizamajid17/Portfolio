import { projects } from "../data";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="section" ref={ref}>
      <div className="eyebrow">Projects</div>
      <h2 className="sectitle">Things I've built</h2>
      <div className="proj-grid">
        {projects.map((p) => (
          <div className={`proj-card${p.featured ? " featured" : ""}`} key={p.title}>
            <div className="proj-top">
              <h3>{p.title}</h3>
              {p.featured && <span className="star-badge">Featured</span>}
            </div>
            <p>{p.description}</p>
            <div className="tech-row">
              {p.tech.map((t) => (
                <span className="tech-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
