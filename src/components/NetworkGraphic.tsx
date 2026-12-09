// Decorative globe-and-network graphic. Pure SVG: no image download, no JavaScript.
const nodes = [
  [150, 120], [290, 90], [380, 190], [330, 300], [200, 350], [110, 250], [250, 210],
] as const;

export default function NetworkGraphic() {
  return (
    <svg viewBox="0 0 500 440" role="img" aria-label="Global network illustration" className="h-auto w-full">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#01dcfe" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#01dcfe" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7fedff" />
          <stop offset="100%" stopColor="#2b59c3" />
        </linearGradient>
      </defs>
      <circle cx="250" cy="220" r="210" fill="url(#glow)" />
      <g fill="none" stroke="url(#ring)" strokeWidth="1.2" opacity="0.8">
        <circle cx="250" cy="220" r="170" />
        <ellipse cx="250" cy="220" rx="170" ry="60" />
        <ellipse cx="250" cy="220" rx="170" ry="120" />
        <ellipse cx="250" cy="220" rx="60" ry="170" />
        <ellipse cx="250" cy="220" rx="120" ry="170" />
        <path d="M80 220h340M250 50v340" />
      </g>
      <g className="orbit" fill="none" stroke="#7fedff" strokeOpacity="0.5" strokeDasharray="3 8">
        <circle cx="250" cy="220" r="205" />
      </g>
      <g stroke="#7fedff" strokeOpacity="0.55" strokeWidth="1">
        {nodes.map(([x, y], i) => {
          const [nx, ny] = nodes[(i + 1) % nodes.length];
          return <line key={i} x1={x} y1={y} x2={nx} y2={ny} />;
        })}
        <line x1="250" y1="210" x2="150" y2="120" />
        <line x1="250" y1="210" x2="330" y2="300" />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#01dcfe" opacity="0.2" className="node" style={{ animationDelay: `${i * 0.4}s` }} />
          <circle cx={x} cy={y} r="4" fill="#01dcfe" />
        </g>
      ))}
    </svg>
  );
}
