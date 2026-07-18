import { skillPanels } from "../data";
import useReveal from "../hooks/useReveal";
import GaugeRow from "./GaugeRow";

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" className="section" ref={ref}>
      <div className="eyebrow">Skills</div>
      <h2 className="sectitle-big">MY SKILLSET</h2>
      <p className="skills-sub">A readout of the languages, frameworks, and tools I fly with.</p>

      <div className="panel-grid">
        {skillPanels.map((panel) => (
          <div className="panel-card" key={panel.title}>
            <div className="panel-head">
              <h3>{panel.title}</h3>
              <span className="panel-tag">{panel.tag}</span>
            </div>
            {panel.items.map((item) => (
              <GaugeRow key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
