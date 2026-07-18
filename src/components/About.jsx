import { facts } from "../data";
import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="section" ref={ref}>
      <div className="eyebrow">About</div>
      <h2 className="sectitle">A little about me</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a <b>Computer Science</b> student at College of Engineering Thalassery (KTU),
            currently in my 7th semester. I recently completed an internship at{" "}
            <b>Lenok Solution</b>, an aviation IT company, where I built <b>AeroLedger</b> — a
            vendor SLA compliance platform with an AI-powered RAG pipeline for contract clause
            verification.
          </p>
          <p>
            I work full-stack — <b>FastAPI</b>, <b>Django</b>, <b>Flask</b> on the backend,{" "}
            <b>React</b> and <b>Next.js</b> up front — with a growing focus on applied AI:
            LangChain, FAISS, and pipelines that extract real answers from messy, real-world
            documents.
          </p>
          <p>
            I'd rather fix the root cause of a bug than patch around it — even when it means
            redesigning the whole pipeline.
          </p>
        </div>
        <div className="fact-card">
          {facts.map((f) => (
            <div className="fact-row" key={f.k}>
              <span className="k">{f.k}</span>
              <span className="v">{f.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
