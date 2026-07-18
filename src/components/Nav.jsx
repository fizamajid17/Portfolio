const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  return (
    <nav className="nav">
      <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
        Fiza<span>.</span>
      </div>
      <div className="navlinks">
        {links.map((l) => (
          <button key={l.id} onClick={() => scrollTo(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-sm" onClick={() => scrollTo("contact")}>
        Hire me
      </button>
    </nav>
  );
}
