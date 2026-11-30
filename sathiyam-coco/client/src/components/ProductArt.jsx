import { useMemo } from "react";

// Small deterministic PRNG so the artwork is stable between renders
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Drifting coir strands used as a background texture. */
export function FibreField({ count = 36, seed = 7, className = "" }) {
  const strands = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, (_, i) => {
      const y = r() * 100;
      const amp = 4 + r() * 14;
      const x0 = -10 - r() * 10;
      const len = 120 + r() * 20;
      const d = `M ${x0} ${y} C ${x0 + len * 0.3} ${y - amp}, ${x0 + len * 0.6} ${y + amp}, ${x0 + len} ${y + (r() - 0.5) * 10}`;
      return { d, w: 0.12 + r() * 0.35, o: 0.18 + r() * 0.5, dur: 22 + r() * 30, delay: -r() * 30, key: i };
    });
  }, [count, seed]);

  return (
    <svg className={`fibre-field ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {strands.map((s) => (
        <path
          key={s.key}
          d={s.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={s.w}
          strokeLinecap="round"
          opacity={s.o}
          style={{ animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
        />
      ))}
    </svg>
  );
}

const hair = (seed, n, x, y, w, h) => {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => {
    const x1 = x + r() * w;
    const y1 = y + r() * h;
    return <path key={i} d={`M${x1} ${y1} q ${(r() - 0.5) * 12} ${(r() - 0.5) * 8} ${(r() - 0.5) * 22} ${(r() - 0.3) * 10}`} stroke="var(--fibre)" strokeWidth=".7" fill="none" opacity={0.35 + r() * 0.5} strokeLinecap="round" />;
  });
};

function Block() {
  return (
    <g>
      <ellipse cx="100" cy="168" rx="70" ry="10" fill="#000" opacity=".45" />
      <path d="M40 80 100 52l60 28v62l-60 28-60-28Z" fill="url(#pa-side)" />
      <path d="M40 80 100 108l60-28L100 52Z" fill="url(#pa-top)" />
      <path d="M100 108v62l60-28V80Z" fill="#1b140d" />
      <g clipPath="url(#pa-clip-top)">{hair(3, 70, 40, 52, 120, 56)}</g>
      <path d="M40 80 100 108l60-28" stroke="var(--amber)" strokeOpacity=".5" fill="none" />
      <path d="M52 112v26M68 119v26" stroke="var(--amber)" strokeOpacity=".25" />
    </g>
  );
}

function Bag() {
  return (
    <g>
      <ellipse cx="100" cy="168" rx="64" ry="9" fill="#000" opacity=".45" />
      <path d="M44 74c0-8 12-14 56-14s56 6 56 14l-6 82c0 6-12 10-50 10s-50-4-50-10Z" fill="url(#pa-side)" stroke="var(--amber)" strokeOpacity=".35" />
      <ellipse cx="100" cy="74" rx="56" ry="12" fill="url(#pa-top)" />
      <path d="M100 74c-2-14-12-22-24-24 2 12 10 20 24 24Zm0 0c2-14 12-22 24-24-2 12-10 20-24 24Z" fill="var(--green)" />
      <path d="M100 74V54" stroke="var(--green)" strokeWidth="2" />
      {hair(8, 40, 52, 96, 96, 56)}
    </g>
  );
}

function Fibre() {
  const r = rng(21);
  return (
    <g>
      <ellipse cx="100" cy="168" rx="70" ry="9" fill="#000" opacity=".45" />
      <path d="M36 70h128l-8 82H44Z" fill="url(#pa-side)" />
      {Array.from({ length: 46 }, (_, i) => {
        const x = 36 + r() * 128;
        return <path key={i} d={`M${x} 60 q ${(r() - 0.5) * 24} 40 ${(r() - 0.5) * 36} 96`} stroke="var(--fibre)" strokeWidth={0.8 + r()} fill="none" opacity={0.3 + r() * 0.6} strokeLinecap="round" />;
      })}
      <path d="M36 70h128M42 112h116" stroke="var(--amber)" strokeWidth="2.2" opacity=".75" />
    </g>
  );
}

function Chips() {
  const r = rng(5);
  return (
    <g>
      <ellipse cx="100" cy="168" rx="72" ry="9" fill="#000" opacity=".45" />
      {Array.from({ length: 34 }, (_, i) => {
        const x = 36 + r() * 128;
        const y = 74 + r() * 84;
        const s = 8 + r() * 14;
        const rot = r() * 180;
        return (
          <rect key={i} x={x} y={y} width={s} height={s * 0.55} rx="2" fill={i % 3 ? "#3a2616" : "#58381c"} stroke="var(--amber)" strokeOpacity=".3" transform={`rotate(${rot} ${x} ${y})`} />
        );
      })}
    </g>
  );
}

function Disc() {
  return (
    <g>
      <ellipse cx="100" cy="168" rx="64" ry="9" fill="#000" opacity=".45" />
      <ellipse cx="100" cy="116" rx="58" ry="26" fill="#150f0a" />
      <ellipse cx="100" cy="108" rx="58" ry="26" fill="url(#pa-top)" stroke="var(--amber)" strokeOpacity=".4" />
      <ellipse cx="100" cy="108" rx="36" ry="15" fill="none" stroke="var(--amber)" strokeOpacity=".3" />
      <ellipse cx="100" cy="108" rx="14" ry="6" fill="#120d08" />
      <g clipPath="url(#pa-clip-disc)">{hair(14, 60, 42, 82, 116, 52)}</g>
    </g>
  );
}

const ART = { block: Block, bag: Bag, fibre: Fibre, chips: Chips, disc: Disc };

export default function ProductArt({ kind = "block", className = "" }) {
  const Shape = ART[kind] || Block;
  return (
    <svg className={`product-art ${className}`} viewBox="0 0 200 190" role="img" aria-label={`${kind} illustration`}>
      <defs>
        <linearGradient id="pa-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b2815" />
          <stop offset="1" stopColor="#1e140b" />
        </linearGradient>
        <linearGradient id="pa-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a4624" />
          <stop offset="1" stopColor="#3f2a15" />
        </linearGradient>
        <clipPath id="pa-clip-top"><path d="M40 80 100 108l60-28L100 52Z" /></clipPath>
        <clipPath id="pa-clip-disc"><ellipse cx="100" cy="108" rx="58" ry="26" /></clipPath>
      </defs>
      <Shape />
    </svg>
  );
}
