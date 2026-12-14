const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 1 + (i % 3),
  d: 3 + (i % 5),
  delay: (i % 7) * 0.6,
}));

const HEARTS = Array.from({ length: 11 }, (_, i) => ({
  left: 4 + ((i * 29) % 92),
  size: 14 + ((i * 7) % 18),
  d: 15 + ((i * 3) % 11),
  delay: i * 1.9,
  x: 20 + ((i * 13) % 50),
  color: i % 3 === 0 ? "#f3cb8f" : i % 3 === 1 ? "#f5a8bc" : "#bba8ec",
}));

export function FloatingParticles() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {STARS.map((s, i) => (
        <span
          key={`s${i}`}
          className="star"
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              "--d": `${s.d}s`,
              "--delay": `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
      {HEARTS.map((h, i) => (
        <span
          key={`h${i}`}
          className="rise"
          style={
            {
              left: `${h.left}%`,
              fontSize: h.size,
              color: h.color,
              "--d": `${h.d}s`,
              "--delay": `${h.delay}s`,
              "--x": `${h.x}px`,
            } as React.CSSProperties
          }
        >
          ♥
        </span>
      ))}
    </div>
  );
}
