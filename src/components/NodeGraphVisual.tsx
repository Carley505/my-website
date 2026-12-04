import React from 'react';

export const NodeGraphVisual: React.FC = () => {
  const nodes = [
    { id: 1, x: 60, y: 70, label: 'Harvest / Webhooks', color: 'var(--accent-teal)' },
    { id: 2, x: 200, y: 50, label: 'n8n Engine', color: 'var(--accent-violet)' },
    { id: 3, x: 200, y: 150, label: 'Power Query (M)', color: 'var(--accent-teal)' },
    { id: 4, x: 340, y: 100, label: 'OpenAI Agents', color: 'var(--accent-violet)' },
    { id: 5, x: 460, y: 50, label: 'SharePoint / Teams', color: 'var(--accent-amber)' },
    { id: 6, x: 460, y: 160, label: 'Next.js App', color: 'var(--accent-teal)' },
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
    { from: 4, to: 6 },
  ];

  return (
    <div className="relative w-full h-[280px] sm:h-[380px] flex items-center justify-center p-2 select-none overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient opacity-60 pointer-events-none" />

      <svg
        viewBox="0 0 540 220"
        width="540"
        height="220"
        className="w-full h-full max-w-[540px]"
        aria-label="Automated data and AI pipeline node graph"
      >
        {/* Connecting Lines */}
        {connections.map((conn, idx) => {
          const source = nodes.find((n) => n.id === conn.from)!;
          const target = nodes.find((n) => n.id === conn.to)!;
          return (
            <g key={`conn-${idx}`}>
              <line
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke="var(--text-muted)"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <line
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke={source.color}
                strokeOpacity="0.85"
                strokeWidth="2"
                strokeDasharray="6 18"
                strokeLinecap="round"
                className="animate-dash-flow"
                style={{ animationDelay: `${idx * 0.25}s` }}
              />
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={`node-${node.id}`} className="group">
            <circle
              cx={node.x}
              cy={node.y}
              r="21"
              fill={node.color}
              fillOpacity="0.1"
              stroke={node.color}
              strokeOpacity="0.35"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="8"
              fill="var(--bg-primary)"
              stroke={node.color}
              strokeWidth="2.5"
            />
            <circle cx={node.x} cy={node.y} r="3" fill={node.color} />
            <text
              x={node.x}
              y={node.y + 36}
              textAnchor="middle"
              className="fill-brand-text text-[11px] font-mono font-medium tracking-wide"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
