import { education } from "../data";
import useReveal from "../hooks/useReveal";

export default function Education() {
  const ref = useReveal();
  return (
    <section id="education" className="section" ref={ref}>
      <div className="eyebrow">Education</div>
      <h2 className="sectitle">Academic background</h2>
      {education.map((e) => (
        <div className="edu-card" key={e.degree}>
          <div>
            <div className="deg">{e.degree}</div>
            <div className="sch">{e.school}</div>
          </div>
          <div className="yr">{e.years}</div>
        </div>
      ))}
    </section>
  );
}
