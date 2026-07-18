import { useEffect, useRef, useState } from "react";

export default function GaugeRow({ label, value }) {
  const rowRef = useRef(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rowRef}>
      <div className="gauge-row">
        <span className="gauge-label">{label}</span>
        <span className="gauge-val">{value}%</span>
      </div>
      <div className="gauge">
        <div className="gauge-fill" style={{ width: filled ? `${value}%` : "0%" }} />
      </div>
    </div>
  );
}
