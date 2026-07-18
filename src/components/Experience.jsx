import useReveal from "../hooks/useReveal";

export default function Experience() {
  const ref = useReveal();
  return (
    <section id="experience" className="section" ref={ref}>
      <div className="eyebrow">Experience</div>
      <h2 className="sectitle">Where I've worked</h2>
      <div className="job-card">
        <div className="job-head">
          <span className="job-role">Full-Stack Developer Intern</span>
          <span className="job-date">Jun 8 — Aug 8, 2025 · 2 months</span>
        </div>
        <div className="job-org">Lenok Solution</div>
        <ul>
          <li>
            Built AeroLedger, a full-stack aviation vendor SLA management system, using FastAPI,
            React/Vite, LangChain, FAISS, and Groq.
          </li>
          <li>
            Built an AI-powered RAG pipeline to extract and verify SLA clauses from vendor
            contracts; diagnosed and fixed a cross-vendor data retrieval bug via per-vendor
            metadata tagging and filtered retrieval — zero mismatches across 6+ vendor datasets.
          </li>
          <li>
            Redesigned the ingestion pipeline to process full contracts at upload time into a
            structured JSON cache, improving robustness across varied SLA document layouts.
          </li>
          <li>
            Implemented backend database and authentication integration, plus supporting React
            auth components on a dedicated feature branch.
          </li>
        </ul>
      </div>
    </section>
  );
}
