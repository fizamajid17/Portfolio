function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function handleResumeClick(e) {
  e.preventDefault();
  alert('Drop your resume PDF into /public (e.g. resume.pdf) and point this button at it: href="/resume.pdf" download.');
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="eyebrow-badge">
            <span className="dot" />
            open to work
          </div>
          <h1>
            Hi, I'm <span>Fiza Majid</span>,
            <br />
            Full-Stack Developer.
          </h1>
          <p className="hero-sub">
            I build fast, reliable web apps using FastAPI, React, and Python — with a growing
            focus on applied AI and RAG pipelines.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
              View my work
            </button>
            <button className="btn btn-ghost" onClick={() => scrollTo("contact")}>
              Contact me
            </button>
            <a href="#" className="btn btn-outline" onClick={handleResumeClick}>
              ↓ Resume
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">6+</span>
              <span className="stat-label">vendor datasets shipped clean</span>
            </div>
            <div className="stat">
              <span className="stat-num">4</span>
              <span className="stat-label">full-stack AI projects built</span>
            </div>
            <div className="stat">
              <span className="stat-num">7th</span>
              <span className="stat-label">semester, B.Tech CSE</span>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-ring" />
          <div className="photo-frame">
            <img src="/pic.png" alt="Fiza Majid" className="photo-img" />
          </div>
          <div className="gauge-tick tick1" />
          <div className="gauge-tick tick2" />
          <div className="floating-badge badge1">
            <i>◆</i> Building AeroLedger
          </div>
          <div className="floating-badge badge2">
            <i>◆</i> CS @ KTU
          </div>
        </div>
      </div>
      <div className="scroll-cue">
        scroll <span>↓</span>
      </div>
    </section>
  );
}
