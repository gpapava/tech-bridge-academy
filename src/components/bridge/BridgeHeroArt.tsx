import Link from "next/link";

// Original illustration: a school and a manufacturing company joined by a bridge. Both sides are links.
export function BridgeHeroArt({ schools, companies }: { schools: string; companies: string }) {
  return (
    <svg viewBox="0 0 480 260" className="w-full h-auto" role="group" aria-label={`${schools} – ${companies}`}>
      {/* water */}
      <path d="M0 226q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#acd1de" strokeWidth="3" opacity=".5" />
      <path d="M0 244q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#acd1de" strokeWidth="3" opacity=".25" />
      {/* bridge: arch, hangers, deck */}
      <path d="M120 176Q240 52 360 176" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {[150, 180, 210, 240, 270, 300, 330].map((x) => {
        const u = (x - 120) / 240;
        return <line key={x} x1={x} x2={x} y1={176 - 248 * u * (1 - u)} y2="176" stroke="#acd1de" strokeWidth="2.5" />;
      })}
      <rect x="110" y="174" width="260" height="10" rx="5" fill="#fff" />
      {/* people crossing */}
      {[{ x: 196, c: "#2dd4bf" }, { x: 240, c: "#fbbf24" }, { x: 284, c: "#64c3f1" }].map((p) => (
        <g key={p.x} fill={p.c}>
          <circle cx={p.x} cy="152" r="6" />
          <path d={`M${p.x - 8} 174v-5a8 9 0 0 1 16 0v5z`} />
        </g>
      ))}

      <Link href="/schools" className="group">
        <g className="transition-opacity group-hover:opacity-80">
          <rect x="18" y="128" width="96" height="78" rx="4" fill="#0f766e" stroke="#fff" strokeWidth="2.5" />
          <path d="M10 130l56-40 56 40z" fill="#14b8a6" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="66" cy="115" r="8" fill="#fff" />
          <path d="M55 206v-30a11 11 0 0 1 22 0v30z" fill="#fff" />
          {[28, 88].map((x) => <rect key={x} x={x} y="146" width="16" height="16" rx="2" fill="#99f6e4" />)}
          <text x="66" y="72" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">{schools}</text>
        </g>
      </Link>

      <Link href="/smes" className="group">
        <g className="transition-opacity group-hover:opacity-80">
          <rect x="434" y="92" width="18" height="50" fill="#1287bf" stroke="#fff" strokeWidth="2.5" />
          <path d="M366 206V140l32 20v-20l32 20v-20h32v66z" fill="#15a1e4" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          {[378, 406, 434].map((x) => <rect key={x} x={x} y="176" width="16" height="14" rx="2" fill="#cbebfa" />)}
          <circle cx="443" cy="76" r="7" fill="#acd1de" opacity=".7" />
          <circle cx="455" cy="62" r="10" fill="#acd1de" opacity=".4" />
          <text x="396" y="72" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">{companies}</text>
        </g>
      </Link>
    </svg>
  );
}
