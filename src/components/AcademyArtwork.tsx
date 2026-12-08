import React from 'react';

export const AcademyLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="36" height="36" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
    {/* Keycap inner bevel */}
    <rect x="7" y="7" width="26" height="24" rx="5" fill="#0F172A" stroke="#475569" strokeWidth="1" />
    {/* Pitman shorthand upward/curved stroke intersecting precision crosshair */}
    <path
      d="M12 24C14.5 16.5 19.5 13 28 12"
      stroke="#F59E0B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M14 25.5L26 25.5"
      stroke="#DC2626"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="28" cy="12" r="2" fill="#F8FAFC" />
  </svg>
);

export const HeroStenotypeBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div className="academy-grid-bg absolute inset-0" />
    {/* Soft architectural gradient radial focus */}
    <div
      className="absolute -top-24 right-0 h-[420px] w-[520px] opacity-25"
      style={{
        background: 'radial-gradient(circle at 60% 40%, rgba(217, 119, 6, 0.28), transparent 68%)',
      }}
    />
    <div
      className="absolute bottom-0 left-0 h-[360px] w-[460px] opacity-20"
      style={{
        background: 'radial-gradient(circle at 30% 70%, rgba(220, 38, 38, 0.22), transparent 65%)',
      }}
    />
    {/* Subtle mechanical keycap & shorthand geometric watermark cluster on far right */}
    <svg
      viewBox="0 0 600 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute right-0 top-12 hidden w-[560px] opacity-[0.14] lg:block"
    >
      {/* Keycap grid rows */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={160 + col * 64 + row * 16}
            y={48 + row * 62}
            width="52"
            height="48"
            rx="8"
            stroke="#94A3B8"
            strokeWidth="1.2"
          />
        ))
      )}
      {/* Pitman ruled notebook lines & precision arcs */}
      <line x1="60" y1="300" x2="560" y2="300" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="60" y1="336" x2="560" y2="336" stroke="#64748B" strokeWidth="1" />
      <path
        d="M110 336C145 292 195 280 250 300C285 312 315 275 375 262"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export const GoalTrackDiagram: React.FC<{
  mode: 'steno' | 'english-typing' | 'hindi-steno' | 'foundation';
  highlights: string[];
}> = ({ mode, highlights }) => {
  if (mode === 'steno' || mode === 'hindi-steno') {
    const isHindi = mode === 'hindi-steno';
    return (
      <div className="rounded-lg border border-slate-700/80 bg-[#0F172A] p-3.5">
        <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>{isHindi ? 'Pitman Hindi Outline Cadence' : 'Pitman Shorthand Stroke Drill'}</span>
          <span className="text-[#F59E0B] tabular-nums">{isHindi ? '80 WPM · Mangal/Kruti' : '80–100 WPM'}</span>
        </div>
        <svg viewBox="0 0 360 76" fill="none" className="w-full h-16" aria-hidden="true">
          {/* Ruled shorthand notebook baseline */}
          <line x1="8" y1="22" x2="352" y2="22" stroke="#1E293B" strokeWidth="1" />
          <line x1="8" y1="44" x2="352" y2="44" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="8" y1="64" x2="352" y2="64" stroke="#1E293B" strokeWidth="1" />
          {/* Graded shorthand outlines */}
          <path d="M22 44 L48 24" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M48 24 C58 24 64 36 58 44" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="72" cy="30" r="2.2" fill="#DC2626" />
          <path d="M96 44 L132 44 L148 26" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M174 26 C186 46 208 48 224 30" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M248 44 C260 22 284 22 296 44" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M312 44 L340 24" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="340" cy="24" r="2.5" fill="#F59E0B" />
        </svg>
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Outline clarity checked daily</span>
          <span className="text-slate-300">{highlights.join(' · ')}</span>
        </div>
      </div>
    );
  }

  // English / Foundation Touch Typing Home-Row Keycap Map
  const homeRow = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
  return (
    <div className="rounded-lg border border-slate-700/80 bg-[#0F172A] p-3.5">
      <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Home-Row Ergonomic Anchor Map</span>
        <span className="text-[#F59E0B] tabular-nums">98%+ Net Acc</span>
      </div>
      <div className="grid grid-cols-9 gap-1.5">
        {homeRow.map((k) => {
          const isAnchor = k === 'F' || k === 'J';
          const isHighlighted = highlights.includes(k);
          return (
            <div
              key={k}
              className={`flex h-9 flex-col items-center justify-center rounded border font-mono text-xs font-semibold transition-colors ${
                isAnchor
                  ? 'border-[#DC2626] bg-[#DC2626]/20 text-white'
                  : isHighlighted
                    ? 'border-[#D97706]/70 bg-slate-800 text-[#F59E0B]'
                    : 'border-slate-700 bg-slate-800/70 text-slate-300'
              }`}
            >
              <span>{k}</span>
              {isAnchor && <span className="mt-0.5 h-0.5 w-2.5 rounded bg-[#F59E0B]" />}
            </div>
          );
        })}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Tactile bumps: F &amp; J index anchors</span>
        <span className="text-slate-300">Zero look-down</span>
      </div>
    </div>
  );
};

export const PillarVisual: React.FC<{
  type: 'ergonomics' | 'dictation' | 'simulation' | 'schedule';
}> = ({ type }) => {
  if (type === 'ergonomics') {
    return (
      <svg viewBox="0 0 280 84" fill="none" className="w-full h-20" aria-hidden="true">
        {['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'].map((letter, idx) => {
          const x = 8 + idx * 34;
          const active = letter === 'F' || letter === 'J';
          return (
            <g key={letter}>
              <rect
                x={x}
                y="14"
                width="28"
                height="32"
                rx="5"
                fill={active ? '#1E293B' : '#F8FAFC'}
                stroke={active ? '#DC2626' : '#CBD5E1'}
                strokeWidth="1.5"
              />
              <text
                x={x + 14}
                y="34"
                textAnchor="middle"
                fill={active ? '#FFFFFF' : '#334155'}
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {letter}
              </text>
              {active && <line x1={x + 9} y1="40" x2={x + 19} y2="40" stroke="#F59E0B" strokeWidth="2" />}
            </g>
          );
        })}
        <rect x="64" y="54" width="152" height="18" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
        <text
          x="140"
          y="66"
          textAnchor="middle"
          fill="#64748B"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          Thumb Spacebar Cadence
        </text>
      </svg>
    );
  }

  if (type === 'dictation') {
    return (
      <svg viewBox="0 0 240 84" fill="none" className="w-full h-20" aria-hidden="true">
        <line x1="12" y1="24" x2="228" y2="24" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="12" y1="44" x2="228" y2="44" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="12" y1="64" x2="228" y2="64" stroke="#E2E8F0" strokeWidth="1" />
        <path d="M20 44 L44 26 L68 44" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 44 C98 22 122 22 134 44" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M150 28 C164 52 184 52 198 28" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M210 44 L224 26" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'simulation') {
    return (
      <svg viewBox="0 0 240 84" fill="none" className="w-full h-20" aria-hidden="true">
        {/* Accuracy curve */}
        <line x1="16" y1="68" x2="224" y2="68" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="16" y1="16" x2="16" y2="68" stroke="#CBD5E1" strokeWidth="1.2" />
        <path
          d="M20 58 C60 52, 92 38, 134 30 C166 24, 194 20, 220 18"
          stroke="#DC2626"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="88" cy="40" r="3.5" fill="#1E293B" />
        <circle cx="156" cy="26" r="3.5" fill="#D97706" />
        <circle cx="220" cy="18" r="4" fill="#DC2626" />
        <text x="150" y="56" fill="#475569" fontSize="10" fontFamily="JetBrains Mono, monospace">
          98.5% Acc
        </text>
      </svg>
    );
  }

  // schedule
  return (
    <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
      <div className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2">
        <div className="text-[11px] font-semibold text-[#B45309]">Morning Lab</div>
        <div className="mt-0.5 font-semibold text-[#1E293B] tabular-nums">07:00 – 12:30</div>
      </div>
      <div className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2">
        <div className="text-[11px] font-semibold text-[#DC2626]">Evening Lab</div>
        <div className="mt-0.5 font-semibold text-[#1E293B] tabular-nums">15:30 – 20:00</div>
      </div>
    </div>
  );
};

export const JyotiNagarTransitMap: React.FC = () => (
  <div className="rounded-lg border border-slate-700 bg-[#0F172A] p-4">
    <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
      <span>East Delhi Transit Orientation</span>
      <span className="text-[#F59E0B]">Jyoti Nagar, Delhi</span>
    </div>
    <svg viewBox="0 0 420 156" fill="none" className="w-full h-36" aria-label="Transit map showing Jyoti Nagar connected to Shahdara, Welcome, and Maujpur-Babarpur corridor">
      {/* Corridor roads */}
      <line x1="28" y1="112" x2="392" y2="112" stroke="#334155" strokeWidth="2.5" />
      <line x1="210" y1="26" x2="210" y2="138" stroke="#334155" strokeWidth="2.5" />
      <line x1="76" y1="40" x2="344" y2="40" stroke="#1E293B" strokeWidth="2" strokeDasharray="4 4" />

      {/* Metro nodes */}
      <circle cx="76" cy="40" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <text x="76" y="25" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Maujpur–Babarpur
      </text>

      <circle cx="344" cy="40" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <text x="344" y="25" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Shahdara Metro
      </text>

      <circle cx="344" cy="112" r="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <text x="344" y="134" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Welcome Metro
      </text>

      <circle cx="76" cy="112" r="5" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
      <text x="76" y="134" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        100 Ft Road
      </text>

      {/* Academy Pin */}
      <rect x="148" y="60" width="124" height="36" rx="6" fill="#DC2626" />
      <text x="210" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Gyan Jyoti Academy
      </text>
      <text x="210" y="90" textAnchor="middle" fill="#FEE2E2" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Jyoti Nagar, Delhi
      </text>
    </svg>
  </div>
);
