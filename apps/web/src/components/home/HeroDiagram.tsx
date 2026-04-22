export function HeroDiagram() {
  return (
    <div className="surface-panel overflow-hidden p-4 md:p-6">
      <svg viewBox="0 0 620 430" className="h-full w-full" role="img" aria-label="Disconnected tools versus connected systems diagram">
        <defs>
          <linearGradient id="systemGlow" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        <rect x="12" y="12" width="596" height="406" rx="28" fill="rgba(255,255,255,0.02)" />
        <line x1="310" y1="48" x2="310" y2="382" stroke="#222222" strokeDasharray="8 10" />
        <text x="294" y="218" fill="#6b7280" fontSize="18" fontWeight="700">
          vs
        </text>

        <text x="62" y="54" fill="#9ca3af" fontSize="18" fontWeight="700">
          Using technology.
        </text>

        <text x="356" y="54" fill="#f5f5f5" fontSize="18" fontWeight="700">
          Building with it.
        </text>

        <line x1="92" y1="146" x2="202" y2="112" stroke="#4b5563" strokeDasharray="10 10" style={{ animation: "pipeline-flow 3s linear infinite" }} />
        <line x1="148" y1="246" x2="232" y2="202" stroke="#4b5563" strokeDasharray="10 10" style={{ animation: "pipeline-flow 3s linear infinite" }} />
        <line x1="204" y1="300" x2="124" y2="164" stroke="#4b5563" strokeDasharray="10 10" style={{ animation: "pipeline-flow 3s linear infinite" }} />

        {[
          { x: 46, y: 98, label: "AI Assistant" },
          { x: 176, y: 78, label: "Meta Ads" },
          { x: 76, y: 236, label: "WhatsApp" },
          { x: 178, y: 286, label: "Content Calendar" },
        ].map((node) => (
          <g key={node.label}>
            <rect x={node.x} y={node.y} width="130" height="54" rx="18" fill="#151515" stroke="#4b5563" />
            <text x={node.x + 18} y={node.y + 32} fill="#d1d5db" fontSize="14" fontWeight="600">
              {node.label}
            </text>
          </g>
        ))}

        <path d="M368 118 H446 Q470 118 484 140 L510 182" fill="none" stroke="url(#systemGlow)" strokeWidth="6" strokeLinecap="round" style={{ animation: "pipeline-flow 3s linear infinite" }} />
        <path d="M510 242 L484 284 Q470 306 446 306 H368" fill="none" stroke="url(#systemGlow)" strokeWidth="6" strokeLinecap="round" style={{ animation: "pipeline-flow 3s linear infinite" }} />
        <path d="M432 148 V272" fill="none" stroke="url(#systemGlow)" strokeWidth="6" strokeLinecap="round" style={{ animation: "pipeline-flow 3s linear infinite" }} />

        {[
          { x: 350, y: 92, label: "AI Assistant" },
          { x: 462, y: 168, label: "Meta Ads" },
          { x: 350, y: 280, label: "Content Calendar" },
          { x: 462, y: 280, label: "WhatsApp" },
        ].map((node, index) => (
          <g key={node.label} style={{ animation: `float-card ${4 + index * 0.4}s ease-in-out infinite` }}>
            <rect x={node.x} y={node.y} width="136" height="58" rx="18" fill="#111827" stroke="url(#systemGlow)" />
            <text x={node.x + 18} y={node.y + 34} fill="#f5f5f5" fontSize="14" fontWeight="600">
              {node.label}
            </text>
          </g>
        ))}

        {[
          { cx: 432, cy: 148 },
          { cx: 486, cy: 202 },
          { cx: 432, cy: 272 },
        ].map((dot, index) => (
          <circle
            key={`${dot.cx}-${dot.cy}`}
            cx={dot.cx}
            cy={dot.cy}
            r="6"
            fill="#bfdbfe"
            style={{ animation: `pulse-glow ${2 + index * 0.2}s ease-in-out infinite` }}
          />
        ))}
      </svg>
    </div>
  );
}